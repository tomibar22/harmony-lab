"""Makes the orchestra of the orchestration book (src/orchestra/sounds) from MuseScore General
(S. Christian Collins, MIT; its section strings come from VSCO 2 CE, CC0; see src/orchestra/sounds/README.md).

  python orchestra.py /usr/share/sounds/sf3/MuseScore_General_Full.sf3 <out folder> [ids...]
Needs fluidsynth, ffmpeg, numpy and soundfile.

Every instrument is played alone and dry, one note every few semitones, and all its notes are levelled to the
same loudness: how loud an instrument really is, in each register, is the app's business (engine/balance.ts),
so that what is heard and what is taught are the same numbers.

A held sound is cut at 2.8 s, and its last 0.4 s are faded into what came before 1.0 s, so that the app can loop
from 1.0 to 2.8 for as long as a note lasts.
"""
import sys, os, struct, subprocess, tempfile, numpy as np, soundfile as sf

SF, OUT = sys.argv[1], sys.argv[2]
ONLY = sys.argv[3:]
SR = 44100
A, B, X = 1.0, 2.8, 0.4          # the loop, and the fade into it

# id: (bank, program, lowest, highest, step, kind, hold)
#   kind "hold" loops; "ring" keeps its own decay for `hold` seconds
I = {
    # strings, the section
    "vns": (20, 48, 55, 103, 4, "hold", 0), "vas": (30, 48, 48, 88, 4, "hold", 0),
    "vcs": (40, 48, 36, 80, 4, "hold", 0), "cbs": (50, 48, 28, 60, 4, "hold", 0),
    "vnsP": (20, 45, 55, 100, 5, "ring", 1.3), "vasP": (30, 45, 48, 85, 5, "ring", 1.3),
    "vcsP": (40, 45, 36, 76, 5, "ring", 1.6), "cbsP": (50, 45, 28, 58, 5, "ring", 1.8),
    "vnsT": (20, 44, 55, 100, 5, "hold", 0), "vasT": (30, 44, 48, 85, 5, "hold", 0),
    "vcsT": (40, 44, 36, 76, 5, "hold", 0), "cbsT": (50, 44, 28, 58, 5, "hold", 0),
    # strings, one player
    "vn": (0, 40, 55, 103, 4, "hold", 0), "va": (0, 41, 48, 88, 4, "hold", 0),
    "vc": (0, 42, 36, 80, 4, "hold", 0), "cb": (0, 43, 28, 60, 4, "hold", 0),
    # woodwinds
    "picc": (0, 72, 74, 108, 4, "hold", 0), "fl": (0, 73, 55, 98, 4, "hold", 0),
    "ob": (0, 68, 58, 91, 4, "hold", 0), "eh": (0, 69, 52, 81, 4, "hold", 0),
    "cl": (0, 71, 50, 94, 4, "hold", 0), "bcl": (0, 71, 34, 74, 4, "hold", 0),
    "bn": (0, 70, 34, 77, 4, "hold", 0), "cbn": (0, 70, 22, 50, 4, "hold", 0),
    "sax": (0, 65, 49, 81, 4, "hold", 0), "tsax": (0, 66, 44, 76, 4, "hold", 0),
    # brass
    "hn": (0, 60, 34, 77, 4, "hold", 0), "tpt": (0, 56, 52, 86, 4, "hold", 0),
    "tptM": (0, 59, 52, 84, 4, "hold", 0), "tbn": (0, 57, 34, 77, 4, "hold", 0),
    "tba": (0, 58, 26, 65, 4, "hold", 0),
    # plucked, struck and keys
    "hp": (0, 46, 24, 103, 4, "ring", 3.2), "timp": (0, 47, 38, 57, 3, "ring", 2.6),
    "glk": (0, 9, 79, 108, 4, "ring", 2.2), "xyl": (0, 13, 65, 108, 4, "ring", 1.0),
    "mar": (0, 12, 45, 96, 4, "ring", 1.6), "vib": (0, 11, 53, 89, 4, "ring", 3.0),
    "chm": (0, 14, 60, 77, 3, "ring", 4.0), "cel": (0, 8, 60, 108, 4, "ring", 1.8),
    "hpsd": (0, 6, 29, 89, 4, "ring", 2.0), "org": (0, 19, 24, 96, 4, "hold", 0),
    "gtr": (0, 24, 40, 88, 4, "ring", 2.4), "mand": (16, 25, 55, 88, 4, "ring", 1.4),
    "choir": (0, 52, 40, 84, 4, "hold", 0),
}
# the drums: name -> (bank, program, key, hold)
DRUMS = {
    "snare": (128, 48, 38, .9), "bd": (8, 116, 60, 2.6), "cym": (128, 48, 49, 3.2), "sus": (128, 48, 51, 3.2),
    "tri": (128, 48, 81, 2.6), "tamb": (128, 48, 54, 1.0), "wood": (128, 48, 76, .4), "temple": (1, 115, 60, .5),
    "cast": (8, 115, 60, .4), "claves": (128, 48, 75, .4), "gong": (128, 48, 52, 3.2), "tom": (128, 48, 45, 1.2),
    "cowbell": (128, 48, 56, .6), "maracas": (128, 48, 70, .4), "guiro": (128, 48, 74, .6), "whip": (128, 48, 39, .5),
}

