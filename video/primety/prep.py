"""Cut pauses, clean the voice, export frames + foreground mattes. Usage: prep.py <in.mp4> <words.json> <rvm.onnx> <work dir>"""
import sys,json,subprocess as sp,numpy as np,soundfile as sf,cv2,os,time
import onnxruntime as ort
from concurrent.futures import ThreadPoolExecutor
src,words,model,work=sys.argv[1:5]; here=os.path.abspath(os.environ.get('REEL') or os.path.dirname(__file__)); pub=here+'/public'
FPS=30
a,sr=sf.read(f'{work}/a.wav'); h=sr//100
e=20*np.log10(np.sqrt(np.mean(a[:len(a)//h*h].reshape(-1,h)**2,1))+1e-6)
s=np.convolve(e,np.ones(3)/3,'same')>-49
d=np.flatnonzero(np.diff(np.r_[0,s.astype(int),0])); seg=[[x/100,y/100] for x,y in zip(d[::2],d[1::2]) if y-x>=5]
m=[]
for x,y in seg:
    x-=.08;y+=.15
    if m and x-m[-1][1]<.10: m[-1][1]=y
    else: m.append([max(0,x),y])
m[-1][1]+=float(os.environ.get('TAIL',0))   # a quiet last word falls under the threshold
m=[[round(x*FPS),round(y*FPS)] for x,y in m if y-x>.3]
n=sum(y-x for x,y in m); print(len(m),'segments',n/FPS,'s'); print([(round(x/FPS,2),round(y/FPS,2)) for x,y in m])
def mp(t):
    o=0
    for x,y in m:
        x/=FPS;y/=FPS
        if t<x:return o
        if t<=y:return o+t-x
        o+=y-x
    return o
W=json.load(open(words)); out=[[round(mp(w[0]),3),w[2]] for w in W]
lost=[w[2] for w in W if not any(x/FPS-.25<=w[0]<=y/FPS for x,y in m)]; print('words outside kept parts:',lost)
cuts=np.cumsum([0]+[y-x for x,y in m]).tolist()
json.dump({'n':n,'cuts':cuts[:-1],'words':out,'src':m},open(here+'/timeline.json','w'),ensure_ascii=False)
# voice
sp.run(['ffmpeg','-v','error','-y','-i',src,'-vn','-ac','1','-ar','48000',f'{work}/a48.wav'],check=True)
v,_=sf.read(f'{work}/a48.wav'); v=np.r_[v,np.zeros(48000)]; parts=[]
for x,y in m:
    p=v[x*1600:y*1600].copy(); k=480; p[:k]*=np.linspace(0,1,k); p[-k:]*=np.linspace(1,0,k); parts.append(p)
sf.write(f'{work}/cut.wav',np.concatenate(parts),48000)
sp.run(['ffmpeg','-v','error','-y','-i',f'{work}/cut.wav','-af','highpass=f=75,afftdn=nr=10:nf=-45,acompressor=threshold=-24dB:ratio=3:attack=8:release=120:makeup=4,loudnorm=I=-14:TP=-1.5:LRA=7','-ar','48000',pub+'/voice.wav'],check=True)
if len(sys.argv)>5: sys.exit()
o=ort.SessionOptions();o.intra_op_num_threads=os.cpu_count()
S=ort.InferenceSession(model,o); r=[np.zeros((1,1,1,1),np.float32)]*4; ds=np.array([.375],np.float32)
g=sp.Popen(['ffmpeg','-v','error','-i',src,'-vf','fps=30','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=sp.PIPE)
keep=[i for x,y in m for i in range(x,y)]; ks=set(keep); i=j=0; t=time.time(); ex=ThreadPoolExecutor(3)
def save(j,f,al):
    cv2.imwrite(f'{pub}/b/{j:04d}.jpg',f,[1,94]); cv2.imwrite(f'{pub}/f/{j:04d}.webp',np.dstack([f,al]),[cv2.IMWRITE_WEBP_QUALITY,92])
while j<n:
    b=g.stdout.read(720*1280*3)
    if len(b)<720*1280*3:break
    if i in ks:
        f=np.frombuffer(b,np.uint8).reshape(1280,720,3)
        x=(f[...,::-1].astype(np.float32)/255).transpose(2,0,1)[None]
        q=S.run(None,{'src':x,'r1i':r[0],'r2i':r[1],'r3i':r[2],'r4i':r[3],'downsample_ratio':ds}); r=q[2:]
        ex.submit(save,j,f,(q[1][0,0]*255).astype(np.uint8)); j+=1
        if j%100==0: print(j,n,round(time.time()-t),flush=True)
    i+=1
ex.shutdown(); print('done',j)
