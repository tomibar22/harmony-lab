"""Makes the app's piano (src/engine/piano) from the CC0 recordings of "Upright Piano KW".

Unpack UprightPianoKW-SFZ+FLAC into raw/, then:  python piano.py out 1 [keys...]
The second argument is the colour: below 1 is darker, above 1 is brighter.
Encode:  ffmpeg -i out/60.wav -ac 1 -b:a 64k 60.mp3
Needs numpy, scipy and soundfile.
"""
import sys,glob,os,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfiltfilt,resample_poly
from scipy.ndimage import gaussian_filter1d
from fractions import Fraction
SR=44100
KEYS={33:'A1',36:'C2',39:'D#2',42:'F#2',45:'A2',48:'C3',51:'D#3',54:'F#3',57:'A3',60:'C4',63:'D#4',66:'F#4',69:'A4',71:'B4',75:'D#5',78:'F#5',81:'A5',84:'C6',87:'D#6',90:'F#6',93:'A6',96:'C7'}
db=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9)
lp=lambda x,f,o=1:sosfiltfilt(butter(o,min(f,18000),fs=SR,output='sos'),x)
def aw(x):                                   # A-weighting, for loudness
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR)+1e-9
    r=12194**2*f**4/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2))*1.2589
    return np.fft.irfft(X*r,len(x))
def cents_off(m,f0):
    n=2**20; seg=m[int(.1*SR):int(2*SR)]; X=np.abs(np.fft.rfft(seg*np.hanning(len(seg)),n)); fr=np.fft.rfftfreq(n,1/SR)
    c,w=[],[]
    for k in range(1,5):
        if k*f0>3000 and k>1: break
        s=(fr>k*f0*2**(-55/1200))&(fr<k*f0*2**(55/1200)); i=X[s].argmax()
        c.append(1200*np.log2(fr[s][i]/(k*f0))); w.append(X[s][i]/k)
    return float(np.average(c,weights=w))
def env(x):
    e=gaussian_filter1d(x**2,.03*SR,mode='nearest'); return 10*np.log10(e+1e-12)

def rough(m):                                # how far the decay strays from a smooth fall (beats, swells)
    e=env(m)[int(.1*SR):int(min(2.5,len(m)/SR-.1)*SR)][::441]; t=np.arange(len(e))/100
    A=np.stack([np.ones_like(t),t,np.exp(-t/.3)],1); r=e-A@np.linalg.lstsq(A,e,rcond=None)[0]; return float(np.sqrt((r**2).mean()))
def acent(y):
    P=np.abs(np.fft.rfft(aw(y[:SR])))**2; F=np.fft.rfftfreq(len(y[:SR]),1/SR); return float(np.exp((np.log(F[1:])*P[1:]).sum()/P[1:].sum()))
def takes(midi,name):
    for f in glob.glob(f'raw/*/samples/{name}v[LH].flac'):
        x,sr=sf.read(f); assert sr==SR
        a=int(np.argmax(np.abs(x).max(1)>np.abs(x).max()*.06)); x=x[max(0,a-int(.004*SR)):]
        for k,m in (('L',x[:,0]),('R',x[:,1]),('M',x.mean(1))):
            s=db(m[int(.25*SR):int(1.2*SR)])-db(m[:int(.12*SR)])
            yield (rough(m)-.12*s-min(len(m)/SR,3.5)*1.6+(1.0 if f.endswith('vH.flac') else 0), f[-9:-5]+k, m, rough(m), s)
def job(a):
    midi,name=a; T=sorted(takes(midi,name),key=lambda z:z[0]); _,pick,m,ro,s=T[0]; m=m[:int(5.8*SR)]
    f0=440*2**((midi-69)/12); c=cents_off(m,f0)
    fr=Fraction(2**(c/1200)).limit_denominator(2000); m=resample_poly(m,fr.numerator,fr.denominator); left=cents_off(m,f0)
    m=sosfiltfilt(butter(2,max(28,f0*.55),'high',fs=SR,output='sos'),m); t=np.arange(len(m))/SR
    k=np.exp(-(t/.06)**2); goal=GOAL(midi)
    top=lambda v:v-lp(v,900+f0)
    def shade(u,m=m,k=k):                    # u<0 rolls the top off, u>0 lifts it a little
        q=2**min(u,0)*1.0
        v=lp(m,(900+1.5*f0)*q)*k+lp(m,(2600+1.7*f0)*q)*(1-k)
        return v+top(v)*(10**(max(u,0)*4/20)-1)
    n=int(1.2*SR); lo,hi=-1.6,2.0
    for _ in range(8):
        q=(lo+hi)/2
        if acent(shade(q,m[:n],k[:n]))>goal: hi=q
        else: lo=q
    y=shade(q); e=env(y); ref=int(.04*SR); d1=18-6*np.clip((60-midi)/24,-.7,1)
    tgt=e[ref]-(d1*(1-np.exp(-t/.45))/(1-np.exp(-1/.45))+(4+max(0,midi-60)*.22)*t)
    g=np.clip(tgt-e,-10,14)*np.clip((t-.02)/.12,0,1); g=gaussian_filter1d(g,.05*SR,mode='nearest'); y=y*10**(g/20)
    r=.009 if midi<72 else .006; y*=np.where(t<r,.5-.5*np.cos(np.pi*np.clip(t/r,0,1)),1)
    L=min(len(y),int(SR*(5.5 if midi<60 else 4.6))); y=y[:L]; fo=int(min(1.4,.45*L/SR)*SR); y[-fo:]*=np.cos(np.linspace(0,np.pi/2,fo))**2
    lv=db(aw(y)[:int(.8*SR)]); y*=10**((-27-max(0,midi-76)*.18-lv)/20)
    os.makedirs(OUT,exist_ok=True); sf.write(f'{OUT}/{midi}.wav',y,SR,subtype='FLOAT')
    qv=lambda s:round(db(y[int(s*SR):int((s+.1)*SR)])-db(y[:int(.1*SR)])) if int((s+.1)*SR)<len(y) else None
    return f"{midi} {pick} rough {ro:.1f}->{rough(y):.1f} cents {c:.1f}->{left:.1f} len {len(y)/SR:.1f} decay {[qv(s) for s in(.25,.5,1,2,3)]} peak {abs(y).max():.2f} u {q:.2f} acent {acent(m):.0f}->{acent(y):.0f} goal {goal:.0f}"
OUT=sys.argv[1]; WARM=float(sys.argv[2])
GOAL=lambda m:WARM*np.interp(m,[33,48,60,72,84,96],[440,520,570,760,1080,1990])
if __name__=='__main__':
    from multiprocessing import Pool
    if len(sys.argv)>3: KEYS={int(a):KEYS[int(a)] for a in sys.argv[3:]}
    with Pool(4) as p:
        for l in p.map(job,KEYS.items(),chunksize=1): print(l)
