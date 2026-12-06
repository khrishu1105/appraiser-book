# 產生 App 圖示：深海軍藍漸層底＋金色宋體「估」＋底部細金線（與經紀人「地」字咖啡色圖示區隔）
from PIL import Image, ImageDraw, ImageFont
import os
R=os.path.join(os.path.dirname(__file__),'..','icons')
FONT='/System/Library/Fonts/Supplemental/Songti.ttc'
TOP,BOT=(36,62,104),(17,33,64)
GOLD=(240,206,140)
def bg(n,rounded):
    im=Image.new('RGBA',(n,n),(0,0,0,0))
    g=Image.new('RGBA',(n,n))
    for y in range(n):
        t=y/(n-1); g.paste(tuple(int(TOP[i]+(BOT[i]-TOP[i])*t) for i in range(3))+(255,),(0,y,n,y+1))
    if rounded:
        m=Image.new('L',(n,n),0); ImageDraw.Draw(m).rounded_rectangle([0,0,n-1,n-1],radius=int(n*0.22),fill=255); im.paste(g,(0,0),m)
    else: im=g
    return im
def make(n,rounded=True,scale=0.62):
    im=bg(n,rounded); d=ImageDraw.Draw(im)
    for idx in (1,0,2,3):
        try: f=ImageFont.truetype(FONT,int(n*scale),index=idx); break
        except Exception: continue
    ch='估'; b=d.textbbox((0,0),ch,font=f); w,h=b[2]-b[0],b[3]-b[1]
    x=(n-w)/2-b[0]; y=(n-h)/2-b[1]-n*0.03
    d.text((x+n*0.008,y+n*0.012),ch,font=f,fill=(0,0,0,90))
    d.text((x,y),ch,font=f,fill=GOLD+(255,))
    lw=max(1,int(n*0.012)); yy=int(n*(0.5+scale*0.5-0.02)); half=int(n*scale*0.32)
    if n>=64: d.line([(n/2-half,yy),(n/2+half,yy)],fill=GOLD+(200,),width=lw)
    return im
make(512).save(f'{R}/icon-512.png'); make(192).save(f'{R}/icon-192.png')
make(512,False,0.48).save(f'{R}/icon-512-maskable.png'); make(192,False,0.48).save(f'{R}/icon-192-maskable.png')
make(180,False,0.6).convert('RGB').save(f'{R}/apple-touch-icon.png')
make(32,True,0.78).save(f'{R}/favicon-32.png')
print('ok')
