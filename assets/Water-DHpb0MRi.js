import{Bt as e,Dt as t,M as n,N as r,Nt as i,Pt as a,R as o,St as s,U as c,W as l,Wt as u,_t as d,an as f,cn as p,dn as m,fn as h,gt as g,h as _,it as v,m as y,mn as b,on as ee,rt as x,tt as S,un as C,x as w,xt as T,z as E}from"./index-NImESDjG.js";var te=4,D=32,ne=12,re=1.15,O=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function k(t){let i=t.samples,a=t.cellSize||1,s=t.half,u=t.heights,d=t.waterLevel??0;if(!u)return null;let p=i,m=-1,_=i,y=-1;for(let e=0;e<i;e++){let t=e*i;for(let n=0;n<i;n++)u[t+n]<d+.05&&(n<p&&(p=n),n>m&&(m=n),e<_&&(_=e),e>y&&(y=e))}if(m<0)return null;let b=Math.ceil(ne/a);p=Math.max(0,p-b),_=Math.max(0,_-b),m=Math.min(i-1,m+b),y=Math.min(i-1,y+b);let x=Math.max(1,Math.round(te/a));p-=p%x,_-=_%x;let S=m-p+1,C=y-_+1,w=-s+p*a,T=-s+_*a,E=new Float32Array(S*C);for(let e=0;e<C;e++){let t=(_+e)*i+p,n=e*S;for(let e=0;e<S;e++)E[n+e]=d-u[t+e]}let k=1e6,A=new Float32Array(S*C);for(let e=0;e<C;e++)for(let t=0;t<S;t++){let n=e*S+t,r=E[n];if(r<=0){A[n]=0;continue}let i=k;t>0&&E[n-1]<=0&&(i=Math.min(i,r/(r-E[n-1]))),t<S-1&&E[n+1]<=0&&(i=Math.min(i,r/(r-E[n+1]))),e>0&&E[n-S]<=0&&(i=Math.min(i,r/(r-E[n-S]))),e<C-1&&E[n+S]<=0&&(i=Math.min(i,r/(r-E[n+S]))),A[n]=i<k?i*a:k}let j=Math.SQRT2*a;for(let e=0;e<C;e++)for(let t=0;t<S;t++){let n=e*S+t,r=A[n];r!==0&&(t>0&&(r=Math.min(r,A[n-1]+a)),e>0&&(r=Math.min(r,A[n-S]+a),t>0&&(r=Math.min(r,A[n-S-1]+j)),t<S-1&&(r=Math.min(r,A[n-S+1]+j))),A[n]=r)}for(let e=C-1;e>=0;e--)for(let t=S-1;t>=0;t--){let n=e*S+t,r=A[n];r!==0&&(t<S-1&&(r=Math.min(r,A[n+1]+a)),e<C-1&&(r=Math.min(r,A[n+S]+a),t<S-1&&(r=Math.min(r,A[n+S+1]+j)),t>0&&(r=Math.min(r,A[n+S-1]+j))),A[n]=r)}let M=new Float32Array(S*C),N=new Float32Array(S*C),P=Array.isArray(t.river)?t.river:[],F=t.riverWidth??8;if(P.length>=2){let e=1/0,n=-1/0,r=1/0,i=-1/0;for(let[t,a]of P)e=Math.min(e,t),n=Math.max(n,t),r=Math.min(r,a),i=Math.max(i,a);let o=F*2.5+6,s=Math.max(0,Math.floor((e-o-w)/a)),c=Math.min(S-1,Math.ceil((n+o-w)/a)),l=Math.max(0,Math.floor((r-o-T)/a)),u=Math.min(C-1,Math.ceil((i+o-T)/a)),d=typeof t.lakeSDF==`function`,f=typeof t.pondSDF==`function`;for(let e=l;e<=u;e++){let n=T+e*a;for(let r=s;r<=c;r++){let i=e*S+r;if(E[i]<-1.5)continue;let o=w+r*a,s=1/0,c=0,l=0;for(let e=0;e<P.length-1;e++){let[t,r]=P[e],[i,a]=P[e+1],u=i-t,d=a-r,f=u*u+d*d,p=((o-t)*u+(n-r)*d)/f;p=p<0?0:p>1?1:p;let m=Math.hypot(o-(t+u*p),n-(r+d*p));if(m<s){s=m;let e=Math.sqrt(f);c=u/e,l=d/e}}if(s>F*2.2)continue;let u=1-O(F*.55,F*1.6,s);if(u<=0)continue;d&&(u*=O(-6,14,t.lakeSDF(o,n))),f&&(u*=O(-6,14,t.pondSDF(o,n)));let p=Math.min(1,s/(F*1.3)),m=re*u*(1-p*p*.7);M[i]=c*m,N[i]=l*m}}ie(M,S,C,4,l,u),ie(N,S,C,4,l,u)}let I=l.toHalfFloat,L=new Uint16Array(S*C*4);for(let e=0,t=0;e<S*C;e++,t+=4)L[t]=I(Math.max(-8,Math.min(60,E[e]))),L[t+1]=I(Math.min(64,A[e])),L[t+2]=I(M[e]),L[t+3]=I(N[e]);let R=new c(L,S,C,e,v);R.minFilter=g,R.magFilter=g,R.wrapS=R.wrapT=o,R.generateMipmaps=!1,R.colorSpace=``,R.name=`water_data`,R.needsUpdate=!0;let z=new h(w,T,1/(S*a),1/(C*a)),B=Math.floor((S-1)/x),V=Math.floor((C-1)/x),H=new Uint8Array(B*V);for(let e=0;e<V;e++)for(let t=0;t<B;t++){let n=-1/0;for(let r=0;r<=x;r++){let i=(e*x+r)*S+t*x;for(let e=0;e<=x;e++)E[i+e]>n&&(n=E[i+e])}n>-.04&&(H[e*B+t]=1)}let U=new Uint8Array(B*V),W=0;for(let e=0;e<V;e++)for(let t=0;t<B;t++){let n=0;for(let r=-1;r<=1&&!n;r++)for(let i=-1;i<=1;i++){let a=t+i,o=e+r;if(a>=0&&o>=0&&a<B&&o<V&&H[o*B+a]){n=1;break}}U[e*B+t]=n,W+=n}let G=[],K=x*a;for(let e=0;e<V;e+=D)for(let t=0;t<B;t+=D){let i=new Map,a=[],o=[],s=(e,t)=>{let n=t*(B+1)+e,r=i.get(n);return r===void 0&&(r=a.length/3,a.push(w+e*K,d,T+t*K),i.set(n,r)),r};for(let n=e;n<Math.min(V,e+D);n++)for(let e=t;e<Math.min(B,t+D);e++){if(!U[n*B+e])continue;let t=s(e,n),r=s(e+1,n),i=s(e,n+1),a=s(e+1,n+1);o.push(t,i,r,r,i,a)}if(!o.length)continue;let c=new r,l=new Float32Array(a),u=new Float32Array(a.length);for(let e=1;e<u.length;e+=3)u[e]=1;c.setAttribute(`position`,new n(l,3)),c.setAttribute(`normal`,new n(u,3)),c.setIndex(a.length/3>65535?new ee(o,1):new f(o,1)),c.computeBoundingBox(),c.boundingBox.min.y=d-2,c.boundingBox.max.y=d+2,c.computeBoundingSphere(),G.push(c)}return{texture:R,rect:z,chunks:G,width:S,height:C,bounds:{x0:w,z0:T,x1:w+(S-1)*a,z1:T+(C-1)*a},cellCount:W,sampleDepth:(e,t)=>{let n=(e-w)/a,r=(t-T)/a;if(n<0||r<0||n>=S-1||r>=C-1)return-99;let i=Math.floor(n),o=Math.floor(r),s=n-i,c=r-o,l=o*S+i,u=E[l]+(E[l+1]-E[l])*s;return u+(E[l+S]+(E[l+S+1]-E[l+S])*s-u)*c},sampleFlow:(e,t,n)=>{let r=Math.round((e-w)/a),i=Math.round((t-T)/a);return r<0||i<0||r>=S||i>=C?n.set(0,0,0):n.set(M[i*S+r],0,N[i*S+r])}}}function ie(e,t,n,r,i,a){let o=new Float32Array(Math.max(t,n)),s=Math.max(0,i-r),c=Math.min(n-1,a+r),l=2*r+1;for(let n=s;n<=c;n++){let i=n*t,a=0;for(let n=-r;n<=r;n++)a+=e[i+Math.min(t-1,Math.max(0,n))];for(let n=0;n<t;n++)o[n]=a/l,a+=e[i+Math.min(t-1,n+r+1)]-e[i+Math.max(0,n-r)];for(let n=0;n<t;n++)e[i+n]=o[n]}for(let i=0;i<t;i++){let a=0;for(let o=s-r;o<=s+r;o++)a+=e[Math.min(n-1,Math.max(0,o))*t+i];for(let u=s;u<=c;u++)o[u]=a/l,a+=e[Math.min(n-1,u+r+1)*t+i]-e[Math.max(0,u-r)*t+i];for(let n=s;n<=c;n++)e[n*t+i]=o[n]}}var A=Math.PI*2;function j(t=256,n=7){let r=w(n),i=[];for(let e=0;e<40;e++){let e=1+Math.floor(r()**1.3*14),t=(r()-.5)*Math.PI*1.3+.4,n=Math.round(Math.cos(t)*e),a=Math.round(Math.sin(t)*e);if(n===0&&a===0)continue;let o=Math.hypot(n,a);i.push({kx:n,ky:a,a:.9*o**-1.6*(.6+.8*r()),ph:r()*A})}let a=t*t,o=new Float32Array(a),s=new Float32Array(a);for(let e=0;e<t;e++){let n=e/t;for(let r=0;r<t;r++){let a=r/t,c=0,l=0;for(let e of i){let t=A*(e.kx*a+e.ky*n)+e.ph,r=Math.cos(t),i=1+.45*Math.sin(t);c+=e.a*A*e.kx*r*i,l+=e.a*A*e.ky*r*i}o[e*t+r]=c,s[e*t+r]=l}}let l=0;for(let e=0;e<a;e++)l=Math.max(l,Math.abs(o[e]),Math.abs(s[e]));let f=2.2/Math.max(l,1e-6),m=new Uint8Array(a*4);for(let e=0;e<a;e++){let t=-o[e]*f,n=-s[e]*f,r=Math.hypot(t,n,1);m[e*4]=Math.round((t/r*.5+.5)*255),m[e*4+1]=Math.round((n/r*.5+.5)*255),m[e*4+2]=Math.round((1/r*.5+.5)*255),m[e*4+3]=255}let h=new c(m,t,t,e,p);return h.wrapS=h.wrapT=u,h.minFilter=d,h.magFilter=g,h.generateMipmaps=!0,h.colorSpace=``,h.name=`water_normal_procedural`,h.needsUpdate=!0,h}function M(e,t,n){let r=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,0x55fdc781)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r>>>0)/4294967296}function N(e,t,n,r,i){let a=0,o=.5,s=0,c=n;for(let n=0;n<r;n++){let r=e*c,l=t*c,u=Math.floor(r),d=Math.floor(l),f=r-u,p=l-d;f=f*f*(3-2*f),p=p*p*(3-2*p);let m=e=>(e%c+c)%c,h=M(m(u),m(d),i+n),g=M(m(u+1),m(d),i+n),_=M(m(u),m(d+1),i+n),v=M(m(u+1),m(d+1),i+n);a+=o*(h+(g-h)*f+(_-h)*p+(h-g-_+v)*f*p),s+=o,o*=.5,c*=2}return a/s}function P(e,t,n,r,i){let a=e*n,o=t*n,s=Math.floor(a),c=Math.floor(o),l=9,u=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=s+t,d=c+e,f=(i%n+n)%n,p=(d%n+n)%n,m=i+M(f,p,r),h=d+M(f,p,r+17),g=Math.hypot(m-a,h-o);g<l?(u=l,l=g):g<u&&(u=g)}return i[0]=l,i[1]=u,i}function F(t=256){let n=new Uint8Array(t*t*4),r=[0,0];for(let e=0;e<t;e++){let i=e/t;for(let a=0;a<t;a++){let o=a/t,s=(e*t+a)*4,c=N(o,i,4,4,11),l=N(o+.37,i+.71,8,3,23),u=o+(N(o+.13,i+.57,6,2,61)-.5)*.035,d=i+(N(o+.71,i+.29,6,2,67)-.5)*.035;P((u%1+1)%1,(d%1+1)%1,22,5,r);let f=Math.max(0,1-(r[1]-r[0])*4.2);P(((+u+.5)%1+1)%1,((d+.25)%1+1)%1,13,31,r);let p=Math.max(0,1-(r[1]-r[0])*3)*.85,m=Math.min(1,Math.max(0,(N(o+.21,i+.83,6,3,71)-.36)*3.2)),h=Math.min(1,Math.max(0,Math.max(f,p)*(.45+.55*m)+(l-.5)*.7+.05)),g=o+(N(o,i,3,2,41)-.5)*.08,_=i+(N(o+.5,i+.2,3,2,43)-.5)*.08;P((g%1+1)%1,(_%1+1)%1,7,9,r);let v=r[1]-r[0],y=Math.max(0,1-v*3.1)**3.2;n[s]=Math.round(h*255),n[s+1]=Math.round(c*255),n[s+2]=Math.round(l*255),n[s+3]=Math.round(Math.min(1,y)*255)}}let i=new c(n,t,t,e,p);return i.wrapS=i.wrapT=u,i.minFilter=d,i.magFilter=g,i.generateMipmaps=!0,i.colorSpace=``,i.name=`water_detail`,i.needsUpdate=!0,i}function I({dataTexture:e,rect:t,dataSize:n,normalTexture:r,detailTexture:i}){return{tWData:{value:e},uWRect:{value:t},uWTexel:{value:new C(.5/n.x,.5/n.y)},tWNormal:{value:r},tWDetail:{value:i},uWTime:{value:0},uWWind:{value:new m(1,0,.5)},uWRain:{value:0},uWShallow:{value:new E(.075,.25,.23)},uWDeep:{value:new E(.008,.042,.05)},uWAbsorb:{value:.3},uWNormalScale:{value:1},uWCaustics:{value:1},uWFoam:{value:1},uWUnder:{value:new E(.012,.05,.055)},uWHorizon:{value:new h(.02,.03,.025,.09)},tWReflect:{value:null},uWReflectMat:{value:new T},uWReflectK:{value:0}}}var L=`
varying vec3 vWWorld;
`,R=`
vWWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
`,z=`
uniform sampler2D tWData;
uniform vec4 uWRect;
uniform vec2 uWTexel;
uniform sampler2D tWNormal;
uniform sampler2D tWDetail;
uniform float uWTime;
uniform vec3 uWWind;
uniform float uWRain;
uniform vec3 uWShallow;
uniform vec3 uWDeep;
uniform float uWAbsorb;
uniform float uWNormalScale;
uniform float uWCaustics;
uniform float uWFoam;
uniform vec3 uWUnder;
uniform vec4 uWHorizon;
#ifdef WF_PLANAR
uniform sampler2D tWReflect;
uniform mat4 uWReflectMat;
uniform float uWReflectK;
#endif
varying vec3 vWWorld;

// normal-map texel → world-space slope (−dh/dx, −dh/dz)
vec2 wfNSlope(vec2 uv) {
  vec3 n = texture2D(tWNormal, uv).xyz * 2.0 - 1.0;
  return n.xy / max(n.z, 0.3);
}
vec3 wfHash32(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yzz) * p3.zyx);
}
// one expanding ring per cell (ring stays inside its cell → a single evaluation, no neighbour search)
vec2 wfRipple(vec2 p, float t, float seed) {
  vec2 c = floor(p);
  vec3 h = wfHash32(c + seed);
  vec2 d = fract(p) - (0.3 + 0.4 * h.xy);
  float r = length(d);
  float ph = fract(t * (0.7 + 0.5 * h.z) + h.z * 7.13);
  float x = r - ph * 0.3;
  float env = (1.0 - ph) * smoothstep(0.075, 0.0, abs(x));
  return d / max(r, 1e-4) * (sin(x * 85.0) * env);
}
`,B=`
  // ------------------------------------------------------------------ water surface
  vec3 wfP = vWWorld;
  vec3 wfToCam = cameraPosition - wfP;
  float wfDist = length(wfToCam);
  vec3 wfV = wfToCam / max(wfDist, 1e-4);
  vec4 wfD = texture2D(tWData, (wfP.xz - uWRect.xy) * uWRect.zw + uWTexel);
  float wfDepth = wfD.r;
  float wfShore = wfD.g;
  vec2 wfFlow = wfD.ba;
  float wfSpeed = length(wfFlow);
  float wfT = uWTime;
  vec2 wfWD = uWWind.xy;
  float wfWS = uWWind.z;
  vec2 wfXZ = wfP.xz;
  float wfNear = 1.0 - smoothstep(30.0, 140.0, wfDist);

  // lake: three wind-scrolled scales (the middle one rotated to break up repetition)
  vec2 wfS = wfNSlope(wfXZ * (1.0 / 37.0) + wfWD * (wfT * 0.0065)) * 0.55;
  vec2 wfR2 = vec2(wfXZ.x * 0.8 - wfXZ.y * 0.6, wfXZ.x * 0.6 + wfXZ.y * 0.8) * (1.0 / 11.3) + vec2(-0.6 * wfWD.y, 0.6 * wfWD.x + 0.4) * (wfT * 0.017);
  vec2 wfM = wfNSlope(wfR2);
  wfS += vec2(wfM.x * 0.8 + wfM.y * 0.6, -wfM.x * 0.6 + wfM.y * 0.8) * 0.42;
  wfS += wfNSlope(wfXZ * (1.0 / 3.7) + wfWD * (wfT * 0.045)) * (0.3 * wfNear);
  float wfFoamTex = texture2D(tWDetail, wfXZ * 0.21 + wfWD * (wfT * 0.008)).r;

  // river: flow-mapped normals + foam (two phase-shifted layers cross-faded)
  float wfRiver = smoothstep(0.03, 0.3, wfSpeed);
  if (wfRiver > 0.0) {
    float ph0 = fract(wfT * 0.23);
    float ph1 = fract(wfT * 0.23 + 0.5);
    float w0 = 1.0 - abs(1.0 - 2.0 * ph0);
    vec2 o0 = wfFlow * (ph0 * 4.3);
    vec2 o1 = wfFlow * (ph1 * 4.3);
    vec2 rs = (wfNSlope((wfXZ - o0) * (1.0 / 6.5)) * w0 + wfNSlope((wfXZ - o1) * (1.0 / 6.5) + 0.37) * (1.0 - w0)) * 0.75;
    rs += (wfNSlope((wfXZ - o0) * (1.0 / 2.3) + 0.11) * w0 + wfNSlope((wfXZ - o1) * (1.0 / 2.3) + 0.61) * (1.0 - w0)) * (0.4 * wfNear);
    float rf = texture2D(tWDetail, (wfXZ - o0) * 0.17).r * w0 + texture2D(tWDetail, (wfXZ - o1) * 0.17 + 0.5).r * (1.0 - w0);
    wfS = mix(wfS, rs * (0.7 + 0.5 * min(wfSpeed, 1.5)), wfRiver);
    wfFoamTex = mix(wfFoamTex, rf, wfRiver);
  }

  // far / grazing water reads as a mirror: flatten the waves with distance (keeps the treeline & sky reflection crisp)
  wfS *= (0.42 + 0.95 * wfWS) * uWNormalScale * mix(0.35, 1.0, smoothstep(0.0, 2.2, wfDepth)) * mix(1.0, 0.28, smoothstep(12.0, 170.0, wfDist));
  // rain ripples
  if (uWRain > 0.01 && wfDist < 50.0) {
    float rk = uWRain * (1.0 - smoothstep(25.0, 50.0, wfDist));
    vec2 rp = wfXZ * (1.0 / 0.55);
    vec2 rr = wfRipple(rp, wfT, 0.0) + wfRipple(rp * 0.83 + 0.5, wfT * 1.13, 3.7) + wfRipple(rp * 1.21 + 0.25, wfT * 0.91, 9.1);
    wfS += rr * (0.55 * rk);
  }
  vec3 wfN = normalize(vec3(wfS.x, 1.0, wfS.y));

  // foam: shoreline band + lines rolling toward the shore + fast river water
  float wfNoise = texture2D(tWDetail, wfXZ * 0.027 + 0.3).g;
  float wfBand = 1.0 - smoothstep(0.1, 0.8 + wfNoise * 1.4, wfShore);
  float wfLines = smoothstep(0.62, 1.0, sin(wfShore * 2.4 + wfT * 1.6 + wfNoise * 7.0)) * (1.0 - smoothstep(0.6, 5.0 + wfNoise * 3.0, wfShore));
  float wfFoam = (wfBand + wfLines * 0.75) * smoothstep(0.3, 0.75, wfFoamTex + wfNoise * 0.35 - 0.12);
  wfFoam += wfRiver * smoothstep(0.7, 1.25, wfSpeed) * smoothstep(0.55, 0.85, wfFoamTex) * 0.55;
  wfFoam *= (0.6 + 0.4 * min(wfWS, 1.0)) * uWFoam;
  wfFoam = clamp(wfFoam, 0.0, 1.0) * (1.0 - smoothstep(60.0, 170.0, wfDist)) * smoothstep(0.0, 0.05, wfDepth);

  // depth colour + absorption along the refracted view path
  float wfCosI = clamp(abs(wfV.y), 0.0, 1.0);
  float wfCosT = sqrt(1.0 - (1.0 - wfCosI * wfCosI) * 0.5653);
  float wfPath = max(wfDepth, 0.0) / max(wfCosT, 0.2);
  float wfAbs = 1.0 - exp(-wfPath * uWAbsorb);
  vec3 wfBody = mix(uWShallow, uWDeep, smoothstep(0.3, 7.5, wfDepth));
  float wfEdge = smoothstep(0.0, 0.14, wfDepth);
  float wfAB = clamp(max(wfAbs, wfFoam), 0.0, 1.0) * smoothstep(-0.01, 0.05, wfDepth);
  diffuseColor.rgb = mix(wfBody, vec3(0.8, 0.84, 0.84), wfFoam);
`,V=`
  roughnessFactor = 0.05 + wfDist * 0.00022 + wfFoam * 0.55 + uWRain * 0.03;
`,H=`
  normal = normalize((viewMatrix * vec4(wfN, 0.0)).xyz) * faceDirection;
`,U=`
  material.specularColor = vec3(0.02);
  material.specularColorBlended = vec3(0.02);
`,W=`
#if !defined( WF_PLANAR ) && defined( RE_IndirectSpecular )
  // no planar reflection: reflected rays that skim the horizon hit the far shore (forest / hills), not the sky
  if (gl_FrontFacing) {
    vec3 wfRd = reflect(-wfV, wfN);
    float wfAz = atan(wfRd.z, wfRd.x) * 0.47746; // 3 profile cycles per turn
    float wfProf = texture2D(tWDetail, vec2(wfAz, 0.31)).g * 0.7 + texture2D(tWDetail, vec2(wfAz * 3.0, 0.67)).b * 0.3;
    float wfHz = uWHorizon.w * (0.45 + 1.1 * wfProf);
    float wfOcc = smoothstep(wfHz, wfHz * 0.3 - 0.01, wfRd.y);
    radiance = mix(radiance, uWHorizon.rgb, wfOcc * 0.9);
  }
#endif
#if defined( WF_PLANAR ) && defined( RE_IndirectSpecular )
  if (gl_FrontFacing && uWReflectK > 0.0) {
    vec4 rc = uWReflectMat * vec4(wfP.x + wfN.x * 1.6, wfP.y, wfP.z + wfN.z * 1.6, 1.0);
    vec2 ruv = rc.xy / max(rc.w, 1e-4);
    float inside = step(0.0, rc.w) * smoothstep(0.0, 0.05, ruv.x) * smoothstep(1.0, 0.95, ruv.x) * smoothstep(0.0, 0.05, ruv.y) * smoothstep(1.0, 0.95, ruv.y);
    if (inside > 0.0) radiance = mix(radiance, texture2D(tWReflect, ruv).rgb, inside * uWReflectK);
  }
#endif
`,G=`
  // ------------------------------------------------------------------ composition (premultiplied)
  if (gl_FrontFacing) {
    vec3 wfDiffL = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
    vec3 wfSpecL = (reflectedLight.directSpecular + reflectedLight.indirectSpecular) * wfEdge * (1.0 - wfFoam * 0.75);
    vec3 wfCaus = vec3(0.0);
#ifdef WF_CAUSTICS
    if (wfDepth > 0.02 && wfDepth < 4.5 && wfDist < 80.0 && wfAbs < 0.97) {
      vec3 wfRf = refract(-wfV, wfN, 0.75);
      vec2 wfBed = wfXZ + wfRf.xz * (wfDepth / max(-wfRf.y, 0.25));
      float c1 = texture2D(tWDetail, wfBed * 0.31 + vec2(0.011, 0.006) * wfT).a;
      float c2 = texture2D(tWDetail, vec2(wfBed.x * 0.21 - wfBed.y * 0.13, wfBed.x * 0.13 + wfBed.y * 0.21) - vec2(0.008, -0.010) * wfT).a;
      // sharp bright filaments where both layers meet, broken up by a slow large-scale mask (no visible tiling)
      float wfC = min(c1, c2);
      wfC = wfC * wfC * 2.2 + c1 * c2 * 0.3;
      wfC *= 0.3 + 0.7 * smoothstep(0.3, 0.72, texture2D(tWDetail, wfBed * 0.041 + vec2(0.0031, 0.0023) * wfT).g);
      // direct (shadowed) irradiance recovered from the Lambert term
      vec3 wfIrr = reflectedLight.directDiffuse * PI / max(diffuseColor.rgb, vec3(0.02));
      wfCaus = wfC * wfIrr * (0.05 * uWCaustics) * (1.0 - wfAbs) * (1.0 - wfFoam) * smoothstep(4.5, 0.6, wfDepth) * smoothstep(0.0, 0.25, wfDepth) * (1.0 - smoothstep(45.0, 80.0, wfDist));
    }
#endif
    float wfNV = clamp(dot(wfN, wfV), 0.0, 1.0);
    float wfF = 0.02 + 0.98 * pow(1.0 - wfNV, 5.0);
    vec3 wfPre = wfDiffL * wfAB + wfSpecL + wfCaus;
    float wfA = clamp(wfAB + wfF * (1.0 - wfAB) * wfEdge, 0.0, 1.0);
    gl_FragColor = vec4(wfPre / max(wfA, 1e-3), wfA);
  } else {
    // seen from below: Snell's window (critical angle ≈ 48.6°) else total internal reflection
    float wfCU = clamp(abs(dot(wfN, wfV)), 0.0, 1.0);
    float wfTr = smoothstep(0.6, 0.74, wfCU) * (1.0 - pow(1.0 - wfCU, 5.0));
    // the rippling ceiling catches a little light so the surface reads from below
    gl_FragColor = vec4(uWUnder * (1.15 + 2.2 * min(length(wfS), 0.6)), clamp(1.0 - wfTr * 0.9, 0.0, 1.0));
  }
`;function K(e,n={}){let r=new t({color:0xffffff,roughness:.06,metalness:0,transparent:!0,premultipliedAlpha:!0,side:2,depthWrite:!0});return r.name=`WaterSurface`,r.forceSinglePass=!0,ae(r,n),r.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${L}`).replace(`#include <project_vertex>`,`#include <project_vertex>\n${R}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n${z}`).replace(`#include <map_fragment>`,B).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>\n${V}`).replace(`#include <normal_fragment_maps>`,H).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>\n${U}`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>\n${W}`).replace(`#include <opaque_fragment>`,G)},r}function ae(e,{planar:t=!1,caustics:n=!0}={}){let r={};t&&(r.WF_PLANAR=``),n&&(r.WF_CAUSTICS=``);let i=`wf-water-${+!!t}${+!!n}`;e.userData.featureKey!==i&&(e.userData.featureKey=i,e.defines=r,e.customProgramCacheKey=()=>i,e.needsUpdate=!0)}var q=new a,J=new h,Y=new h,X=new m,Z=new m,Q=new m,oe=new m,$=new C,se=new T().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ce=class{constructor(e,t=0){this.renderer=e,this.waterLevel=t,this.scale=.5,this.fovMargin=1.12,this.camera=new i,this.camera.matrixAutoUpdate=!0,this.target=new b(4,4,{type:v,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,minFilter:g,magFilter:g}),this.target.texture.name=`water_reflection`,this.textureMatrix=new T,this.valid=!1,this.renders=0,this._vis=[]}get texture(){return this.target.texture}_resize(){this.renderer.getDrawingBufferSize($);let e=Math.max(64,Math.min(1280,Math.round($.x*this.scale))),t=Math.max(64,Math.min(720,Math.round($.y*this.scale)));(this.target.width!==e||this.target.height!==t)&&this.target.setSize(e,t)}render(e,t,n=[]){let r=this.renderer;this._resize(),t.updateMatrixWorld();let i=this.waterLevel,a=this.camera;X.setFromMatrixPosition(t.matrixWorld),Z.set(0,0,-1).transformDirection(t.matrixWorld),Q.set(0,1,0).transformDirection(t.matrixWorld),a.position.set(X.x,2*i-X.y,X.z),Z.y=-Z.y,Q.y=-Q.y,a.up.copy(Q),oe.copy(a.position).add(Z),a.lookAt(oe),a.fov=Math.min(150,t.fov*this.fovMargin),a.aspect=t.aspect,a.near=t.near,a.far=t.far,a.updateProjectionMatrix(),a.updateMatrixWorld(!0),a.matrixWorldInverse.copy(a.matrixWorld).invert(),this.textureMatrix.copy(se).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),q.normal.set(0,1,0),q.constant=-(i-.03),q.applyMatrix4(a.matrixWorldInverse),J.set(q.normal.x,q.normal.y,q.normal.z,q.constant);let o=a.projectionMatrix;Y.x=(Math.sign(J.x)+o.elements[8])/o.elements[0],Y.y=(Math.sign(J.y)+o.elements[9])/o.elements[5],Y.z=-1,Y.w=(1+o.elements[10])/o.elements[14],J.multiplyScalar(2/J.dot(Y)),o.elements[2]=J.x,o.elements[6]=J.y,o.elements[10]=J.z+1,o.elements[14]=J.w,a.projectionMatrixInverse.copy(o).invert();let s=this._vis;s.length=n.length;for(let e=0;e<n.length;e++)s[e]=n[e].visible,n[e].visible=!1;let c=r.getRenderTarget(),l=r.xr.enabled,u=r.shadowMap.autoUpdate,d=r.shadowMap.needsUpdate,f=r.autoClear;r.xr.enabled=!1,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!1,r.autoClear=!0;try{r.setRenderTarget(this.target),r.state.buffers.depth.setMask(!0),r.clear(),r.render(e,a)}finally{r.setRenderTarget(c),r.xr.enabled=l,r.shadowMap.autoUpdate=u,r.shadowMap.needsUpdate=d,r.autoClear=f;for(let e=0;e<n.length;e++)n[e].visible=s[e]}this.valid=!0,this.renders++}dispose(){this.target.dispose()}},le={high:{scale:.42,every:2,clutterR:1.5},ultra:{scale:.55,every:2,clutterR:1.5},default:{scale:.42,every:2,clutterR:1.5}},ue=6,de=new S,fe=new T,pe=new m,me=class{constructor(e){this.game=e,this.group=new x,this.group.name=`Water`,this.meshes=[],this.underwater=!1,this.waterLevel=e.world?.waterLevel??0,this.ready=!1,this.reflection=null,this._frame=0,this._reflectEvery=2,this._clutterR=1.5,this._rain=0,this._wind=.5,this._visibleChunks=0,this._pending=!1,this._inReflect=!1,this._hookMisses=0,this._directReflect=!1,this._hidden=[],this._clutter=[],this._clutterRoot=null,this._clutterN=-1,this._reflectMs=0,this._reflectMsFrame=0,this._reflectCalls=0,this._renderedThisFrame=!1,this._lastReflectMs=0,this._reflectMode=null,this._listeners=new Set,this.occlusionCulling=!0,this._gl=null,this._occ=[],this._occActive=null,this._occQueue=[],this._occLastPoll=-1e9,this._occOn=!1,this._seenChunks=0,this._wanted=!1,this._reflectSkipped=0,this._onContextLost=null}async init(){let e=this.game,t=e.world;this.waterLevel=t?.waterLevel??0;let n=performance.now();if(this.data=t?.heights?k(t):null,!this.data){console.info(`[water] no water bodies in this world`);return}let r=performance.now(),i=e.assets?.hasTexture?.(`water_normal`)?e.assets.getTexture(`water_normal`):null;i&&(i.wrapS!==1e3||i.wrapT!==1e3||i.colorSpace!==``)&&(i=i.clone(),i.wrapS=i.wrapT=u,i.colorSpace=``,i.needsUpdate=!0,this._ownNormalTex=i),i||=j(256),this.normalTexture=i,this.detailTexture=F(256),this.detailTexture.anisotropy=Math.min(4,e.renderer.capabilities.getMaxAnisotropy()),this.uniforms=I({dataTexture:this.data.texture,rect:this.data.rect,dataSize:new C(this.data.width,this.data.height),normalTexture:i,detailTexture:this.detailTexture}),this.material=K(this.uniforms,this._features());for(let e of this.data.chunks){let t=new s(e,this.material);t.name=`WaterChunk`,t.receiveShadow=!0,t.castShadow=!1,t.renderOrder=1,t.matrixAutoUpdate=!1,t.updateMatrix(),t.raycast=()=>{},this.group.add(t),this.meshes.push(t)}e.scene.add(this.group),this._installSceneHook(),this._installOcclusion(),this._applyQuality(),e.events?.on?.(`settings:changed`,e=>{e?.key===`quality`&&this._applyQuality()}),e.debug&&(e.debug.water=this),this.ready=!0,this.update(0),console.info(`[water] ${this.data.cellCount} cells in ${this.meshes.length} chunks, data ${this.data.width}×${this.data.height} — ${Math.round(r-n)} ms data, ${Math.round(performance.now()-r)} ms gpu/textures, normals: ${i.name||`asset`}`)}_features(){let e=this.game.quality||{};return{planar:!!e.waterReflections,caustics:e.name!==`low`}}_applyQuality(){let e=this.game.quality||{};if(this.material){if(ae(this.material,this._features()),e.waterReflections){this.reflection||=new ce(this.game.renderer,this.waterLevel);let t=le[e.name]||le.default;this.reflection.scale=t.scale,this._reflectEvery=t.every,this._clutterR=t.clutterR,this._clutterN=-1,this.uniforms.tWReflect.value=this.reflection.texture}else this.reflection&&(this.reflection.dispose(),this.reflection=null,this._pending=!1,this.uniforms.tWReflect.value=null,this.uniforms.uWReflectK.value=0);this.uniforms.uWNormalScale.value=e.name===`low`?.85:1}}isCameraUnderwater(){return this.underwater}_computeUnderwater(){let e=this.game,t=e.camera.position,n=this.waterLevel;return t.y>=n-.02?!1:(e.world?.getHeight?e.world.getHeight(t.x,t.z):-1/0)<n-.05}isWater(e,t){return this.data?this.data.sampleDepth(e,t)>.05:!!this.game.world?.isWater?.(e,t)}getDepth(e,t){return this.data?Math.max(0,this.data.sampleDepth(e,t)):this.game.world?.getWaterDepth?.(e,t)??0}getFlow(e,t,n=new m){return this.data?this.data.sampleFlow(e,t,n):n.set(0,0,0)}getSurfaceHeight(e,t){return this.isWater(e,t)?this.waterLevel:null}stats(){return{chunks:this.meshes.length,visibleChunks:this._visibleChunks,cells:this.data?.cellCount??0,reflection:!!this.reflection,reflectionRenders:this.reflection?.renders??0,reflectionSize:this.reflection?[this.reflection.target.width,this.reflection.target.height]:null,reflectionEvery:this.reflection?this._reflectEvery:0,reflectionMs:+this._reflectMs.toFixed(2),reflectionMsPerFrame:+this._reflectMsFrame.toFixed(2),reflectionCalls:this._reflectCalls,reflectionMode:this.reflection?this._reflectMode:null,reflectionClutterHidden:this._clutter.length,occlusion:this._occOn,seenChunks:this._seenChunks,reflectionSkipped:this._reflectSkipped,underwater:this.underwater}}_installOcclusion(){let e=this.game.renderer,t=e?.getContext?.();if(t&&typeof WebGL2RenderingContext<`u`&&t instanceof WebGL2RenderingContext){this._gl=t;for(let e of this.meshes){let t={query:null,pending:!1,issuedFrame:-1,resultFrame:-1,visible:!0,inView:!1,enterFrame:0};this._occ.push(t),e.onBeforeRender=(e,n,r,i,a)=>this._occBegin(t,r,a),e.onAfterRender=()=>this._occEnd(t)}this._onContextLost=()=>{for(let e of this._occ)e.query=null,e.pending=!1,e.resultFrame=-1;this._occQueue.length=0,this._occActive=null},e.domElement?.addEventListener?.(`webglcontextlost`,this._onContextLost)}}_occBegin(e,t,n){if(!this.reflection||!this.occlusionCulling||!e.inView||e.pending||this._occActive||this._inReflect||t!==this.game.camera||n!==this.material)return;let r=this._gl;r.isContextLost()||(e.query||=r.createQuery(),e.query&&(r.beginQuery(r.ANY_SAMPLES_PASSED_CONSERVATIVE,e.query),this._occActive=e))}_occEnd(e){this._occActive===e&&(this._gl.endQuery(this._gl.ANY_SAMPLES_PASSED_CONSERVATIVE),this._occActive=null,e.pending=!0,e.issuedFrame=this._frame,this._occQueue.push(e))}_pollOcclusion(){let e=this._gl;if(!e)return;this._occActive&&this._occEnd(this._occActive);let t=this._occQueue;if(!t.length||this._wanted&&this._frame-this._occLastPoll<ue)return;this._occLastPoll=this._frame;let n=0;for(;n<t.length;){let r=t[n];if(r.query&&!e.getQueryParameter(r.query,e.QUERY_RESULT_AVAILABLE))break;r.query&&(r.visible=!!e.getQueryParameter(r.query,e.QUERY_RESULT),r.resultFrame=r.issuedFrame),r.pending=!1,n++}n&&t.splice(0,n)}addReflectionListener(e){return e&&this._listeners.add(e),()=>this._listeners.delete(e)}_installSceneHook(){let e=this.game.scene,t=this,n=e.onBeforeRender;this._sceneHook=function(e,r,i,a){n&&n.call(this,e,r,i,a),t._onSceneRender(i)},this._prevSceneHook=n,e.onBeforeRender=this._sceneHook}_onSceneRender(e){this._pending&&!this._inReflect&&this.reflection&&(e!==this.game.camera||this.game.scene.overrideMaterial||this._renderReflection(e,!0))}_clutterList(){let e=this.game.systems.nature?.layer?.root??null;if(!e)return this._clutter.length=0,this._clutter;if(e===this._clutterRoot&&e.children.length===this._clutterN)return this._clutter;this._clutterRoot=e,this._clutterN=e.children.length,this._clutter.length=0;for(let t of e.children){if(!t.isMesh)continue;if(t.userData?.noReflect){this._clutter.push(t);continue}let e=t.geometry;e&&(e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere&&e.boundingSphere.radius<this._clutterR&&this._clutter.push(t))}return this._clutter}_callListeners(e,t){for(let n of this._listeners)try{n[e]?.(t)}catch(t){console.warn(`[water] reflection listener ${e}() failed`,t)}}_renderReflection(e,t){let n=this.game,r=this.reflection,i=this.uniforms;if(this._pending=!1,!r)return;let a=n.scene,o=this._hidden;o.length=0,o.push(this.group);let s=n.systems.grass;s?.group&&o.push(s.group);let c=n.systems.sky;c?.rain?.mesh&&o.push(c.rain.mesh);for(let e of this._clutterList())e.visible&&o.push(e);let l=a.matrixWorldAutoUpdate;t&&(a.matrixWorldAutoUpdate=!1);let u=n.renderer.info.render,d=u.calls,f=performance.now();this._inReflect=!0;let p=this._listeners;p.size&&this._callListeners(`begin`,e);try{r.render(a,e,o),i.uWReflectMat.value.copy(r.textureMatrix)}catch(e){console.warn(`[water] reflection render failed; disabling reflections`,e),r.dispose(),this.reflection=null,i.uWReflectK.value=0,i.tWReflect.value=null}finally{p.size&&this._callListeners(`end`,e),a.matrixWorldAutoUpdate=l,this._inReflect=!1}t&&(this._hookMisses=0),this._reflectMode=t?`scene-hook`:`update`;let m=performance.now()-f;this._reflectMs=this._reflectMs?this._reflectMs*.9+m*.1:m,this._reflectCalls=u.calls-d,this._renderedThisFrame=!0,this._lastReflectMs=m}update(e){if(!this.ready)return;let t=this.game,n=this.uniforms,r=t.sharedUniforms;this._frame++,n.uWTime.value=(r?.uTime?.value??this._frame/60)%3600;let i=r?.uWindDir?.value,a=r?.uWindStrength?.value??.5;this._wind=e>0?_(this._wind,a,1.5,e):a,i&&n.uWWind.value.set(i.x,i.y,y(this._wind,0,1.3));let o=t.weather?.raining?y(t.weather.intensity??.6,.15,1):0;this._rain=e>0?_(this._rain,o,.8,e):o,n.uWRain.value=this._rain,this.underwater=this._computeUnderwater();let s=t.systems.sky,c=t.time?.daylight??1;if(this.underwater&&t.scene.fog?.color)n.uWUnder.value.copy(t.scene.fog.color).multiplyScalar(1.4);else{let e=.08+.92*c;n.uWUnder.value.setRGB(.014*e,.055*e,.06*e)}let l=n.uWHorizon.value;if(s?.hemiLight){let e=s.hemiLight.color,n=s.sunColor,r=(s.sunIntensity??0)*Math.max(.15,s.lightDir?.y??.5),i=t.scene.fog?.color,a=.028*(e.r*.55+(n?.r??1)*r*.3),o=.048*(e.g*.55+(n?.g??1)*r*.3),c=.03*(e.b*.55+(n?.b??1)*r*.3),u=.16;l.x=i?a*.84+i.r*u:a,l.y=i?o*.84+i.g*u:o,l.z=i?c*.84+i.b*u:c}else{let e=.05+.4*c;l.x=.05*e,l.y=.08*e,l.z=.07*e}let u=t.camera;u.updateMatrixWorld(),fe.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),de.setFromProjectionMatrix(fe),this._pollOcclusion();let d=!!(this._gl&&this.reflection&&this.occlusionCulling);if(d&&!this._occOn)for(let e of this._occ)e.resultFrame=-1;let f=0,p=0,m=1/0;for(let e=0;e<this.meshes.length;e++){let t=this.meshes[e].geometry,n=this._occ[e];if(de.intersectsBox(t.boundingBox)){if(f++,n&&!n.inView&&(n.inView=!0,n.enterFrame=this._frame),!d||!n||n.resultFrame<n.enterFrame||n.visible){p++;let e=t.boundingSphere;m=Math.min(m,Math.max(0,pe.copy(e.center).distanceTo(u.position)-e.radius))}}else n&&(n.inView=!1)}this._visibleChunks=f,this._seenChunks=p,this._occOn=d,this._reflectMsFrame=this._reflectMsFrame*.9+(this._renderedThisFrame?this._lastReflectMs:0)*.1,this._renderedThisFrame=!1,this._pending&&=(++this._hookMisses>=3&&!this._directReflect&&(this._directReflect=!0,console.info(`[water] main-render hook not reached; rendering reflections from update()`)),!1);let h=this.reflection;if(h){let e=!this.underwater&&u.position.y>this.waterLevel+.05&&s?.underwater!==!0,r=p>0&&m<700&&e;p===0&&f>0&&e&&d&&this._reflectSkipped++;let i=r&&!this._wanted;this._wanted=r,n.uWReflectK.value=r||h.valid?1:0,r&&(i||this._frame%this._reflectEvery===0||!h.valid)&&(!h.valid||this._directReflect||t.scene.onBeforeRender!==this._sceneHook?this._renderReflection(u,!1):this._pending=!0),!r&&!h.valid&&(n.uWReflectK.value=0)}else this._wanted=!1}dispose(){let e=this.game.scene;if(this._sceneHook&&e.onBeforeRender===this._sceneHook&&(e.onBeforeRender=this._prevSceneHook),this._pending=!1,this._gl){if(this._occActive&&this._occEnd(this._occActive),!this._gl.isContextLost())for(let e of this._occ)e.query&&this._gl.deleteQuery(e.query);this._occ.length=0,this._occQueue.length=0,this._onContextLost&&this.game.renderer.domElement?.removeEventListener?.(`webglcontextlost`,this._onContextLost)}for(let e of this.meshes)e.geometry.dispose();this.material?.dispose(),this.data?.texture.dispose(),this.detailTexture?.dispose(),this._ownNormalTex?.dispose(),this.reflection?.dispose(),this.group.removeFromParent()}};export{me as default};