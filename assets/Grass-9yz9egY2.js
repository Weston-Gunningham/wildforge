import{$ as e,$t as t,Bt as n,C as r,Lt as i,M as a,N as o,Ot as s,Q as c,R as l,St as u,Tt as d,U as f,Ut as p,Vt as m,Wt as h,Y as g,Yt as _,an as v,cn as y,ct as b,dn as x,fn as S,gt as C,h as w,m as T,on as E,qt as D,rt as O,st as k,tt as ee,un as A,x as te,xt as j,yt as ne,z as M}from"./index-NImESDjG.js";function re({slots:e=640,seed:t=1337}={}){let n=te(t),r=[],i=Math.PI*2,a=Math.round(e*.85),o=0;for(;o<a;){let e=n()*4,t=n()*4,s=Math.min(a-o,3+Math.floor(n()*6)),c=.06+n()*.14,l=n();for(let a=0;a<s;a++){let a=n()*i,s=Math.sqrt(n())*c,u=(e+Math.cos(a)*s+4)%4,d=(t+Math.sin(a)*s+4)%4;r.push({kind:0,x:u,z:d,facing:n()*Math.PI,lean:a+(n()-.5)*.8,group:l,size:n(),rank:n(),rand:n()}),o++}}let s=Math.round(e*.085);for(o=0;o<s;){let e=n()*4,t=n()*4,a=Math.min(s-o,1+Math.floor(n()*3)),c=n();for(let s=0;s<a;s++){let a=n()*i,s=n()*.18;r.push({kind:1,x:(e+Math.cos(a)*s+4)%4,z:(t+Math.sin(a)*s+4)%4,facing:n()*i,lean:n()*i,group:c,size:n(),rank:n(),rand:n()}),o++}}let l=e-r.length;for(o=0;o<l;){let e=.3+n()*3.4,t=.3+n()*3.4,a=Math.min(l-o,5+Math.floor(n()*3)),s=n(),c=n(),u=n(),d=n()*i;for(let l=0;l<a;l++)r.push({kind:3,x:e,z:t,facing:d+l/a*i+(n()-.5)*.5,lean:.55+n()*.35,group:s,size:u,rank:c,rand:n()}),o++}r.sort((e,t)=>e.rank-t.rank);let u=r.length;r.forEach((e,t)=>e.rank=(t+.5)/u);let d=[],f=[],p=[],m=[],h=[],g=new Uint32Array(u+1),_=(e,t,n,r,i=0,a=0)=>(d.push(t,n,r),f.push(i,a),p.push(e.x,e.z,e.rank,e.rand),m.push(e.facing,e.lean,e.group,e.size),d.length/3-1),y=(e,t,n)=>{let r=d.length/3;for(let r=0;r<t.length-1;r++)_(e,t[r],-1,n),_(e,t[r],1,n);let i=_(e,1,0,n);for(let e=0;e<t.length-2;e++){let t=r+e*2;h.push(t,t+1,t+2,t+1,t+3,t+2)}let a=r+(t.length-2)*2;h.push(a,a+1,i)};for(let e=0;e<u;e++){let t=r[e];if(t.kind===0)y(t,[0,.38,.72,1],0);else if(t.kind===3)y(t,[0,.25,.5,.75,1],3);else{y(t,[0,.55,1],1);let e=_(t,1,0,2,0,0),n=[];for(let e=0;e<10;e++)n.push(_(t,1,0,2,e/10*i,e%2==0?1:.42));for(let t=0;t<10;t++)h.push(e,n[t],n[(t+1)%10])}g[e+1]=h.length}return{attrs:{position:new c(d,3),normal:new c(new Float32Array(d.length).fill(0).map((e,t)=>+(t%3==1)),3),aExtra:new c(f,2),aBlade:new c(p,4),aBlade2:new c(m,4)},index:d.length/3>65535?new E(h,1):new v(h,1),slots:u,vertices:d.length/3,indexCountFor(e){let t=Math.max(0,Math.min(u,Math.ceil(e*u)));return g[t]}}}var N=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function ie(e,t=null,{exactShore:r=!1,exactSnow:i=!1,snowline:a=null}={}){let o=e.half,s=Math.floor(e.size/4)+1,c=e.waterLevel??0,u=Number.isFinite(a)?a:(e.snowline??112)-28,d=t&&t.length===s*s*4,p=new Uint8Array(s*s*4),m=r||i?new Uint8Array(s*s):null,h={x:0,y:1,z:0};for(let n=0;n<s;n++){let a=-o+n*4;for(let l=0;l<s;l++){let f=-o+l*4,g=(n*s+l)*4,_=e.getHeight(f,a);e.getNormal(f,a,h);let v=1-h.y,y,b,x,S;d?(y=t[g]/255,b=t[g+1]/255,x=t[g+2]/255,S=t[g+3]/255):(y=e.meadowMask?e.meadowMask(f,a):.3,b=e.forestDensity?e.forestDensity(f,a):.5,x=e.waterSDF?1-N(0,14,e.waterSDF(f,a)):0,S=e.distanceToRuins?1-N(12,27,e.distanceToRuins(f,a).distance):0);let C=N(c+.45,c+1.1,_)*(1-x*N(3.1,1.8,_)),w=1;w*=1-N(.3,.42,v),w*=1-.8*N(.22,.34,v),w*=1-.85*N(50,68,_)*N(.08,.22,v),w*=1-N(.3,.8,S);let T=N(.45,.95,b)*(1-y*.9);w*=1-.55*T;let E=Math.min(1,N(32,72,_)*.85+N(.16,.34,v)*.6),D=1-N(u-14,u+2,_),O=i?1-N(u+2,u+17,_):D,k=w*(r?1:C)*(i?1:D);p[g]=Math.round(Math.max(0,Math.min(1,k))*255),m&&(m[n*s+l]=Math.round(Math.max(0,Math.min(1,w*C*O))*255)),p[g+1]=Math.round(y*255),p[g+2]=Math.round(E*255),p[g+3]=Math.round(T*255)}}let g=new f(p,s,s,n,y);return g.minFilter=C,g.magFilter=C,g.wrapS=g.wrapT=l,g.generateMipmaps=!1,g.colorSpace=``,g.name=`grass_mask`,g.needsUpdate=!0,{texture:g,rect:new S(-o,-o,1/(4*s),.5/s),data:p,size:s,sample:(e,t)=>{let n=Math.min(s-1,Math.max(0,Math.round((e+o)/4))),r=Math.min(s-1,Math.max(0,Math.round((t+o)/4))),i=(r*s+n)*4;return{density:m?m[r*s+n]/255:p[i]/255,meadow:p[i+1]/255,dry:p[i+2]/255,forest:p[i+3]/255}},exactShore:r,exactSnow:i,snowline:u}}var ae=class{constructor(e,t=.5,n=null){this.res=t,this.trailFn=n,this.W=Math.ceil(2*(e+12)/t/4)*4;let r=this.W;this.data=new Uint8Array(r*r*2),this.texture=new f(this.data,r,r,m,y),this.texture.unpackAlignment=1,this.texture.minFilter=C,this.texture.magFilter=C,this.texture.wrapS=this.texture.wrapT=h,this.texture.generateMipmaps=!1,this.texture.colorSpace=``,this.texture.name=`grass_detail_window`,this.ox=null,this.oz=null,this.exclusions=new Set,this.dirty=!1,this.uploads=0}get uvScale(){return 1/(this.res*this.W)}_texel(e,t){let n=this.W,r=(e%n+n)%n;return((t%n+n)%n*n+r)*2}_compute(e,t){let n=(e+.5)*this.res,r=(t+.5)*this.res,i=0;for(let e of this._active){let t=n-e.x,a=r-e.z,o=t*t+a*a;if(o>e.outer2)continue;let s=1-N(e.r-.35,e.r+.2,Math.sqrt(o));s>i&&(i=s)}let a=0;if(this.trailFn)try{a=this.trailFn(n,r)||0}catch{a=0}let o=this._texel(e,t);this.data[o]=Math.round(Math.min(1,i)*255),this.data[o+1]=Math.round(Math.min(1,Math.max(0,a))*255)}_fill(e,t,n,r){if(t<=e||r<=n)return;let i=this.res,a=e*i,o=t*i,s=n*i,c=r*i;this._active=[];for(let e of this.exclusions)e.x+e.r+.3<a||e.x-e.r-.3>o||e.z+e.r+.3<s||e.z-e.r-.3>c||this._active.push(e);for(let i=n;i<r;i++)for(let n=e;n<t;n++)this._compute(n,i);this.dirty=!0}update(e,t,n=8){let r=this.W,i=Math.floor(e/this.res)-r/2,a=Math.floor(t/this.res)-r/2;if(this.ox===null||Math.abs(i-this.ox)>=r||Math.abs(a-this.oz)>=r)this.ox=i,this.oz=a,this._fill(i,i+r,a,a+r);else if(Math.abs(i-this.ox)>=n||Math.abs(a-this.oz)>=n){let e=this.ox,t=this.oz;i>e?this._fill(e+r,i+r,a,a+r):i<e&&this._fill(i,e,a,a+r);let n=Math.max(i,e),o=Math.min(i,e)+r;a>t?this._fill(n,o,t+r,a+r):a<t&&this._fill(n,o,a,t),this.ox=i,this.oz=a}return this.flush()}flush(){return this.dirty?(this.dirty=!1,this.texture.needsUpdate=!0,this.uploads++,!0):!1}touch(e,t,n){if(this.ox===null)return;let r=this.res,i=Math.floor((e-n-.4)/r),a=Math.ceil((e+n+.4)/r)+1,o=Math.floor((t-n-.4)/r),s=Math.ceil((t+n+.4)/r)+1;i=Math.max(i,this.ox),o=Math.max(o,this.oz),a=Math.min(a,this.ox+this.W),s=Math.min(s,this.oz+this.W),this._fill(i,a,o,s)}addExclusion(e){e.outer2=(e.r+.25)*(e.r+.25),this.exclusions.add(e),this.touch(e.x,e.z,e.r)}removeExclusion(e){return this.exclusions.delete(e)?(this.touch(e.x,e.z,e.r),!0):!1}invalidate(){this.ox!==null&&this._fill(this.ox,this.ox+this.W,this.oz,this.oz+this.W)}exclusionAt(e,t){let n=0;for(let r of this.exclusions){let i=Math.hypot(e-r.x,t-r.z);i>r.r+.3||(n=Math.max(n,1-N(r.r-.35,r.r+.2,i)))}return n}dispose(){this.texture.dispose()}};function oe(){return{tGrassH:{value:null},uGrassHInfo:{value:new S(512,1025,0,1)},tGrassMask:{value:null},uGrassMaskRect:{value:new S(-512,-512,1/1028,.5/257)},tGrassDetail:{value:null},uGrassDetailScale:{value:1/128},tGrassPick:{value:null},uGrassPickRect:{value:new S(0,0,1,0)},uGrassSnow:{value:84},tGrassNoise:{value:null},uGrassCam:{value:new x},uGrassRange:{value:new S(11,24,42,34)},uGrassLod:{value:new x(.4,.16,1)},uGrassTime:{value:0},uGrassWindDir:{value:new A(1,0)},uGrassWind:{value:.4},uPlayerPos:{value:new x(0,-1e3,0)},uGrassBenders:{value:[new S,new S,new S]},uGrassColMeadow:{value:new M(.075,.15,.025)},uGrassColForest:{value:new M(.045,.095,.03)},uGrassColDry:{value:new M(.2,.17,.06)},uGrassColFern:{value:new M(.05,.13,.025)},uGrassSunDir:{value:new x(0,1,0)},uGrassTransl:{value:new M(0,0,0)}}}var se=`
uniform highp sampler2D tGrassH;
uniform vec4 uGrassHInfo;
uniform sampler2D tGrassMask;
uniform vec4 uGrassMaskRect;
uniform sampler2D tGrassDetail;
uniform float uGrassDetailScale;
uniform sampler2D tGrassPick;
uniform vec4 uGrassPickRect;
uniform float uGrassSnow;
uniform sampler2D tGrassNoise;
uniform vec3 uGrassCam;
uniform vec4 uGrassRange;
uniform vec3 uGrassLod;
uniform float uGrassTime;
uniform vec2 uGrassWindDir;
uniform float uGrassWind;
uniform vec3 uPlayerPos;
uniform vec4 uGrassBenders[3];
uniform vec3 uGrassColMeadow;
uniform vec3 uGrassColForest;
uniform vec3 uGrassColDry;
uniform vec3 uGrassColFern;
attribute vec2 aExtra;
attribute vec4 aBlade;
attribute vec4 aBlade2;
attribute vec2 aTile;
varying vec3 vGrassCol;
varying vec3 vGrassWorld;
varying vec3 vGrassInfo; // x: t along blade, y: side, z: kind

float grassGround(vec2 xz, out vec2 grad) {
  float last = uGrassHInfo.y - 1.0;
  vec2 f = clamp((xz + uGrassHInfo.x) / uGrassHInfo.w, 0.0, last);
  vec2 i = min(floor(f), vec2(last - 1.0));
  vec2 t = f - i;
  ivec2 ii = ivec2(i);
  float h00 = texelFetch(tGrassH, ii, 0).r;
  float h10 = texelFetch(tGrassH, ii + ivec2(1, 0), 0).r;
  float h01 = texelFetch(tGrassH, ii + ivec2(0, 1), 0).r;
  float h11 = texelFetch(tGrassH, ii + ivec2(1, 1), 0).r;
  grad = vec2(mix(h10 - h00, h11 - h01, t.y), mix(h01 - h00, h11 - h10, t.x)) / uGrassHInfo.w;
  return mix(mix(h00, h10, t.x), mix(h01, h11, t.x), t.y);
}

// The terrain's tint of its grass layer at the root (forest floor is not dry/shore-tinted → mostly neutral under
// trees). .a = straw amount, recovered from the tint's warmth (the dry tint drops blue against red; shore tint and
// brightness do not) so only wfGroundTint's 3 fetches are paid, and only by the parts that use it.
vec4 grassTint(vec2 root, float h, float forest) {
#ifdef WF_GROUND_TINT
  float k = 1.0 - forest * 0.7;
  vec3 t = wfGroundTint(root, h);
  float dry = clamp((1.0 - t.b / max(t.r, 1e-3)) * 1.25, 0.0, 0.8);
  return vec4(mix(vec3(1.0), t, k), dry * k);
#else
  return vec4(1.0, 1.0, 1.0, 0.0);
#endif
}

// Sand coverage of the terrain under a blade root: the terrain splat's rule (terrainMaterial FRAG_SPLAT aSand: shore
// mask × height band with the 23 m macro noise, plus the waterline), or the terrain's own wfGroundSand when it offers one.
float grassSand(vec2 xz, float h) {
#if defined( WF_GROUND_SAND )
  return wfGroundSand(xz, h);
#elif defined( WF_GROUND_TINT )
  float wl = uGrassHInfo.z;
  if (h > max(3.5, wl + 0.1)) return 0.0; // inland: no fetches
  float s = smoothstep(0.1, -0.7, h - wl);
  float shore = textureLod(tWfGroundMask, ((xz + uWfGround.x) / uWfGround.z + 0.5) / uWfGround.y, 0.0).b;
  if (shore > 0.004) {
    float mc = textureLod(tWfGroundNoise, xz * (1.0 / 23.0) + 0.71, 0.0).g;
    s = max(s, shore * smoothstep(3.0, 1.7, h + (mc - 0.5) * 0.9));
  }
  return clamp(s, 0.0, 1.0);
#else
  return 0.0;
#endif
}

// Snow coverage of the terrain under a blade root: the terrain splat's rule (terrainMaterial FRAG_SPLAT aSnow: visual
// snowline, −12/+5 m band, ±11.5 m of macro noise, snow sheds off steep faces). Without the terrain's noise the 4 m mask
// carries a mean-noise snow fade instead (grassMask.js exactSnow).
float grassSnow(vec2 xz, float h, float slope) {
#ifdef WF_GROUND_TINT
  if (h < uGrassSnow - 24.0) return 0.0; // below the lowest noisy snow: no fetches
  float ma = textureLod(tWfGroundNoise, xz * (1.0 / 380.0), 0.0).r;
  float mb = textureLod(tWfGroundNoise, xz * (1.0 / 97.0) + 0.37, 0.0).b;
  float mc = textureLod(tWfGroundNoise, xz * (1.0 / 23.0) + 0.71, 0.0).g;
  float sh = h + (ma - 0.5) * 18.0 + (mc - 0.5) * 5.0;
  float a = smoothstep(uGrassSnow - 12.0, uGrassSnow + 5.0, sh);
  float hi = smoothstep(uGrassSnow - 4.0, uGrassSnow + 14.0, sh);
  return clamp(a * (1.0 - smoothstep(0.36 + 0.2 * hi, 0.62 + 0.2 * hi, slope + (mb - 0.5) * 0.1)), 0.0, 1.0);
#else
  return 0.0;
#endif
}

// Ground pickups near the blade root (pickupWindow.js): x = flatten (short stubble), y = clear (no flowers / ferns).
// Fades out over the last 4 m of the covered radius; nothing (no fetch) beyond it.
vec2 grassPickup(vec2 xz, float dist) {
  if (dist >= uGrassPickRect.w) return vec2(0.0);
  vec2 uv = (xz - uGrassPickRect.xy) * uGrassPickRect.z;
  if (uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0) return vec2(0.0);
  return texture2D(tGrassPick, uv).rg * (1.0 - smoothstep(uGrassPickRect.w - 4.0, uGrassPickRect.w, dist));
}

void grassBuild(out vec3 P, out vec3 N) {
  float t = position.x;
  float side = position.y;
  float kind = position.z;
  vec2 root = aTile + aBlade.xy;
  float rank = aBlade.z;
  float rnd = aBlade.w;
  float facing = aBlade2.x;
  float lean = aBlade2.y;
  float grp = aBlade2.z;
  float sz = aBlade2.w;
  vGrassInfo = vec3(t, side, kind);

  vec2 grad;
  float h = grassGround(root, grad);
  vec3 tn = normalize(vec3(-grad.x, 1.0, -grad.y));
  vec4 m = texture2D(tGrassMask, (root - uGrassMaskRect.xy) * uGrassMaskRect.z + uGrassMaskRect.w);
  vec2 det = texture2D(tGrassDetail, root * uGrassDetailScale).rg;
  vec4 nz = texture2D(tGrassNoise, root * 0.031);
  float local = (1.0 - det.r) * (1.0 - det.g * 0.92) * smoothstep(uGrassHInfo.z + 0.4, uGrassHInfo.z + 0.95, h) * (1.0 - grassSand(root, h));
  local *= 1.0 - smoothstep(0.0, 0.7, grassSnow(root, h, 1.0 - tn.y));
  float dens = m.r * local;
  float meadow = m.g;
  float dry = m.b;
  float forest = m.a;
  // edge density: the mask density without the forest-floor thinning (sparse forest grass is not an edge) × the local
  // cuts. edgeK → 0 at shores, trail and plot edges, bare slopes: short tufts there instead of scattered spikes.
  float edge = clamp(m.r / max(1.0 - 0.55 * forest, 0.45), 0.0, 1.0) * local;
  float edgeK = smoothstep(0.05, 0.6, edge);

  // distance LOD: visible rank fraction, blade widening, edge fade
  float dist = distance(root, uGrassCam.xz);
  float relFrac = mix(1.0, uGrassLod.x, smoothstep(uGrassRange.x - 6.0, uGrassRange.x - 3.0, dist));
  relFrac = mix(relFrac, uGrassLod.y, smoothstep(uGrassRange.y - 6.0, uGrassRange.y - 3.0, dist));
  float frac = relFrac * uGrassLod.z; // fraction of the patch's ranks drawn at this distance
  float fade = 1.0 - smoothstep(uGrassRange.w, uGrassRange.z, dist);
  float widen = clamp(inversesqrt(max(relFrac, 0.05)), 1.0, 2.5);
  float band = frac * 0.15 + 0.004;
  vec2 pick = grassPickup(root, dist);

  float scale;
  if (kind < 0.5) {
    float thr = dens * mix(0.62, 1.0, smoothstep(0.2, 0.7, nz.r)) * frac;
    // sparse ground keeps whole tufts (the tuft's shared random, scaled to the rank range → same expected density)
    // rather than one lone blade of each; the second factor is the plain LOD rank cut (matches the ring draw ranges)
    float er = mix(grp * frac, rank, smoothstep(0.15, 0.55, edge));
    scale = (1.0 - smoothstep(thr - band, thr, er)) * (1.0 - smoothstep(frac - band, frac, rank));
  } else if (kind < 2.5) {
    // flowers stay inside the sward (no lone stalks on the sandy fringe)
    float fp = smoothstep(0.36, 0.7, nz.g) * meadow * (1.0 - dry) * step(0.2, dens) * smoothstep(0.3, 0.7, edge);
    scale = step(grp, fp * 0.9) * (1.0 - smoothstep(frac - band, frac, rank)) * (1.0 - smoothstep(0.2, 0.6, pick.y));
  } else {
    float fp = smoothstep(0.32, 0.7, nz.b) * forest * (1.0 - meadow) * step(0.04, dens);
    scale = step(grp, fp * 0.85) * (1.0 - smoothstep(frac - band, frac, rank)) * (1.0 - smoothstep(0.2, 0.75, pick.y));
  }
  scale *= fade;
  if (scale < 0.02) {
    P = vec3(root.x, h - 0.05, root.y);
    N = vec3(0.0, 1.0, 0.0);
    vGrassCol = vec3(0.0);
    return;
  }

  // wind: travelling gusts + sway + flutter
  float gust = smoothstep(0.38, 0.88, texture2D(tGrassNoise, root * 0.019 - uGrassWindDir * (uGrassTime * 0.075)).a);
  float ph = uGrassTime * (1.5 + rnd * 0.9) + dot(root, vec2(0.37, 0.29)) * 1.7 + rnd * 6.283;
  float sway = sin(ph) * 0.6 + sin(ph * 2.3 + 1.7) * 0.4;
  float ws = uGrassWind;
  vec2 bend = uGrassWindDir * (ws * (0.1 + 0.8 * gust) + (0.035 + 0.11 * ws) * sway);
  bend += vec2(-uGrassWindDir.y, uGrassWindDir.x) * (sin(ph * 1.7 + 0.5) * 0.05 * (0.35 + ws));
  // interaction: bend away from the player and nearby animals
  {
    vec2 d = root - uPlayerPos.xz;
    float dd = length(d);
    float k = (1.0 - smoothstep(0.2, 1.05, dd)) * (1.0 - smoothstep(0.8, 2.2, abs(uPlayerPos.y - h)));
    bend += d / max(dd, 1e-3) * (k * 1.4);
  }
  for (int i = 0; i < 3; i++) {
    vec4 b = uGrassBenders[i];
    vec2 d = root - b.xz;
    float dd = length(d);
    float k = (1.0 - smoothstep(b.w * 0.35, b.w, dd)) * step(0.01, b.w);
    bend += d / max(dd, 1e-3) * (k * 1.1);
  }
  float gustLight = gust * ws; // bent blades show their lighter backs

  if (kind < 0.5) {
    // ---------------------------------------------------------------- grass blade
    float H = mix(0.3, 0.6, meadow) * mix(1.0, 0.72, forest) * mix(1.0, 0.78, dry) * (0.55 + 0.9 * sz) * mix(0.8, 1.15, nz.r) * scale;
    H *= mix(0.25, 1.0, edgeK) * mix(1.0, 0.1, pick.x); // pickups: trodden-down stubble around them
    float Wd = 0.034 * (0.75 + 0.55 * rnd) * widen * mix(1.0, 0.72, dry) * mix(0.75, 1.0, edgeK);
    vec2 B = vec2(cos(lean), sin(lean)) * (0.16 + 0.34 * rnd) + bend;
    float bl = length(B);
    float yk = 1.0 / (1.0 + 0.6 * bl * bl);
    vec2 off = B * (H * t * t);
    vec2 s = vec2(cos(facing), sin(facing));
    float w = Wd * pow(max(1.0 - t * t, 0.0), 0.75) * side;
    P = vec3(root.x + off.x + s.x * w, h + H * t * yk, root.y + off.y + s.y * w);
    vec3 along = normalize(vec3(B.x * 2.0 * t * H, H * yk + 1e-4, B.y * 2.0 * t * H));
    vec3 across = vec3(s.x, 0.0, s.y);
    vec3 bn = normalize(cross(across, along));
    if (dot(bn, uGrassCam - P) < 0.0) bn = -bn;
    bn = normalize(bn + across * (side * 0.4));
    N = normalize(tn * 0.72 + bn * 0.28 + vec3(0.0, 0.25, 0.0));
    vec3 c = mix(uGrassColForest, uGrassColMeadow, meadow);
    c = mix(c, uGrassColDry, dry * 0.85);
    c *= 0.8 + 0.4 * rnd;
    vec4 gt = grassTint(root, h, forest);
#ifdef WF_GROUND_TINT
    c *= gt.rgb;
#else
    c = mix(c, c * vec3(1.3, 1.12, 0.55), smoothstep(0.55, 0.85, nz.g) * 0.45 * (1.0 - forest));
#endif
    // a share of dry, straw-coloured blades ties the blades to the straw in the ground texture (many more in the
    // terrain's dry patches)
    float straw = step(0.86 - gt.a * 0.4, fract(rnd * 7.13 + grp * 3.1)) * (1.0 - forest * 0.7);
    c = mix(c, uGrassColDry * (0.9 + 0.3 * rnd) * mix(vec3(1.0), gt.rgb, 0.5), straw * 0.85);
    // dark roots = self-shadowing inside a dense sward; lone edge tufts are lit down to the ground
    vGrassCol = c * mix(mix(0.9, 0.68, edgeK), 1.25 + gustLight * 0.25, t);
  } else if (kind < 2.5) {
    // ---------------------------------------------------------------- wildflower (stem + 5-petal head)
    float H = (0.3 + 0.3 * sz) * mix(0.85, 1.1, meadow) * mix(0.6, 1.0, edgeK) * scale;
    vec2 B = vec2(cos(lean), sin(lean)) * 0.12 + bend * 0.85;
    float bl = length(B);
    float yk = 1.0 / (1.0 + 0.6 * bl * bl);
    vec2 s = vec2(cos(facing), sin(facing));
    if (kind < 1.5) {
      vec2 off = B * (H * t * t);
      float w = 0.0055 * widen * side * (1.0 - t * 0.5);
      P = vec3(root.x + off.x + s.x * w, h + H * t * yk, root.y + off.y + s.y * w);
      N = normalize(tn * 0.6 + vec3(0.0, 0.5, 0.0));
      vGrassCol = uGrassColMeadow * vec3(0.85, 1.0, 0.75) * grassTint(root, h, forest).rgb * mix(0.45, 1.0, t);
    } else {
      vec3 top = vec3(root.x + B.x * H, h + H * yk, root.y + B.y * H);
      float hs = (0.036 + 0.026 * rnd) * min(widen, 1.7) * smoothstep(0.0, 0.25, scale);
      float a = aExtra.x + facing;
      float r = aExtra.y * hs;
      vec2 tilt = B * 0.6;
      P = top + vec3(cos(a) * r, r * (0.3 + 0.25 * aExtra.y) - dot(vec2(cos(a), sin(a)) * r, tilt), sin(a) * r);
      N = normalize(vec3(cos(a) * 0.25 * aExtra.y - tilt.x, 1.0, sin(a) * 0.25 * aExtra.y - tilt.y));
      float ci = fract(grp * 7.31 + rnd * 0.13) * 4.0;
      vec3 fc = ci < 1.0 ? vec3(0.78, 0.78, 0.72) : ci < 2.0 ? vec3(0.85, 0.55, 0.04) : ci < 3.0 ? vec3(0.32, 0.12, 0.55) : vec3(0.13, 0.22, 0.75);
      vec3 centre = ci < 1.0 ? vec3(0.85, 0.6, 0.05) : ci < 2.0 ? vec3(0.55, 0.3, 0.02) : vec3(0.9, 0.78, 0.3);
      vGrassCol = mix(centre, fc, step(0.01, aExtra.y));
      vGrassInfo.x = 1.0;
    }
  } else {
    // ---------------------------------------------------------------- fern frond (arching, lanceolate)
    float R = (0.36 + 0.34 * sz) * scale * mix(1.0, 1.15, forest);
    float Hh = R * (0.6 + 0.25 * rnd);
    vec2 dir = vec2(cos(facing), sin(facing));
    float yv = Hh * (2.2 * t - 1.75 * t * t);
    vec2 hor = dir * (R * t * lean) + bend * (0.3 * t * t * R);
    vec2 s = vec2(-dir.y, dir.x);
    float wprof = 0.17 * R * pow(sin(3.14159 * min(t, 0.985)), 0.7) * (1.0 - 0.25 * t);
    P = vec3(root.x + hor.x + s.x * wprof * side, h + yv + abs(side) * 0.012 * R, root.y + hor.y + s.y * wprof * side);
    N = normalize(tn * 0.45 + vec3(0.0, 0.8, 0.0) + vec3(dir.x, 0.0, dir.y) * ((t - 0.45) * 0.7));
    vGrassCol = uGrassColFern * grassTint(root, h, forest).rgb * (0.78 + 0.44 * fract(grp * 13.7)) * mix(0.5, 1.08, t);
  }
}
`,ce=`
uniform vec3 uGrassSunDir;
uniform vec3 uGrassTransl;
varying vec3 vGrassCol;
varying vec3 vGrassWorld;
varying vec3 vGrassInfo;
`,le=`
  vec3 gCol = vGrassCol;
  float gT = vGrassInfo.x;
  float gSide = vGrassInfo.y;
  if (vGrassInfo.z > 2.5) {
    // fern: leaflet grooves along the frond, lighter midrib
    float lf = abs(fract(gT * 15.0 + abs(gSide) * 0.9) - 0.5);
    gCol *= mix(0.62, 1.0, smoothstep(0.05, 0.22, lf)) * (1.0 + 0.25 * (1.0 - smoothstep(0.0, 0.25, abs(gSide))));
  } else if (vGrassInfo.z < 0.5) {
    gCol *= 1.0 - 0.14 * abs(gSide);
  }
  diffuseColor.rgb = gCol;
`,ue=`
  float faceDirection = 1.0;
  vec3 normal = normalize( vNormal );
  vec3 nonPerturbedNormal = normal;
`,de=`
  {
    // translucency: light through thin blades when looking toward the sun (shadow-aware)
    vec3 gV = normalize(cameraPosition - vGrassWorld);
    float gBack = pow(clamp(dot(-gV, uGrassSunDir), 0.0, 1.0), 3.0);
    vec3 gWN = (vec4(normal, 0.0) * viewMatrix).xyz;
    float gNdl = max(dot(gWN, uGrassSunDir), 0.3);
    vec3 gExpect = diffuseColor.rgb * uGrassTransl * (gNdl * RECIPROCAL_PI);
    float gShadow = clamp(dot(reflectedLight.directDiffuse, vec3(1.0)) / max(dot(gExpect, vec3(1.0)), 1e-5), 0.0, 1.0);
    reflectedLight.directDiffuse += diffuseColor.rgb * uGrassTransl * (gBack * 0.42 * gT * gShadow) * vec3(1.0, 1.12, 0.55);
  }
`;function P(e,t=null){let n=new d({color:0xffffff,side:2});n.name=`GrassBlades`;let r=t?.glsl&&t?.uniforms?t:null;return n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),r&&Object.assign(t.uniforms,r.uniforms);let n=r&&/float\s+wfGroundSand\s*\(/.test(r.glsl)?`#define WF_GROUND_SAND
`:``,i=r?`#define WF_GROUND_TINT\n${n}${r.glsl}\n`:``;t.vertexShader=t.vertexShader.replace(`#include <common>`,()=>`#include <common>\n${i}${se}`).replace(`#include <beginnormal_vertex>`,`vec3 grassP; vec3 objectNormal; grassBuild(grassP, objectNormal); vGrassWorld = grassP;`).replace(`#include <begin_vertex>`,`vec3 transformed = grassP;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n${ce}`).replace(`#include <color_fragment>`,le).replace(`#include <normal_fragment_begin>`,ue).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${de}`)},n.customProgramCacheKey=()=>r?`wf-grass-6t`:`wf-grass-6`,n}var F=`
attribute vec4 aSeed;
uniform float uTime;
uniform float uK;
uniform float uScale;
varying float vI;
void main() {
  vec3 p = position;
  float t = uTime * (0.22 + aSeed.x * 0.25) + aSeed.y * 40.0;
  p += vec3(
    sin(t * 1.3 + aSeed.z * 6.0) * 1.3 + sin(t * 2.9 + aSeed.w * 3.0) * 0.35,
    sin(t * 0.9 + aSeed.w * 6.0) * 0.45 + sin(t * 2.1) * 0.12,
    cos(t * 1.1 + aSeed.x * 6.0) * 1.3 + cos(t * 2.3 + aSeed.y) * 0.35);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float ph = uTime * (0.55 + aSeed.w * 0.5) + aSeed.z * 31.0;
  float blink = pow(max(sin(ph), 0.0), 3.0) * (0.8 + 0.2 * sin(ph * 7.0));
  vI = blink * uK;
  float d = max(-mv.z, 0.4);
  gl_PointSize = (vI > 0.004 && position.y > -500.0) ? clamp(uScale * 0.3 / d, 3.0, 64.0) : 0.0;
}
`,I=`
uniform vec3 uColor;
varying float vI;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * 8.0);
  float halo = exp(-r2 * 2.6) * 0.35;
  gl_FragColor = vec4(uColor * (core * 2.5 + halo) * vI, 0.0);
}
`,L=class{constructor(e=70){this.count=e,this.radius=30;let n=new Float32Array(e*3),r=new Float32Array(e*4);for(let t=0;t<e;t++){n[t*3+1]=-1e3;for(let e=0;e<4;e++)r[t*4+e]=Math.random()}this.geometry=new o,this.posAttr=new a(n,3).setUsage(g),this.geometry.setAttribute(`position`,this.posAttr),this.geometry.setAttribute(`aSeed`,new a(r,4)),this.geometry.boundingSphere=new t(new x,1e5),this.uniforms={uTime:{value:0},uK:{value:0},uScale:{value:600},uColor:{value:new M(1,.86,.32).multiplyScalar(7)}},this.material=new _({name:`Fireflies`,vertexShader:F,fragmentShader:I,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,fog:!1}),this.points=new i(this.geometry,this.material),this.points.name=`Fireflies`,this.points.frustumCulled=!1,this.points.renderOrder=12,this.points.visible=!1,this._timer=0,this._cursor=0}update(e,t,n,r,i,a,o){if(this.uniforms.uTime.value=t,this.uniforms.uK.value=i,this.points.visible=i>.01,this.uniforms.uScale.value=o/(2*Math.tan(ne.degToRad(n.fov)*.5)),!this.points.visible||(this._timer-=e,this._timer>0))return;this._timer=.25;let s=n.position,c=this.posAttr.array,l=this.radius,u=!1,d=this.count,f=Math.max(4,Math.ceil(d/6));for(let e=0;e<f;e++){let e=this._cursor;this._cursor=(this._cursor+1)%d;let t=e*3,n=c[t]-s.x,i=c[t+2]-s.z;if(!(c[t+1]>-500&&n*n+i*i<l*l&&Math.random()>.02)){c[t+1]=-1e3;for(let e=0;e<6;e++){let e=Math.random()*Math.PI*2,n=3+Math.random()**.8*(l-3),i=s.x+Math.cos(e)*n,o=s.z+Math.sin(e)*n;if(r.inBounds?.(i,o,4)&&a(i,o)){c[t]=i,c[t+1]=r.getHeight(i,o)+.35+Math.random()*1.5,c[t+2]=o;break}}u=!0}}u&&(this.posAttr.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}},R=[`fiber_plant`],z={stick_pickup:[.5,.04],feather_pickup:[.1,.03],rock_pickup:[0,.26],flint_pickup:[0,.05],mushroom_pickup:[0,.18],glowcap_pickup:[0,.14],runestone_pickup:[0,.26],fiber_plant:[0,.3]},B=[0,.15],V=.1,fe=.36,pe=.25,H=.7,U=6,W=4,me=.4,G=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},he=class{constructor(e,t,n=.25){this.radius=e,this.res=n,this.W=Math.ceil(2*(e+W+1.5)/n/4)*4;let r=this.W;this.data=new Uint8Array(r*r*2),this.texture=new f(this.data,r,r,m,y),this.texture.unpackAlignment=1,this.texture.minFilter=C,this.texture.magFilter=C,this.texture.wrapS=this.texture.wrapT=l,this.texture.generateMipmaps=!1,this.texture.colorSpace=``,this.texture.name=`grass_pickup_window`,this.texture.needsUpdate=!0,this.rect=new S(0,0,1/(n*r),e);let i=new Set(R);for(let[e,n]of Object.entries(t||{}))n?.kind===`pickup`&&i.add(n.id??e);this.ids=i,this.cx=null,this.cz=null,this._sig=-1,this._timer=0,this._dirty=!0,this._list=[],this.count=0,this.stamps=0,this.uploads=0}markDirty(){this._dirty=!0}update(e,t,n,r){let i=!1;if(this.cx===null||Math.abs(e-this.cx)>W||Math.abs(t-this.cz)>W){let n=this.res,r=this.W*n/2;this.cx=Math.round(e/n)*n,this.cz=Math.round(t/n)*n,this.rect.x=this.cx-r,this.rect.y=this.cz-r,i=!0}return this._timer-=n,!i&&!this._dirty&&this._timer>0||(this._timer=me,this._dirty=!1,!this._scan(r)&&!i)?!1:(this._stamp(),!0)}_scan(e){let t=this._next||=[];t.length=0;let n=0;if(e?.ready&&typeof e.forEachNode==`function`){let r=this.W*this.res,i=this.rect.x,a=this.rect.y;try{e.forEachNode(e=>{let r=Math.min(1.5,Math.max(.5,e.scale||1)),i=z[e.id]??B,a=e.rot||0;t.push(e.x,e.z,i[0]*r,i[1]*r,Math.sin(a),Math.cos(a)),n=Math.imul(n^e.index+1,0x9e3779b1)+e.index|0},{ids:this.ids,rect:[i,a,i+r,a+r],includeDead:!1})}catch(e){console.warn(`[grass] pickup scan failed`,e)}}n=n^t.length|0;let r=n!==this._sig||t.length!==this._list.length;return this._sig=n,this._next=this._list,this._list=t,r}_stamp(){let e=this.W,t=this.res,n=this.data;n.fill(0);let r=this.rect.x,i=this.rect.y,a=this._list;for(let o=0;o<a.length;o+=U){let s=a[o],c=a[o+1],l=a[o+2],u=a[o+3],d=a[o+4],f=a[o+5],p=l+u+H+t,m=Math.max(1,Math.floor((s-p-r)/t)),h=Math.min(e-2,Math.ceil((s+p-r)/t)),g=Math.max(1,Math.floor((c-p-i)/t)),_=Math.min(e-2,Math.ceil((c+p-i)/t));for(let a=g;a<=_;a++){let o=i+(a+.5)*t-c;for(let i=m;i<=h;i++){let c=r+(i+.5)*t-s,p=Math.max(-l,Math.min(l,c*d+o*f)),m=c-d*p,h=o-f*p,g=Math.sqrt(m*m+h*h)-u;if(g>=H)continue;let _=(a*e+i)*2,v=Math.round((1-G(V,fe,g))*255),y=Math.round((1-G(pe,H,g))*255);v>n[_]&&(n[_]=v),y>n[_+1]&&(n[_+1]=y)}}}this.count=a.length/U,this.stamps++,this.texture.needsUpdate=!0,this.uploads++}flattenAt(e,t){if(this.cx===null)return 0;let n=Math.floor((e-this.rect.x)/this.res),r=Math.floor((t-this.rect.y)/this.res);return n<0||r<0||n>=this.W||r>=this.W?0:this.data[(r*this.W+n)*2]/255}dispose(){this.texture.dispose()}},K={low:{near:8,mid:18,max:30,fireflies:40,tris:9e4},medium:{near:11,mid:24,max:42,fireflies:70,tris:17e4},high:{near:14,mid:31,max:56,fireflies:110,tris:42e4},ultra:{near:18,mid:39,max:72,fireflies:150,tris:6e5}},ge=.35,q=.4,J=.13,_e=1500,Y=1.5,ve=28,X=new ee,Z=new j,Q=new j,$=new t;function ye(e=128){let t=(e,t,n)=>{let r=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,0x55fdc781)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296},r=(e,n,r,i)=>{let a=e*r,o=n*r,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c;l=l*l*(3-2*l),u=u*u*(3-2*u);let d=e=>(e%r+r)%r,f=t(d(s),d(c),i),p=t(d(s+1),d(c),i),m=t(d(s),d(c+1),i),h=t(d(s+1),d(c+1),i);return f+(p-f)*l+(m-f)*u+(f-p-m+h)*l*u},i=(e,t,n,i,a)=>{let o=0,s=.5,c=0;for(let l=0;l<a;l++)o+=r(e,t,n<<l,i+l*7)*s,c+=s,s*=.5;return o/c},a=new Uint8Array(e*e*4);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=n/e,o=t/e,s=(t*e+n)*4;a[s]=i(r,o,4,1,3)*255,a[s+1]=i(r,o,3,11,3)*255,a[s+2]=i(r,o,5,23,3)*255,a[s+3]=i(r,o,4,37,2)*255}let o=new f(a,e,e,n,y);return o.wrapS=o.wrapT=h,o.minFilter=C,o.magFilter=C,o.generateMipmaps=!1,o.colorSpace=``,o.name=`grass_noise`,o.needsUpdate=!0,o}function be(e){try{let t=e?.image;if(!t||!(t.width>0))return null;let n=document.createElement(`canvas`);n.width=n.height=16;let r=n.getContext(`2d`,{willReadFrequently:!0});r.drawImage(t,0,0,16,16);let i=r.getImageData(0,0,16,16).data,a=0,o=0,s=0;for(let e=0;e<i.length;e+=4)a+=i[e],o+=i[e+1],s+=i[e+2];let c=i.length/4;return new M().setRGB(a/c/255,o/c/255,s/c/255,D)}catch{return null}}var xe=class{constructor(e){this.game=e,this.group=new O,this.group.name=`Grass`,this.rings=[],this.ready=!1,this.exclusions=new Set,this._visible=!0,this._wind=.4,this._stats={tiles:[0,0,0],instances:0,tris:0},this._lodK=1,this._rangeK=-1,this._fireK=0}async init(){let t=this.game,n=t.world;if(!n?.heights)throw Error(`grass: world heights missing`);let r=performance.now(),i=t.systems.terrain?.data,a=t.systems.terrain?.groundTint;this.groundTint=a?.glsl&&a?.uniforms?a:null;let o=Number.isFinite(t.systems.terrain?.snowline)?t.systems.terrain.snowline:null;this.mask=ie(n,i?.maskData??null,{exactShore:!!this.groundTint,exactSnow:!!this.groundTint,snowline:o});let c=performance.now(),u=i?.heightTex;u&&u.image?.width===n.samples&&u.type===1015||(u=new f(n.heights,n.samples,n.samples,p,e),u.minFilter=u.magFilter=s,u.wrapS=u.wrapT=l,u.generateMipmaps=!1,u.needsUpdate=!0,u.name=`grass_height`,this._ownHeightTex=u),this.noise=ye(128),this.patch=re({slots:_e});let d=this.uniforms=oe();d.tGrassH.value=u,d.uGrassHInfo.value.set(n.half,n.samples,n.waterLevel??0,n.cellSize||1),d.tGrassMask.value=this.mask.texture,d.uGrassMaskRect.value.copy(this.mask.rect),d.uGrassSnow.value=this.mask.snowline,d.tGrassNoise.value=this.noise,this._calibrateColors(),this.material=P(d,this.groundTint),this._buildForQuality(),t.scene.add(this.group),this._offs=[t.events?.on?.(`settings:changed`,e=>{e?.key===`quality`&&this._buildForQuality()}),t.events?.on?.(`resource:harvested`,()=>this.pickups?.markDirty())].filter(e=>typeof e==`function`),t.debug&&(t.debug.grass=this),this.ready=!0,this.update(0),console.info(`[grass] mask ${Math.round(c-r)} ms (${i?.maskData?`terrain mask`:`computed`}), patch ${this.patch.slots} slots / ${this.patch.vertices} verts, ground tint: ${this.groundTint?`terrain`:`local`}, total ${Math.round(performance.now()-r)} ms`)}_calibrateColors(){let e=this.uniforms,t=be(this.game.assets?.getTexture?.(`terrain_grass_albedo`)),n=t?t.clone().multiplyScalar(1.42):new M(.09,.18,.032),r=n.r*.2126+n.g*.7152+n.b*.0722;(r<.02||r>.45)&&n.setRGB(.085,.17,.03),e.uGrassColMeadow.value.copy(n).multiply(new M(1,1.06,.85)),e.uGrassColForest.value.copy(n).multiply(new M(.62,.72,.72)),e.uGrassColDry.value.copy(n).multiply(new M(2.3,1.45,1.5)),e.uGrassColFern.value.copy(n).multiply(new M(.7,.92,.75))}_buildForQuality(){let e=this.game,n=e.quality||{},r=K[n.name]||K.medium;this.cfg=r;let i=T((n.grassDensity??.6)/Y,.1,1);this.densityFrac=i;let a=this.uniforms;a.uGrassRange.value.set(r.near,r.mid,r.max,r.max*.78),a.uGrassLod.value.set(q,J,i),this._lodK=1,this._rangeK=-1;for(let e of this.rings)this.group.remove(e.mesh),e.geometry.dispose();this.rings=[];let o=Math.ceil(r.max/4)+1,s=(2*o+1)*(2*o+1),c=[i,i*q,i*J];for(let e=0;e<3;e++){let n=new b;n.setIndex(this.patch.index);for(let[e,t]of Object.entries(this.patch.attrs))n.setAttribute(e,t);let r=new k(new Float32Array(s*2),2).setUsage(g);n.setAttribute(`aTile`,r),n.instanceCount=0,n.setDrawRange(0,this.patch.indexCountFor(c[e])),n.boundingSphere=new t(new x,1e6);let i=new u(n,this.material);i.name=`GrassRing${e}`,i.frustumCulled=!1,i.castShadow=!1,i.receiveShadow=!0,i.matrixAutoUpdate=!1,i.raycast=()=>{},i.visible=!1,this.group.add(i),this.rings.push({mesh:i,geometry:n,attr:r,count:0,cap:s})}let l=e.systems.terrain,d=typeof l?.getPathMask==`function`?(e,t)=>l.getPathMask(e,t):null,f=this.detail;this.detail=new ae(r.max,.5,d);for(let e of f?.exclusions??this.exclusions)this.detail.exclusions.add(e);for(let e of this.detail.exclusions)e.outer2=(e.r+.25)*(e.r+.25);f?.dispose(),a.tGrassDetail.value=this.detail.texture,a.uGrassDetailScale.value=this.detail.uvScale,this.pickups?.dispose(),this.pickups=new he(Math.min(r.mid,ve),e.data?.RESOURCES),a.tGrassPick.value=this.pickups.texture,a.uGrassPickRect.value.copy(this.pickups.rect),a.uGrassPickRect.value.w=0,this.fireflies&&(this.group.remove(this.fireflies.points),this.fireflies.dispose()),this.fireflies=new L(r.fireflies),this.group.add(this.fireflies.points)}addExclusion(e,t,n=1.5){let r={x:Number(e)||0,z:Number(t)||0,r:Math.max(.1,Number(n)||1.5)};return this.exclusions.add(r),this.detail?.addExclusion(r),r}removeExclusion(e,t,n){let r=!1,i=e=>{this.exclusions.delete(e),this.detail?.removeExclusion(e),r=!0};if(e&&typeof e==`object`){if(this.exclusions.has(e))i(e);else for(let t of[...this.exclusions])Math.hypot(t.x-e.x,t.z-e.z)<.5&&(e.r===void 0||Math.abs(t.r-e.r)<.25)&&i(t)}else if(typeof e==`number`&&typeof t==`number`)for(let r of[...this.exclusions])Math.hypot(r.x-e,r.z-t)<.5&&(n===void 0||Math.abs(r.r-n)<.25)&&i(r);return r}clearExclusions(){for(let e of[...this.exclusions])this.detail?.removeExclusion(e);this.exclusions.clear()}getExclusionAt(e,t){return this.detail?this.detail.exclusionAt(e,t):0}getDensityAt(e,t){return this.mask?this.mask.sample(e,t).density*(1-this.getExclusionAt(e,t)):0}setVisible(e){this._visible=!!e,this.group.visible=this._visible}stats(){let e=this._lodK;return{tiles:[...this._stats.tiles],bladesDrawnEstimate:Math.round(this._stats.tiles[0]*this.patch.slots*this.densityFrac+this._stats.tiles[1]*this.patch.slots*this.densityFrac*q*e+this._stats.tiles[2]*this.patch.slots*this.densityFrac*J*e),trisDrawn:this._stats.tris,trisBudget:this.cfg?.tris??0,budgetK:+e.toFixed(3),radius:this.cfg?.max,exclusions:this.exclusions.size,detailUploads:this.detail?.uploads??0,pickups:this.pickups?.count??0,pickupUploads:this.pickups?.uploads??0,snowline:this.mask?.snowline,fireflies:this.fireflies?.points.visible?this.fireflies.count:0}}update(e){if(!this.ready||!this._visible)return;let t=this.game,n=this.uniforms,r=t.camera,i=r.position,a=t.sharedUniforms;n.uGrassTime.value=(a?.uTime?.value??0)%3600,a?.uWindDir?.value&&n.uGrassWindDir.value.copy(a.uWindDir.value);let o=a?.uWindStrength?.value??.4;this._wind=e>0?w(this._wind,o,2,e):o,n.uGrassWind.value=T(this._wind,0,1.3),n.uGrassCam.value.copy(i);let s=t.player?.position;s?n.uPlayerPos.value.copy(s):n.uPlayerPos.value.set(0,-1e3,0);let c=n.uGrassBenders.value;for(let e of c)e.set(0,-1e3,0,0);try{let e=t.systems.animals?.getNear?.(i,20);if(e&&e.length){let t=0;for(let n of e){let e=n?.position??n?.object?.position??n?.mesh?.position;if(e&&!n.dead&&(c[t].set(e.x,e.y,e.z,T((n.radius??n.def?.radius??.6)*1.6,.4,2.2)),++t>=c.length))break}}}catch{}let l=t.systems.sky;if(l?.lightDir&&l?.sunColor){n.uGrassSunDir.value.copy(l.lightDir);let e=(l.sunIntensity??0)*(l.godrays?.isMoon?.25:1);n.uGrassTransl.value.copy(l.sunColor).multiplyScalar(e)}else{let e=t.time;n.uGrassSunDir.value.copy(e?.sunDir??n.uGrassSunDir.value),n.uGrassTransl.value.setScalar(3*(e?.daylight??1))}this.detail.update(i.x,i.z),this.pickups.update(i.x,i.z,e,t.systems.nature)&&n.uGrassPickRect.value.copy(this.pickups.rect),this._updateTiles(r,e),this._updateFireflies(e,r)}_updateTiles(e,t=0){let n=this.game.world,r=this.cfg;e.updateMatrixWorld(),Q.copy(e.matrixWorld).invert(),Z.multiplyMatrices(e.projectionMatrix,Q),X.setFromProjectionMatrix(Z);let i=e.position,a=Math.ceil(r.max/4)+1,o=Math.floor(i.x/4),s=Math.floor(i.z/4),c=r.near,l=r.mid,u=r.max+2.84,d=n.half-1,f=this.rings;f[0].count=f[1].count=f[2].count=0;for(let e=-a;e<=a;e++){let t=(s+e)*4;if(!(t<-d||t+4>d))for(let e=-a;e<=a;e++){let r=(o+e)*4;if(r<-d||r+4>d)continue;let a=r+2,s=t+2,p=a-i.x,m=s-i.z,h=Math.sqrt(p*p+m*m);if(h>u||h>6&&this.mask.sample(a,s).density<.02&&this.mask.sample(r,t).density<.02&&this.mask.sample(r+4,t+4).density<.02||h>5&&($.center.set(a,n.getHeight(a,s)+.4,s),$.radius=4.2,!X.intersectsSphere($)))continue;let g=h<c?f[0]:h<l?f[1]:f[2];g.count>=g.cap||(g.attr.array[g.count*2]=r,g.attr.array[g.count*2+1]=t,g.count++)}}this._applyBudget(t);for(let e=0;e<3;e++){let t=f[e];t.geometry.instanceCount=t.count,t.mesh.visible=t.count>0,t.count>0&&(t.attr.clearUpdateRanges(),t.attr.addUpdateRange(0,t.count*2),t.attr.needsUpdate=!0),this._stats.tiles[e]=t.count}}_applyBudget(e){let t=this.rings,n=this.patch,r=this.densityFrac,i=t[0].count*n.indexCountFor(r)/3,a=(t[1].count*n.indexCountFor(r*q)+t[2].count*n.indexCountFor(r*J))/3,o=this.cfg.tris??1/0,s=a>0&&i+a>o?T((o-i)/a,ge,1):1,c=s<this._lodK?6:.8;this._lodK=e>0?w(this._lodK,s,c,e):s,this._lodK>.995&&(this._lodK=1);let l=this._lodK;Math.abs(l-this._rangeK)>.002&&(this._rangeK=l,this.uniforms.uGrassLod.value.set(q*l,J*l,r),t[1].geometry.setDrawRange(0,n.indexCountFor(r*q*l)),t[2].geometry.setDrawRange(0,n.indexCountFor(r*J*l))),this._stats.tris=Math.round((t[0].count*n.indexCountFor(r)+t[1].count*t[1].geometry.drawRange.count+t[2].count*t[2].geometry.drawRange.count)/3)}_updateFireflies(e,t){let n=this.game,i=this.fireflies;if(!i)return;let a=n.time?.daylight??1,o=n.weather?.raining?T(n.weather.intensity??.5,0,1):0,s=(1-r(.03,.28,a))*(1-o)*!this.game.systems.water?.underwater;this._fireK=e>0?w(this._fireK,s,.8,e):s;let c=this.mask,l=n.world.waterLevel??0,u=(e,t)=>{let r=c.sample(e,t);if(r.density<.12&&r.forest<.3||n.world.getHeight(e,t)<l+.6)return!1;let i=n.world.waterSDF?n.world.waterSDF(e,t)<22:!1;return r.meadow>.3||r.forest>.25&&r.forest<.8||i||Math.random()<.15},d=n.renderer.getDrawingBufferSize?.(this._dbs||=new A).y??720;i.update(e,n.sharedUniforms?.uTime?.value??0,t,n.world,this._fireK,u,d)}dispose(){for(let e of this.rings)e.geometry.dispose();this.material?.dispose(),this.mask?.texture.dispose(),this.noise?.dispose(),this.detail?.dispose(),this.pickups?.dispose();for(let e of this._offs??[])e();this._ownHeightTex?.dispose(),this.fireflies?.dispose(),this.group.removeFromParent()}};export{xe as default};