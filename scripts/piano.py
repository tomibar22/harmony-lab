"""Makes the app's piano (src/engine/piano) from the soft layers of the Salamander Grand Piano V3.

  python piano.py <raw folder> <out folder> <shift> <dark> <layer> [keys...]
shift: how many semitones above the key to borrow the recording from (it is then slowed down, which
       rounds the hammer and the colour); a multiple of 3. dark: the app has 1.1; higher is darker. layer: the app has 3.
Encode:  ffmpeg -i out/60.wav -b:a 96k 60.mp3
Needs numpy, scipy and soundfile.
"""
import sys,glob,os,numpy as np,soundfile as sf
from scipy.signal import butter,sosfiltfilt,resample_poly
from scipy.ndimage import gaussian_filter1d
from fractions import Fraction
from multiprocessing import Pool
RAW,OUT,SHIFT,DARK,LAYER=sys.argv[1],sys.argv[2],int(sys.argv[3]),float(sys.argv[4]),int(sys.argv[5])
SR=44100
KEYS=[int(a) for a in sys.argv[6:]] or list(range(33,97,3))
NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
name=lambda m:f'{NAMES[m%12]}{m//12-1}'
db=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-12)
def bw(kind,x,f,o=1): return sosfiltfilt(butter(o,min(f,18000),kind,fs=SR,output='sos'),x,axis=0)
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
def job(midi):
    src=midi+SHIFT; x,sr=sf.read(glob.glob(f'{RAW}/**/{name(src)}v{LAYER}.flac',recursive=True)[0])
    a=int(np.argmax(np.abs(x).max(1)>np.abs(x).max()*.05)); floor=db(x[:max(100,a-int(.01*sr))].mean(1)); x=x[max(0,a-int(.004*sr)):][:int(8*sr)]
    # slowed down to the key, and to equal temperament
    fr=Fraction(sr/SR*2**(-SHIFT/12)).limit_denominator(3000); x=resample_poly(x,fr.denominator,fr.numerator,axis=0)
    f0=440*2**((midi-69)/12); c=cents_off(x.mean(1),f0)
    fr=Fraction(2**(c/1200)).limit_denominator(3000); x=resample_poly(x,fr.numerator,fr.denominator,axis=0)
    M,S=x.mean(1),(x[:,0]-x[:,1])/2; x=np.stack([M+.55*S,M-.55*S],1)        # close, not wide; safe in mono
    x=bw('high',x,max(30,f0*.6),2); t=(np.arange(len(x))/SR)[:,None]
    # the felt: a steady roll-off, deeper still while the hammer is on the string
    f=(700+1.15*f0)/DARK
    y=bw('low',bw('low',x,f*1.5),f*3.2,2); front=bw('low',y,f*.8); k=np.exp(-(t/.09)**2); y=front*k+y*(1-k)
    y*=10**(-(3.5*np.exp(-t/.05))/20)                                        # the blow stands out less
    # a gentle hand towards one decay across the keys
    e=10*np.log10(gaussian_filter1d(y.mean(1)**2,.06*SR,mode='nearest')+1e-12); T=t[:,0]; at=e[int(.09*SR)]
    goal=at-np.interp(midi,[36,60,84],[7,13,21])*(1-np.exp(-T/.6))/(1-np.exp(-1/.6))-np.interp(midi,[36,60,84],[4,5,8])*T
    g=np.clip((goal-e)*.6,-5,5)*np.clip((T-.08)/.3,0,1); y*=10**(gaussian_filter1d(g,.12*SR,mode='nearest')/20)[:,None]
    r=.016 if midi<60 else .012 if midi<78 else .008; y*=np.where(t<r,.5-.5*np.cos(np.pi*np.clip(t/r,0,1)),1)
    L=min(len(y),int(SR*(6 if midi<60 else 5))); y=y[:L]; n=int(.4*L); y[-n:]*=np.cos(np.linspace(0,np.pi/2,n))[:,None]**2
    lv=db(aw(y.mean(1))[:int(.8*SR)]); tilt=-max(0,midi-74)*.2-max(0,52-midi)*.12; y*=10**((-28+tilt-lv)/20)
    os.makedirs(OUT,exist_ok=True); sf.write(f'{OUT}/{midi}.wav',y,SR,subtype='FLOAT')
    m=y.mean(1); P=np.abs(np.fft.rfft(m[:SR]))**2; F=np.fft.rfftfreq(SR,1/SR); part=[10*np.log10(P[(F>k*f0*.97)&(F<k*f0*1.04)].max()+1e-12) for k in range(1,9)]
    q=lambda s:round(db(m[int(s*SR):int((s+.1)*SR)])-db(m[int(.02*SR):int(.12*SR)])) if int((s+.1)*SR)<len(m) else None
    return f'{midi} from {name(src)} floor {floor:.0f} cents {c:.1f} len {L/SR:.1f} decay {[q(s) for s in(.25,.5,1,2,3)]} peak {abs(y).max():.2f} partials {[round(p-max(part)) for p in part]}'
if __name__=='__main__':
    with Pool(4) as p:
        for l in p.map(job,KEYS,chunksize=1): print(l)
