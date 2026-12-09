import{C as e,D as t,E as n,Ft as r,Jt as i,M as a,N as o,O as s,Q as c,R as l,Rt as u,St as d,T as f,V as p,Wt as m,Y as h,Yt as g,at as _,b as v,bt as y,ct as ee,dn as b,en as te,et as x,fn as S,gt as C,h as ne,ht as w,it as T,jt as E,kt as D,m as O,mn as k,mt as re,st as ie,tt as A,un as j,vt as M,w as ae,xt as N,z as oe}from"./index-C5tCZ96B.js";import{t as se}from"./noiseTexture-BGwd3c7d.js";var P=new N,F=new N,I=new b,L=new b,R=new b,z=[new b,new b,new b,new b],B=[new b,new b,new b,new b],V=[new b,new b,new b,new b,new b,new b,new b,new b],H=2,ce=.1,le=class extends w{constructor(){super(new E(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=[,,,].fill(0),this._cascadeData=[],this._viewportCount=H,this._frameExtents.set(2,1);for(let e=0;e<H;e++)this._cameras.push(new E),this._matrices.push(new N),this._frustums.push(new A),this._cascadeData.push(new S);for(;this._viewports.length<H;)this._viewports.push(new S)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),r=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let e=0;e<H;e++)this._viewports[e].set(e+n,r,1-2*n,1-2*r);let i=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*r),o=Math.min(i,a),s=this.camera,c=t.near,l=Math.max(c+1e-6,Math.min(s.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let e=1;e<H;e++){let t=e/H,n=c+(l-c)*t,r=c>0?c*(l/c)**+t:n;u[e]=(n+r)*.5}u[H]=l,I.setFromMatrixPosition(e.matrixWorld).negate().normalize(),L.set(0,1,0),Math.abs(L.dot(I))>.99&&L.set(0,0,1),P.lookAt(R.set(0,0,0),I,L),F.copy(P).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===2001?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let e=0;e<4;e++){let n=e===0||e===1?1:-1,r=e===0||e===3?1:-1,i=z[e].set(n,r,d).applyMatrix4(f),a=B[e];t.isPerspectiveCamera===!0?a.copy(i).multiplyScalar(l/c):a.set(i.x,i.y,-l),i.applyMatrix4(F),a.applyMatrix4(F),p=Math.max(p,i.z,a.z)}p+=l;let m=s.near;for(let e=0;e<H;e++){let t=e===0?u[0]:this._cascadeData[e-1].z,n=u[e+1],r=n-ce*(n-u[e]);this._cascadeData[e].set(e===0?-1e10:t,n,r,0);let d=(t-c)/(l-c),f=(n-c)/(l-c);R.set(0,0,0);for(let e=0;e<4;e++)V[e*2].lerpVectors(z[e],B[e],d),V[e*2+1].lerpVectors(z[e],B[e],f),R.add(V[e*2]).add(V[e*2+1]);R.multiplyScalar(1/8);let h=0,g=1/0;for(let e=0;e<8;e++)h=Math.max(h,V[e].distanceToSquared(R)),g=Math.min(g,V[e].z);let _=Math.sqrt(h);if(o>1){_/=1-1/o;let e=2*_/i,t=2*_/a;R.x=Math.round(R.x/e)*e,R.y=Math.round(R.y/t)*t}R.z=p+m,R.applyMatrix4(P);let v=this._cameras[e];v.position.copy(R),v.quaternion.setFromRotationMatrix(P),v.left=-_,v.right=_,v.top=_,v.bottom=-_,v.near=m,v.far=p-g+2*m,v.coordinateSystem=s.coordinateSystem,v._reversedDepth=s.reversedDepth,v.updateProjectionMatrix(),v.updateMatrixWorld(),this._updateMatrix(v,this._matrices[e],this._frustums[e],this._viewports[e])}}},ue=class extends re{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.position.copy(D.DEFAULT_UP),this.updateMatrix(),this.shadow=new le}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}},U={A:new Float32Array([0,.003,2e-4,0]),B:new Float32Array([.1,0,8,0]),C:new Float32Array([0,1,0,.985]),D:new Float32Array([0,0,0,0]),E:new Float32Array([1,1,1,1])},de=`
#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vWfFogWorld;
#endif
`,fe=`
#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	// world position from the view-space position (rigid view matrix → inverse rotation = transpose)
	vWfFogWorld = cameraPosition + ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif
`,pe=`
float wfHazeOD( float dist, vec4 A ) {
	// A.y = ~0.95 / view distance: exp² haze (optical depth dd²) beyond the view distance, steepened inside it — at half
	// the view distance only ~40 % of the exp² haze (the world is compressed: plain exp² put ~25 % haze on hills 250 m
	// away, which read as pale slabs between the trunks), unchanged at the far end where geometry has to fade out
	float dd = dist * A.y;
	float k = min( dd, 1.0 );
	return dd * dd * ( 0.25 + 0.75 * k * k ) + dist * A.z;
}
vec3 wfHazeColor( vec3 fogCol, float f ) { return mix( fogCol * vec3( 0.84, 0.95, 1.16 ), fogCol, f ); }
`,me=`
#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	varying vec3 vWfFogWorld;
	uniform vec4 wfFogA;
	uniform vec4 wfFogB;
	uniform vec4 wfFogC;
	uniform vec4 wfFogD;
	uniform vec4 wfFogE;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
	${pe}
#endif
`,he=`
#ifdef USE_FOG
	float fogFactor = 0.0;
	if ( wfFogA.x > 0.5 ) {
		vec3 wfRay = vWfFogWorld - cameraPosition;
		float wfDist = length( wfRay );
		vec3 wfDir = wfRay / max( wfDist, 1e-4 );
		if ( wfFogB.w > 0.5 ) {
			// under water: dense, fast extinction
			fogFactor = 1.0 - exp( - wfDist * wfFogA.y );
			gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
		} else {
			float wfHaze = wfHazeOD( wfDist, wfFogA );
			// exponential height fog: density(y) = a * exp(-b (y - h0)), integrated along the ray
			float wfB = wfFogB.x;
			float wfE1 = exp( clamp( - wfB * ( cameraPosition.y - wfFogB.y ), -40.0, 40.0 ) );
			float wfE2 = exp( clamp( - wfB * ( vWfFogWorld.y - wfFogB.y ), -40.0, 40.0 ) );
			float wfDy = wfRay.y;
			float wfInteg = abs( wfDy ) > 0.01 ? ( wfE1 - wfE2 ) / ( wfB * wfDy ) : wfE1;
			float wfMist = min( wfFogA.w * max( wfInteg, 0.0 ) * wfDist, 40.0 );
			float wfOd = wfHaze + wfMist;
			fogFactor = min( 1.0 - exp( - wfOd ), wfFogC.w );
			float wfSun = pow( max( dot( wfDir, wfFogC.xyz ), 0.0 ), wfFogB.z ) * mix( wfFogD.w, 1.0, fogFactor );
			vec3 wfHazeCol = wfHazeColor( fogColor, fogFactor ) + wfFogD.rgb * wfSun;
			vec3 wfMistCol = wfFogE.rgb + wfFogD.rgb * ( wfSun * 0.7 );
			vec3 wfCol = mix( wfHazeCol, wfMistCol, ( wfMist / max( wfOd, 1e-5 ) ) * wfFogE.w );
			gl_FragColor.rgb = mix( gl_FragColor.rgb, wfCol, fogFactor );
		}
	} else {
		#ifdef FOG_EXP2
			fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
		#else
			fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
		#endif
		gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
	}
#endif
`,W=`
${pe}
vec4 wfEvalFog(vec3 camPos, vec3 worldPos, vec3 baseFogColor, vec4 A, vec4 B, vec4 C, vec4 D, vec4 E) {
  vec3 ray = worldPos - camPos;
  float dist = length(ray);
  vec3 dir = ray / max(dist, 1e-4);
  float haze = wfHazeOD(dist, A);
  float b = B.x;
  float e1 = exp(clamp(-b * (camPos.y - B.y), -40.0, 40.0));
  float e2 = exp(clamp(-b * (worldPos.y - B.y), -40.0, 40.0));
  float dy = ray.y;
  float integ = abs(dy) > 0.01 ? (e1 - e2) / (b * dy) : e1;
  float mist = min(A.w * max(integ, 0.0) * dist, 40.0);
  float od = haze + mist;
  float f = min(1.0 - exp(-od), C.w);
  float s = pow(max(dot(dir, C.xyz), 0.0), B.z) * mix(D.w, 1.0, f);
  vec3 hc = wfHazeColor(baseFogColor, f) + D.rgb * s;
  vec3 mc = E.rgb + D.rgb * (s * 0.7);
  vec3 col = mix(hc, mc, (mist / max(od, 1e-5)) * E.w);
  return vec4(col, f);
}
`,ge=!1;function G(){return{wfFogA:{value:U.A},wfFogB:{value:U.B},wfFogC:{value:U.C},wfFogD:{value:U.D},wfFogE:{value:U.E}}}function K(){if(!ge){ge=!0,f.fog_pars_vertex=de,f.fog_vertex=fe,f.fog_pars_fragment=me,f.fog_fragment=he,Object.assign(t.fog,G());for(let e of Object.keys(n)){let t=n[e]?.uniforms;t&&t.fogColor&&Object.assign(t,G())}}}var q=6360,J=6460,_e=[.005802,.013558,.0331],ve=.003996,ye=.0044,be=[.0013,.00376,17e-5],xe=8,Se=1.2,Ce=`
#define A_RG 6360.0
#define A_RT 6460.0
#define A_PI 3.14159265
const vec3 A_BR = vec3(5.802e-3, 13.558e-3, 33.1e-3);
const float A_BMS = 3.996e-3;
const float A_BME = 4.4e-3;
const vec3 A_BO = vec3(1.3e-3, 3.76e-3, 0.17e-3);
float aRayTop(vec3 ro, vec3 rd) {
  float b = dot(ro, rd); float c = dot(ro, ro) - A_RT * A_RT; float d = b * b - c;
  return d < 0.0 ? -1.0 : -b + sqrt(d);
}
float aRayGround(vec3 ro, vec3 rd) {
  float b = dot(ro, rd); float c = dot(ro, ro) - A_RG * A_RG; float d = b * b - c;
  if (d < 0.0 || b > 0.0) return -1.0;
  return -b - sqrt(d);
}
vec3 aDensity(float h) {
  return vec3(exp(-h / 8.0), exp(-h / 1.2), max(0.0, 1.0 - abs(h - 25.0) / 15.0));
}
vec3 aExtinction(vec3 dens, float mie) {
  return A_BR * dens.x + vec3(A_BME * mie) * dens.y + A_BO * dens.z;
}
// transmittance LUT parametrisation
vec2 aTransUV(float h, float cosZ) {
  return vec2(clamp((cosZ + 0.3) / 1.3, 0.0, 1.0), sqrt(clamp(h / 100.0, 0.0, 1.0)));
}
float aPhaseR(float c) { return 3.0 / (16.0 * A_PI) * (1.0 + c * c); }
float aPhaseM(float c, float g) {
  float g2 = g * g;
  return 3.0 / (8.0 * A_PI) * ((1.0 - g2) * (1.0 + c * c)) / ((2.0 + g2) * pow(max(1.0 + g2 - 2.0 * g * c, 1e-4), 1.5));
}
`,we=`
precision highp float;
varying vec2 vUv;
uniform float uMie;
${Ce}
void main() {
  float cosZ = vUv.x * 1.3 - 0.3;
  float h = vUv.y * vUv.y * 100.0;
  vec3 ro = vec3(0.0, A_RG + max(h, 0.001), 0.0);
  vec3 rd = vec3(sqrt(max(1.0 - cosZ * cosZ, 0.0)), cosZ, 0.0);
  // planet shadow (soft terminator)
  float b = dot(ro, rd);
  float minAlt = b >= 0.0 ? h : sqrt(max(dot(ro, ro) - b * b, 0.0)) - A_RG;
  float vis = smoothstep(-0.35, 0.25, minAlt);
  float tMax = aRayTop(ro, rd);
  vec3 od = vec3(0.0);
  const int N = 48;
  float prev = 0.0;
  for (int i = 0; i < N; i++) {
    float f = (float(i) + 1.0) / float(N);
    float t1 = tMax * f * f;
    float dt = t1 - prev;
    float t = prev + 0.5 * dt;
    prev = t1;
    vec3 p = ro + rd * t;
    float hh = max(length(p) - A_RG, 0.0);
    od += aExtinction(aDensity(hh), uMie) * dt;
  }
  gl_FragColor = vec4(exp(-od) * vis, 1.0);
}
`,Te=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uTrans;
uniform vec3 uSunDir;
uniform float uSunE;
uniform float uMie;
uniform float uMieG;
uniform float uAlt;
uniform float uMS;
uniform vec3 uGround;
${Ce}
vec3 aSunT(float h, float cosZ) { return textureLod(uTrans, aTransUV(h, cosZ), 0.0).rgb; }
void main() {
  float az = (vUv.x - 0.5) * 2.0 * A_PI;
  float v = vUv.y * 2.0 - 1.0;
  float el = sign(v) * v * v * 0.5 * A_PI;
  vec3 rd = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az));
  vec3 ro = vec3(0.0, A_RG + uAlt, 0.0);
  float tTop = aRayTop(ro, rd);
  float tG = aRayGround(ro, rd);
  bool ground = tG > 0.0;
  float tMax = ground ? tG : tTop;
  float mu = dot(rd, uSunDir);
  float pR = aPhaseR(mu);
  float pM = aPhaseM(mu, uMieG);
  vec3 L = vec3(0.0);
  vec3 T = vec3(1.0);
  const int N = 30;
  float prev = 0.0;
  for (int i = 0; i < N; i++) {
    float f = (float(i) + 1.0) / float(N);
    float t1 = tMax * f * f;
    float dt = t1 - prev;
    float t = prev + 0.5 * dt;
    prev = t1;
    vec3 p = ro + rd * t;
    float r = length(p);
    float h = max(r - A_RG, 0.0);
    vec3 up = p / r;
    vec3 dens = aDensity(h);
    vec3 ext = aExtinction(dens, uMie);
    vec3 sunT = aSunT(h, dot(up, uSunDir));
    vec3 scR = A_BR * dens.x;
    vec3 scM = vec3(A_BMS * uMie) * dens.y;
    vec3 S = (scR * pR + scM * pM + (scR + scM) * uMS) * sunT;
    vec3 stepT = exp(-ext * dt);
    L += T * S * (1.0 - stepT) / max(ext, vec3(1e-7));
    T *= stepT;
  }
  if (ground) {
    vec3 p = ro + rd * tMax;
    vec3 up = normalize(p);
    float c = max(dot(up, uSunDir), 0.0);
    L += T * aSunT(0.0, dot(up, uSunDir)) * uGround * (c / A_PI) + T * uGround * uMS * 0.08;
  }
  gl_FragColor = vec4(L * uSunE, 1.0);
}
`,Ee=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;function De(e){return 3/(16*Math.PI)*(1+e*e)}function Oe(e,t){let n=t*t;return 3/(8*Math.PI)*((1-n)*(1+e*e))/((2+n)*Math.max(1+n-2*t*e,1e-4)**1.5)}function Y(e,t,n,r){e=Math.max(e,.001);let i=q+e,a=Math.sqrt(Math.max(1-t*t,0)),o=t,s=i*o,c=((s>=0?e:Math.sqrt(Math.max(i*i-s*s,0))-q)+.35)/.6,l=c<=0?0:c>=1?1:c*c*(3-2*c),u=i*i-J*J,d=-s+Math.sqrt(Math.max(s*s-u,0)),f=0,p=0,m=0,h=0;for(let e=0;e<40;e++){let t=(e+1)/40,r=d*t*t,s=r-h,c=h+.5*s;h=r;let l=a*c,u=i+o*c,g=Math.max(Math.sqrt(l*l+u*u)-q,0),_=Math.exp(-g/xe),v=Math.exp(-g/Se),y=Math.max(0,1-Math.abs(g-25)/15);f+=(_e[0]*_+ye*n*v+be[0]*y)*s,p+=(_e[1]*_+ye*n*v+be[1]*y)*s,m+=(_e[2]*_+ye*n*v+be[2]*y)*s}return r[0]=Math.exp(-f)*l,r[1]=Math.exp(-p)*l,r[2]=Math.exp(-m)*l,r}var X=[0,0,0];function ke(e,t,n,r,i,a,o,s){let{alt:c=.2,mie:l=1,mieG:u=.8,ms:d=.1,sunE:f=1,ground:p=[.1,.1,.08]}=o,m=Math.hypot(e,t,n)||1;e/=m,t/=m,n/=m;let h=q+c,g=h*t,_=h*h-J*J,v=-g+Math.sqrt(Math.max(g*g-_,0)),y=h*h-q*q,ee=g*g-y,b=ee>=0&&g<=0?-g-Math.sqrt(ee):-1,te=b>0,x=te?b:v,S=e*r+t*i+n*a,C=De(S),ne=Oe(S,u),w=0,T=0,E=0,D=1,O=1,k=1,re=0;for(let o=0;o<24;o++){let s=(o+1)/24,c=x*s*s,u=c-re,f=re+.5*u;re=c;let p=e*f,m=h+t*f,g=n*f,_=Math.sqrt(p*p+m*m+g*g),v=Math.max(_-q,0),y=(p*r+m*i+g*a)/_,ee=Math.exp(-v/xe),b=Math.exp(-v/Se),te=Math.max(0,1-Math.abs(v-25)/15);Y(v,y,l,X);let S=ve*l*b;for(let e=0;e<3;e++){let t=_e[e]*ee,n=t+ye*l*b+be[e]*te,r=(t*C+S*ne+(t+S)*d)*X[e],i=Math.exp(-n*u),a=r*(1-i)/Math.max(n,1e-7);e===0?(w+=D*a,D*=i):e===1?(T+=O*a,O*=i):(E+=k*a,k*=i)}}if(te){let o=e*x,s=h+t*x,c=n*x,u=Math.sqrt(o*o+s*s+c*c),f=(o*r+s*i+c*a)/u;Y(0,f,l,X);let m=Math.max(f,0)/Math.PI;w+=D*(X[0]*p[0]*m+p[0]*d*.08),T+=O*(X[1]*p[1]*m+p[1]*d*.08),E+=k*(X[2]*p[2]*m+p[2]*d*.08)}return s[0]=w*f,s[1]=T*f,s[2]=E*f,s}var Ae=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 v = viewMatrix * vec4(position, 0.0);
  vec4 p = projectionMatrix * vec4(v.xyz, 1.0);
  p.z = p.w * 0.9999999;
  gl_Position = p;
}
`,je=`
precision highp float;
varying vec3 vDir;
uniform sampler2D uLUT;
uniform sampler2D uNoise;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uSunDisc;
uniform vec3 uSunHalo;
uniform vec3 uMoonColor;
uniform vec3 uMoonGlow;
uniform vec3 uMoonPhase;
uniform float uNight;
uniform vec3 uNightZenith;
uniform vec3 uNightHorizon;
uniform vec3 uTwilight;
uniform vec4 uAfterglow;   // rgb: warm horizon band over the set sun, a: band height (sin elevation)
uniform vec3 uAfterglowHi; // pale transition glow above the band
uniform vec4 uBelt;        // rgb: Belt of Venus (pink anti-twilight arch opposite the sun), a: its centre elevation (sin)
uniform mat3 uStarRot;
uniform float uTime;
uniform vec3 uCamPos;
uniform float uCloudCover;
uniform float uCloudDensity;
uniform vec2 uCloudWind;
uniform vec2 uCirrusWind;
uniform vec3 uCloudLight;
uniform vec3 uCloudLightDir;
uniform vec3 uCirrusLight;
uniform vec3 uCloudAmbient;
uniform float uCirrus;
uniform float uFlash;
uniform float uOvercast;
uniform vec3 uOvercastTint;
uniform float uSkyScale;
uniform vec3 uFogColor;
uniform float uHorizonDist;
uniform float uHorizonFade;
uniform vec3 uGroundColor;
uniform vec4 wfFogA;
uniform vec4 wfFogB;
uniform vec4 wfFogC;
uniform vec4 wfFogD;
uniform vec4 wfFogE;

#define PI 3.14159265
${W}

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}

vec3 sampleLUT(vec3 d) {
  float el = asin(clamp(d.y, -1.0, 1.0));
  float az = atan(d.z, d.x);
  float v = 0.5 + 0.5 * sign(el) * sqrt(abs(el) / (0.5 * PI));
  return texture2D(uLUT, vec2(az / (2.0 * PI) + 0.5, v)).rgb;
}

float hg(float mu, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(max(1.0 + g2 - 2.0 * g * mu, 1e-4), 1.5));
}

vec3 starLayer(vec3 d, float scale, float density, float bright) {
  vec3 p = d * scale;
  float px = length(fwidth(p));
  vec3 c = floor(p);
  vec3 h = hash33(c);
  if (h.x > density) return vec3(0.0);
  vec3 sp = c + 0.2 + 0.6 * hash33(c + 7.31);
  float ang = length(d - normalize(sp)) * scale;
  float r = max(px * 0.75, 0.04);
  float core = 1.0 - smoothstep(0.0, r, ang);
  float energy = min((0.08 * 0.08) / (r * r), 1.0);
  // magnitude distribution: many faint stars, a few bright ones
  float mag = pow(h.y, 9.0) * 9.0 + 0.1;
  float tw = 0.7 + 0.3 * sin(uTime * (1.3 + 4.5 * h.z) + h.y * 80.0);
  vec3 col = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.86, 0.66), h.z * h.z);
  return col * core * mag * tw * bright * energy;
}

vec3 milkyWay(vec3 sd) {
  vec3 G = normalize(vec3(0.25, 0.85, 0.46));
  float b = dot(sd, G);
  float band = exp(-b * b / 0.05);
  vec3 tA = normalize(cross(G, vec3(0.0, 0.0, 1.0)));
  vec3 tB = cross(G, tA);
  float lon = atan(dot(sd, tB), dot(sd, tA));
  float u1 = lon / (2.0 * PI);
  float u2 = fract(u1);
  float u = fwidth(u1) < fwidth(u2) - 0.001 ? u1 : u2;
  vec2 uv = vec2(u * 2.0, b * 1.1);
  float n = texture2D(uNoise, uv).r * 0.6 + texture2D(uNoise, uv * 2.7 + 0.3).b * 0.4;
  float dust = smoothstep(0.5, 0.85, texture2D(uNoise, uv * 1.3 + 0.5).a) * exp(-b * b / 0.006);
  float core = 0.45 + 0.9 * exp(-pow(lon - 0.7, 2.0) * 1.1);
  return vec3(0.8, 0.82, 1.0) * band * (0.25 + 0.75 * n) * core * (1.0 - dust * 0.7);
}

// distance from the camera to a spherical cloud shell at altitude H (metres)
float cloudT(float H, vec3 d) {
  float R0 = 6360000.0 + uCamPos.y;
  float R1 = 6360000.0 + H;
  float b = R0 * d.y;
  float c = (uCamPos.y - H) * (R0 + R1);
  return -c / (b + sqrt(max(b * b - c, 0.0)));
}

// cumulus coverage shape: billowy base eroded by cauliflower detail and fine wisps
float cloudShape(vec2 uv) {
  float base = texture2D(uNoise, uv).r;
  float det = texture2D(uNoise, uv * 3.7 + vec2(0.37, 0.71)).g;
  float fine = texture2D(uNoise, uv * 10.3 + vec2(0.11, 0.53)).b;
  return base - (1.0 - det) * 0.26 - (1.0 - fine) * 0.08 + 0.16;
}
float covMap(float s) {
  float cov = uCloudCover;
  return clamp((s - (1.0 - cov)) / max(cov * 0.42, 0.07), 0.0, 1.0);
}
// light-path density toward the light (cheaper: base noise only)
float lightShape(vec2 uv) {
  return covMap(texture2D(uNoise, uv).r * 0.9 + 0.06);
}

vec4 cumulus(vec3 d) {
  if (d.y < 0.0 || uCloudCover < 0.01) return vec4(0.0);
  float t = cloudT(1700.0, d);
  vec2 p = uCamPos.xz + d.xz * t;
  vec2 uv = p * (1.0 / 15000.0) + uCloudWind;
  float dens = covMap(cloudShape(uv));
  // rain / storm: a continuous stratus deck under the cumulus (no blue holes in a downpour)
  float strat = smoothstep(0.5, 0.95, uOvercast);
  dens = max(dens, strat * (0.42 + 0.3 * texture2D(uNoise, uv * 0.45 + vec2(0.63, 0.29)).r));
  if (dens <= 0.002) return vec4(0.0);
  float ly = uCloudLightDir.y;
  vec2 L = normalize(uCloudLightDir.xz + vec2(1e-5, 0.0));
  float stepLen = min(0.012 / max(ly, 0.12), 0.07);
  float d1 = lightShape(uv + L * stepLen);
  float d2 = lightShape(uv + L * stepLen * 2.4);
  // optical depth toward the light: the cloud itself (seen from below, light crosses the full thickness) + neighbours
  float od = (dens * (0.7 + 0.5 / max(ly + 0.25, 0.25)) + d1 * 0.9 + d2 * 0.6) * uCloudDensity * 1.6;
  float Tl = max(exp(-od), exp(-od * 0.25) * 0.3);
  float mu = dot(d, uCloudLightDir);
  float powder = 1.0 - exp(-dens * 4.0);
  // silver lining: thin edges toward the light glow, thick parts away from it get the powder darkening
  float edge = mix(powder, 1.0, smoothstep(0.55, 0.97, mu));
  float ph = mix(hg(mu, 0.62), hg(mu, -0.15), 0.45) * 4.0 * PI;
  vec3 direct = uCloudLight * Tl * edge * ph;
  // ambient: sky light from above, darker undersides for dense cores
  vec3 amb = uCloudAmbient * mix(1.12, 0.62, smoothstep(0.15, 1.0, dens) * min(uCloudDensity, 1.3));
  vec3 col = direct + amb + uFlash * vec3(2.2, 2.3, 2.8) * (0.4 + 0.6 * powder);
  float alpha = 1.0 - exp(-dens * dens * 6.0 * uCloudDensity - dens * 1.2);
  alpha *= smoothstep(0.0, 0.05, d.y);
  return vec4(col, alpha);
}

vec4 cirrus(vec3 d) {
  if (d.y < 0.0 || uCirrus < 0.01) return vec4(0.0);
  float t = cloudT(8500.0, d);
  vec2 p = uCamPos.xz + d.xz * t;
  vec2 uv = p * (1.0 / 42000.0) + uCirrusWind;
  float a = texture2D(uNoise, uv * vec2(1.0, 3.2)).a;
  float b = texture2D(uNoise, uv * 2.3 + 0.21).b;
  float s = a * 0.62 + b * 0.38;
  float patchMask = smoothstep(0.3, 0.75, texture2D(uNoise, uv * 0.23 + 0.55).r);
  float alpha = smoothstep(0.6, 0.96, s) * patchMask * uCirrus * 0.45 * smoothstep(0.0, 0.08, d.y);
  float mu = dot(d, uCloudLightDir);
  vec3 col = uCirrusLight * (0.55 + 2.5 * hg(mu, 0.65)) + uCloudAmbient * 0.7;
  return vec4(col, alpha);
}

void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 sky = sampleLUT(d) * uSkyScale;
  // twilight afterglow: a warm band on the horizon above the set sun that sinks and fades as the sun goes deeper
  // (the blue-hour tint is held back inside the band so it reads orange, not mauve)
  float agBand = 0.0;
  if (uAfterglow.a > 0.0) {
    float hl = length(d.xz);
    vec2 sh = uSunDir.xz / max(length(uSunDir.xz), 1e-4);
    float azK = hl > 1e-4 ? pow(0.5 + 0.5 * dot(d.xz / hl, sh), 3.0) : 0.0;
    float below = smoothstep(-0.04, 0.0, d.y);
    agBand = azK * below * exp(-up / uAfterglow.a);
    sky += uAfterglow.rgb * agBand + uAfterglowHi * exp(-up / (uAfterglow.a * 3.2)) * azK * below;
  }
  if (uBelt.a > 0.0) {
    float hlB = length(d.xz);
    vec2 shB = uSunDir.xz / max(length(uSunDir.xz), 1e-4);
    float anti = hlB > 1e-4 ? 0.5 - 0.5 * dot(d.xz / hlB, shB) : 0.0;
    float bz = (d.y - uBelt.a) / (0.06 + 0.5 * uBelt.a);
    sky += uBelt.rgb * (anti * anti) * exp(-bz * bz) * smoothstep(-0.01, 0.025, d.y);
  }
  sky += uTwilight * mix(1.25, 0.85, sqrt(up)) * (1.0 - 0.6 * agBand);
  sky += mix(uNightHorizon, uNightZenith, sqrt(up));
  float muM = dot(d, uMoonDir);
  sky += uMoonGlow * (pow(max(muM, 0.0), 18.0) * 0.25 + pow(max(muM, 0.0), 350.0) * 1.1);
  float lum = dot(sky, vec3(0.2126, 0.7152, 0.0722));
  sky = mix(sky, vec3(lum) * uOvercastTint, uOvercast);

  float horizonMask = smoothstep(-0.015, 0.01, d.y);

  // moon disc
  float angM = sqrt(2.0 * max(1.0 - muM, 0.0));
  float rm = 0.021;
  float moonMask = 0.0;
  vec3 moonCol = vec3(0.0);
  if (angM < rm * 1.3) {
    vec3 ref = abs(uMoonDir.y) > 0.98 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 right = normalize(cross(ref, uMoonDir));
    vec3 upv = cross(uMoonDir, right);
    vec2 q = vec2(dot(d, right), dot(d, upv)) / rm;
    float r2 = dot(q, q);
    moonMask = (1.0 - smoothstep(0.86, 1.0, r2)) * horizonMask;
    vec3 n = vec3(q, sqrt(max(1.0 - r2, 0.0)));
    float lit = smoothstep(-0.05, 0.25, dot(n, uMoonPhase));
    float maria = texture2D(uNoise, q * 0.32 + vec2(0.31, 0.62)).r;
    float crat = texture2D(uNoise, q * 1.3 + 0.2).g;
    float alb = 0.5 + 0.38 * smoothstep(0.3, 0.72, maria) + 0.12 * crat;
    float limb = 0.75 + 0.25 * n.z;
    moonCol = uMoonColor * (lit * alb * limb + 0.012);
  }

  #ifndef ENV_MODE
  if (uNight > 0.002) {
    vec3 sd = uStarRot * d;
    vec3 st = starLayer(sd, 210.0, 0.16, 0.9) + starLayer(sd, 80.0, 0.1, 1.9);
    st += milkyWay(sd) * 0.032;
    float ext = smoothstep(-0.01, 0.3, d.y);
    sky += st * uNight * ext * (1.0 - moonMask) * (1.0 - uOvercast);
  }
  #endif
  sky = mix(sky, sky * 0.15 + moonCol, moonMask);

  #ifndef ENV_MODE
  // sun disc + aureole
  float muS = dot(d, uSunDir);
  float angS = sqrt(2.0 * max(1.0 - muS, 0.0));
  float rs = 0.0095;
  float disc = 1.0 - smoothstep(rs * 0.82, rs, angS);
  float limbS = sqrt(max(1.0 - (angS * angS) / (rs * rs), 0.0));
  sky += uSunDisc * disc * (0.42 + 0.58 * pow(limbS, 0.55)) * horizonMask;
  sky += uSunHalo * (exp(-angS * 70.0) * 0.5 + exp(-angS * 14.0) * 0.05) * horizonMask;
  #endif

  vec4 ci = cirrus(d);
  sky = mix(sky, ci.rgb, ci.a);
  vec4 cu = cumulus(d);
  sky = mix(sky, cu.rgb, cu.a);

  // blend into the same fog the world uses so distant terrain meets the sky seamlessly
  vec3 far = uCamPos + d * uHorizonDist;
  vec4 fog = wfEvalFog(uCamPos, far, uFogColor, wfFogA, wfFogB, wfFogC, wfFogD, wfFogE);
  // the fade band widens under overcast skies so the cloud deck dissolves into the rain haze (no bright ridge lines)
  float hw = d.y >= 0.0 ? 1.0 - smoothstep(0.0, uHorizonFade, d.y) : 1.0;
  float fogK = fog.a * mix(hw * hw, hw, uOvercast);
  sky = mix(sky, fog.rgb, fogK);
  float openSky = 1.0 - max(cu.a, ci.a * 0.6) * (1.0 - fogK);

  #ifdef ENV_MODE
  sky = mix(sky, uGroundColor, smoothstep(0.0, -0.06, d.y));
  #endif

  sky += uFlash * vec3(0.16, 0.17, 0.22) * (0.3 + up);
  gl_FragColor = vec4(max(sky, vec3(0.0)), openSky);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Me(e,t){return{uLUT:{value:e},uNoise:{value:t},uSunDir:{value:new b(0,1,0)},uMoonDir:{value:new b(0,-1,0)},uSunDisc:{value:new b},uSunHalo:{value:new b},uMoonColor:{value:new b},uMoonGlow:{value:new b},uMoonPhase:{value:new b(0,0,1)},uNight:{value:0},uNightZenith:{value:new b},uNightHorizon:{value:new b},uTwilight:{value:new b},uAfterglow:{value:new S(0,0,0,0)},uAfterglowHi:{value:new b},uBelt:{value:new S(0,0,0,0)},uStarRot:{value:new y},uTime:{value:0},uCamPos:{value:new b},uCloudCover:{value:.3},uCloudDensity:{value:1},uCloudWind:{value:new j},uCirrusWind:{value:new j},uCloudLight:{value:new b(1,1,1)},uCloudLightDir:{value:new b(0,1,0)},uCirrusLight:{value:new b(1,1,1)},uCloudAmbient:{value:new b(.3,.35,.4)},uCirrus:{value:.5},uFlash:{value:0},uOvercast:{value:0},uOvercastTint:{value:new b(.92,.96,1.04)},uSkyScale:{value:1},uFogColor:{value:new b(.6,.7,.8)},uHorizonFade:{value:.24},uHorizonDist:{value:480},uGroundColor:{value:new b(.05,.06,.04)},wfFogA:{value:U.A},wfFogB:{value:U.B},wfFogC:{value:U.C},wfFogD:{value:U.D},wfFogE:{value:U.E}}}function Ne(e,t=!1){let n=new g({name:t?`SkyDomeEnv`:`SkyDome`,uniforms:e,vertexShader:Ae,fragmentShader:je,side:1,depthWrite:!1,depthTest:!0,fog:!1});return t&&(n.defines={ENV_MODE:1}),n}function Pe(e){let t=new te(1,48,24),n=new d(t,e);return n.frustumCulled=!1,n.renderOrder=1e4,n.name=`SkyDome`,n.castShadow=!1,n.receiveShadow=!1,n.matrixAutoUpdate=!1,n}var Fe=[`clear`,`cloudy`,`rain`,`storm`],Z={clear:{cover:.34,density:.85,cirrus:.6,overcast:0,dark:0,rain:0,wind:.32,haze:1,fog:1,mist:1,sunDim:0,lightning:0},cloudy:{cover:.64,density:1,cirrus:.3,overcast:.3,dark:.12,rain:0,wind:.55,haze:1.7,fog:1.25,mist:1.25,sunDim:.4,lightning:0},rain:{cover:.93,density:1.25,cirrus:0,overcast:.82,dark:.45,rain:.72,wind:.74,haze:3.2,fog:1.9,mist:2,sunDim:.86,lightning:0},storm:{cover:1,density:1.5,cirrus:0,overcast:.94,dark:.62,rain:1,wind:1,haze:4,fog:2.4,mist:2.4,sunDim:.94,lightning:1}},Ie={clear:{clear:.36,cloudy:.49,rain:.15},cloudy:{clear:.4,cloudy:.25,rain:.28,storm:.07},rain:{clear:.12,cloudy:.43,rain:.3,storm:.15},storm:{rain:.6,cloudy:.4}},Le=class{constructor(){this.type=`clear`,this.params={...Z.clear},this.nextChangeDay=.06,this.auto=!0,this.wetness=0}set(e,t=!1){return Z[e]?(this.type=e,t&&(Object.assign(this.params,Z[e]),this.wetness=Z[e].rain>0?.85:0),!0):!1}pickNext(e=Math.random){let t=Ie[this.type]||Ie.clear,n=e();for(let[e,r]of Object.entries(t))if(n-=r,n<=0)return e;return`clear`}scheduleNext(e,t=Math.random){let n=1+t()*2;this.nextChangeDay=e+n/24}update(e){let t=Z[this.type],n=this.params;for(let r of Object.keys(t)){let i=.045;r===`rain`&&(i=t.rain>n.rain?n.cover>.8?.06:0:.09),r===`lightning`&&(i=.2),r===`wind`&&(i=.07),n[r]=ne(n[r],t[r],i,e)}let r=Math.min(1,n.rain*1.25);this.wetness=ne(this.wetness,r,r>this.wetness?.08:.012,e)}},Re=`
