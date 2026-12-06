import numpy as np
from PIL import Image
S=192; FR=32; os_ = __import__('os'); os_.makedirs('fruit',exist_ok=True)
def norm(v): return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def roty(p,a):
    c,s=np.cos(a),np.sin(a); x,y,z=p[...,0],p[...,1],p[...,2]
    return np.stack([c*x+s*z,y,-s*x+c*z],-1)
def rotx(p,a):
    c,s=np.cos(a),np.sin(a); x,y,z=p[...,0],p[...,1],p[...,2]
    return np.stack([x,c*y-s*z,s*y+c*z],-1)
def rotz(p,a):
    c,s=np.cos(a),np.sin(a); x,y,z=p[...,0],p[...,1],p[...,2]
    return np.stack([c*x-s*y,s*x+c*y,z],-1)
def L(p): return np.linalg.norm(p,axis=-1)
def ell(p,r): r=np.array(r); k0=L(p/r); k1=L(p/(r*r)); return k0*(k0-1)/np.maximum(k1,1e-9)
def noise3(p,f):
    q=p*f; return (np.sin(q[...,0]*1.7+np.sin(q[...,1]*2.3))*np.sin(q[...,1]*1.9+np.sin(q[...,2]*1.3))*np.sin(q[...,2]*2.1+np.sin(q[...,0]*1.1)))
# each fruit: sdf(p)->d, color(p,n)->rgb, extra normal bump(p)->scalar
def orange():
    sdf=lambda p: L(p)-0.86
    def col(p):
        c=np.array([1.0,.55,.08])*np.ones_like(p); top=np.clip((p[...,1]-0.78)*12,0,1)[...,None]
        return c*(1-top)+np.array([.35,.45,.12])*top
    bump=lambda p: noise3(p,26)*0.012
    return sdf,col,bump,0.35
def watermelon():
    sdf=lambda p: ell(p,(1.05,.78,.78))
    def col(p):
        ang=np.arctan2(p[...,2],p[...,1]); w=np.sin(ang*8+np.sin(p[...,0]*6)*0.6+noise3(p,5)*0.8)
        st=(w>0.15).astype(float)[...,None]
        dark=np.array([.07,.30,.10]); light=np.array([.38,.62,.25])
        return dark*st+light*(1-st)
    bump=lambda p: noise3(p,14)*0.004
    return sdf,col,bump,0.25
def mango():
    def sdf(p):
        q=p.copy(); q[...,0]=q[...,0]-0.16*q[...,1]**2; q[...,1]=q[...,1]*np.where(q[...,1]>0,1.0,0.92)
        return ell(q,(.66,.9,.6))
    def col(p):
        t=np.clip((p[...,1]+p[...,0]*0.6+0.9)/1.9,0,1)[...,None]
        g=np.array([.45,.70,.18]); y=np.array([1.0,.78,.15]); r=np.array([.95,.32,.15])
        return np.where(t<0.5,g*(1-t*2)+y*(t*2),y*(2-t*2)+r*(t*2-1))
    bump=lambda p: noise3(p,9)*0.003
    return sdf,col,bump,0.45
def strawberry():
    def sdf(p):
        f=0.42+0.58*np.clip((p[...,1]+0.95)/1.55,0,1)
        q=np.stack([p[...,0]/f,p[...,1],p[...,2]/f],-1)
        return (L(q)-0.82)*0.55
    def col(p):
        th=np.arctan2(p[...,2],p[...,0]); ph=p[...,1]
        gy=np.round(ph*7); gx=np.round((th*7+gy*0.5)%(2*np.pi*7/ (2*np.pi)) )
        a=(th*7/1.0+gy*0.5); da=np.abs(((a+0.5)%1)-0.5); db=np.abs(((ph*7+0.5)%1)-0.5)
        seed=((da<0.14)&(db<0.18)).astype(float)[...,None]
        red=np.array([.86,.06,.16]); s=np.array([1.0,.86,.4])
        c=red*(1-seed)+s*seed
        leaf=(p[...,1]>0.64+0.13*np.cos(th*7)).astype(float)[...,None]
        return c*(1-leaf)+np.array([.18,.55,.15])*leaf
    bump=lambda p: noise3(p,30)*0.006
    return sdf,col,bump,0.55
