"""Makes the app's piano (src/engine/piano) from the Salamander Grand Piano V3.

  python piano.py <raw folder> <out folder> <soft> <layer> [keys...]
soft: how much the felt takes off the top; 1 is the app's, 0 leaves the recording as it is.
layer: the recorded dynamic, 1 is the softest; the app has 10.

The recording's own envelope is kept (its ring only held a little), and the filter does not move: a piano is brightest at
the blow and darkens as it rings. Darkening the blow, or leaving only the lowest partials, turns it
into a marimba.

Encode:  ffmpeg -i out/60.wav -b:a 96k 60.mp3
Needs numpy, scipy and soundfile.
"""
import sys,glob,os,numpy as np,soundfile as sf
from scipy.signal import butter,sosfiltfilt,resample_poly
from fractions import Fraction
from multiprocessing import Pool
RAW,OUT,SOFT,LAYER=sys.argv[1],sys.argv[2],float(sys.argv[3]),int(sys.argv[4])
SR=44100
KEYS=[int(a) for a in sys.argv[5:]] or [m for m in range(33,97,3) if m!=84]                # C6 dies like a wooden bar; its neighbours cover it
NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
name=lambda m:f'{NAMES[m%12]}{m//12-1}'
db=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-12)
def aw(x):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR)+1e-9
    r=12194**2*f**4/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2))*1.2589
    return np.fft.irfft(X*r,len(x))
def cents_off(m,f0):
    n=2**20; seg=m[int(.1*SR):int(2*SR)]; X=np.abs(np.fft.rfft(seg*np.hanning(len(seg)),n)); fr=np.fft.rfftfreq(n,1/SR); c,w=[],[]
    for k in range(1,5):
        if k*f0>3000 and k>1: break
        s=np.flatnonzero((fr>k*f0*2**(-55/1200))&(fr<k*f0*2**(55/1200))); i=s[X[s].argmax()]
        c.append(1200*np.log2(fr[i]/(k*f0))); w.append(X[i]/k)
    return float(np.average(c,weights=w))
APP=2.0                                      # what soft=1 means
def felt(x):
    """A fixed, gentle slope: nothing below 500 Hz, more and more above; no resonance anywhere."""
    n=len(x)+SR; f=np.fft.rfftfreq(n,1/SR)+1e-9
    cut=5.0*APP*SOFT*np.log2(1+(f/900)**2)/2+6*APP*SOFT*np.log2(1+(f/3500)**2)/2      # dB, growing by the octave
    low=10*np.log10(1+(28/f)**6)                                             # rumble
    g=10**(-(cut+low)/20)
    # minimum phase, so that nothing sounds before the blow
    c=np.fft.irfft(np.log(g),n); w=np.zeros(n); w[0]=1; w[1:(n+1)//2]=2
    if n%2==0: w[n//2]=1
    H=np.exp(np.fft.rfft(c*w)); return np.fft.irfft(np.fft.rfft(x,n,axis=0)*H[:,None],n,axis=0)[:len(x)]
def hold(m,t):
    """Holds the ring a little, like light studio compression: one smooth curve per note, never a swell."""
    s=slice(int(.03*SR),int(4*SR),441); e=np.sqrt(np.convolve(m[:int(4.2*SR)]**2,np.ones(2205)/2205,'same'))[s]; u=t[s]; e=20*np.log10(e+1e-9)
    B=np.stack([np.ones_like(u),-u,np.exp(-u/.25)-1],1); w=np.linalg.lstsq(B,e,rcond=None)[0]
    lost=max(w[1],0)*t+max(w[2],0)*(1-np.exp(-t/.25))
    return 6*(1-np.exp(-lost*.22/6))*(1-np.exp(-(t/.2)**2))
def job(midi):
    x,sr=sf.read(glob.glob(f'{RAW}/**/{name(midi)}v{LAYER}.flac',recursive=True)[0])
    a=int(np.argmax(np.abs(x).max(1)>np.abs(x).max()*.03)); x=x[max(0,a-int(.004*sr)):][:int(8*sr)]
    fr=Fraction(SR,sr); x=resample_poly(x,fr.numerator,fr.denominator,axis=0)
    f0=440*2**((midi-69)/12); c=cents_off(x.mean(1),f0)
    fr=Fraction(2**(c/1200)).limit_denominator(3000); x=resample_poly(x,fr.numerator,fr.denominator,axis=0)
    M,S=x.mean(1),(x[:,0]-x[:,1])/2; x=np.stack([M+.7*S,M-.7*S],1)
    y=felt(x); t=np.arange(len(y))/SR; y*=10**(hold(y.mean(1),t)/20)[:,None]; r=.003; y*=np.where(t<r,.5-.5*np.cos(np.pi*np.clip(t/r,0,1)),1)[:,None]
    L=min(len(y),int(SR*(7 if midi<60 else 5.5))); y=y[:L]; n=int(.35*L); y[-n:]*=np.cos(np.linspace(0,np.pi/2,n))[:,None]**2
    lv=db(aw(y.mean(1))[:int(1.2*SR)]); tilt=-max(0,midi-72)*.15-max(0,55-midi)*.15; y*=10**((-29+tilt-lv)/20)
    os.makedirs(OUT,exist_ok=True); sf.write(f'{OUT}/{midi}.wav',y,SR,subtype='FLOAT')
    return f'{midi} cents {c:.1f} '+look(y.mean(1),f0)
def look(m,f0):
    F=np.fft.rfftfreq(SR//2,1/SR)
    def spec(s): return np.abs(np.fft.rfft(m[int(s*SR):int(s*SR)+SR//2]*np.hanning(SR//2)))**2
    P=spec(.02); part=[10*np.log10(P[(F>k*f0*.97)&(F<k*f0*1.04)].max()+1e-12) for k in range(1,9)]
    def cen(s,d): v=m[int(s*SR):int((s+d)*SR)]; Q=np.abs(np.fft.rfft(v*np.hanning(len(v)),SR))**2; G=np.arange(len(Q)); return round(float((G*Q).sum()/Q.sum()))
    q=[round(db(m[int(s*SR):int((s+.1)*SR)])-db(m[:int(.1*SR)])) for s in(.1,.25,.5,1,2)]
    return f'peak {abs(m).max():.2f} decay {q} centroid blow/0.3s/1s {cen(0,.05)}/{cen(.3,.1)}/{cen(1,.1)} partials {[round(p-max(part)) for p in part]}'
if __name__=='__main__':
    with Pool(4) as p:
        for l in p.map(job,KEYS,chunksize=1): print(l)