def var(n):
    b = [n & 127]; n >>= 7
    while n: b.insert(0, n & 127 | 128); n >>= 7
    return bytes(b)

def render(bank, prog, keys, hold, gap, vel=100, ch=0):
    """All the notes in one run, `hold` + `gap` seconds apart (the file plays 120 quarters to the minute)."""
    ev = (b'' if ch == 9 else b'\0' + bytes([0xB0 | ch, 0, bank])) + b'\0' + bytes([0xC0 | ch, prog])
    wait = b'\0'
    for k in keys:
        ev += wait + bytes([0x90 | ch, k, vel]) + var(int(hold * 960)) + bytes([0x80 | ch, k, 0])
        wait = var(int(gap * 960))
    ev += wait + b'\xff\x2f\0'
    mid = b'MThd' + struct.pack('>IHHH', 6, 0, 1, 480) + b'MTrk' + struct.pack('>I', len(ev)) + ev
    with tempfile.TemporaryDirectory() as t:
        open(t + '/a.mid', 'wb').write(mid)
        subprocess.run(['fluidsynth', '-niq', '-R0', '-C0', '-g', '0.5', '-r', str(SR), '-F', t + '/a.wav', SF, t + '/a.mid'],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        x, _ = sf.read(t + '/a.wav')
    x = x.mean(1) if x.ndim > 1 else x
    span = int((hold + gap) * SR)
    return [x[i * span:(i + 1) * span] for i in range(len(keys))]

def trim(x):
    hit = np.flatnonzero(np.abs(x) > np.abs(x).max() * 0.01)
    return x[max(0, hit[0] - int(0.002 * SR)):] if len(hit) else x

def loop(x):
    """Fade the end of the held part into what precedes the loop's start, so 2.8 s runs on into 1.0 s."""
    a, b, n = int(A * SR), int(B * SR), int(X * SR)
    y = x[:b].copy()
    w = np.sin(np.linspace(0, np.pi / 2, n))
    y[b - n:] = x[b - n:b] * np.cos(np.linspace(0, np.pi / 2, n)) + x[a - n:a] * w
    return y

def level(x, ring):
    """Held sounds by their body, struck ones by their blow."""
    if ring: return x * (0.5 / max(1e-9, np.abs(x).max()))
    seg = x[int(.3 * SR):int(2.2 * SR)]
    return x * (0.12 / max(1e-9, np.sqrt((seg ** 2).mean())))

def save(path, x):
    x = np.clip(x, -0.98, 0.98)
    wav = path[:-4] + '.wav'
    sf.write(wav, x, SR)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-b:a', '64k', path], check=True)
    os.remove(wav)

for name, (bank, prog, lo, hi, step, kind, hold) in I.items():
    if ONLY and name not in ONLY: continue
    keys = list(range(lo, hi + 1, step))
    if keys[-1] != hi: keys.append(hi)
    held = kind == "hold"
    notes = render(bank, prog, keys, B + 0.6 if held else hold, 1.2)
    os.makedirs(f'{OUT}/{name}', exist_ok=True)
    for k, x in zip(keys, notes):
        x = trim(x)
        if held:
            x = loop(x)
            x[:int(.002 * SR)] *= np.linspace(0, 1, int(.002 * SR))
        else:
            x = x[:int(hold * SR)].copy()
            n = int(min(.25, hold / 3) * SR)
            x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2
        save(f'{OUT}/{name}/{k}.mp3', level(x, not held))
    print(name, len(keys))

if not ONLY or "drums" in ONLY:
    os.makedirs(f'{OUT}/drums', exist_ok=True)
    for name, (bank, prog, key, hold) in DRUMS.items():
        x = trim(render(bank, prog, [key], hold, 1.0, ch=9 if bank == 128 else 0)[0])[:int(hold * SR)].copy()
        n = int(min(.2, hold / 3) * SR)
        x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2
        save(f'{OUT}/drums/{name}.mp3', level(x, True))
    print("drums", len(DRUMS))
