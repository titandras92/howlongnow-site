"""Deepens the shading already in the raised border so it reads on dark as well as light."""

import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter
cut=Image.open('logo-cut-flat.png').convert('RGBA');a=np.asarray(cut).astype(float);N=a.shape[0]
S=4
al=np.asarray(cut.getchannel('A').resize((N*S,N*S),3))>127
d=distance_transform_edt(np.pad(al,2))[2:-2,2:-2]/S
sm=gaussian_filter(d,2.5*S);gy,gx=np.gradient(sm);L=np.hypot(gx,gy)+1e-6
nx,ny=-gx/L,-gy/L               # outward direction
f=lambda im:np.asarray(Image.fromarray(im.astype('float32')).resize((N,N),Image.BOX)).astype(float)
d,nx,ny=f(d),f(nx),f(ny)
face=nx*.62+ny*.78              # +1 = bottom right (shade), -1 = top left (lit)
def make(shade,width,rim,hi):
    sh=np.clip(face*.5+.42,0,1)**1.2
    band=np.exp(-(np.maximum(d-1.2,0)/width)**2)   # soft slope inside the edge
    k=shade*sh*band
    tint=np.array([.67,.57,.47])                    # the artwork's own warm shadow colour
    o=a[...,:3]*(1-k[...,None]*(1-tint))
    r=rim*sh*np.exp(-((d-.9)/.9)**2)                # thin catch light on the very edge
    o=o*(1-r[...,None])+np.array([250,236,216])*r[...,None]
    lit=np.clip(-face*.6+.3,0,1)
    h=hi*lit*np.exp(-((d-3)/2.6)**2);o=o*(1-h[...,None])+np.array([255,252,246])*h[...,None]
    s=.16*lit*np.exp(-((d-10)/3.5)**2)*(shade>0);o=o*(1-s[...,None]*(1-tint))   # where the slope meets the face
    return Image.fromarray(np.dstack([np.clip(o,0,255),a[...,3]]).round().astype('uint8'),'RGBA')
make(.95,11.5,.7,.85).save('logo-cut.png')
