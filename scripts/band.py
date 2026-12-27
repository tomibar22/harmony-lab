"""Makes the bass and the drums of the band (src/engine/band) from Fluid R3 GM by Frank Wen (MIT licence).

  python band.py /usr/share/sounds/sf2/FluidR3_GM.sf2 <out folder>
Needs fluidsynth, ffmpeg, numpy and soundfile. Every stroke is played alone and dry; the room is added by the app.
"""
import sys, os, struct, subprocess, tempfile, numpy as np, soundfile as sf
SF2, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
SR = 44100
def var(n):
    b = [n & 127]; n >>= 7
    while n: b.insert(0, n & 127 | 128); n >>= 7
    return bytes(b)
def midi(ch, prog, key, vel, hold):
    ev = b'\0' + bytes([0xC0 | ch, prog]) + b'\0' + bytes([0x90 | ch, key, vel]) + var(int(hold * 960)) + bytes([0x80 | ch, key, 0]) + var(960) + b'\xff\x2f\0'
    return b'MThd' + struct.pack('>IHHH', 6, 0, 1, 480) + b'MTrk' + struct.pack('>I', len(ev)) + ev     # 120 to the minute
def stroke(ch, prog, key, vel, hold):
    with tempfile.TemporaryDirectory() as t:
        open(t + '/a.mid', 'wb').write(midi(ch, prog, key, vel, hold))
        subprocess.run(['fluidsynth', '-niq', '-R0', '-C0', '-g', '0.8', '-r', str(SR), '-F', t + '/a.wav', SF2, t + '/a.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        x, _ = sf.read(t + '/a.wav')
    x = x.mean(axis=1) if x.ndim > 1 else x
    return x[np.flatnonzero(np.abs(x) > np.abs(x).max() * 0.004)[0]:]
def keep(name, x, secs, peak):
    x = x[:int(secs * SR)].copy()
    n = min(len(x), int(0.12 * SR) if secs > 0.5 else int(0.03 * SR))
    x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2
    x *= peak / np.abs(x).max()
    sf.write(f'{OUT}/{name}.wav', x, SR)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{OUT}/{name}.wav', '-b:a', '64k', f'{OUT}/{name}.mp3'], check=True)
    os.remove(f'{OUT}/{name}.wav')
loud = lambda x: np.sqrt((x[:int(.5 * SR)] ** 2).mean())
def wood(x, k):
    """The recording is nearly all fundamental, which a small loudspeaker cannot make: lift what is above it, gently."""
    f0 = 440 * 2 ** ((k - 69) / 12)
    X = np.fft.rfft(x, len(x) + SR); f = np.fft.rfftfreq(len(x) + SR, 1 / SR) + 1e-9
    lift = 13 / (1 + (1.6 * f0 / f) ** 4) - 9 * np.log2(1 + (f / 1500) ** 2) / 2
    y = np.fft.irfft(X * 10 ** (lift / 20))[:len(x)]
    y /= np.abs(y).max()
    y = np.tanh(1.3 * y + 0.18) - np.tanh(0.18)                       # a trace of the octave above, as a string gives
    return y - y.mean()
# the bass: a note for every minor third, all as loud as each other
bass = {k: wood(stroke(0, 32, k, 116, 2.4), k) for k in range(28, 59, 3)}
even = np.median([loud(x) for x in bass.values()])
for k, x in bass.items(): keep(f'bass-{k}', x, 2.2, min(0.9, 0.55 * np.abs(x).max() / np.abs(bass[40]).max() * even / loud(x)))
JAZZ, BRUSH, ROOM = 32, 40, 0
DRUMS = {'ride': (JAZZ, 51, 80, 2.2), 'bell': (JAZZ, 53, 84, 1.6), 'foot': (JAZZ, 44, 96, .4), 'hat': (JAZZ, 42, 80, .3), 'kick': (JAZZ, 36, 84, .5), 'snare': (JAZZ, 38, 84, .5),
         'rim': (JAZZ, 37, 96, .3), 'tap': (BRUSH, 38, 84, .5), 'slap': (BRUSH, 39, 84, .5), 'swish': (BRUSH, 40, 90, 1.2), 'shaker': (ROOM, 70, 96, .25), 'clave': (ROOM, 75, 100, .3),
         'cowbell': (ROOM, 56, 90, .4), 'conga-open': (ROOM, 63, 96, .5), 'conga-slap': (ROOM, 62, 96, .3), 'conga-low': (ROOM, 64, 96, .6), 'guiro': (ROOM, 74, 90, .4), 'timbale': (ROOM, 65, 90, .5)}
for name, (kit, key, vel, secs) in DRUMS.items(): keep(name, stroke(9, kit, key, vel, secs), secs, 0.8)
