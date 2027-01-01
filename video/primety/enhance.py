"""Cleaner frames from a compressed phone file, no generated detail. Usage: enhance.py <in.mp4> ; needs mattes from prep.py in public/f"""
import sys,json,os,subprocess as sp,numpy as np,cv2
from concurrent.futures import ThreadPoolExecutor
h=os.path.abspath(os.environ.get('REEL') or os.path.dirname(__file__));P=h+'/public';m=json.load(open(h+'/timeline.json'))['src']
pos={};j=0
for x,y in m:
    for i in range(x,y): pos[i]=j;j+=1
os.makedirs(P+'/a',exist_ok=True);os.makedirs(P+'/g',exist_ok=True)
vf='deblock=filter=strong:block=8:alpha=0.14:beta=0.09:gamma=0.07:delta=0.07,hqdn3d=1.5:2.5:4:5,fps=30,scale=1080:1920:flags=lanczos+accurate_rnd,deband=1thr=0.016:2thr=0.016:3thr=0.016:range=22:blur=1,unsharp=7:7:0.55:3:3:0,cas=0.35'
g=sp.Popen(['ffmpeg','-v','error','-i',sys.argv[1],'-vf',vf,'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=sp.PIPE)
def save(j,f):
    s=f'{P}/f/{j:04d}.webp'; al=cv2.imread(s,-1)
    al=cv2.resize(al[...,3],(1080,1920),interpolation=cv2.INTER_CUBIC) if al.shape[0]!=1920 else al[...,3]
    al=np.clip((al.astype(np.float32)-20)*255/215,0,255).astype(np.uint8)   # tighter hair edge
    cv2.imwrite(f'{P}/a/{j:04d}.jpg',f,[1,96]); cv2.imwrite(s+'.tmp.webp',np.dstack([f,al]),[cv2.IMWRITE_WEBP_QUALITY,95]); os.makedirs(P+'/g',exist_ok=True); os.replace(s+'.tmp.webp',f'{P}/g/{j:04d}.webp')
ex=ThreadPoolExecutor(3);fs=[];i=0;N=1080*1920*3
while True:
    b=g.stdout.read(N)
    if len(b)<N:break
    if i in pos:
        fs.append(ex.submit(save,pos[i],np.frombuffer(b,np.uint8).reshape(1920,1080,3)))
        if len(fs)>12: fs.pop(0).result()
        if pos[i]%200==0: print(pos[i],flush=True)
    i+=1
for q in fs:q.result()
print('done')
