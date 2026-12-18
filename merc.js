/* 水銀背景：WebGL metaball + 攝影棚環境反射（玻璃風＋簡潔背景時顯示） */
(()=>{const c=document.getElementById('merc');if(!c)return;const gl=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl)return;
const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(s));return s};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 R;uniform float T;
float field(vec2 x,out vec2 g){float f=0.;g=vec2(0.);float asp=R.x/R.y;
 for(int i=0;i<8;i++){float fi=float(i);
  vec2 c=vec2((.5+.42*sin(T*(.07+fi*.017)+fi*1.7))*asp,.5+.44*cos(T*(.06+fi*.013)+fi*2.3));
  float r=.038+.045*fract(sin(fi*12.9898)*43758.5453);
  vec2 d=x-c;float q=dot(d,d)+1e-5;float v=r*r/q;f+=v;g+=-2.*v/q*d;}
 return f;}
vec3 env(vec3 r){float y=r.y,x=r.x;
 float sky=smoothstep(-.1,.85,y);
 float box=exp(-pow((y-.55)*5.,2.))*smoothstep(.9,.2,abs(x));
 float band=exp(-pow((y+.12)*10.,2.));
 float floor_=smoothstep(.0,-.8,y)*.18;
 float v=.04+sky*.55+box*1.1+band*.55+floor_;
 return vec3(v*.97,v*.98,v);}
void main(){vec2 uv=gl_FragCoord.xy/R.y;vec2 g;float f=field(uv,g);
 float a=smoothstep(.96,1.04,f);if(a<=0.){gl_FragColor=vec4(0.);return;}
 vec2 gh=g/(f*f);vec3 n=normalize(vec3(gh*.03,1.));
 vec3 rf=reflect(vec3(0.,0.,-1.),n);vec3 col=env(rf);
 float fres=pow(1.-max(n.z,0.),3.);col=mix(col,vec3(.02),fres*.55);
 col=clamp(col,0.,1.);gl_FragColor=vec4(col*a,a);}`));
gl.linkProgram(pr);gl.useProgram(pr);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
const uR=gl.getUniformLocation(pr,'R'),uT=gl.getUniformLocation(pr,'T');
const fit=()=>{const k=Math.min(devicePixelRatio||1,2)*.6;c.width=Math.round(innerWidth*k);c.height=Math.round(innerHeight*k);gl.viewport(0,0,c.width,c.height)};fit();addEventListener('resize',fit);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let t0=performance.now(),last=0;
const on=()=>document.body.classList.contains('glass')&&document.body.classList.contains('calm')&&!document.hidden;
(function loop(now){requestAnimationFrame(loop);if(!on()||now-last<33)return;last=now;
 gl.uniform2f(uR,c.width,c.height);gl.uniform1f(uT,(now-t0)/1000*(reduce?.15:1)+40);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)})(0);
})();