attribute vec4 aDrop; // xyz: position in box (0..1), w: random
uniform vec3 uCam;
uniform vec3 uBox;
uniform float uTime;
uniform float uFall;
uniform vec2 uWind;
uniform float uIntensity;
uniform float uLen;
uniform float uWidth;
varying float vAlpha;
varying float vV;
void main() {
  float speed = uFall * (0.8 + 0.4 * aDrop.w);
  vec3 vel = vec3(uWind.x, -speed, uWind.y);
  vec3 p = aDrop.xyz * uBox + vel * uTime;
  p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
  vec3 dir = normalize(vel);
  vec3 toCam = cameraPosition - p;
  float dist = length(toCam);
  vec3 side = normalize(cross(dir, toCam / max(dist, 1e-3)));
  float len = uLen * (0.7 + 0.6 * aDrop.w);
  vec3 wp = p + side * (position.x * uWidth * (1.0 + dist * 0.015)) - dir * (position.y * len);
  float visible = step(aDrop.w, uIntensity);
  vec3 rel = p - uCam;
  float edge = 1.0 - smoothstep(0.32, 0.5, max(abs(rel.x) / uBox.x, abs(rel.z) / uBox.z));
  float near = smoothstep(0.4, 1.6, dist);
  vAlpha = visible * edge * near;
  vV = position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  if (visible < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,ze=`
uniform vec3 uColor;
uniform float uAlpha;
varying float vAlpha;
varying float vV;
void main() {
  float a = vAlpha * uAlpha * (1.0 - vV) * smoothstep(0.0, 0.25, vV + 0.05);
  if (a < 0.003) discard;
  gl_FragColor = vec4(uColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Be=class{constructor(e=6e3){this.maxDrops=e;let t=new ee;t.setAttribute(`position`,new c([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),t.setIndex([0,2,1,1,2,3]);let n=new Float32Array(e*4),r=12345,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<e;t++)n[t*4]=i(),n[t*4+1]=i(),n[t*4+2]=i(),n[t*4+3]=i();t.setAttribute(`aDrop`,new ie(n,4)),t.instanceCount=e,this.uniforms={uCam:{value:new b},uBox:{value:new b(34,22,34)},uTime:{value:0},uFall:{value:9.5},uWind:{value:new j},uIntensity:{value:0},uLen:{value:.75},uWidth:{value:.012},uColor:{value:new oe(.5,.55,.6)},uAlpha:{value:.3}};let a=new g({name:`Rain`,uniforms:this.uniforms,vertexShader:Re,fragmentShader:ze,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,side:2});this.mesh=new d(t,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9e3,this.mesh.name=`Rain`,this.mesh.visible=!1,this._t=0}setMaxVisible(e){this.mesh.geometry.instanceCount=Math.max(1,Math.round(this.maxDrops*Math.min(1,Math.max(.05,e))))}update(e,t,n,r,i,a,o){this._t=(this._t+e)%1e3;let s=this.uniforms;s.uTime.value=this._t,s.uCam.value.copy(t),s.uIntensity.value=n,s.uWind.value.set(r,i),s.uColor.value.copy(a),s.uAlpha.value=o,this.mesh.visible=n>.01}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Ve=96,He=class{constructor(){let e=new o;this.positions=new Float32Array(1152),this.alphas=new Float32Array(384);let t=new Uint16Array(576);for(let e=0;e<Ve;e++){let n=e*4;t.set([n,n+2,n+1,n+1,n+2,n+3],e*6)}e.setAttribute(`position`,new a(this.positions,3).setUsage(h)),e.setAttribute(`aAlpha`,new a(this.alphas,1).setUsage(h)),e.setIndex(new a(t,1)),e.setDrawRange(0,0),this.uniforms={uBright:{value:0}};let n=new g({name:`LightningBolt`,uniforms:this.uniforms,vertexShader:`
        attribute float aAlpha; varying float vA;
        void main() { vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uBright; varying float vA;
        void main() {
          gl_FragColor = vec4(vec3(5.5, 5.8, 8.0) * uBright * vA, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,blending:2,depthWrite:!1,depthTest:!0,fog:!1,side:2});this.mesh=new d(e,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9500,this.mesh.visible=!1,this.mesh.name=`LightningBolt`,this.flash=0,this.timer=6+Math.random()*8,this._pulses=[],this._time=0,this._boltLife=0,this._thunder=[],this.position=new b}_buildBolt(e,t,n){let r=this.positions,i=this.alphas,a=0,o=new b,s=new b,c=new b,l=new b,u=(e,t,c,l)=>{if(a>=Ve)return;o.copy(n).sub(e).normalize(),s.copy(t).sub(e).cross(o).normalize().multiplyScalar(c*.5);let u=a*12;r[u]=e.x-s.x,r[u+1]=e.y-s.y,r[u+2]=e.z-s.z,r[u+3]=e.x+s.x,r[u+4]=e.y+s.y,r[u+5]=e.z+s.z,r[u+6]=t.x-s.x,r[u+7]=t.y-s.y,r[u+8]=t.z-s.z,r[u+9]=t.x+s.x,r[u+10]=t.y+s.y,r[u+11]=t.z+s.z,i.fill(l,a*4,a*4+4),a++},d=(e,n,r,i,a,o)=>{c.copy(e);let s=c.clone();for(let e=0;e<n;e++){let e=s.clone();if(e.x+=(Math.random()-.5)*r*.9,e.z+=(Math.random()-.5)*r*.9,e.y-=r*(.6+Math.random()*.5),e.y<t&&(e.y=t),u(s,e,i,a),o<2&&Math.random()<.13&&(l.copy(e),d(l.clone(),4+Math.floor(Math.random()*6),r*.8,i*.45,a*.6,o+1)),s.copy(e),s.y<=t)break}},f=Math.ceil((e.y-t)/14);d(e.clone(),f,14,2.6,1,0),this.mesh.geometry.setDrawRange(0,a*6),this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.aAlpha.needsUpdate=!0}strike(e,t,n=null){let r=Math.random()*Math.PI*2,i=n??260+Math.random()*700,a=t.x+Math.cos(r)*i,o=t.z+Math.sin(r)*i,s=e.world?.getHeight?e.world.getHeight(Math.max(-511,Math.min(511,a)),Math.max(-511,Math.min(511,o))):0;this.position.set(a,s,o);let c=new b(a+(Math.random()-.5)*60,Math.max(s+260,420),o+(Math.random()-.5)*60);this._buildBolt(c,s,t),this._boltLife=.32,this.mesh.visible=!0;let l=2+Math.floor(Math.random()*3),u=0;for(let e=0;e<l;e++)this._pulses.push({t:this._time+u,dur:.06+Math.random()*.08,peak:e===0?1:.4+Math.random()*.6}),u+=.06+Math.random()*.14;let d=i/343,f=Math.max(.25,Math.min(1,1.25-i/1100));this._thunder.push({delay:d,volume:f,position:this.position.clone()})}update(e,t,n,r,i){this._time+=e,i&&r>.35&&(this.timer-=e*r,this.timer<=0&&(this.timer=5+Math.random()*14,this.strike(t,n)));let a=0;for(let e=this._pulses.length-1;e>=0;e--){let t=this._pulses[e],n=(this._time-t.t)/t.dur;n>1.6?this._pulses.splice(e,1):n>=0&&(a=Math.max(a,t.peak*(n<.15?n/.15:Math.exp(-(n-.15)*3.2))))}this.flash=a,this._boltLife>0&&(this._boltLife-=e,this.uniforms.uBright.value=Math.max(a,.15)*Math.min(1,this._boltLife/.08),this._boltLife<=0&&(this.mesh.visible=!1));for(let r=this._thunder.length-1;r>=0;r--){let i=this._thunder[r];i.delay-=e,i.delay<=0&&(this._thunder.splice(r,1),t.sound?.(`thunder`,{volume:i.volume,distance:i.position.distanceTo(n)}))}}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Ue=6e-6,Q=.25,We=1e-6,Ge=.1,Ke=.08,qe=new b,Je=new b,Ye=new u,Xe=[new b,new b,new b,new b];function Ze(e,t){let n=e.elements,r=t.elements;for(let e=0;e<16;e++)if(Math.abs(n[e]-r[e])>We*Math.max(1,Math.abs(r[e])))return!1;return!0}var Qe=class{constructor(e,t,n){this.renderer=e,this.light=t,this.shadow=t.shadow,this.getFrame=n,this.interval=1,this.stats={rendered:0,skipped:0},this.supported=!1,this._skip=!1,this._inRender=!1,this._rendered=!1,this._valid=!1,this._lastFrame=-10,this._lastSkipped=!1,this._map=null,this._mapW=0,this._mapH=0,this._camera=null,this._lightDir=new b,this._viewWorld=new N,this._viewProj=new N,this._saved={position:new b,quaternion:new u,scale:new b,left:0,right:0,top:0,bottom:0,near:0,far:0,proj:new N,projInv:new N,world:new N,worldInv:new N,matrix:new N,frustum:new A},this._install()}_install(){let e=this.shadow,t=this.renderer?.shadowMap,n=typeof e?.getViewportCount==`function`?e.getViewportCount():0,r=typeof e?.getFrameExtents==`function`?e.getFrameExtents():null;if(!(t&&typeof t.render==`function`&&n>=2&&r&&r.x===n&&r.y===1&&typeof e.updateMatrices==`function`&&typeof e.getCamera==`function`&&typeof e.getMatrix==`function`&&typeof e.getFrustum==`function`&&e.getCamera(n-1)?.isOrthographicCamera)){console.info(`[sky] far-cascade throttle disabled: SunLightShadow / WebGLShadowMap API changed (re-check src/world/sky/cascadeThrottle.js)`);return}this.supported=!0,this.far=n-1,this._canGrow=typeof e._updateMatrix==`function`&&typeof e.getViewport==`function`&&!!e.getViewport(this.far);let i=this;this._origCount=e.getViewportCount,e.getViewportCount=function(){let e=i._origCount.call(this);return i._skip?e-1:e},this._origUpdate=e.updateMatrices,e.updateMatrices=function(e,t){i._origUpdate.call(this,e,t),i._inRender&&i._afterMatrices(t)},this._sm=t,this._origRender=t.render,t.render=function(e,t,n){i._begin(e,n);try{return i._origRender.call(this,e,t,n)}finally{i._end()}}}_begin(e,t){this._skip=!1,this._inRender=!1,this._rendered=!1;let n=this.shadow,r=this._sm;if(!r.enabled||!r.autoUpdate&&!r.needsUpdate||!(n.autoUpdate||n.needsUpdate)||!e||e.indexOf(this.light)<0)return;this._inRender=!0;let i=this.getFrame();if(this._frameNow=i,this.interval<2||!this._valid||this._lastSkipped||this._lastFrame!==i-1)return;let a=n.map;a&&a===this._map&&a.width===this._mapW&&a.height===this._mapH&&a.width===n.mapSize.x*(this.far+1)&&a.height===n.mapSize.y&&t===this._camera&&t.isPerspectiveCamera&&(qe.setFromMatrixPosition(this.light.matrixWorld).normalize(),1-qe.dot(this._lightDir)>Ue||this._covers(t)&&(this._skip=!0,a.scissor.set(0,0,n.mapSize.x*this.far,n.mapSize.y),a.scissorTest=!0))}_end(){let e=this.shadow.map;e&&(e.scissorTest=!1),this._inRender&&this._rendered&&(this._lastFrame=this._frameNow,this._lastSkipped=this._skip,this._skip?this.stats.skipped++:this.stats.rendered++),this._skip=!1,this._inRender=!1}_afterMatrices(e){this._rendered=!0;let t=this.shadow,n=t.getCamera(this.far),r=this._saved;if(this._skip){n.position.copy(r.position),n.quaternion.copy(r.quaternion),n.scale.copy(r.scale),n.left=r.left,n.right=r.right,n.top=r.top,n.bottom=r.bottom,n.near=r.near,n.far=r.far,n.projectionMatrix.copy(r.proj),n.projectionMatrixInverse.copy(r.projInv),n.matrixWorld.copy(r.world),n.matrixWorldInverse.copy(r.worldInv),n.matrix.compose(n.position,n.quaternion,n.scale),t.getMatrix(this.far).copy(r.matrix),t.getFrustum(this.far).copy(r.frustum);return}this.interval>=2&&this._canGrow&&this._grow(n),r.position.copy(n.position),r.quaternion.copy(n.quaternion),r.scale.copy(n.scale),r.left=n.left,r.right=n.right,r.top=n.top,r.bottom=n.bottom,r.near=n.near,r.far=n.far,r.proj.copy(n.projectionMatrix),r.projInv.copy(n.projectionMatrixInverse),r.world.copy(n.matrixWorld),r.worldInv.copy(n.matrixWorldInverse),r.matrix.copy(t.getMatrix(this.far)),r.frustum.copy(t.getFrustum(this.far));let i=t.map;this._map=i,this._mapW=i?.width??0,this._mapH=i?.height??0,this._camera=e,this._viewWorld.copy(e.matrixWorld),this._viewProj.copy(e.projectionMatrix),this._lightDir.setFromMatrixPosition(this.light.matrixWorld).normalize(),this._valid=!0}_grow(e){let t=this.shadow,n=e.right;if(!(n>0)||e.left!==-n||e.top!==n||e.bottom!==-n)return;let r=n*1.08,i=t.getViewport(this.far),a=2*r/Math.max(1,t.mapSize.x*i.z),o=2*r/Math.max(1,t.mapSize.y*i.w);Ye.copy(e.quaternion).invert(),qe.copy(e.position).applyQuaternion(Ye),qe.x=Math.round(qe.x/a)*a,qe.y=Math.round(qe.y/o)*o,e.position.copy(qe.applyQuaternion(e.quaternion)),e.left=-r,e.right=r,e.top=r,e.bottom=-r,e.far+=n*Ke,e.updateProjectionMatrix(),e.updateMatrixWorld(),t._updateMatrix(e,t.getMatrix(this.far),t.getFrustum(this.far),i)}_covers(e){if(Ze(e.matrixWorld,this._viewWorld)&&Ze(e.projectionMatrix,this._viewProj))return!0;let t=this.shadow,n=this._saved,r=this.far+1,i=e.near,a=Math.max(i+1e-6,Math.min(t.camera.far,e.far)),o=e=>{let t=i+(a-i)*e;return(t+(i>0?i*(a/i)**+e:t))*.5},s=o(this.far/r),c=this.far>1?o((this.far-1)/r):i,l=Math.max(i,s-.25*(s-c)),u=Math.min(t.mapSize.x,t.mapSize.y),d=-((n.right-n.left)/Math.max(u,1))*Q,f=n.left+d,p=n.right-d,m=n.bottom+d,h=n.top-d,g=e.reversedDepth?1:e.coordinateSystem===2001?0:-1;for(let t=0;t<4;t++)Xe[t].set(t===0||t===1?1:-1,t===0||t===3?1:-1,g).applyMatrix4(e.projectionMatrixInverse);for(let t=0;t<2;t++){let r=(t===0?l:a)/i;for(let t=0;t<4;t++)if(Je.copy(Xe[t]).multiplyScalar(r).applyMatrix4(e.matrixWorld).applyMatrix4(n.worldInv),Je.x<f||Je.x>p||Je.y<m||Je.y>h||-Je.z<n.near+Ge||-Je.z>n.far-Ge)return!1}return!0}invalidate(){this._valid=!1}dispose(){if(!this.supported)return;let e=this.shadow;e.getViewportCount!==this._origCount&&delete e.getViewportCount,e.updateMatrices!==this._origUpdate&&delete e.updateMatrices,this._sm&&this._sm.render!==this._origRender&&(this._sm.render=this._origRender),e.map&&(e.map.scissorTest=!1),this.supported=!1}},$e=7,et=3.15,tt=.34,nt=70,rt=.34,it=1.3,at=.6,ot=.5,st=1,ct=5.2,lt=1.6,ut=1.6,dt=1.6,ft=[.019,.027,.047],pt=[.11,.13,.075],mt=[.16,.18,.1],ht=1,gt=76e-6,_t=19e-6,vt=69e-7,yt=.0027,bt=2.5,xt=[[0,.035],[Math.PI/2,.035],[-Math.PI/2,.035],[Math.PI,.035],[0,Math.PI/2],[Math.PI/2,.6],[Math.PI,.6],[0,.6]],St=[`fog`,`glow`,`skyAvg`,`zenith`,`sunT`,`cloudT`,`cirrusT`],Ct=256,wt=.55,$=[.62,.74,1],Tt=new b(0,.819,-.574).normalize(),Et=16,Dt={low:2,medium:2,high:1,ultra:1},Ot=(e,t,n)=>.2126*e+.7152*t+.0722*n,kt=[[-.4,2.35],[-.22,2.6],[-.15,3.6],[-.1,6],[-.06,5.2],[-.03,3.6],[0,2.45],[.03,1.75],[.1,1.42],[.2,1.2],[.35,1.07],[.55,1]],At=[[-.25,0],[-.21,.018],[-.175,.05],[-.14,.095],[-.105,.14],[-.07,.16],[-.035,.08],[.01,0]],jt=[[-.13,0],[-.1,.012],[-.065,.03],[-.03,.036],[0,.026],[.035,.008],[.06,0]];function Mt(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let r=(t-e[n-1][0])/(e[n][0]-e[n-1][0]);return v(e[n-1][1],e[n][1],r*r*(3-2*r))}return e[e.length-1][1]}function Nt(e){let t=kt;if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<=t[n][0]){let r=(e-t[n-1][0])/(t[n][0]-t[n-1][0]);return v(t[n-1][1],t[n][1],r*r*(3-2*r))}return t[t.length-1][1]}var Pt=class{constructor(e){this.game=e,K(),this.sunLight=new ue(0xffffff,et),this.sunLight.name=`SunLight`,this.sunLight.castShadow=!0,this.sunLight.position.set(.4,1,.2).normalize(),this.sunLight.target=new D,this.sunLight.target.name=`SunLightTarget`,this.hemiLight=new _(0x9fb8d6,3881512,1),this.hemiLight.name=`SkyHemisphere`,e.scene.add(this.sunLight,this.sunLight.target,this.hemiLight),this._cascadeCams=[];for(let e=0;e<8;e++){let t=this.sunLight.shadow.getCamera?.(e);if(!t||this._cascadeCams.includes(t))break;t.userData.sunCascade=e,this._cascadeCams.push(t)}e.scene.background=null,e.scene.fog=new x(0x9db4c8,.003),this.weatherState=new Le,this.lightDir=new b(0,1,0),this.lightIsMoon=!1,this.sunColor=new oe(1,1,1),this.sunIntensity=et,this.moonIntensity=0,this.fogColor=new oe(.6,.7,.8),this.godrays={dir:new b(0,1,0),color:new oe(1,.9,.8),intensity:0,isMoon:!1},this.underwater=!1,this.exposure=1,this.flash=0,this.sheltered=!1,this.moonPhase=.5,this._time=0,this._lastSun=new b(0,-2,0),this._sunR=new b(0,1,0),this.sunDir=this._sunR,this._lastMie=-1,this._lastTransMie=-1,this._lastAlt=-1,this._lutDirty=!0,this._lutSun=new b(0,-2,0),this._lutMie=-1,this._lutAlt=-1,this._envDirty=!0,this._envUrgent=!0,this._envStage=-1,this._envTimer=0,this._envSun=new b(0,-2,0),this._envKey=[0,0,0,0],this._windAngle=.35,this._cloudOff=new j(.13,.71),this._cirrusOff=new j(.4,.2),this._shelterTimer=0,this._shelterFade=0,this._exposure=1,this._starMat4=new N,this._tmpV=new b,this._a=[0,0,0];let t=()=>({fog:[.6,.7,.8],glow:[0,0,0],skyAvg:[.3,.4,.5],zenith:[.1,.2,.4],sunT:[1,1,1],cloudT:[1,1,1],cirrusT:[1,1,1],noonLum:.85});this._atmo=t(),this._atmoT=t(),this._atmoSamples=Array.from({length:8},()=>[0,0,0]),this._atmoJob=-1,this._atmoJobSun=new b(0,1,0),this._atmoJobMie=1,this._atmoJobAlt=.15,this._rainColor=new oe}async init(){let e=this.game,t=e.renderer;this.noise=se(t),this.shadowThrottle=new Qe(t,this.sunLight,()=>e.frame??0);let n={type:T,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:C,magFilter:C};this.transRT=new k(64,32,{...n,wrapS:l,wrapT:l}),this.skyRT=new k(256,128,{...n,wrapS:m,wrapT:l}),this.transRT.texture.name=`sky_transmittance`,this.skyRT.texture.name=`sky_view_lut`,this._lutCam=new E(-1,1,1,-1,0,1),this._transMat=new g({name:`SkyTransmittanceLUT`,vertexShader:Ee,fragmentShader:we,uniforms:{uMie:{value:1}},depthTest:!1,depthWrite:!1,toneMapped:!1}),this._skyLutMat=new g({name:`SkyViewLUT`,vertexShader:Ee,fragmentShader:Te,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uTrans:{value:this.transRT.texture},uSunDir:{value:new b(0,1,0)},uSunE:{value:$e},uMie:{value:1},uMieG:{value:.78},uAlt:{value:.15},uMS:{value:.08},uGround:{value:new b(...pt)}}}),this._lutQuad=new d(new r(2,2),this._transMat),this._lutQuad.frustumCulled=!1,this.uniforms=Me(this.skyRT.texture,this.noise),this.domeMaterial=Ne(this.uniforms,!1),this.dome=Pe(this.domeMaterial),e.scene.add(this.dome),this.envScene=new i,this.envMaterial=Ne(this.uniforms,!0),this.envScene.add(Pe(this.envMaterial)),this.pmrem=new ae(t),this._envCubeRT=new s(Ct,{type:T,generateMipmaps:!1,minFilter:C,magFilter:C,depthBuffer:!1,stencilBuffer:!1,colorSpace:M}),this._envCubeRT.texture.name=`sky_env_cube`,this._envCubeCam=new p(.1,10,this._envCubeRT),this._envCubeCam.updateMatrixWorld(),this._envRT=null,this.rain=new Be(8e3),this.lightning=new He,e.scene.add(this.rain.mesh,this.lightning.mesh),e.events.on(`settings:changed`,e=>{e?.key===`quality`&&this._applyQuality()}),e.events.on(`time:skip`,()=>this._onTimeSkip()),e.debug&&(e.debug.setWeather=(e,t=!0)=>this.setWeather(e,{instant:t}),e.debug.lightning=e=>this.strikeLightning(e)),this.weatherState.scheduleNext(e.time.totalDays),this._applyQuality(),this.update(0),this._refreshEnvironment()}get weather(){return this.weatherState.type}get weatherParams(){return this.weatherState.params}setWeather(e,t={}){if(e===`auto`)return this.weatherState.auto=!0,!0;if(!Z[e])return!1;let n=this.weatherState.type;return this.weatherState.set(e,!!t.instant),t.auto===!1&&(this.weatherState.auto=!1),this.weatherState.scheduleNext(this.game.time.totalDays),this._lutDirty=!0,this._envDirty=!0,t.instant&&(this._envUrgent=!0,this.update(0)),(n!==e||t.instant)&&this.game.events.emit(`weather:changed`,{weather:e,previous:n}),!0}getFogColor(e=new oe){return e.copy(this.fogColor)}get shadowCascadeCount(){return this._cascadeCams.length}shadowCascadeOf(e){let t=e?.userData?.sunCascade;return typeof t==`number`&&this._cascadeCams[t]===e?t:-1}strikeLightning(e){this.lightning?.strike(this.game,this.game.camera.position,e)}forceEnvironmentUpdate(){this._envDirty=!0,this._envUrgent=!0,this._envTimer=99}serialize(){let e=this.weatherState;return{weather:e.type,auto:e.auto,nextIn:Math.max(0,e.nextChangeDay-this.game.time.totalDays),wetness:e.wetness}}deserialize(e){if(!e)return;let t=this.weatherState;Z[e.weather]&&t.set(e.weather,!0),t.auto=e.auto!==!1,t.nextChangeDay=this.game.time.totalDays+O(Number(e.nextIn)||.05,.01,.2),t.wetness=O(Number(e.wetness)||0,0,1),this._lutDirty=!0,this._envDirty=!0,this._envUrgent=!0}_applyQuality(){let e=this.game.quality,t=this.sunLight.shadow,n=e.shadowMapSize||2048;if(t.mapSize.x!==n&&(t.mapSize.set(n,n),t.map&&=(t.map.dispose(),null)),t.camera.near=.5,t.camera.far=e.shadowDistance||70,t.radius=e.name===`low`?1.5:2.2,t.bias=-25e-5,t.normalBias=e.name===`low`?.06:.04,this.shadowThrottle){let t=Number(this.game.params?.get?.(`farcascade`));this.shadowThrottle.interval=t===1||t===2?t:Dt[e.name]??1,this.shadowThrottle.invalidate()}this.rain?.setMaxVisible(O((e.particles??1)*.7,.2,1)),this._lutDirty=!0,this._envDirty=!0}_onTimeSkip(){let e=this.weatherState,t=this.game.time.totalDays;if(e.auto&&t>=e.nextChangeDay){let n=e.pickNext(),r=e.type;e.set(n,!0),e.scheduleNext(t),n!==r&&this.game.events.emit(`weather:changed`,{weather:n,previous:r})}this._lutDirty=!0,this._envDirty=!0,this._envUrgent=!0,this._envTimer=99,this.shadowThrottle?.invalidate()}_updateWeather(e){let t=this.game,n=this.weatherState;if(t.started&&n.auto&&t.time.totalDays>=n.nextChangeDay){let e=n.pickNext(),r=n.type;n.set(e,!1),n.scheduleNext(t.time.totalDays),e!==r&&t.events.emit(`weather:changed`,{weather:e,previous:r})}n.update(e)}_computeAtmosphere(e,t,n){this._atmoJobSun.copy(e),this._atmoJobMie=t,this._atmoJobAlt=n;for(let e=0;e<=8;e++)this._atmoStep(e);this._atmoJob=-1,this._blendAtmosphere(1)}_atmoStep(t){let n=this._atmoJobSun,r=this._atmoJobMie,i=this._atmoJobAlt,a=this._atmoSamples;if(t<8){let e=this._atmoOpts||={alt:i,mie:r,mieG:.78,ms:.08,sunE:$e,ground:pt};e.alt=i,e.mie=r;let[o,s]=xt[t],c=Math.atan2(n.z,n.x)+o;ke(Math.cos(s)*Math.cos(c),Math.sin(s),Math.cos(s)*Math.sin(c),n.x,n.y,n.z,e,a[t]);return}let o=this._atmoT,s=n.y,c=.5-.38*e(.3,0,s),l=5+4*c;for(let e=0;e<3;e++){let t=(a[1][e]+a[2][e]+a[3][e])/3;o.fog[e]=t,o.glow[e]=Math.max(a[0][e]-t,0),o.zenith[e]=a[4][e],o.skyAvg[e]=(+a[4][e]+(a[5][e]*2+a[6][e]+a[7][e])*1+(t*3+a[0][e])*c)/l}Y(i,s,r,o.sunT),Y(1.7,s,r,o.cloudT),Y(8.5,s,r,o.cirrusT);let u=Y(i,1,1,this._a);o.noonLum=Ot(u[0],u[1],u[2])}_blendAtmosphere(e){if(e<=0)return;let t=this._atmo,n=this._atmoT;for(let r of St){let i=t[r],a=n[r];i[0]+=(a[0]-i[0])*e,i[1]+=(a[1]-i[1])*e,i[2]+=(a[2]-i[2])*e}t.noonLum+=(n.noonLum-t.noonLum)*e}_renderLUTs(e,t,n){let r=this.game.renderer,i=r.getRenderTarget(),a=r.xr.enabled;r.xr.enabled=!1,Math.abs(t-this._lastTransMie)>.01&&(this._transMat.uniforms.uMie.value=t,this._lutQuad.material=this._transMat,r.setRenderTarget(this.transRT),r.render(this._lutQuad,this._lutCam),this._lastTransMie=t);let o=this._skyLutMat.uniforms;o.uSunDir.value.copy(e),o.uMie.value=t,o.uAlt.value=n,this._lutQuad.material=this._skyLutMat,r.setRenderTarget(this.skyRT),r.render(this._lutQuad,this._lutCam),r.setRenderTarget(i),r.xr.enabled=a}_refreshEnvironment(){this._beginEnvRefresh();for(let e=0;e<6;e++)this._renderEnvFace(e);this._filterEnvironment()}_beginEnvRefresh(){this._envDirty=!1,this._envUrgent=!1,this._envTimer=0,this._envStage=0,this._envSun.copy(this._sunR);let e=this.weatherState.params;this._envKey[0]=e.cover,this._envKey[1]=e.overcast,this._envKey[2]=this.uniforms.uNight.value,this._envKey[3]=this.moonIntensity}_renderEnvFace(e){let t=this.game.renderer,n=this._envCubeCam;n.coordinateSystem!==t.coordinateSystem&&(n.coordinateSystem=t.coordinateSystem,n.updateCoordinateSystem());let r=t.getRenderTarget(),i=t.getActiveCubeFace(),a=t.getActiveMipmapLevel(),o=t.xr.enabled;t.xr.enabled=!1,t.setRenderTarget(this._envCubeRT,e,0),t.render(this.envScene,n.children[e]),t.setRenderTarget(r,i,a),t.xr.enabled=o,this._envStage=e+1}_filterEnvironment(){let e=this.game;try{let t=this.pmrem.fromCubemap(this._envCubeRT.texture,this._envRT);this._envRT||=t,e.scene.environment!==t.texture&&(e.scene.environment=t.texture)}catch(e){console.warn(`[sky] environment refresh failed`,e)}this._envStage=-1}update(t){let n=this.game,r=n.time,i=n.camera.position,a=n.quality,o=this.uniforms;this._time+=t,this._updateWeather(t);let s=this.weatherState.params,c=this._sunR.copy(r.sunDir),l=r.moonDir,u=r.hours,d=.12+O(i.y,0,600)/1e3,f=s.haze,p=this._lastSun.distanceToSquared(c);this._lutDirty||p>yt?(this._computeAtmosphere(c,f,d),this._lastSun.copy(c),this._lastMie=f,this._lastAlt=d):(this._atmoJob<0&&(p>(Math.abs(c.y)<.15?_t:gt)||Math.abs(f-this._lastMie)>.02||Math.abs(d-this._lastAlt)>.03)&&(this._atmoJobSun.copy(c),this._atmoJobMie=f,this._atmoJobAlt=d,this._atmoJob=0,this._lastSun.copy(c),this._lastMie=f,this._lastAlt=d),this._atmoJob>=0&&(this._atmoStep(this._atmoJob),this._atmoJob=this._atmoJob>=8?-1:this._atmoJob+1),this._blendAtmosphere(t>0?1-Math.exp(-t*bt):0)),(this._lutDirty||this._lutSun.distanceToSquared(c)>vt||Math.abs(f-this._lutMie)>.02||Math.abs(d-this._lutAlt)>.03)&&(this._renderLUTs(c,f,d),this._lutSun.copy(c),this._lutMie=f,this._lutAlt=d),this._lutDirty=!1;let m=this._atmo,h=c.y,g=e(.08,-.02,h)*e(-.3,-.09,h),_=e(-.09,-.27,h),y=e(-.12,-.31,h),ee=y*y,b=e(-.2,.18,h),te=((r.day-1+r.dayTime)/Et+.5)%1;this.moonPhase=te;let x=.5*(1-Math.cos(te*Math.PI*2)),S=e(-.05,.1,l.y),C=s.overcast,w=s.dark,T=1-w,E=[.93*T,.97*T,1.03*T],D=(e,t)=>{let n=Ot(e[0],e[1],e[2]);return e[0]=v(e[0],n*E[0],t),e[1]=v(e[1],n*E[1],t),e[2]=v(e[2],n*E[2],t),e},k=m.sunT,re=Math.max(k[0],k[1],k[2],1e-6),ie=e(-.03,.045,h),A=et*O(Ot(k[0],k[1],k[2])/m.noonLum,0,1)**.55*ie*(1-s.sunDim),j=tt*(.35+.65*x)*S*(1-s.sunDim*.8)*e(-.105,-.225,h);this.moonIntensity=j;let M=A>=j,ae=Math.max(A,j)*e(0,.045,Math.abs(A-j)),N=M?c:l;this.lightIsMoon=!M,this.lightDir.copy(N),this.lightDir.y<.07&&(this.lightDir.y=.07,this.lightDir.normalize());let oe=v(1,.33,e(.14,-.01,h)),se=this._sunC||=[1,1,1];for(let e=0;e<3;e++)se[e]=(k[e]/re)**+oe;M?this.sunColor.setRGB(se[0],se[1],se[2]):this.sunColor.setRGB($[0],$[1],$[2]),this.sunIntensity=ae;let P=this.sunLight;P.position.copy(this.lightDir),P.color.copy(this.sunColor),P.intensity=ae,P.shadow.intensity=e(.01,.2,ae),P.shadow.autoUpdate=ae>.012,P.shadow.autoUpdate&&(P.shadow.needsUpdate=!0),this.lightning.update(t,n,i,s.lightning*e(.6,.95,s.rain+.2),n.started);let F=this.lightning.flash;this.flash=F;let I=[.0035+.006*x*S,.0055+.008*x*S,.011+.015*x*S],L=[.0065*g,.0135*g,.036*g],R=[ft[0]*g,ft[1]*g,ft[2]*g],z=[m.skyAvg[0]+L[0]+I[0]*_,m.skyAvg[1]+L[1]+I[1]*_,m.skyAvg[2]+L[2]+I[2]*_],B=[m.skyAvg[0]+R[0]+I[0]*_,m.skyAvg[1]+R[1]+I[1]*_,m.skyAvg[2]+R[2]+I[2]*_];D(z,C),D(B,C);let V=A*Math.max(h,0)+j*Math.max(l.y,0),H=Math.PI,ce=e(-.02,.06,h),le=rt*(1+ct*g+ut*_),ue=it*(1+at*e(.15,.02,h)),de=Math.max(le,v(le,ue,ce));this.hemiLight.color.setRGB(B[0]*H*de+F*.9,B[1]*H*de+F*.95,B[2]*H*de+F*1.2);let fe=[V*this.sunColor.r,V*this.sunColor.g,V*this.sunColor.b];this.hemiLight.groundColor.setRGB(mt[0]*(fe[0]+B[0]*H*de*2)*ht,mt[1]*(fe[1]+B[1]*H*de*2)*ht,mt[2]*(fe[2]+B[2]*H*de*2)*ht),this.hemiLight.intensity=1;let pe=1+lt*g+dt*_;n.scene.environmentIntensity=v(ot*pe,st,ce)*(1+F*2.5);let me=Nt(h);me*=1+.35*w;let he=Math.abs(h-(this._lastExpSy??h))>.05;this._lastExpSy=h,this._exposure=t>0&&!he?ne(this._exposure,me,1.5,t):me,this.exposure=this._exposure,n.renderer.toneMappingExposure=this._exposure;let W=[m.fog[0]+L[0]*.95+I[0]*_*1.1,m.fog[1]+L[1]*.95+I[1]*_*1.1,m.fog[2]+L[2]*.95+I[2]*_*1.1];D(W,C);{let e=1-.3*w;W[0]*=e,W[1]*=e,W[2]*=e}{let t=.4*e(.14,0,h)*e(-.22,-.04,h),n=Ot(W[0],W[1],W[2]);W[0]=v(W[0],n*.78,t),W[1]=v(W[1],n*.92,t),W[2]=v(W[2],n*1.3,t)}let ge=1-C*.85,G=[m.glow[0]*ge,m.glow[1]*ge,m.glow[2]*ge],K=Mt(At,h)*(1-C*.9)*(1-s.sunDim*.5),q=e(-.05,-.19,h),J=this._agC||=[0,0,0];J[0]=K,J[1]=K*v(.5,.3,q),J[2]=K*v(.12,.07,q);let _e=j*.05,ve=h>-.2?c:l;h>-.2?(G[0]+=J[0]*.6,G[1]+=J[1]*.6,G[2]+=J[2]*.6):(G[0]=$[0]*_e,G[1]=$[1]*_e,G[2]=$[2]*_e);let ye=a.viewDistance||480,be=s.fog,xe=Math.exp(-(((u-6.3)/1.5)**2)),Se=e(19.5,23,u)+ +(u<5),Ce=(5e-4+.017*xe+.0035*Math.min(Se,1)+.004*s.rain)*s.mist,we=n.world?.waterLevel??0,Te=n.world?.getHeight?n.world.getHeight(i.x,i.z):-999;this.underwater=i.y<we-.02&&Te<we-.05;let Ee=U.A,De=U.B,Oe=U.C,Y=U.D,X=U.E;if(Ee[0]=1,this.underwater){let e=.12+.88*b;this.fogColor.setRGB(.012*e,.05*e,.055*e),Ee[1]=.085,De[3]=1}else{this.fogColor.setRGB(W[0],W[1],W[2]),Ee[1]=.95/(ye/be),Ee[2]=6e-5*be,Ee[3]=Ce,De[0]=.085,De[1]=1.2,De[2]=7,De[3]=0,Oe[0]=ve.x,Oe[1]=ve.y,Oe[2]=ve.z,Oe[3]=.985,Y[0]=G[0],Y[1]=G[1],Y[2]=G[2],Y[3]=wt;let e=Ot(W[0],W[1],W[2]);X[0]=v(W[0],e*1.08,.55)+F*.3,X[1]=v(W[1],e*1.08,.55)+F*.3,X[2]=v(W[2],e*1.12,.55)+F*.4,X[3]=.85}F>0&&(this.fogColor.r+=F*.12,this.fogColor.g+=F*.13,this.fogColor.b+=F*.17),n.scene.fog&&(n.scene.fog.color.copy(this.fogColor),n.scene.fog.density=Ee[1]),o.uSunDir.value.copy(c),o.uMoonDir.value.copy(l),o.uSunDisc.value.set(k[0],k[1],k[2]).multiplyScalar(nt*(1-C*.6)),o.uSunHalo.value.set(k[0],k[1],k[2]).multiplyScalar(2.6*(1-C*.8)*ie);let ke=v(.35,1.15,_)*(1-C*.85);o.uMoonColor.value.set(.96*ke,.97*ke,1.02*ke);let Ae=S*(.3+.7*x)*_*(1-C*.7);o.uMoonGlow.value.set(.05*Ae,.065*Ae,.1*Ae);let je=te*Math.PI*2;o.uMoonPhase.value.set(Math.sin(je),.12,-Math.cos(je)).normalize(),o.uNight.value=ee*(1-C),o.uAfterglow.value.set(J[0],J[1],J[2],K>1e-4?O(.16+h*.6,.05,.16):0),o.uAfterglowHi.value.set(K*.2,K*.17,K*.1);let Me=Mt(jt,h)*(1-C*.9)*(1-s.sunDim*.5);o.uBelt.value.set(Me,Me*.52,Me*.66,Me>1e-5?.075+O(-h,0,.12)*.55:0),o.uNightZenith.value.set(I[0]*.55*_,I[1]*.55*_,I[2]*.6*_),o.uNightHorizon.value.set(I[0]*1.2*_,I[1]*1.15*_,+I[2]*_),o.uTwilight.value.set(L[0],L[1],L[2]),this._starMat4.makeRotationAxis(Tt,-(r.totalDays*Math.PI*2+1.3)),o.uStarRot.value.setFromMatrix4(this._starMat4),o.uTime.value=this._time%1e4,o.uCamPos.value.copy(i),o.uCloudCover.value=s.cover,o.uCloudDensity.value=s.density,o.uCirrus.value=s.cirrus,o.uOvercast.value=C,o.uOvercastTint.value.set(E[0],E[1],E[2]),o.uFlash.value=F,o.uSkyScale.value=1,o.uFogColor.value.set(this.fogColor.r,this.fogColor.g,this.fogColor.b),o.uHorizonDist.value=ye,o.uHorizonFade.value=.24+.36*C;let Ne=o.uCloudLight.value,Pe=o.uCirrusLight.value,Fe=1-w*.8;if(h>-.1||j<.01)o.uCloudLightDir.value.copy(c),Ne.set(m.cloudT[0],m.cloudT[1],m.cloudT[2]).multiplyScalar(1.75*Fe),Pe.set(m.cirrusT[0],m.cirrusT[1],m.cirrusT[2]).multiplyScalar(1.3);else{o.uCloudLightDir.value.copy(l);let e=j*.22*Fe;Ne.set($[0]*e,$[1]*e,$[2]*e),Pe.copy(Ne).multiplyScalar(.8)}let Z=1.25*(1-w*.55);o.uCloudAmbient.value.set(z[0]*Z,z[1]*Z,z[2]*Z),o.uGroundColor.value.set(this.hemiLight.groundColor.r/H,this.hemiLight.groundColor.g/H,this.hemiLight.groundColor.b/H),this._windAngle+=t*.018*Math.sin(this._time*.021+1.7);let Ie=Math.cos(this._windAngle),Le=Math.sin(this._windAngle),Re=.82+.18*Math.sin(this._time*.37)*Math.sin(this._time*.83+1.1)+.12*Math.sin(this._time*1.9+.4),ze=O(s.wind*Re,0,1.25);n.sharedUniforms.uWindDir.value.set(Ie,Le),n.sharedUniforms.uWindStrength.value=ze;let Be=.0011+.0028*s.wind;if(this._cloudOff.x=(this._cloudOff.x+Ie*Be*t)%64,this._cloudOff.y=(this._cloudOff.y+Le*Be*t)%64,this._cirrusOff.x=(this._cirrusOff.x+Ie*Be*.45*t)%64,this._cirrusOff.y=(this._cirrusOff.y+Le*Be*.45*t)%64,o.uCloudWind.value.copy(this._cloudOff),o.uCirrusWind.value.copy(this._cirrusOff),this._shelterTimer-=t,this._shelterTimer<=0){this._shelterTimer=.4;let e=!1;try{e=!!n.systems.building?.isSheltered?.(i)}catch{e=!1}this.sheltered=e}this._shelterFade=ne(this._shelterFade,this.sheltered||this.underwater?1:0,4,t||1);let Ve=s.rain*(1-this._shelterFade),He=this._rainColor.setRGB(z[0]*.55+this.sunColor.r*A*.02+F*.8,z[1]*.55+this.sunColor.g*A*.02+F*.85,z[2]*.55+this.sunColor.b*A*.02+F*1);this.rain.update(t,i,Ve,Ie*ze*3.5,Le*ze*3.5,He,.22+.12*s.rain);let Ue=this.weatherState.wetness;n.sharedUniforms.uRain.value=Ue;let Q=n.weather;Q.raining=s.rain>.05,Q.intensity=s.rain,Q.wind=ze,Q.type=this.weatherState.type,Q.cloudiness=s.cover,Q.wetness=Ue,Q.fog=s.fog,Q.storm=s.lightning>.5,Q.lightning=F;let We=this.godrays;if(We.dir.copy(M?c:l),We.isMoon=!M,We.color.copy(M?this.sunColor:this._tmpColor().setRGB(.55,.65,.9)),We.intensity=(M?ie*e(-.01,.06,h):S*_*.25*x)*(1-C*.9)*(1-s.sunDim*.6),this._envTimer+=t,!this._envDirty&&this._envStage<0){let e=this._envKey;(this._envSun.distanceToSquared(c)>.0012||Math.abs(e[0]-s.cover)>.06||Math.abs(e[1]-s.overcast)>.06||Math.abs(e[2]-o.uNight.value)>.08||Math.abs(e[3]-j)>.05)&&(this._envDirty=!0)}t>0&&(this._envDirty&&this._envUrgent?this._refreshEnvironment():this._envStage>=6?this._filterEnvironment():this._envStage>=0?this._renderEnvFace(this._envStage):this._envDirty&&this._envTimer>2.5&&(this._beginEnvRefresh(),this._renderEnvFace(0)))}_tmpColor(){return this.__tc||=new oe,this.__tc}dispose(){this.shadowThrottle?.dispose(),this.rain?.dispose(),this.lightning?.dispose(),this._envRT?.dispose(),this._envCubeRT?.dispose(),this.pmrem?.dispose(),this.transRT?.dispose(),this.skyRT?.dispose()}};export{Fe as WEATHER_TYPES,Pt as default};