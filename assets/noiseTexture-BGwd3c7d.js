import{Bt as e,Ft as t,St as n,Wt as r,Yt as i,_t as a,cn as o,gt as s,jt as c,mn as l}from"./index-C5tCZ96B.js";var u=`
precision highp float;
varying vec2 vUv;

vec2 wf_hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float wf_hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
// periodic gradient noise, period in cells
float wf_gnoise(vec2 p, float period) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 i00 = mod(i, period);
  vec2 i10 = mod(i + vec2(1.0, 0.0), period);
  vec2 i01 = mod(i + vec2(0.0, 1.0), period);
  vec2 i11 = mod(i + vec2(1.0, 1.0), period);
  vec2 g00 = wf_hash22(i00) * 2.0 - 1.0;
  vec2 g10 = wf_hash22(i10) * 2.0 - 1.0;
  vec2 g01 = wf_hash22(i01) * 2.0 - 1.0;
  vec2 g11 = wf_hash22(i11) * 2.0 - 1.0;
  float n00 = dot(g00, f);
  float n10 = dot(g10, f - vec2(1.0, 0.0));
  float n01 = dot(g01, f - vec2(0.0, 1.0));
  float n11 = dot(g11, f - vec2(1.0, 1.0));
  return mix(mix(n00, n10, u.x), mix(n01, n11, u.x), u.y) * 1.414;
}
// periodic worley (F1 distance), period in cells
float wf_worley(vec2 p, float period) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d = 1e9;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(float(x), float(y));
      vec2 c = mod(i + o, period);
      vec2 r = o + wf_hash22(c + 17.17) - f;
      d = min(d, dot(r, r));
    }
  }
  return sqrt(d);
}
float wf_gfbm(vec2 uv, float period, int oct) {
  float s = 0.0, a = 0.5, n = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= oct) break;
    s += a * wf_gnoise(uv * period, period);
    n += a;
    a *= 0.5;
    period *= 2.0;
  }
  return s / n;
}
float wf_wfbm(vec2 uv, float period, int oct) {
  float s = 0.0, a = 0.5, n = 0.0;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    s += a * (1.0 - wf_worley(uv * period, period));
    n += a;
    a *= 0.5;
    period *= 2.0;
  }
  return s / n;
}

float remap(float v, float a, float b, float c, float d) { return c + (v - a) / (b - a) * (d - c); }
void main() {
  vec2 uv = vUv;
  // R: perlin-worley
  float pf = wf_gfbm(uv, 4.0, 7) * 0.5 + 0.5;
  float wf = wf_wfbm(uv, 4.0, 3);
  float pw = clamp(remap(pf, 0.0, 1.0, wf - 1.0, 1.0), 0.0, 1.0);
  pw = clamp(pw * 1.15 - 0.05, 0.0, 1.0);
  // G: worley fbm detail
  float wd = wf_wfbm(uv, 8.0, 4);
  // B: high-frequency gradient fbm
  float gb = wf_gfbm(uv + 0.37, 8.0, 6) * 0.5 + 0.5;
  // A: ridged
  float r = 0.0, a = 0.5, p = 6.0, w = 1.0, n = 0.0;
  for (int i = 0; i < 5; i++) {
    float v = 1.0 - abs(wf_gnoise((uv + 0.13) * p, p));
    v *= v;
    v *= w;
    w = clamp(v * 1.6, 0.0, 1.0);
    r += v * a; n += a; a *= 0.5; p *= 2.0;
  }
  r /= n;
  // normalise each channel to a roughly uniform 0..1 spread (measured percentiles)
  pw = clamp((pw - 0.04) / 0.56, 0.0, 1.0);
  wd = clamp((wd - 0.3) / 0.55, 0.0, 1.0);
  gb = clamp((gb - 0.3) / 0.42, 0.0, 1.0);
  gl_FragColor = vec4(pw, wd, gb, r);
}
`,d=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,f=null;function p(p,m=256){if(f)return f;let h=new l(m,m,{type:o,format:e,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:a,magFilter:s,wrapS:r,wrapT:r});h.texture.name=`wf_noise`,h.texture.anisotropy=4;let g=new i({vertexShader:d,fragmentShader:u,depthTest:!1,depthWrite:!1}),_=new n(new t(2,2),g);_.frustumCulled=!1;let v=new c(-1,1,1,-1,0,1),y=p.getRenderTarget();return p.setRenderTarget(h),p.render(_,v),p.setRenderTarget(y),g.dispose(),_.geometry.dispose(),f=h.texture,f.userData.renderTarget=h,f}export{p as t};