def dragon():
    def sdf(p):
        d=ell(p,(.68,.92,.68))
        th=np.arctan2(p[...,2],p[...,0]); sc=np.maximum(0,np.sin(th*7+p[...,1]*3))*np.maximum(0,np.sin(p[...,1]*7))
        return d-0.09*sc
    def col(p):
        th=np.arctan2(p[...,2],p[...,0]); sc=np.maximum(0,np.sin(th*7+p[...,1]*3))*np.maximum(0,np.sin(p[...,1]*7))
        tip=(sc>0.6).astype(float)[...,None]
        pink=np.array([.92,.12,.48]); g=np.array([.45,.72,.2])
        top=(p[...,1]>0.8).astype(float)[...,None]
        c=pink*(1-tip)+g*tip
        return c*(1-top)+g*top
    bump=lambda p: noise3(p,18)*0.003
    return sdf,col,bump,0.6
def banana():
    R=1.15; r0=0.27; amax=1.05
    def sdf(p):
        q=p+np.array([0,R-0.35,0])  # circle centered below
        ang=np.arctan2(q[...,0],q[...,1]); a=np.clip(ang,-amax,amax)
        cx=np.sin(a)*R; cy=np.cos(a)*R
        d=np.sqrt((q[...,0]-cx)**2+(q[...,1]-cy)**2+q[...,2]**2)
        taper=r0*(1-0.55*(np.abs(a)/amax)**2)
        return d-taper
    def col(p):
        q=p+np.array([0,R-0.35,0]); ang=np.arctan2(q[...,0],q[...,1])
        tip=(np.abs(ang)>amax-0.08).astype(float)[...,None]
        y=np.array([1.0,.84,.2]); b=np.array([.35,.22,.06])
        return y*(1-tip)+b*tip
    bump=lambda p: 0.0*p[...,0]
    return sdf,col,bump,0.5
FRUITS={'banana':banana,'orange':orange,'mango':mango,'strawberry':strawberry,'watermelon':watermelon,'dragon-fruit':dragon}
ys,xs=np.mgrid[0:S,0:S]
u=(xs+0.5)/S*2-1; v=1-(ys+0.5)/S*2
ro=np.stack([u*1.25,v*1.25,np.full_like(u,3.0)],-1)
rd=np.tile(np.array([0,0,-1.0]),(S,S,1))
lightd=norm(np.array([-0.55,0.75,0.6])); rim=norm(np.array([0.7,0.2,-0.6]))
def render(name,tilt):
    sdf,col,bump,spec=FRUITS[name]()
    frames=[]
    for f in range(FR):
        a=f/FR*2*np.pi
        def obj(p):
            q=rotx(p,-tilt); q=roty(q,a); return q
        def D(p):
            q=obj(p); return sdf(q)+bump(q)
        t=np.zeros((S,S)); hit=np.zeros((S,S),bool)
        for i in range(90):
            p=ro+rd*t[...,None]; d=D(p)
            hit|=d<1e-3; t=np.where(hit,t,t+np.maximum(d*0.8,1e-3))
        t=np.minimum(t,6); p=ro+rd*t[...,None]
        e=1e-3; n=np.stack([D(p+[e,0,0])-D(p-[e,0,0]),D(p+[0,e,0])-D(p-[0,e,0]),D(p+[0,0,e])-D(p-[0,0,e])],-1); n=norm(n)
        c=col(obj(p))
        dif=np.clip((n*lightd).sum(-1),0,1)[...,None]
        h=norm(lightd+np.array([0,0,1.0])); sp=np.clip((n*h).sum(-1),0,1)**40*spec
        rm=np.clip((n*rim).sum(-1),0,1)[...,None]**2*0.35
        fres=(1-np.clip(n[...,2],0,1))[...,None]**3*0.25
        img=c*(0.28+0.85*dif)+sp[...,None]+rm*np.array([1,.95,.9])+fres*c
        img=np.clip(img,0,1)
        alpha=(hit&(np.abs(D(p))<0.01)).astype(float)
        # soft edge by supersample-ish: blur alpha a bit
        A=Image.fromarray((alpha*255).astype('uint8')).resize((S//2,S//2),Image.LANCZOS)
        rgb=Image.fromarray((img*255).astype('uint8')).resize((S//2,S//2),Image.LANCZOS)
        rgb.putalpha(A); frames.append(rgb)
    frames[0].save(f'fruit/{name}.webp',save_all=True,append_images=frames[1:],duration=55,loop=0,quality=82,method=4,lossless=False)
    frames[FR//8].save(f'fruit/{name}.png')
for n,tl in [('banana',0.25),('orange',0.3),('mango',0.2),('strawberry',0.2),('watermelon',0.35),('dragon-fruit',0.15)]:
    render(n,tl); print(n)
