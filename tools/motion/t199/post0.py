import numpy as np,OpenEXR
from PIL import Image
def rd(fn):
    with OpenEXR.File(fn) as f:
        ch=f.channels();k=[c for c in ch if ch[c].pixels.ndim==3][0] if any(ch[c].pixels.ndim==3 for c in ch) else None
        if k:return ch[k].pixels[...,:3].astype(np.float32)
        return np.stack([ch[c].pixels for c in 'RGB'],-1).astype(np.float32)
def tone(x,ev=0.):
    """film curve per luminance, keeps the blue a blue"""
    x=np.maximum(x,0)*2**ev
    m=x.max(-1,keepdims=True)+1e-6
    f=lambda v:np.where(v<.55,v,.55+.45*(1-np.exp(-(v-.55)/.45)))      # shoulder on the brightest channel
    y=x*(f(m)/m); over=np.clip((m-1.0)/4.0,0,1)*.45; y=y*(1-over)+over*f(m)
    return np.clip(np.where(y<=.0031308,12.92*y,1.055*np.maximum(y,1e-9)**(1/2.4)-.055),0,1)
def save(x,fn,ev=0.):Image.fromarray((tone(x,ev)*255+.5).astype(np.uint8)).save(fn)
