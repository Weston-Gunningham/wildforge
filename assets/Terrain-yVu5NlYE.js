import{$ as e,$t as t,A as n,Bt as r,Dt as i,Ft as a,M as o,N as s,Ot as c,Q as l,R as u,St as d,U as f,Ut as p,Wt as m,Y as h,Yt as g,_t as _,cn as v,dn as y,fn as b,gt as x,it as S,jt as C,mn as w,nt as T,pn as E,qt as ee,rt as D,tt as O,ut as k,wt as A,xt as j,zt as te}from"./index-NImESDjG.js";import{t as ne}from"./noiseTexture-DPpgT_sV.js";var M=8;function re(){let e=[],t=[];return{get size(){return e.length},push(n,r){e.push(n),t.push(r);let i=e.length-1;for(;i>0;){let n=i-1>>1;if(t[n]<=t[i])break;[e[n],e[i]]=[e[i],e[n]],[t[n],t[i]]=[t[i],t[n]],i=n}},pop(){let n=e[0],r=e.pop(),i=t.pop();if(e.length){e[0]=r,t[0]=i;let n=0,a=e.length;for(;;){let r=2*n+1,i=r+1,o=n;if(r<a&&t[r]<t[o]&&(o=r),i<a&&t[i]<t[o]&&(o=i),o===n)break;[e[o],e[n]]=[e[n],e[o]],[t[o],t[n]]=[t[n],t[o]],n=o}}return n}}}function ie(e){let t=e.half,n=Math.floor(e.size/M),r=new Float32Array(n*n);for(let i=0;i<n;i++)for(let a=0;a<n;a++){let o=-t+(a+.5)*M,s=-t+(i+.5)*M,c=e.getHeight(o,s),l=1;c<e.waterLevel+.2&&(l+=40);let u=e.getSlope(o,s);l+=u*u*60,c>60&&(l+=(c-60)*.15),e.inBounds(o,s,24)||(l+=50);let d=typeof e.forestDensity==`function`?e.forestDensity(o,s):0;l+=d*2.2,r[i*n+a]=l}return{cost:r,cells:n}}function ae(e,t,n,r,i,a){let{cost:o,cells:s}=t,c=e.half,l=e=>Math.max(0,Math.min(s-1,Math.floor((e+c)/M))),u=l(n),d=l(r),f=l(i),p=l(a),m=d*s+u,h=p*s+f,g=new Float32Array(s*s).fill(1/0),_=new Int32Array(s*s).fill(-1),v=new Uint8Array(s*s),y=re();g[m]=0,y.push(m,0);let b=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]],x=0;for(;y.size&&x++<s*s*4;){let e=y.pop();if(e===h)break;if(v[e])continue;v[e]=1;let t=e%s,n=e/s|0;for(let[r,i,a]of b){let c=t+r,l=n+i;if(c<0||l<0||c>=s||l>=s)continue;let u=l*s+c;if(v[u])continue;let d=a*.5*(o[e]+o[u]),m=g[e]+d;if(m<g[u]){g[u]=m,_[u]=e;let t=c-f,n=l-p;y.push(u,m+Math.hypot(t,n))}}}if(_[h]<0&&h!==m)return null;let S=[];for(let e=h;e>=0&&(S.push([-c+(e%s+.5)*M,-c+((e/s|0)+.5)*M]),e!==m);e=_[e]);return S.reverse(),S[0]=[n,r],S[S.length-1]=[i,a],S}function oe(e,t=3){let n=e;for(let e=0;e<t;e++){let e=[n[0]];for(let t=0;t<n.length-1;t++){let[r,i]=n[t],[a,o]=n[t+1];e.push([r*.75+a*.25,i*.75+o*.25],[r*.25+a*.75,i*.25+o*.75])}e.push(n[n.length-1]),n=e}return n}function se(e){let t=e.spawn,n=[];for(let r of e.ruins||[])n.push([t.x,t.z,r.x,r.z]);if(e.massif){let r=e.massif,i=t.x-r.x,a=t.z-r.z,o=Math.hypot(i,a)||1,s=r.r*.62;n.push([t.x,t.z,r.x+i/o*s,r.z+a/o*s])}e.pond&&n.push([t.x,t.z,e.pond.x+40,e.pond.z-40]);let r=e.ruins||[];return r.length>=4&&(n.push([r[2].x,r[2].z,r[3].x,r[3].z]),n.push([r[1].x,r[1].z,r[3].x,r[3].z])),n}function ce(e,t,n){let r=ie(e),i=[];for(let[t,n,a,o]of se(e)){let s=ae(e,r,t,n,a,o);s&&s.length>1&&i.push(oe(s,3))}let a=e.half,o=e.spawn||{x:0,z:0},s=(e,t)=>Math.sin(e*.071+t*.023)*.5+Math.sin(e*.017-t*.059+1.3)*.5;for(let e of i){let r=0;for(let i=0;i<e.length-1;i++){let[c,l]=e[i],[u,d]=e[i+1],f=Math.hypot(u-c,d-l),p=Math.max(1,Math.ceil(f/.7));for(let e=0;e<=p;e++){let i=e/p,m=c+(u-c)*i,h=l+(d-l)*i,g=r+f*i,_=Math.hypot(m-o.x,h-o.z),v=Math.min(1,Math.max(0,(_-7)/10));if(v<=0)continue;let y=(.95+.45*s(m,h)+.25*Math.sin(g*.13))*(.4+.6*v)+1.3,b=Math.round(m+a),x=Math.round(h+a),S=Math.ceil(y);for(let e=-S;e<=S;e++){let r=x+e;if(!(r<0||r>=n))for(let e=-S;e<=S;e++){let i=b+e;if(i<0||i>=n)continue;let o=Math.hypot(i-a-m,r-a-h);if(o>y)continue;let s=Math.min(1,(y-o)/1.3)*255*v,c=r*n+i;s>t[c]&&(t[c]=s)}}}r+=f}}return i}var N=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},le=class{constructor(e){this.world=e,this.N=e.samples,this.half=e.half,this.size=e.size,this.cell=e.cellSize||1}build(){let t=this.world,n=this.N,i=t.heights;this.heightTex=new f(i,n,n,p,e),this.heightTex.minFilter=c,this.heightTex.magFilter=c,this.heightTex.wrapS=this.heightTex.wrapT=u,this.heightTex.generateMipmaps=!1,this.heightTex.name=`terrain_height`,this.heightTex.needsUpdate=!0,this.pathMask=new Uint8Array(n*n);try{this.paths=ce(t,this.pathMask,n)}catch(e){console.warn(`[terrain] trail generation failed`,e),this.paths=[]}this.normalData=new Uint8Array(n*n*4),this._fillNormals(0,0,n-1,n-1),this.normalTex=new f(this.normalData,n,n,r,v),this.normalTex.minFilter=_,this.normalTex.magFilter=x,this.normalTex.generateMipmaps=!0,this.normalTex.wrapS=this.normalTex.wrapT=u,this.normalTex.name=`terrain_normal`,this.normalTex.needsUpdate=!0;let a=Math.floor(this.size/4)+1;this.M=a,this.maskData=new Uint8Array(a*a*4);for(let e=0;e<a;e++){let n=-this.half+e*4;for(let r=0;r<a;r++){let i=-this.half+r*4,o=(e*a+r)*4,s=typeof t.meadowMask==`function`?t.meadowMask(i,n):0,c=typeof t.forestDensity==`function`?t.forestDensity(i,n):.5,l=typeof t.waterSDF==`function`?t.waterSDF(i,n):99,u=typeof t.distanceToRuins==`function`?t.distanceToRuins(i,n).distance:999;this.maskData[o]=s*255,this.maskData[o+1]=c*255,this.maskData[o+2]=(1-N(0,14,l))*255,this.maskData[o+3]=(1-N(12,27,u))*255}}return this.maskTex=new f(this.maskData,a,a,r,v),this.maskTex.minFilter=x,this.maskTex.magFilter=x,this.maskTex.generateMipmaps=!1,this.maskTex.wrapS=this.maskTex.wrapT=u,this.maskTex.name=`terrain_mask`,this.maskTex.needsUpdate=!0,this._buildNodeBounds(),this}_fillNormals(e,t,n,r){let i=this.N,a=this.world.heights,o=this.pathMask,s=this.normalData,c=(e,t)=>a[Math.min(i-1,Math.max(0,t))*i+Math.min(i-1,Math.max(0,e))];for(let a=t;a<=r;a++)for(let t=e;t<=n;t++){let e=c(t-1,a),n=c(t+1,a),r=c(t,a-1),l=c(t,a+1),u=e-n,d=r-l,f=Math.hypot(u,2,d);u/=f,d/=f;let p=c(t,a),m=(e+n+r+l)*.25-p,h=(c(t-3,a)+c(t+3,a)+c(t,a-3)+c(t,a+3))*.25-p,g=Math.min(1,Math.max(0,.5+m*1.2+h*.35)),_=(a*i+t)*4;s[_]=Math.round((u*.5+.5)*255),s[_+1]=Math.round((d*.5+.5)*255),s[_+2]=o[a*i+t],s[_+3]=Math.round(g*255)}}_buildNodeBounds(){let e=this.N,t=this.world.heights,n=Math.round(this.size/64);this.leafSize=64,this.levels=Math.round(Math.log2(n));let r=[],i=n,a=new Float32Array(i*i),o=new Float32Array(i*i);for(let n=0;n<i;n++)for(let r=0;r<i;r++){let s=1/0,c=-1/0;for(let i=n*64;i<=(n+1)*64;i++){let n=Math.min(e-1,i)*e;for(let i=r*64;i<=(r+1)*64;i++){let r=t[n+Math.min(e-1,i)];r<s&&(s=r),r>c&&(c=r)}}a[n*i+r]=s,o[n*i+r]=c}for(r.push({n:i,mn:a,mx:o});i>1;){let e=i>>1,t=new Float32Array(e*e),n=new Float32Array(e*e);for(let r=0;r<e;r++)for(let s=0;s<e;s++){let c=[2*r*i+2*s,2*r*i+2*s+1,(2*r+1)*i+2*s,(2*r+1)*i+2*s+1];t[r*e+s]=Math.min(a[c[0]],a[c[1]],a[c[2]],a[c[3]]),n[r*e+s]=Math.max(o[c[0]],o[c[1]],o[c[2]],o[c[3]])}i=e,a=t,o=n,r.push({n:i,mn:a,mx:o})}this.nodeBounds=r}refresh(e,t,n,r){let i=this.N,a=Math.max(0,Math.floor(e+this.half)-4),o=Math.max(0,Math.floor(t+this.half)-4),s=Math.min(i-1,Math.ceil(n+this.half)+4),c=Math.min(i-1,Math.ceil(r+this.half)+4);this._fillNormals(a,o,s,c),this.heightTex.needsUpdate=!0,this.normalTex.needsUpdate=!0,this._buildNodeBounds()}pathAt(e,t){let n=this.N,r=Math.min(n-1.001,Math.max(0,e+this.half)),i=Math.min(n-1.001,Math.max(0,t+this.half)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=this.pathMask,u=l[o*n+a],d=l[o*n+a+1],f=l[(o+1)*n+a],p=l[(o+1)*n+a+1];return((u*(1-s)+d*s)*(1-c)+(f*(1-s)+p*s)*c)/255}maskAt(e,t,n){let r=this.M,i=Math.min(r-1.001,Math.max(0,(e+this.half)/4)),a=Math.min(r-1.001,Math.max(0,(t+this.half)/4)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=this.maskData,d=(e,t)=>u[(t*r+e)*4+n];return((d(o,s)*(1-c)+d(o+1,s)*c)*(1-l)+(d(o,s+1)*(1-c)+d(o+1,s+1)*c)*l)/255}dispose(){this.heightTex?.dispose(),this.normalTex?.dispose(),this.maskTex?.dispose()}},P=[`grass`,`forest`,`dirt`,`rock`,`sand`,`snow`],F=[3.5,4,3,6,3,6],I=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,ue=`

precision highp float;
varying vec2 vUv;
uniform sampler2D tNoise; // shared tileable noise (r billow, g cells, b fbm, a ridged), period 1 in uv
#define TAU 6.2831853

// Loop-free on purpose: these shaders must compile quickly on every backend (D3D's compiler is slow on unrolled loops).
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec4 hash42(vec2 p) {
  vec4 p4 = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099));
  p4 += dot(p4, p4.wzxy + 33.33);
  return fract((p4.xxyz + p4.yzzw) * p4.zywx);
}
// tileable multi-octave noise from the shared texture; k must be an integer
vec4 NT(vec2 uv, float k) { return texture2D(tNoise, uv * k); }
// periodic value noise with P cells (fine grain)
float vnoise(vec2 uv, float P) {
  vec2 p = uv * P;
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash12(mod(i, P));
  float b = hash12(mod(i + vec2(1.0, 0.0), P));
  float c = hash12(mod(i + vec2(0.0, 1.0), P));
  float d = hash12(mod(i + vec2(1.0, 1.0), P));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
// one randomly oriented stroke inside each of P×P cells → (distance in cell units, id)
vec2 stroke(vec2 uv, float P, float len, float seed) {
  vec2 p = uv * P;
  vec2 i = mod(floor(p), P);
  vec2 f = fract(p);
  vec4 h = hash42(i + seed);
  float ang = h.z * TAU;
  vec2 dir = vec2(cos(ang), sin(ang));
  vec2 c = 0.5 + (h.xy - 0.5) * (1.0 - 2.0 * len);
  vec2 rel = f - c;
  float t = clamp(dot(rel, dir), -len, len);
  return vec2(length(rel - dir * t), h.w);
}
// one round blob per cell (present when id < density) → (normalised distance, id)
vec2 blob(vec2 uv, float P, float rmax, float seed) {
  vec2 p = uv * P;
  vec2 i = mod(floor(p), P);
  vec2 f = fract(p);
  vec4 h = hash42(i + seed);
  float r = rmax * (0.55 + 0.45 * h.z);
  vec2 c = 0.5 + (h.xy - 0.5) * (1.0 - 2.0 * r);
  return vec2(length(f - c) / r, h.w);
}
float line(float d, float w) { return 1.0 - smoothstep(w * 0.5, w, d); }

#if LAYER == 0
void evalLayer(vec2 uv, out vec3 c, out float h, out float r, out float ao) {
  vec4 n1 = NT(uv, 1.0);
  vec4 n2 = NT(uv + 0.37, 2.0);
  float fine = vnoise(uv, 128.0);
  vec2 s1 = stroke(uv, 40.0, 0.34, 1.0);
  vec2 s2 = stroke(uv, 47.0, 0.36, 7.0);
  vec2 s3 = stroke(uv + 0.5 / 53.0, 53.0, 0.33, 13.0);
  float b1 = line(s1.x, 0.11), b2 = line(s2.x, 0.11), b3 = line(s3.x, 0.12);
  float blade = max(b1, max(b2, b3));
  float bid = b1 > 0.5 ? s1.y : (b2 > 0.5 ? s2.y : s3.y);
  h = clamp(0.3 * n2.g + 0.18 * fine + 0.5 * blade * (0.55 + 0.45 * bid), 0.0, 1.0);
  vec3 dark = vec3(0.035, 0.07, 0.014);
  vec3 mid = vec3(0.095, 0.165, 0.035);
  vec3 light = vec3(0.19, 0.27, 0.065);
  c = mix(dark, mid, smoothstep(0.1, 0.5, h));
  c = mix(c, light, smoothstep(0.5, 0.95, h) * 0.85);
  c *= mix(0.8, 1.14, n1.b);
  float dry = smoothstep(0.6, 0.85, NT(uv + 0.61, 1.0).r) * blade * step(0.6, bid);
  c = mix(c, vec3(0.32, 0.27, 0.11), dry * 0.75);
  vec2 cl = blob(uv, 23.0, 0.32, 4.0);
  float clover = step(cl.y, 0.25) * (1.0 - smoothstep(0.7, 1.0, cl.x));
  c = mix(c, vec3(0.06, 0.14, 0.035), clover * 0.65);
  r = mix(0.96, 0.8, h);
  ao = mix(0.5, 1.0, h);
}
#elif LAYER == 1
void evalLayer(vec2 uv, out vec3 c, out float h, out float r, out float ao) {
  vec4 n1 = NT(uv, 1.0);
  vec4 n2 = NT(uv + 0.29, 2.0);
  float base = n1.b * 0.6 + n2.b * 0.4;
  vec3 humus = mix(vec3(0.04, 0.028, 0.018), vec3(0.1, 0.068, 0.038), base);
  float moss = smoothstep(0.56, 0.76, NT(uv + 0.3, 1.0).r);
  vec2 lf = blob(uv, 13.0, 0.42, 2.0);
  vec2 lf2 = blob(uv + 0.5 / 21.0, 21.0, 0.4, 12.0);
  float leafA = step(lf.y, 0.2) * (1.0 - smoothstep(0.75, 1.0, lf.x));
  float leafB = step(lf2.y, 0.18) * (1.0 - smoothstep(0.75, 1.0, lf2.x));
  float leaf = max(leafA, leafB);
  vec3 leafCol = mix(vec3(0.27, 0.13, 0.045), vec3(0.4, 0.27, 0.1), fract((leafA > 0.5 ? lf.y : lf2.y) * 37.3));
  vec2 s1 = stroke(uv, 31.0, 0.24, 1.0);
  vec2 s2 = stroke(uv + 0.5 / 37.0, 37.0, 0.22, 5.0);
  vec2 s3 = stroke(uv, 43.0, 0.21, 9.0);
  vec2 s4 = stroke(uv + 0.25 / 29.0, 29.0, 0.25, 11.0);
  float n1l = line(s1.x, 0.085), n2l = line(s2.x, 0.09), n3l = line(s3.x, 0.1), n4l = line(s4.x, 0.08);
  vec2 tw = stroke(uv, 7.0, 0.42, 13.0);
  float twig = line(tw.x, 0.06) * step(0.8, tw.y);
  c = humus;
  c = mix(c, vec3(0.07, 0.11, 0.025) * mix(0.75, 1.25, base), moss * 0.9);
  c = mix(c, leafCol, leaf * (1.0 - moss));
  c = mix(c, mix(vec3(0.14, 0.085, 0.04), vec3(0.27, 0.18, 0.09), s3.y), n3l * (1.0 - moss * 0.7));
  c = mix(c, mix(vec3(0.17, 0.1, 0.045), vec3(0.3, 0.2, 0.1), s2.y), n2l * (1.0 - moss * 0.7));
  c = mix(c, mix(vec3(0.2, 0.11, 0.045), vec3(0.36, 0.24, 0.12), s4.y), n4l * (1.0 - moss * 0.6));
  c = mix(c, mix(vec3(0.22, 0.12, 0.05), vec3(0.38, 0.25, 0.12), s1.y), n1l * (1.0 - moss * 0.5));
  c = mix(c, vec3(0.16, 0.11, 0.07), twig);
  float needles = max(max(n1l, n2l), max(n3l, n4l));
  h = clamp(base * 0.3 + needles * 0.5 + twig * 0.7 + moss * 0.25 + leaf * 0.3, 0.0, 1.0);
  r = mix(0.9, 0.8, moss);
  ao = mix(0.45, 1.0, h);
}
#elif LAYER == 2
void evalLayer(vec2 uv, out vec3 c, out float h, out float r, out float ao) {
  vec4 n1 = NT(uv, 1.0);
  vec4 n2 = NT(uv + 0.7, 2.0);
  float base = n1.b * 0.65 + n2.b * 0.35;
  float fine = vnoise(uv, 96.0);
  c = mix(vec3(0.085, 0.058, 0.034), vec3(0.19, 0.135, 0.08), base);
  c *= mix(0.84, 1.1, fine);
  vec2 pa = blob(uv, 19.0, 0.38, 3.0);
  vec2 pq = blob(uv + 0.5 / 29.0, 29.0, 0.34, 17.0);
  bool useA = pa.x < pq.x;
  vec2 pb = useA ? pa : pq;
  float pebble = step(pb.y, useA ? 0.22 : 0.2) * (1.0 - smoothstep(0.8, 1.0, pb.x)) * smoothstep(0.3, 0.55, n1.r);
  vec3 pc = mix(vec3(0.15, 0.135, 0.12), vec3(0.32, 0.29, 0.25), fract(pb.y * 39.1));
  c = mix(c, pc, pebble);
  vec2 gr = blob(uv, 64.0, 0.3, 8.0);
  float grit = step(gr.y, 0.22) * (1.0 - smoothstep(0.6, 1.0, gr.x));
  c = mix(c, c * 1.35, grit * 0.6);
  float crack = (1.0 - smoothstep(0.0, 0.04, abs(n2.a - 0.5))) * smoothstep(0.4, 0.6, n1.g);
  c *= 1.0 - crack * 0.35 * (1.0 - pebble);
  float dome = sqrt(max(1.0 - pb.x * pb.x, 0.0));
  h = clamp(base * 0.45 + fine * 0.15 + pebble * dome * 0.55 + grit * 0.1 - crack * 0.15, 0.0, 1.0);
  r = mix(0.93, 0.66, pebble);
  ao = mix(0.55, 1.0, h);
}
#elif LAYER == 3
void evalLayer(vec2 uv, out vec3 c, out float h, out float r, out float ao) {
  vec4 n1 = NT(uv, 1.0);
  vec4 n2 = NT(uv + 0.21, 2.0);
  float big = n1.r * 0.6 + n1.b * 0.4;
  float med = n2.b;
  float strata = sin((uv.y + big * 0.18) * TAU * 6.0) * 0.5 + 0.5;
  float crack = 1.0 - smoothstep(0.0, 0.05, 1.0 - n1.a);
  float crack2 = 1.0 - smoothstep(0.0, 0.06, 1.0 - n2.a);
  float fine = vnoise(uv, 128.0);
  c = mix(vec3(0.17, 0.165, 0.155), vec3(0.4, 0.39, 0.37), big * 0.6 + med * 0.4);
  c = mix(c, c * vec3(1.07, 0.98, 0.88), strata * 0.35);
  c *= mix(0.9, 1.08, fine);
  float lich = smoothstep(0.62, 0.8, NT(uv + 0.55, 2.0).r);
  c = mix(c, vec3(0.27, 0.29, 0.13), lich * 0.55);
  vec2 lb = blob(uv, 19.0, 0.42, 6.0);
  float lich2 = step(lb.y, 0.2) * (1.0 - smoothstep(0.6, 1.0, lb.x));
  c = mix(c, vec3(0.45, 0.3, 0.12), lich2 * 0.35);
  c *= 1.0 - crack * 0.55 - crack2 * 0.25;
  h = clamp(big * 0.5 + med * 0.3 + strata * 0.1 + fine * 0.1 - crack * 0.4 - crack2 * 0.15, 0.0, 1.0);
  r = mix(0.74, 0.92, med) + lich * 0.05;
  ao = mix(0.4, 1.0, h) * (1.0 - crack * 0.35);
}
#elif LAYER == 4
void evalLayer(vec2 uv, out vec3 c, out float h, out float r, out float ao) {
  vec4 n1 = NT(uv, 1.0);
  float base = n1.b;
  float grain = vnoise(uv, 256.0);
  float ripple = sin((uv.x * 9.0 + uv.y * 2.0 + base * 0.7) * TAU) * 0.5 + 0.5;
  c = mix(vec3(0.33, 0.29, 0.21), vec3(0.53, 0.47, 0.35), base * 0.7 + grain * 0.3);
  vec2 g2 = blob(uv, 96.0, 0.3, 2.0);
  float dark = step(g2.y, 0.18) * (1.0 - smoothstep(0.6, 1.0, g2.x));
  c = mix(c, vec3(0.12, 0.1, 0.08), dark * 0.7);
  vec2 sh = blob(uv, 11.0, 0.14, 5.0);
  float shell = step(sh.y, 0.1) * (1.0 - smoothstep(0.7, 1.0, sh.x));
  c = mix(c, vec3(0.7, 0.66, 0.6), shell);
  h = clamp(base * 0.3 + ripple * 0.3 + grain * 0.2 + shell * 0.3, 0.0, 1.0);
  r = 0.93 - shell * 0.2;
  ao = mix(0.7, 1.0, h);
}
#else
void evalLayer(vec2 uv, out vec3 c, out float h, out float r, out float ao) {
  vec4 n1 = NT(uv, 1.0);
  float base = n1.b * 0.7 + n1.r * 0.3;
  float drift = sin((uv.x * 3.0 + uv.y * 5.0 + base * 0.8) * TAU) * 0.5 + 0.5;
  float sparkle = step(0.985, hash12(mod(floor(uv * 512.0), 512.0) + 0.5));
  c = mix(vec3(0.66, 0.71, 0.79), vec3(0.88, 0.9, 0.94), base * 0.7 + drift * 0.3);
  h = clamp(base * 0.75 + drift * 0.12, 0.0, 1.0);
  r = mix(0.5, 0.72, base) - sparkle * 0.35;
  ao = mix(0.82, 1.0, h);
}
#endif

layout(location = 0) out highp vec4 outAlbedo;
layout(location = 1) out highp vec4 outSurface;
void main() {
  vec3 c; float h, r, ao;
  evalLayer(vUv, c, h, r, ao);
  outAlbedo = vec4(clamp(c, 0.0, 1.0), clamp(h, 0.0, 1.0));
  outSurface = vec4(clamp(r, 0.03, 1.0), clamp(ao, 0.0, 1.0), 0.0, 1.0);
}
`,de=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tA;
uniform sampler2D tB;
uniform int uMode;
uniform float uStrength;
uniform int uSize;
float hAt(ivec2 p) { return texelFetch(tA, ivec2((p.x + uSize) % uSize, (p.y + uSize) % uSize), 0).a; }
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (uMode == 0) {
    gl_FragColor = texelFetch(tA, p, 0);
  } else {
    float e = 1.0 / float(uSize);
    float hl = hAt(p - ivec2(1, 0)), hr = hAt(p + ivec2(1, 0));
    float hd = hAt(p - ivec2(0, 1)), hu = hAt(p + ivec2(0, 1));
    vec3 n = normalize(vec3((hl - hr) * uStrength / (2.0 * e), (hd - hu) * uStrength / (2.0 * e), 1.0));
    vec4 sb = texelFetch(tB, p, 0);
    gl_FragColor = vec4(n.xy * 0.5 + 0.5, sb.x, sb.y);
  }
}
`,L=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform float uLod;
void main() {
  vec3 c = textureLod(tSrc, vUv, uLod).rgb;
  // pseudo height from luminance contrast (used for height blending)
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float lb = dot(textureLod(tSrc, vUv, uLod + 4.0).rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor = vec4(c, clamp(0.5 + (l - lb) * 3.0, 0.0, 1.0));
}
`,R=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tNormal;
uniform sampler2D tRough;
uniform float uHasNormal;
uniform float uHasRough;
uniform float uRough;
uniform float uLod;
void main() {
  vec2 n = uHasNormal > 0.5 ? textureLod(tNormal, vUv, uLod).rg : vec2(0.5);
  float r = uHasRough > 0.5 ? textureLod(tRough, vUv, uLod).r : uRough;
  gl_FragColor = vec4(n, r, 1.0);
}
`,z=[.55,.6,.75,1.3,.22,.16],B=[.9,.88,.9,.82,.92,.6];function V(e,t,n,{size:i=512,anisotropy:o=4}={}){let s=P.length,l=e=>{let t=new E(i,i,s,{type:v,format:r,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:_,magFilter:x,wrapS:m,wrapT:m});return t.texture.colorSpace=e?ee:``,t.texture.anisotropy=o,t},u=l(!0),f=l(!1);u.texture.name=`terrain_albedo_array`,f.texture.name=`terrain_detail_array`;let p=new C(-1,1,1,-1,0,1),h=new d(new a(2,2));h.frustumCulled=!1;let y=new w(i,i,{count:2,type:S,format:r,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:c,magFilter:c}),b=new g({vertexShader:I,fragmentShader:de,depthTest:!1,depthWrite:!1,uniforms:{tA:{value:y.textures[0]},tB:{value:y.textures[1]},uMode:{value:0},uStrength:{value:1},uSize:{value:i}}}),D=new g({vertexShader:I,fragmentShader:L,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uLod:{value:0}}}),O=new g({vertexShader:I,fragmentShader:R,depthTest:!1,depthWrite:!1,uniforms:{tNormal:{value:null},tRough:{value:null},uHasNormal:{value:0},uHasRough:{value:0},uRough:{value:.9},uLod:{value:0}}}),k=e.getRenderTarget(),A=e.autoClear;e.autoClear=!1;let j=0;for(let r=0;r<s;r++){let a=`terrain_${P[r]}`,o=t?.getTexture?.(`${a}_albedo`)??null;if(o&&o.image){j++;let n=o.image.width||i,s=Math.max(0,Math.log2(n/i));D.uniforms.tSrc.value=o,D.uniforms.uLod.value=s,h.material=D,e.setRenderTarget(u,r),e.render(h,p);let c=t.getTexture(`${a}_normal`),l=t.getTexture(`${a}_rough`),d=O.uniforms;d.tNormal.value=c,d.tRough.value=l,d.uHasNormal.value=+!!c,d.uHasRough.value=+!!l,d.uRough.value=B[r],d.uLod.value=s,h.material=O,e.setRenderTarget(f,r),e.render(h,p)}else{let t=new g({vertexShader:I,fragmentShader:ue,glslVersion:T,depthTest:!1,depthWrite:!1,defines:{LAYER:r},uniforms:{tNoise:{value:n}}});h.material=t,e.setRenderTarget(y),e.render(h,p),t.dispose(),h.material=b,b.uniforms.uMode.value=0,e.setRenderTarget(u,r),e.render(h,p),b.uniforms.uMode.value=1,b.uniforms.uStrength.value=z[r],e.setRenderTarget(f,r),e.render(h,p)}}return e.setRenderTarget(k),e.autoClear=A,b.dispose(),y.dispose(),D.dispose(),O.dispose(),h.geometry.dispose(),{albedo:u.texture,detail:f.texture,source:j===0?`procedural`:j===s?`assets`:`mixed`,dispose(){u.dispose(),f.dispose()}}}var H=`
uniform highp sampler2D tTerrH;
uniform sampler2D tTerrN;
uniform vec4 uTerrA;   // x: world half size, y: samples per side, z: LOD range factor (range = z * spacing), w: unused
uniform vec3 uLodCam;
varying vec3 vTerrWorld;
#ifdef WF_OUTER
varying vec3 vOuterN;
#endif

float wfTerrH(vec2 xz) {
  float last = uTerrA.y - 1.0;
  vec2 f = clamp(xz + uTerrA.x, 0.0, last);
  vec2 i = min(floor(f), vec2(last - 1.0));
  vec2 t = f - i;
  ivec2 ii = ivec2(i);
  float h00 = texelFetch(tTerrH, ii, 0).r;
  float h10 = texelFetch(tTerrH, ii + ivec2(1, 0), 0).r;
  float h01 = texelFetch(tTerrH, ii + ivec2(0, 1), 0).r;
  float h11 = texelFetch(tTerrH, ii + ivec2(1, 1), 0).r;
  return mix(mix(h00, h10, t.x), mix(h01, h11, t.x), t.y);
}
vec3 wfTerrNormal(vec2 xz) {
  vec2 uv = (xz + uTerrA.x + 0.5) / uTerrA.y;
  vec2 n = textureLod(tTerrN, uv, 0.0).rg * 2.0 - 1.0;
  return vec3(n.x, sqrt(max(1.0 - dot(n, n), 0.0)), n.y);
}
// world position + normal of this vertex (CDLOD geomorph + skirts)
void wfTerrainVertex(out vec3 wpos, out vec3 wn) {
#ifdef WF_OUTER
  wpos = (modelMatrix * vec4(position, 1.0)).xyz;
  wn = normalize(mat3(modelMatrix) * normal);
#else
#ifdef USE_INSTANCING
  mat4 wfNodeM = modelMatrix * instanceMatrix; // node origin + (size, spacing, size) scale per instance
#else
  mat4 wfNodeM = modelMatrix;
#endif
  vec2 xz = (wfNodeM * vec4(position.x, 0.0, position.z, 1.0)).xz;
  float spacing = length(wfNodeM[1].xyz);
  float h0 = wfTerrH(xz);
  float range = uTerrA.z * spacing;
  float dist = distance(uLodCam, vec3(xz.x, h0, xz.y));
  float morphK = clamp((dist - range * 0.72) / (range * 0.24), 0.0, 1.0);
  vec2 g = (xz + uTerrA.x) / spacing;
  vec2 fr = fract(g * 0.5 + 1e-4) * 2.0;
  fr = step(vec2(0.5), fr);
  xz -= fr * spacing * morphK;
  float h = (morphK > 0.0) ? wfTerrH(xz) : h0;
  if (position.y > 0.5) h -= spacing * 1.5 + 0.6;
  wpos = vec3(xz.x, h, xz.y);
  wn = wfTerrNormal(xz);
#endif
}
`,fe=`
uniform sampler2D tTerrN;
uniform sampler2D tTerrMask;
uniform sampler2D tTerrNoise;
uniform highp sampler2DArray tTerrAlb;
uniform highp sampler2DArray tTerrDet;
uniform vec4 uTerrA;
uniform vec4 uTerrB;    // x: visual snowline, y: water level, z: mask texels per side, w: mask metres per texel
uniform vec4 uTerrC;    // x: wetness (rain), y: time, z: detail distance, w: unused
varying vec3 vTerrWorld;
#ifdef WF_OUTER
varying vec3 vOuterN;
#endif

// Straight-line code only (no loops / dynamic indexing): keeps shader compilation fast on every backend.
vec2 wfOffA, wfOffB;
float wfF;
vec3 wfDP, wfDQ;
float wfDetailK;

// planar (XZ) sample of one layer with anti-tiling: two virtual tile offsets blended by content
void wfPlanar(float layer, float sc, vec2 xz, out vec4 sA, out vec4 sD, out vec3 pert) {
  vec2 uv = xz * sc;
  vec2 dx = wfDP.xz * sc, dy = wfDQ.xz * sc;
  vec4 a = textureGrad(tTerrAlb, vec3(uv + wfOffA, layer), dx, dy);
  vec4 b = textureGrad(tTerrAlb, vec3(uv + wfOffB, layer), dx, dy);
  float k = smoothstep(0.2, 0.8, wfF - 0.1 * dot(a.rgb - b.rgb, vec3(1.0)));
  sA = mix(a, b, k);
  sD = vec4(0.5, 0.5, 0.9, 1.0);
  pert = vec3(0.0);
  if (wfDetailK > 0.0) {
    vec4 da = textureGrad(tTerrDet, vec3(uv + wfOffA, layer), dx, dy);
    vec4 db = textureGrad(tTerrDet, vec3(uv + wfOffB, layer), dx, dy);
    sD = mix(da, db, k);
    vec2 t = sD.xy * 2.0 - 1.0;
    pert = vec3(t.x, 0.0, t.y);
  }
}

// triplanar sample (rock)
void wfTriplanar(float layer, float sc, vec3 p, vec3 bw, out vec4 sA, out vec4 sD, out vec3 pert) {
  vec3 q = p * sc;
  vec3 dqx = wfDP * sc, dqy = wfDQ * sc;
  vec4 ax = textureGrad(tTerrAlb, vec3(q.zy, layer), dqx.zy, dqy.zy);
  vec4 ay = textureGrad(tTerrAlb, vec3(q.xz, layer), dqx.xz, dqy.xz);
  vec4 az = textureGrad(tTerrAlb, vec3(q.xy, layer), dqx.xy, dqy.xy);
  sA = ax * bw.x + ay * bw.y + az * bw.z;
  sD = vec4(0.5, 0.5, 0.85, 1.0);
  pert = vec3(0.0);
  if (wfDetailK > 0.0) {
    vec4 dx4 = textureGrad(tTerrDet, vec3(q.zy, layer), dqx.zy, dqy.zy);
    vec4 dy4 = textureGrad(tTerrDet, vec3(q.xz, layer), dqx.xz, dqy.xz);
    vec4 dz4 = textureGrad(tTerrDet, vec3(q.xy, layer), dqx.xy, dqy.xy);
    sD = dx4 * bw.x + dy4 * bw.y + dz4 * bw.z;
    vec2 tx = dx4.xy * 2.0 - 1.0, ty = dy4.xy * 2.0 - 1.0, tz = dz4.xy * 2.0 - 1.0;
    // detail normal as a world-space tilt (−∇h) along each projection plane
    pert = (vec3(0.0, tx.y, tx.x) * bw.x + vec3(ty.x, 0.0, ty.y) * bw.y + vec3(tz.x, tz.y, 0.0) * bw.z) * 1.1;
  }
}

// side (X / Z) projections of one layer, weights bw.x / bw.z renormalised: the steep-face half of a triplanar sample
void wfSides(float layer, float sc, vec3 p, vec3 bw, out vec4 sA, out vec4 sD, out vec3 pert) {
  vec3 q = p * sc;
  vec3 dqx = wfDP * sc, dqy = wfDQ * sc;
  vec2 w = vec2(bw.x, bw.z) / max(bw.x + bw.z, 1e-4);
  vec4 ax = textureGrad(tTerrAlb, vec3(q.zy, layer), dqx.zy, dqy.zy);
  vec4 az = textureGrad(tTerrAlb, vec3(q.xy, layer), dqx.xy, dqy.xy);
  sA = ax * w.x + az * w.y;
  sD = vec4(0.5, 0.5, 0.85, 1.0);
  pert = vec3(0.0);
  if (wfDetailK > 0.0) {
    vec4 dx4 = textureGrad(tTerrDet, vec3(q.zy, layer), dqx.zy, dqy.zy);
    vec4 dz4 = textureGrad(tTerrDet, vec3(q.xy, layer), dqx.xy, dqy.xy);
    sD = dx4 * w.x + dz4 * w.y;
    vec2 tx = dx4.xy * 2.0 - 1.0, tz = dz4.xy * 2.0 - 1.0;
    pert = vec3(0.0, tx.y, tx.x) * w.x + vec3(tz.x, tz.y, 0.0) * w.y;
  }
}

// world-space tilt from one layer's detail normals only (no albedo): top projection, + sides where steep
vec3 wfDetailTilt(float layer, float sc, vec3 p, vec3 bw) {
  vec3 q = p * sc;
  vec3 dqx = wfDP * sc, dqy = wfDQ * sc;
  vec2 ty = textureGrad(tTerrDet, vec3(q.xz, layer), dqx.xz, dqy.xz).xy * 2.0 - 1.0;
  vec3 t = vec3(ty.x, 0.0, ty.y) * bw.y;
  if (bw.y < 0.98) {
    vec2 tx = textureGrad(tTerrDet, vec3(q.zy, layer), dqx.zy, dqy.zy).xy * 2.0 - 1.0;
    vec2 tz = textureGrad(tTerrDet, vec3(q.xy, layer), dqx.xy, dqy.xy).xy * 2.0 - 1.0;
    t += vec3(0.0, tx.y, tx.x) * bw.x + vec3(tz.x, tz.y, 0.0) * bw.z;
  }
  return t;
}

// triplanar sample of the shared noise texture: a 3D fbm that also varies DOWN a cliff (the XZ macro noise only varies
// across it, so anything it drives streaks vertically on steep faces). Flat ground costs one fetch.
vec4 wfNoise3(vec3 p, vec3 bw, float sc) {
  vec3 q = p * sc;
  vec3 dqx = wfDP * sc, dqy = wfDQ * sc;
  vec4 n = textureGrad(tTerrNoise, q.xz, dqx.xz, dqy.xz);
  if (bw.y < 0.98) {
    vec4 nx = textureGrad(tTerrNoise, q.zy + 0.31, dqx.zy, dqy.zy);
    vec4 nz = textureGrad(tTerrNoise, q.xy + 0.67, dqx.xy, dqy.xy);
    n = n * bw.y + nx * bw.x + nz * bw.z;
  }
  return n;
}

// height-aware coverage: 'poke' layers show their high parts first, 'fill' layers settle into low parts first
float wfPoke(float a, float h, float hAcc) { return clamp((a - 0.5) * 3.0 + (h - hAcc) * 2.0 + 0.5, 0.0, 1.0); }
float wfFill(float a, float h, float hAcc) { return clamp((a - 0.5) * 3.0 + (0.5 - hAcc) * 1.6 + (h - 0.5) * 0.6 + 0.5, 0.0, 1.0); }

#define WF_ACCUM(C, SA, SD, PERT, AH)   wfAlb = mix(wfAlb, C, AH); wfPert = mix(wfPert, PERT, AH); wfRough = mix(wfRough, SD.b, AH);   wfAO = mix(wfAO, SD.a, AH); wfHAcc = mix(wfHAcc, SA.a, AH);
`,pe=`
  // ---------------------------------------------------------------- terrain splat
  vec3 wfP = vTerrWorld;
  vec2 wfXZ = wfP.xz;
  wfDP = dFdx(wfP);
  wfDQ = dFdy(wfP);
  float wfDist = length(wfP - cameraPosition);
#ifdef WF_OUTER
  vec3 wfN = normalize(vOuterN);
  float wfPath = 0.0;
  float wfCav = 0.5;
#else
  vec4 wfNT = texture2D(tTerrN, (wfXZ + uTerrA.x + 0.5) / uTerrA.y);
  vec3 wfN = vec3(wfNT.r * 2.0 - 1.0, 0.0, wfNT.g * 2.0 - 1.0);
  wfN.y = sqrt(max(1.0 - dot(wfN.xz, wfN.xz), 0.0));
  float wfPath = wfNT.b;
  float wfCav = wfNT.a;
#endif
  vec4 wfMask = texture2D(tTerrMask, ((wfXZ + uTerrA.x) / uTerrB.w + 0.5) / uTerrB.z);
  float wfMA = texture2D(tTerrNoise, wfXZ * (1.0 / 380.0)).r;
  float wfMB = texture2D(tTerrNoise, wfXZ * (1.0 / 97.0) + 0.37).b;
  float wfMC = texture2D(tTerrNoise, wfXZ * (1.0 / 23.0) + 0.71).g;
  float wfK = texture2D(tTerrNoise, wfXZ * (1.0 / 41.0) + 0.13).r * 8.0;
  float wfSlope = 1.0 - wfN.y;
  float wfH = wfP.y;
  float wfIA = floor(wfK);
  wfF = fract(wfK);
  wfOffA = sin(vec2(3.0, 7.0) * wfIA);
  wfOffB = sin(vec2(3.0, 7.0) * (wfIA + 1.0));
  wfDetailK = 1.0 - smoothstep(uTerrC.z * 0.45, uTerrC.z, wfDist);

  // coverage of each layer laid over the previous ones: grass → forest → dirt → sand → rock → snow
  float aForest = clamp(wfMask.g * 1.35 - 0.12 + (wfMB - 0.5) * 0.45, 0.0, 1.0) * (1.0 - wfMask.r * 0.9);
  float aDirt = max(wfPath, smoothstep(0.8, 0.93, wfMB + cav01(wfCav) * 0.12 - wfMask.r * 0.1) * 0.75);
  aDirt = max(aDirt, wfMask.a * smoothstep(0.3, 0.62, wfMC) * 0.9);
  aDirt = clamp(max(aDirt, smoothstep(0.25, 0.37, wfSlope + (wfMC - 0.5) * 0.1) * 0.85), 0.0, 1.0);
  // sand rule mirrored by groundTint.js wfGroundSand() (the grass blades thin out on it): keep both in sync
  float aSand = wfMask.b * smoothstep(3.0, 1.7, wfH + (wfMC - 0.5) * 0.9);
  aSand = clamp(max(aSand, smoothstep(0.1, -0.7, wfH - uTerrB.y)), 0.0, 1.0);
  float aRock = smoothstep(0.36, 0.47, wfSlope + (wfMB - 0.5) * 0.12);
  aRock = clamp(max(aRock, smoothstep(50.0, 68.0, wfH + (wfMA - 0.5) * 26.0) * smoothstep(0.08, 0.22, wfSlope + (wfMC - 0.5) * 0.12)), 0.0, 1.0);
  // snow: altitude band (+ macro noise), shed off steep faces. Decided per fragment on a ~4 m smoothed slope (mip 2 of
  // the 1 m normal texture, a quarter of the 1 m slope mixed back in) jittered by 3D noise, so its edge is a soft, ragged
  // line: following the 1 m slope alone it traced the grid cells / triangles of craggy summits as a saw-tooth, and the
  // XZ-only noise streaked it straight down the cliffs.
  float wfSnowH = wfH + (wfMA - 0.5) * 18.0 + (wfMC - 0.5) * 5.0;
  float aSnow = 0.0;
  vec4 wfSN = vec4(0.5);            // 3D noise (20 m tile) at this fragment; only evaluated where snow is possible
  vec3 wfBW = vec3(0.0, 1.0, 0.0);  // triplanar weights for the snow layer (set with wfSN)
  if (wfSnowH > uTerrB.x - 21.0) {
    wfBW = pow(abs(wfN), vec3(4.0));
    wfBW /= dot(wfBW, vec3(1.0));
    wfSN = wfNoise3(wfP, wfBW, 1.0 / 20.0);
#ifdef WF_OUTER
    float wfSlopeS = wfSlope;
#else
    vec2 wfNs = textureLod(tTerrN, (wfXZ + uTerrA.x + 0.5) / uTerrA.y, 2.0).rg * 2.0 - 1.0;
    float wfSlopeS = mix(1.0 - sqrt(max(1.0 - dot(wfNs, wfNs), 0.0)), wfSlope, 0.25);
#endif
    float sh = wfSnowH + (wfSN.b - 0.5) * 8.0;
    aSnow = smoothstep(uTerrB.x - 12.0, uTerrB.x + 5.0, sh);
    // higher up snow clings to steeper ledges and gullies (craggy peaks read snow-capped, dark rock bands where the
    // faces are steepest)
    float hi = smoothstep(uTerrB.x - 4.0, uTerrB.x + 14.0, sh);
    float sl = wfSlopeS + (wfSN.r - 0.5) * 0.3 + (wfSN.g - 0.5) * 0.12 + (wfMB - 0.5) * 0.1;
    aSnow = clamp(aSnow * (1.0 - smoothstep(0.36 + 0.2 * hi, 0.62 + 0.2 * hi, sl)), 0.0, 1.0);
  }
  // the topmost fully opaque layer hides everything below it → start there
  int wfStart = aSnow >= 0.999 ? 5 : (aRock >= 0.999 ? 4 : (aSand >= 0.999 ? 3 : (aDirt >= 0.999 ? 2 : (aForest >= 0.999 ? 1 : 0))));

  vec3 wfAlb = vec3(0.0);
  vec3 wfPert = vec3(0.0);
  float wfRough = 0.9;
  float wfAO = 1.0;
  float wfHAcc = 0.5;
  float wfSnowFinal = 0.0;
  float wfRockFinal = 0.0;
  vec4 sA, sD;
  vec3 pert;
  float ah;

  if (wfStart == 0) { // grass
    wfPlanar(0.0, 1.0 / ${F[0].toFixed(2)}, wfXZ, sA, sD, pert);
    vec3 c = sA.rgb;
    float dry = smoothstep(0.5, 0.78, wfMA) * (1.0 - wfMask.b) * 0.55 + smoothstep(40.0, 70.0, wfH) * 0.35;
    c = mix(c, c * vec3(1.32, 1.12, 0.55), clamp(dry, 0.0, 0.8));
    c = mix(c, c * vec3(0.85, 1.08, 0.9), wfMask.b * 0.6);
    WF_ACCUM(c, sA, sD, pert, 1.0)
  }
  if (wfStart <= 1 && aForest > 0.003) { // forest floor
    wfPlanar(1.0, 1.0 / ${F[1].toFixed(2)}, wfXZ, sA, sD, pert);
    vec3 c = sA.rgb * mix(1.05, 0.86, wfMask.g);
    ah = wfStart == 1 ? 1.0 : wfPoke(aForest, sA.a, wfHAcc);
    WF_ACCUM(c, sA, sD, pert, ah)
  }
  if (wfStart <= 2 && aDirt > 0.003) { // dirt / trails
    wfPlanar(2.0, 1.0 / ${F[2].toFixed(2)}, wfXZ, sA, sD, pert);
    ah = wfStart == 2 ? 1.0 : wfFill(aDirt, sA.a, wfHAcc);
    WF_ACCUM(sA.rgb, sA, sD, pert, ah)
  }
  if (wfStart <= 3 && aSand > 0.003) { // sand
    wfPlanar(4.0, 1.0 / ${F[4].toFixed(2)}, wfXZ, sA, sD, pert);
    ah = wfStart == 3 ? 1.0 : wfFill(aSand, sA.a, wfHAcc);
    WF_ACCUM(sA.rgb, sA, sD, pert, ah)
  }
  if (wfStart <= 4 && aRock > 0.003) { // rock (triplanar)
    vec3 bw = pow(abs(wfN), vec3(4.0));
    bw /= dot(bw, vec3(1.0));
    wfTriplanar(3.0, 1.0 / ${F[3].toFixed(2)}, wfP, bw, sA, sD, pert);
    vec3 c = sA.rgb * mix(vec3(0.92, 0.95, 1.0), vec3(1.08, 1.0, 0.9), wfMA);
    ah = wfStart == 4 ? 1.0 : wfPoke(aRock, sA.a, wfHAcc);
    WF_ACCUM(c, sA, sD, pert, ah)
    wfRockFinal = ah;
  }
  if (aSnow > 0.003) { // snow: anti-tiled top projection + side projections on steep faces (no streaks down a cliff)
    wfPlanar(5.0, 1.0 / ${F[5].toFixed(2)}, wfXZ, sA, sD, pert);
    if (wfBW.y < 0.98) {
      vec4 tA, tD;
      vec3 tP;
      wfSides(5.0, 1.0 / ${F[5].toFixed(2)}, wfP, wfBW, tA, tD, tP);
      float side = 1.0 - wfBW.y;
      sA = mix(sA, tA, side);
      sD = mix(sD, tD, side);
      pert = mix(pert, tP, side);
    }
    // wind-packed crust vs fresh powder and faint blue hollows (3D noise, so cliffs get it too)
    vec3 c = sA.rgb * mix(0.86, 1.04, wfSN.b);
    c = mix(c, c * vec3(0.86, 0.94, 1.07), smoothstep(0.55, 0.15, wfSN.g) * 0.7);
    // relief (fades with the other detail normals): broad drifts — a smooth 3D tilt field from the noise, laid into the
    // surface — so a big snow face shades in lumps instead of one flat white plane, plus the layer's own bumps
    vec3 drift = wfSN.rgb - 0.5;
    drift -= wfN * dot(drift, wfN);
    pert = pert * 1.8 + drift * 0.9;
    if (wfDist < 32.0) {
      // within ~30 m: a fine crust (the layer's normals at 4x frequency) and granular wind-crust shading from a fine 3D
      // noise (~0.4 m grains and finer) with blue-grey hollows — reads as snow even under flat frontal sun, where
      // normal detail alone vanishes
      float nearK = 1.0 - smoothstep(14.0, 32.0, wfDist);
      pert += wfDetailTilt(5.0, 4.0 / ${F[5].toFixed(2)}, wfP + 0.37, wfBW) * nearK * 1.3;
      vec4 fg = wfNoise3(wfP + 0.53, wfBW, 1.0 / 3.0);
      vec3 grain = fg.rgb - 0.5;
      grain -= wfN * dot(grain, wfN);
      pert += grain * nearK * 0.7;
      c *= mix(1.0, mix(0.8, 1.04, fg.b), nearK);
      c = mix(c, c * vec3(0.84, 0.92, 1.05), smoothstep(0.45, 0.1, fg.g) * 0.55 * nearK);
    }
    ah = wfStart == 5 ? 1.0 : wfFill(aSnow, sA.a, wfHAcc);
    WF_ACCUM(c, sA, sD, pert, ah)
    wfSnowFinal = ah;
    wfRockFinal *= 1.0 - ah;
  }

  // macro brightness variation (breaks up repetition at distance)
  wfAlb *= mix(0.84, 1.1, wfMA * 0.55 + wfMC * 0.45) * (1.0 - wfSnowFinal * 0.12) + wfSnowFinal * 0.12;

  // wet ground: rain soaks everything except snow; the shore line is always wet
  float wfShoreWet = smoothstep(0.45, -0.05, wfH - uTerrB.y);
  float wfWet = max(uTerrC.x * (1.0 - wfSnowFinal), wfShoreWet);
  wfAlb *= mix(1.0, 0.5, wfWet * (0.85 - wfRockFinal * 0.3));
  wfRough = mix(wfRough, 0.22 + wfRockFinal * 0.1, wfWet * 0.85);
  float wfFlat = smoothstep(0.985, 0.997, wfN.y);
  float wfPuddle = smoothstep(0.56, 0.64, wfMC * 0.55 + (wfCav - 0.5) * 1.4 + wfMB * 0.25 + wfPath * 0.15 + uTerrC.x * 0.35 - 0.25);
  // water pools on trails, bare dirt and the forest floor (in meadows it sinks between the grass blades)
  wfPuddle *= clamp(max(aDirt, wfPath) * 1.2 + aForest * 0.35, 0.0, 1.0);
  wfPuddle *= wfFlat * smoothstep(0.25, 0.7, uTerrC.x) * (1.0 - wfSnowFinal) * (1.0 - wfRockFinal) * step(uTerrB.y + 0.15, wfH);
  wfAlb = mix(wfAlb, wfAlb * 0.3, wfPuddle);
  wfRough = mix(wfRough, 0.04, wfPuddle);

  // final normal: macro (1 m) normal + detail perturbation near the camera
  vec3 wfNF = normalize(wfN + wfPert * wfDetailK * (1.0 - wfPuddle) * 0.55);
  // ambient occlusion: texture AO, terrain cavities, forest canopy
  float wfCavAO = clamp(1.0 - (wfCav - 0.5) * 1.3, 0.55, 1.0);
  wfAO = clamp(mix(1.0, wfAO, wfDetailK * 0.7 + 0.3) * wfCavAO * (1.0 - wfMask.g * 0.2 * (1.0 - wfSnowFinal)), 0.0, 1.0);
  diffuseColor.rgb = clamp(wfAlb, 0.0, 1.0);
`,me=`
float cav01(float c) { return clamp((c - 0.5) * 2.0, 0.0, 1.0); }
`;function he(e,t,n,r,i=r.snowline??112){return{tTerrH:{value:e.heightTex},tTerrN:{value:e.normalTex},tTerrMask:{value:e.maskTex},tTerrNoise:{value:n},tTerrAlb:{value:t.albedo},tTerrDet:{value:t.detail},uTerrA:{value:new b(e.half,e.N,128,0)},uTerrB:{value:new b(i,r.waterLevel??0,e.M,4)},uTerrC:{value:new b(0,0,90,0)},uLodCam:{value:new y}}}function ge(e,t){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${H}`).replace(`#include <beginnormal_vertex>`,`vec3 wfWorldPos; vec3 wfWorldN;\n  wfTerrainVertex(wfWorldPos, wfWorldN);\n  vTerrWorld = wfWorldPos;\n${t?`  vOuterN = wfWorldN;
`:``}  vec3 objectNormal = wfWorldN;`).replace(`#include <defaultnormal_vertex>`,`vec3 transformedNormal = normalize( mat3( viewMatrix ) * objectNormal );`).replace(`#include <begin_vertex>`,`vec3 transformed = wfWorldPos;`).replace(`#include <project_vertex>`,`vec4 mvPosition = viewMatrix * vec4( transformed, 1.0 );
  gl_Position = projectionMatrix * mvPosition;`).replace(`#include <worldpos_vertex>`,`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
  vec4 worldPosition = vec4( transformed, 1.0 );
#endif`)}function _e(e){e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${fe}\n${me}`).replace(`#include <map_fragment>`,pe).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp( wfRough, 0.03, 1.0 );`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = 0.0;`).replace(`#include <normal_fragment_begin>`,`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
  vec3 normal = normalize( ( viewMatrix * vec4( wfNF, 0.0 ) ).xyz );
  vec3 nonPerturbedNormal = normal;`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= wfAO;
  {
    float wfNV = saturate( dot( geometryNormal, geometryViewDir ) );
    reflectedLight.indirectSpecular *= saturate( pow( wfNV + wfAO, exp2( - 16.0 * material.roughness - 1.0 ) ) - 1.0 + wfAO );
  }`)}function U(e,t=!1){let n=new i({color:0xffffff,roughness:1,metalness:0});return n.name=t?`TerrainOuter`:`Terrain`,t&&(n.defines={WF_OUTER:1}),n.onBeforeCompile=n=>{Object.assign(n.uniforms,e),ge(n,t),_e(n)},n.customProgramCacheKey=()=>t?`wf-terrain-outer-v1`:`wf-terrain-v1`,n}function ve(e){let t=new A({depthPacking:te});return t.name=`TerrainDepth`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${H}`).replace(`#include <begin_vertex>`,`vec3 wfWorldPos; vec3 wfWorldN;
  wfTerrainVertex(wfWorldPos, wfWorldN);
  vTerrWorld = wfWorldPos;
  vec3 transformed = wfWorldPos;`).replace(`#include <project_vertex>`,`vec4 mvPosition = viewMatrix * vec4( transformed, 1.0 );
  gl_Position = projectionMatrix * mvPosition;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTerrWorld;`)},t.customProgramCacheKey=()=>`wf-terrain-depth-v1`,t}function W(e){let t=(e+1)*(e+1),n=4*(e+1),r=new Float32Array((t+n)*3),i=new Float32Array((t+n)*3),a=0;for(let t=0;t<=e;t++)for(let n=0;n<=e;n++)r[a*3]=n/e,r[a*3+1]=0,r[a*3+2]=t/e,i[a*3+1]=1,a++;let c=[],l=(t,n)=>n*(e+1)+t;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let e=l(n,t),r=l(n+1,t),i=l(n,t+1),a=l(n+1,t+1);c.push(e,i,r,r,i,a)}let u=[];for(let t=0;t<=e;t++)u.push([t,0]);for(let t=1;t<=e;t++)u.push([e,t]);for(let t=e-1;t>=0;t--)u.push([t,e]);for(let t=e-1;t>=1;t--)u.push([0,t]);let d=a;for(let[t,n]of u)r[a*3]=t/e,r[a*3+1]=1,r[a*3+2]=n/e,i[a*3+1]=1,a++;let f=u.length;for(let e=0;e<f;e++){let t=(e+1)%f,n=l(u[e][0],u[e][1]),r=l(u[t][0],u[t][1]),i=d+e,a=d+t;c.push(n,i,r,r,i,a),c.push(n,r,i,r,a,i)}let p=new s;return p.setAttribute(`position`,new o(r.subarray(0,a*3),3)),p.setAttribute(`normal`,new o(i.subarray(0,a*3),3)),p.setIndex(c),p}var G=320,K=new j,q=new n,J=class{constructor(e,r,i,a,o,s){let c=new k(e,r,G);c.instanceMatrix.setUsage(h),c.count=0,c.name=o,c.customDepthMaterial=i,c.castShadow=a,c.receiveShadow=!a,c.matrixAutoUpdate=!1,c.raycast=()=>{},c.userData.terrain=!0,c.boundingSphere=new t(new y,1),c.boundingBox=new n,this.mesh=c,this.shadowOnly=a,this.tris=s,this.items=[],this.sorted=[],this.n=0,this.drawn=0,a&&(c.onBeforeShadow=(e,t,n,r)=>{if(!r.isOrthographicCamera||r.view?.enabled){c.count=this.drawn;return}let i=r.matrixWorldInverse.elements,a=r.matrixWorld.elements,o=r.zoom||1,s=(r.right+r.left)*.5,l=(r.right-r.left)/(2*o),u=(r.top+r.bottom)*.5,d=(r.top-r.bottom)/(2*o),f=-(r.near+r.far)*.5,p=(r.far-r.near)*.5,m=a[12]+a[0]*s+a[4]*u+a[8]*f,h=a[13]+a[1]*s+a[5]*u+a[9]*f,g=a[14]+a[2]*s+a[6]*u+a[10]*f,_=Math.abs(a[0])*l+Math.abs(a[4])*d+Math.abs(a[8])*p,v=Math.abs(a[1])*l+Math.abs(a[5])*d+Math.abs(a[9])*p,y=Math.abs(a[2])*l+Math.abs(a[6])*d+Math.abs(a[10])*p,b=-1;for(let e=0;e<this.drawn;e++){let t=this.sorted[e],n=t.size*.5,a=(t.hi-t.lo)*.5,o=n,c=t.x0+n,f=t.lo+a,p=t.z0+o;if(Math.abs(c-m)>n+_||Math.abs(f-h)>a+v||Math.abs(p-g)>o+y)continue;let x=i[0]*c+i[4]*f+i[8]*p+i[12],S=i[1]*c+i[5]*f+i[9]*p+i[13],C=i[2]*c+i[6]*f+i[10]*p+i[14],w=Math.abs(i[0])*n+Math.abs(i[4])*a+Math.abs(i[8])*o,T=Math.abs(i[1])*n+Math.abs(i[5])*a+Math.abs(i[9])*o,E=Math.abs(i[2])*n+Math.abs(i[6])*a+Math.abs(i[10])*o;Math.abs(x-s)>l+w||Math.abs(S-u)>d+T||C-E>-r.near||C+E<-r.far||(b=e)}c.count=b+1},c.onAfterShadow=()=>{c.count=0})}begin(){this.n=0}push(e,t,n,r,i,a,o){let s=this.items[this.n];s||=this.items[this.n]={x0:0,z0:0,size:0,spacing:0,lo:0,hi:0,d:0},s.x0=e,s.z0=t,s.size=n,s.spacing=r,s.lo=i,s.hi=a,s.d=o,this.n++}commit(){let e=this.mesh,t=this.items.slice(0,this.n).sort((e,t)=>e.d-t.d);this.sorted=t;let n=Math.min(t.length,G);q.makeEmpty();let r=K.elements;for(let i=0;i<n;i++){let n=t[i];K.identity(),r[0]=n.size,r[5]=n.spacing,r[10]=n.size,r[12]=n.x0,r[14]=n.z0,e.setMatrixAt(i,K),q.expandByPoint(Y.set(n.x0,n.lo,n.z0)),q.expandByPoint(Y.set(n.x0+n.size,n.hi,n.z0+n.size))}return e.count=this.shadowOnly?0:n,this.drawn=n,e.visible=n>0,n>0&&(e.instanceMatrix.needsUpdate=!0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,n*16),e.boundingBox.copy(q),q.getBoundingSphere(e.boundingSphere)),n}},Y=new y,ye=class{constructor(e,t,n,r){this.data=e,this.material=t,this.depthMaterial=n,this.parent=r,this.rangeFactor=2,this.shadowDist=100,this.shadowMaxSpacing=2,this.viewCulling=!0,this.fullGeo=W(64),this.quarterGeo=W(32);let i=8192,a=2048;this.batches={full:new J(this.fullGeo,t,n,!1,`TerrainNodes_full`,i),quarter:new J(this.quarterGeo,t,n,!1,`TerrainNodes_quarter`,a),fullShadow:new J(this.fullGeo,t,n,!0,`TerrainShadow_full`,i),quarterShadow:new J(this.quarterGeo,t,n,!0,`TerrainShadow_quarter`,a)};for(let e of Object.values(this.batches))r.add(e.mesh);this.used={full:0,quarter:0},this.selected=0,this.visible=0,this.casters=0,this.trianglesEstimate=0,this._cam=new y,this._sortP=new y,this._frustum=null}_place(e,t,n,r,i,a,o,s){this.selected++;let c=this.batches,l=a-(i*1.5+.6);if((!this._frustum||this._inView(t,n,r,l,o))&&(e===`full`?c.full:c.quarter).push(t,n,r,i,l,o,s),i<=this.shadowMaxSpacing&&s<=this.shadowDist){let s=this._sortP;(e===`full`?c.fullShadow:c.quarterShadow).push(t,n,r,i,l,o,this._boxDist(s.x,s.y,s.z,t,n,r,a,o))}}_inView(e,t,n,r,i){let a=this._frustum.planes,o=e+n,s=t+n;for(let n=0;n<6;n++){let c=a[n],l=c.normal;if(l.x*(l.x>0?o:e)+l.y*(l.y>0?i:r)+l.z*(l.z>0?s:t)+c.constant<-4)return!1}return!0}_boxDist(e,t,n,r,i,a,o,s){let c=Math.max(r-e,0,e-(r+a)),l=Math.max(i-n,0,n-(i+a)),u=Math.max(o-t,0,t-s);return Math.sqrt(c*c+u*u+l*l)}_range(e){return this.rangeFactor*this.data.leafSize*(1<<e)}_select(e,t,n){let r=this.data,i=r.nodeBounds[e],a=r.leafSize<<e,o=-r.half+t*a,s=-r.half+n*a,c=i.mn[n*i.n+t],l=i.mx[n*i.n+t],u=this._cam,d=this._boxDist(u.x,u.y,u.z,o,s,a,c,l);if(e<r.nodeBounds.length-1&&d>this._range(e))return!1;let f=a/64;if(e===0||d>this._range(e-1))return this._place(`full`,o,s,a,f,c,l,d),!0;let p=r.nodeBounds[e-1],m=a>>1;for(let r=0;r<2;r++)for(let i=0;i<2;i++){let a=t*2+i,c=n*2+r;if(!this._select(e-1,a,c)){let e=p.mn[c*p.n+a],t=p.mx[c*p.n+a],n=o+i*m,l=s+r*m;this._place(`quarter`,n,l,m,f,e,t,this._boxDist(u.x,u.y,u.z,n,l,m,e,t))}}return!0}update(e,t=null,n=null){if(this._cam.copy(e),this._sortP.copy(e),this._frustum=this.viewCulling?n:null,t){let e=Math.hypot(t.x,t.z);if(e>1e-4){let n=Math.max(this.shadowDist,0)*.14;this._sortP.x+=t.x/e*n,this._sortP.z+=t.z/e*n}}let r=this.batches;for(let e in r)r[e].begin();this.selected=0,this._select(this.data.nodeBounds.length-1,0,0);let i=r.full.commit(),a=r.quarter.commit();this.casters=r.fullShadow.commit()+r.quarterShadow.commit(),this.used.full=i,this.used.quarter=a,this.visible=i+a,this.trianglesEstimate=i*r.full.tris+a*r.quarter.tris,this._frustum=null}dispose(){for(let e of Object.values(this.batches))e.mesh.removeFromParent(),e.mesh.dispose();this.fullGeo.dispose(),this.quarterGeo.dispose()}};function be(e,{extent:t=1600,step:n=32}={}){let r=e.half,i=Math.round(t*2/n),a=i+1,o=e=>-t+e*n,c=(e,t)=>Math.abs(e)<r-.001&&Math.abs(t)<r-.001,u=(n,i)=>{if(Math.abs(n)<=r+.001&&Math.abs(i)<=r+.001)return e.getHeight(n,i);let a=typeof e.rawHeight==`function`?e.rawHeight(n,i):e.getHeight(n,i),o=Math.max(Math.abs(n),Math.abs(i))-r;return a*(1-Math.min(1,o/(t-r))*.25)},d=new Float32Array(a*a);for(let e=0;e<a;e++)for(let t=0;t<a;t++)d[e*a+t]=u(o(t),o(e));let f=[],p=[],m=[],h=new Int32Array(a*a).fill(-1),g=(e,t)=>{let r=t*a+e;if(h[r]>=0)return h[r];let i=o(e),s=o(t),c=d[r],l=d[t*a+Math.max(0,e-1)],u=d[t*a+Math.min(a-1,e+1)],m=d[Math.max(0,t-1)*a+e],g=d[Math.min(a-1,t+1)*a+e],_=l-u,v=2*n,y=m-g,b=Math.hypot(_,v,y);return f.push(i,c,s),p.push(_/b,v/b,y/b),h[r]=f.length/3-1,h[r]};for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=o(t),r=o(e),i=o(t+1),a=o(e+1);if(c((n+i)/2,(r+a)/2))continue;let s=g(t,e),l=g(t+1,e),u=g(t,e+1),d=g(t+1,e+1);m.push(s,u,l,l,u,d)}let _=Math.round((t-r)/n),v=Math.round((t+r)/n),y=[];for(let e=_;e<=v;e++)y.push([e,_]);for(let e=_+1;e<=v;e++)y.push([v,e]);for(let e=v-1;e>=_;e--)y.push([e,v]);for(let e=v-1;e>_;e--)y.push([_,e]);let b=[];for(let[e,t]of y){let n=g(e,t);f.push(f[n*3],f[n*3+1]-24,f[n*3+2]),p.push(p[n*3],p[n*3+1],p[n*3+2]),b.push([n,f.length/3-1])}for(let e=0;e<b.length;e++){let[t,n]=b[e],[r,i]=b[(e+1)%b.length];m.push(t,n,r,r,n,i,t,r,n,r,i,n)}let x=new s;return x.setAttribute(`position`,new l(f,3)),x.setAttribute(`normal`,new l(p,3)),x.setIndex(m),x.computeBoundingSphere(),x.computeBoundingBox(),x}var X=[1.32,1.12,.55],Z=[.85,1.08,.9],xe=`
uniform sampler2D tWfGroundNoise;
uniform sampler2D tWfGroundMask;
uniform vec4 uWfGround; // x: world half size, y: mask texels per side, z: mask metres per texel, w: water level
float wfGroundDry(vec2 xz, float h) {
  float ma = textureLod(tWfGroundNoise, xz * (1.0 / ${380 .toFixed(1)}), 0.0).r;
  float shore = textureLod(tWfGroundMask, ((xz + uWfGround.x) / uWfGround.z + 0.5) / uWfGround.y, 0.0).b;
  return clamp(smoothstep(0.5, 0.78, ma) * (1.0 - shore) * 0.55 + smoothstep(40.0, 70.0, h) * 0.35, 0.0, 0.8);
}
vec3 wfGroundTint(vec2 xz, float h) {
  float ma = textureLod(tWfGroundNoise, xz * (1.0 / ${380 .toFixed(1)}), 0.0).r;
  float mc = textureLod(tWfGroundNoise, xz * (1.0 / ${23 .toFixed(1)}) + 0.71, 0.0).g;
  float shore = textureLod(tWfGroundMask, ((xz + uWfGround.x) / uWfGround.z + 0.5) / uWfGround.y, 0.0).b;
  float dry = clamp(smoothstep(0.5, 0.78, ma) * (1.0 - shore) * 0.55 + smoothstep(40.0, 70.0, h) * 0.35, 0.0, 0.8);
  vec3 t = mix(vec3(1.0), vec3(${X.join(`, `)}), dry);
  t *= mix(vec3(1.0), vec3(${Z.join(`, `)}), shore * 0.6);
  return t * mix(0.84, 1.1, ma * 0.55 + mc * 0.45);
}
// = terrainMaterial FRAG_SPLAT aSand:
//   clamp(max(mask.b * smoothstep(3.0, 1.7, h + (mc - 0.5) * 0.9), smoothstep(0.1, -0.7, h - waterLevel)), 0, 1)
// Inland (above 3.5 m and the waterline) both terms are exactly 0 → no texture fetches there.
float wfGroundSand(vec2 xz, float h) {
  float wl = uWfGround.w;
  if (h > max(3.5, wl + 0.1)) return 0.0;
  float s = smoothstep(0.1, -0.7, h - wl);
  float shore = textureLod(tWfGroundMask, ((xz + uWfGround.x) / uWfGround.z + 0.5) / uWfGround.y, 0.0).b;
  if (shore > 0.0) {
    float mc = textureLod(tWfGroundNoise, xz * (1.0 / ${23 .toFixed(1)}) + 0.71, 0.0).g;
    s = max(s, shore * smoothstep(3.0, 1.7, h + (mc - 0.5) * 0.9));
  }
  return clamp(s, 0.0, 1.0);
}
`,Q=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Se=class{constructor(e,t,n,r,i=4){this.renderer=e,this.data=t,this.noise=n,this.world=r,this.maskRes=i,this._px=null,this._n=0,this.glsl=xe,this.uniforms={tWfGroundNoise:{value:n},tWfGroundMask:{value:t.maskTex},uWfGround:{value:new b(t.half,t.M,i,r?.waterLevel??0)}}}_readNoise(){let e=this.noise?.userData?.renderTarget;if(!e)return!1;let t=e.width,n=new Uint8Array(t*t*4);try{this.renderer.readRenderTargetPixels(e,0,0,t,t,n)}catch(e){return console.warn(`[terrain] ground tint noise readback failed`,e),!1}return this._px=n,this._n=t,!0}_noise(e,t,n){let r=this._n,i=this._px,a=e*r-.5,o=t*r-.5,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=(s%r+r)%r,f=(d+1)%r,p=(c%r+r)%r,m=(p+1)%r,h=i[(p*r+d)*4+n],g=i[(p*r+f)*4+n],_=i[(m*r+d)*4+n],v=i[(m*r+f)*4+n];return((h*(1-l)+g*l)*(1-u)+(_*(1-l)+v*l)*u)/255}get(e,t,n={r:1,g:1,b:1,dry:0,bright:1}){if(!this._px&&!this._readNoise())return n.r=n.g=n.b=n.bright=1,n.dry=0,n;let r=this.world.getHeight(e,t),i=this._noise(e/380,t/380,0),a=this._noise(e/23+.71,t/23+.71,1),o=this.data.maskAt(e,t,2),s=Math.min(.8,Math.max(0,Q(.5,.78,i)*(1-o)*.55+Q(40,70,r)*.35)),c=.84+(1.1-.84)*(i*.55+a*.45),l=o*.6;return n.r=(1+(X[0]-1)*s)*(1+(Z[0]-1)*l)*c,n.g=(1+(X[1]-1)*s)*(1+(Z[1]-1)*l)*c,n.b=(1+(X[2]-1)*s)*(1+(Z[2]-1)*l)*c,n.dry=s,n.bright=c,n}sand(e,t){let n=this.world.getHeight(e,t),r=this.world.waterLevel??0;if(n>Math.max(3.5,r+.1))return 0;let i=Q(.1,-.7,n-r),a=this.data.maskAt(e,t,2);if(a>0&&(this._px||this._readNoise())){let r=this._noise(e/23+.71,t/23+.71,1);i=Math.max(i,a*Q(3,1.7,n+(r-.5)*.9))}return Math.min(1,Math.max(0,i))}},Ce={low:1.2,medium:1.4,high:1.75,ultra:2.2},$=28,we={low:45,medium:70,high:95,ultra:130},Te=[`grass`,`forest`,`sand`,`snow`],Ee=class{constructor(e){this.game=e,this.group=new D,this.group.name=`Terrain`,this.ready=!1,this.paths=[]}async init(){let e=this.game,t=e.world;if(!t?.heights)throw Error(`terrain: world heights missing`);let n=performance.now();this.snowline=(t.snowline??112)-$,this.data=new le(t).build(),this.paths=this.data.paths;let r=performance.now(),i=e.quality||{},a=!!e.assets?.getTexture?.(`terrain_grass_albedo`),o=Number(e.params?.get?.(`terrtex`)),s=o===512||o===1024?o:a&&(i.name===`high`||i.name===`ultra`)?1024:512;this.texSize=s,this.noise=ne(e.renderer),this.textures=V(e.renderer,e.assets,this.noise,{size:s,anisotropy:i.maxAnisotropy||4}),a&&this._releaseSourceTextures(),this.uniforms=he(this.data,this.textures,this.noise,t,this.snowline),this.groundTint=new Se(e.renderer,this.data,this.noise,t,4),this.material=U(this.uniforms,!1),this.depthMaterial=ve(this.uniforms),this.lod=new ye(this.data,this.material,this.depthMaterial,this.group),this.ringMaterial=U(this.uniforms,!0),this.ring=new d(be(t),this.ringMaterial),this.ring.name=`TerrainHorizonRing`,this.ring.receiveShadow=!1,this.ring.castShadow=!1,this.ring.matrixAutoUpdate=!1,this.ring.raycast=()=>{},this.group.add(this.ring),e.scene.add(this.group),this._applyQuality(),e.events?.on?.(`settings:changed`,()=>this._applyQuality()),this._camDir=new y(0,0,-1),this._viewFrustum=new O,this._projView=new j,this._updateLod(),this.ready=!0;let c=performance.now();console.info(`[terrain] data ${(r-n).toFixed(0)} ms, gpu ${(c-r).toFixed(0)} ms, textures ${this.textures.source} ${s}², ${this.paths.length} trails`)}_releaseSourceTextures(){let e=this.game.assets,t=0;for(let n of Te)for(let r of[`albedo`,`normal`,`rough`]){let i=e.getTexture(`terrain_${n}_${r}`);i&&(i.dispose(),t++)}this.releasedSourceTextures=t}_applyQuality(){let e=this.game.quality||{},t=Ce[e.name]??1.75;this.lod.rangeFactor=t,this.lod.shadowDist=e.shadows===!1?-1:(e.shadowDistance??70)+30,this.uniforms.uTerrA.value.z=t*64,this.uniforms.uTerrC.value.z=we[e.name]??70,this.ring.visible=(e.viewDistance??480)>300}update(e){if(!this.ready)return;let t=this.game,n=t.camera.position;this.uniforms.uLodCam.value.copy(n),this.uniforms.uTerrC.value.x=t.sharedUniforms?.uRain?.value??0,this.uniforms.uTerrC.value.y=t.sharedUniforms?.uTime?.value??0,this._updateLod()}_updateLod(){let e=this.game.camera;e.getWorldDirection(this._camDir),this._projView.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._viewFrustum.setFromProjectionMatrix(this._projView,e.coordinateSystem,e.reversedDepth),this.lod.update(e.position,this._camDir,this._viewFrustum)}getPathMask(e,t){return this.data?this.data.pathAt(e,t):0}getSurface(e,t){let n=this.game.world,r=this.data;if(!n||!r)return`grass`;let i=n.getHeight(e,t);if(i<n.waterLevel-.05)return`water`;let a=1-n.getNormal(e,t).y;return i>(this.snowline??n.snowline)-4&&a<.45?`snow`:a>.42||i>60&&a>.15?`rock`:r.maskAt(e,t,2)*+(i<2.4)>.5||i<n.waterLevel+.1?`sand`:r.pathAt(e,t)>.5||r.maskAt(e,t,3)>.7||a>.3?`dirt`:(r.maskAt(e,t,1)*1.35-.12)*(1-r.maskAt(e,t,0)*.9)>.5?`forest`:`grass`}getGroundTint(e,t,n){return this.groundTint?this.groundTint.get(e,t,n):n??{r:1,g:1,b:1,dry:0,bright:1}}getGroundSand(e,t){return this.groundTint?this.groundTint.sand(e,t):0}refresh(e,t,n,r){this.data&&this.data.refresh(Math.min(e,n),Math.min(t,r),Math.max(e,n),Math.max(t,r))}stats(){return{nodes:this.lod?.selected??0,visible:this.lod?.visible??0,casters:this.lod?.casters??0,full:this.lod?.used.full??0,quarter:this.lod?.used.quarter??0,triangles:this.lod?.trianglesEstimate??0,textures:this.textures?.source,texSize:this.texSize,trails:this.paths.length}}dispose(){this.lod?.dispose(),this.ring?.geometry.dispose(),this.material?.dispose(),this.ringMaterial?.dispose(),this.depthMaterial?.dispose(),this.textures?.dispose(),this.data?.dispose(),this.group.removeFromParent()}};export{Ee as default};