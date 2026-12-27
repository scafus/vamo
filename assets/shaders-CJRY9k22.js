import{n as e}from"./paint-BKkPsIo6.js";var t=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},n=(e,t)=>{let n=document.createElement(`canvas`);return n.width=Math.round(e),n.height=Math.round(t),[n,n.getContext(`2d`)]};function r(e,t){let n=t?-1:1,r=(t,r,i,a,o=0)=>{e.moveTo(n*t+i,r),e.ellipse(n*t,r,i,a,n*o,0,7)};for(let[t,n]of[[1.12,.22],[1,.38],[.82,.5]]){e.fillStyle=`rgb(255 0 0 / ${n})`,e.beginPath(),r(.01,.34,.135*t,.165*t),e.fill(),e.beginPath(),r(.045,.06,.085*t,.26*t,-.06),e.fill(),e.beginPath(),r(0,-.17,.185*t,.17*t,.25),e.fill();for(let[n,i,a]of[[-.12,-.43,.078],[-.015,-.46,.054],[.065,-.43,.048],[.13,-.385,.043],[.185,-.325,.038]])e.beginPath(),r(n,i,a*t,a*1.15*t),e.fill()}}function i(e,i,a,{base:o,top:s,shade:c,trails:l,size:u}){let[d,f]=n(e*2*a,i*2*a),p=t(4);f.fillStyle=`#000`,f.fillRect(0,0,d.width,d.height),f.setTransform(a,0,0,-a,e*a,i*a),f.globalCompositeOperation=`lighter`;for(let[e,t,n,i,a]of l){let o=Math.hypot(n-e,i-t),s=Math.max(2,Math.round(o/(u*1.5)));for(let c=0;c<=s;c++){let l=c/s,d=Math.sin(l*Math.PI)*a,m=(n-e)/o,h=(i-t)/o,g=e+(n-e)*l-h*d,_=t+(i-t)*l+m*d,v=Math.atan2(h,m)+Math.cos(l*Math.PI)*a*3/o,y=c%2?1:-1;f.save(),f.translate(g-Math.sin(v)*y*u*.42,_+Math.cos(v)*y*u*.42),f.rotate(v-Math.PI/2+y*-.12+(p()-.5)*.12),f.scale(u,-u),r(f,y>0),f.restore()}}let m=(e,t,n,r,i,a)=>{for(let[o,s]of[[2.4,.35],[1,.75]])f.lineWidth=i*o,f.strokeStyle=`rgb(0 255 0 / ${a*s})`,f.beginPath(),f.moveTo(e,t),f.lineTo(n,r),f.stroke()},h=o-c,g=Math.round(c/.052),_=-c*.32;for(let e=1;e<=g;e++){let t=e/g,n=o-c*t;m(n,-i,n,i,.0035+.003*t,.62)}for(let e=-i-.3;e<i+.3;e+=.052)m(o,e,h,e+_,.0045,.62);return m(h,-i,h,i,.03,.85),m(o,-i,o,i,.01,.75),d}function a(e,r,i,{base:a,top:o}){let[s,c]=n(e*2*i,r*2*i),l=t(12);c.setTransform(i,0,0,-i,e*i,r*i),c.lineCap=`round`;let u=(e,t)=>.006*Math.sin(e*7+t*2)*Math.sin(t*3.1),d=(e,t)=>a+(o-a)*e**.92+u(t,e),f=(e,t,n,r)=>{for(let[i,a,o]of[[0,t,n],[t*.22,t*.5,r]])c.lineWidth=a,c.strokeStyle=o,c.beginPath(),e.forEach(([e,t])=>c.lineTo(e+i,t)),c.stroke()},p=[];for(let e=-r;e<=r+.02;e+=.03)p.push(e);for(let e=1;e<7;e++)f(p.map(t=>[d(e/7,t),t]),.0052,`#8f4f4d`,`#f3cdb4`);for(let e=-r;e<r;e+=.034){let t=[];for(let n=0;n<=1.001;n+=.125)t.push([d(n,e),e*(1+.05*n)]);f(t,.0052,`#8f4f4d`,`#f3cdb4`)}f(p.map(e=>[d(0,e),e]),.011,`#9b5a55`,`#f7dcc2`);let m=(e,t,n)=>{c.lineWidth=t,c.lineCap=`butt`,c.strokeStyle=n,c.beginPath(),p.forEach(t=>c.lineTo(d(1,t)+e,t)),c.stroke()};m(0,.046,`#d99f8d`),m(.006,.034,`#f6ddc4`),m(.013,.014,`#fff3df`);for(let e=0;e<90;e++){let e=(l()*2-1)*r,t=d(1,e)+(l()-.5)*.036;c.fillStyle=l()<.5?`rgb(255 246 230 / 0.35)`:`rgb(190 120 110 / 0.22)`,c.beginPath(),c.ellipse(t,e,.003+l()*.004,.01+l()*.02,0,0,7),c.fill()}return s}var o=`precision highp float;
${e}
`,s=`uniform vec4 uMap; uniform vec3 uCam;`,c=`attribute vec2 a; varying vec2 vUv, vS; ${s} void main(){ vUv = a; vS = (a * uMap.xy + uMap.zw) / uCam.z + uCam.xy; gl_Position = vec4(a * 2. - 1., 0., 1.); }`,l=`precision highp float; varying vec2 vUv; uniform float uKind;
  float h(vec2 p, float n){ p = mod(p, n); vec3 q = fract(vec3(p.xyx) * .1031 + n * .013); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float v(vec2 u, float n){ vec2 p = u * n, i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h(i, n), h(i + vec2(1, 0), n), f.x), mix(h(i + vec2(0, 1), n), h(i + vec2(1, 1), n), f.x), f.y); }
  float m(vec2 u){ return v(u, 4.) * .55 + v(u + .37, 8.) * .28 + v(u + .71, 16.) * .17; }
  float cell(vec2 u, float n){ vec2 p = u * n, i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)), o = vec2(h(i + g, n), h(i + g + 71.3, n)); float d = length(g + .15 + o * .7 - f) / (.75 + .5 * h(i + g + 19.1, n)); if (d < a) { b = a; a = d; } else b = min(b, d); } return clamp(a * 1.02 - .02, 0., 1.); }
  void main(){
    if (uKind < .5) { float e = .004; vec2 c = vec2(m(vUv + vec2(0, e)) - m(vUv - vec2(0, e)), m(vUv - vec2(e, 0)) - m(vUv + vec2(e, 0))) / (2. * e); gl_FragColor = vec4(clamp(c * .16 + .5, 0., 1.), v(vUv, 8.) * .6 + v(vUv, 24.) * .4, 1.); }
    else { vec2 w = (vec2(m(vUv), m(vUv + .5)) - .5) * .07; gl_FragColor = vec4(cell(vUv + w, 11.), cell(vUv + w, 29.), v(vUv, 48.) * .6 + v(vUv, 16.) * .4, 1.); }
  }`,u=`${o}
  varying vec2 vS; uniform sampler2D uMarks, uNet, uDab; uniform vec2 uHalf; uniform float uShore;
  float ripple(vec2 p){
    vec2 w = vec2(noise(p * vec2(2.1, 3.0)), noise(p * vec2(2.6, 2.2) + 9.)) - .5; float y = p.y * 1. + p.x * .22 + w.x * .16 + (noise(p * vec2(9., 6.)) - .5) * .024;
    float s = fract(y * 21. + w.y * 1.4); s = s < .68 ? s / .68 : (1. - s) / .32; s = s * s * (3. - 2. * s); // пологий склон и крутой скат
    return s * smoothstep(.18, .62, noise(p * vec2(1.7, 2.3) + 4.)) * smoothstep(uShore + .06, uShore + .24, p.y);
  }
  vec4 mark(vec2 p){ return texture2D(uMarks, p / uHalf * .5 + .5); }
  float high(vec2 p){ float f = mark(p).r; return ripple(p) * .0105 * (1. - f) - f * .020 + noise(p * 34.) * .0022 + noise(p * 80.) * .0012; }
  void main(){
    vec2 q = vec2(vS.x * .94 + vS.y * .34, vS.y * .94 - vS.x * .34); vec3 b = texture2D(uDab, q * vec2(.55, 1.9)).rgb, c = texture2D(uDab, q * vec2(1.3, 3.9) + .37).rgb; // мазки длинные и косые
    vec2 p = vS + (vec2(b.g, c.b) - .5) * .006; float e = .0035;
    vec2 g = vec2(high(p + vec2(e, 0.)) - high(p - vec2(e, 0.)), high(p + vec2(0., e)) - high(p - vec2(0., e))) / (2. * e);
    float l = .5 - dot(g, vec2(.86, .42)) * .62 + (b.r - .5) * .20 + (c.r - .5) * .12; float z = l * 5.; l = mix(l, (floor(z) + smoothstep(.3, .7, fract(z))) / 5., .55); // свет ложится гранями
    float warm = clamp(.52 + vS.x * .34 / max(.4, uHalf.x) + vS.y * .12 + (b.g - .5) * .22, 0., 1.);
    vec3 lit = mix(vec3(1.0, .855, .790), vec3(1.0, .905, .755), warm), mid = mix(vec3(.968, .735, .665), vec3(.975, .800, .640), warm), low = mix(vec3(.800, .525, .535), vec3(.850, .600, .520), warm);
    vec3 col = l < .5 ? mix(low, mid, smoothstep(.05, .5, l)) : mix(mid, lit, smoothstep(.5, .95, l));
    float wet = smoothstep(uShore + .13, uShore + .04, vS.y + (noise(vS * vec2(5., 9.)) - .5) * .05); col = mix(col, mix(vec3(.72, .455, .455), vec3(.93, .66, .60), smoothstep(.35, .8, noise(vS * vec2(3., 16.)))), wet * .78); // мокрый песок отражает розовое небо
    float s = mark(p).g; col = mix(col, col * vec3(.66, .53, .64), s * .85);
    vec4 n = texture2D(uNet, vS / uHalf * .5 + .5); col = col * (1. - n.a) + n.rgb;
    gl_FragColor = vec4(col + grain() * .03, 1.);
  }`,d=`precision highp float; varying vec2 vS; uniform sampler2D uSand, uMask; uniform vec2 uHalf; uniform vec4 uBox, uCast, uBall; // uCast: линия ног, сдвиг, мягкость, сила
  float man(vec2 p){ float h = (p.y - uCast.x) / .34; vec2 u = (vec2(p.x + uCast.y + h * .92, uCast.x + h) - uBox.zw) / uBox.xy; vec2 e = step(0., u) * step(u, vec2(1.)); return texture2D(uMask, u).a * e.x * e.y; }
  void main(){
    vec3 c = texture2D(uSand, vS / uHalf * .5 + .5).rgb; float s = 0.;
    for (int i = 0; i < 9; i++) { float a = float(i) * 2.4, r = sqrt(float(i) / 8.); s += man(vS + vec2(cos(a) * 1.5, sin(a) * .7) * r * uCast.z); }
    s = s / 9. * uCast.w; vec2 b = (vS - uBall.xy) * vec2(.62, 1.); s = max(s, smoothstep(uBall.z * (1. + uBall.w * 2.), uBall.z * (1. - uBall.w * 1.6), length(b)) * (.66 - uBall.w * .5));
    gl_FragColor = vec4(mix(c, c * vec3(.56, .40, .54), s), 1.);
  }`,f=`attribute vec2 a; attribute vec2 aUv; attribute vec4 aBone, aPull; attribute float aHair; varying vec2 vUv; ${s} uniform vec4 uAt; uniform vec4 uBones[COUNT]; uniform vec3 uWind;
  vec2 on(float b, vec2 p){ int i = int(b) * 2; return vec2(dot(uBones[i].xyz, vec3(p, 1.)), dot(uBones[i + 1].xyz, vec3(p, 1.))); }
  void main(){
    vUv = aUv; vec2 p = on(aBone.x, a) * aPull.x + on(aBone.y, a) * aPull.y + on(aBone.z, a) * aPull.z + on(aBone.w, a) * aPull.w;
    p += aHair * (uWind.xy + vec2(sin(uWind.z * 9. + a.x * .013), cos(uWind.z * 8. + a.x * .010 + a.y * .008)) * 7.);
    vec2 s = uAt.xy + vec2(p.x, -p.y) * uAt.z; gl_Position = vec4(((s - uCam.xy) * uCam.z - uMap.zw) / uMap.xy * 2. - 1., 0., 1.);
  }`,p=`precision mediump float; varying vec2 vUv; uniform sampler2D uTex; uniform float uAlpha; void main(){ gl_FragColor = texture2D(uTex, vUv) * uAlpha; }`,m=p,h=`attribute vec2 a; varying vec2 vQ; ${s} uniform vec4 uAt; void main(){ vQ = (a * 2. - 1.) * 1.03; vec2 s = uAt.xy + vQ * vec2(uAt.z * (1. + uAt.w), uAt.z * (1. - uAt.w)); gl_Position = vec4(((s - uCam.xy) * uCam.z - uMap.zw) / uMap.xy * 2. - 1., 0., 1.); }`,g=`${o}
  varying vec2 vQ; uniform mat3 uSpin; uniform sampler2D uDab; uniform float uPx;
  void main(){
    float r2 = dot(vQ, vQ), r = sqrt(r2), k = 1. - smoothstep(1. - uPx, 1. + uPx * .5, r); if (k <= 0.) discard;
    vec3 v = vec3(vQ, sqrt(max(0., 1. - r2))), n = uSpin * v, a = abs(n); vec2 q; float f;
    if (a.x > a.y && a.x > a.z) { q = n.yz / a.x; f = n.x > 0. ? 0. : 1.; } else if (a.y > a.z) { q = n.zx / a.y; f = n.y > 0. ? 2. : 3.; } else { q = n.xy / a.z; f = n.z > 0. ? 4. : 5.; }
    q = atan(q) * 1.2732; vec2 d0 = q * vec2(.13, .46) + f * .17; vec3 b = texture2D(uDab, d0).rgb, c = texture2D(uDab, d0 * 2.3 + .4).rgb;
    float s = q.y + .15 * sin(q.x * 1.9 + f), w = min(min(abs(s - .34), abs(s + .34)), min(1. - abs(q.x), 1. - abs(q.y))), strip = s < -.34 ? 0. : s < .34 ? 1. : 2.;
    float coral = mod(strip + mod(f, 2.), 2.); vec3 col = mix(vec3(.985, .925, .815), vec3(.965, .535, .470), coral);
    col *= mix(vec3(1.), vec3(.86, .74, .74), smoothstep(.13, .0, w) * .55); // к шву долька скругляется
    float sw = max(.011, uPx * .9); col = mix(col, vec3(.60, .27, .26), (1. - smoothstep(sw * .5, sw * 1.4, w)) * .8);
    if (coral < .5 && strip == 1.) { float g = abs(s - .11 * sin(q.x * 3.2 + 1.)); col = mix(col, vec3(.80, .60, .26), 1. - smoothstep(.012, .012 + uPx * 1.6, g)); }
    float l = dot(v, normalize(vec3(.62, .42, .66))) + (b.r - .5) * .20 + (c.g - .5) * .10, z = l * 4.; l = mix(l, (floor(z) + smoothstep(.25, .75, fract(z))) / 4., .55);
    col *= mix(vec3(.68, .52, .60), vec3(1.), smoothstep(-.40, .45, l)); col += vec3(.10, .075, .045) * smoothstep(.72, 1.02, l); // тень сиреневая, свет тёплый
    col = mix(col, vec3(1., .80, .56), smoothstep(.80, .99, r) * smoothstep(.35, .95, dot(vQ, vec2(.88, .47))) * .55); col *= .955 + .09 * c.b;
    gl_FragColor = vec4(col + grain() * .03, 1.) * k;
  }`,_=`uniform vec3 uWave; uniform sampler2D uTide, uCell;
  float edge(float x){ float t = uWave.z; return uWave.x + uWave.y * (.52 * sin(x * 3.1 + .9 + t * .8) + .30 * sin(x * 6.7 - t * 1.3 + 2.) + .20 * sin(x * 13. + t * 2.1)) + (texture2D(uTide, vec2(x * .45, t * .11)).b - .5) * (.035 + uWave.y * .5) + (texture2D(uCell, vec2(x * 1.3, t * .35)).r - .5) * uWave.y * .26; }`,v=`${o} ${_}
  varying vec2 vUv, vS; uniform sampler2D uPaint, uScene; uniform vec4 uMap, uFlow, uWet; uniform vec2 uTexel; uniform float uDt; // uFlow: куда несёт, завихрения, бледнеет, сохнет пена. uWet: уже всё залито, ширина пены, густота, струйки
  const vec3 CREAM = vec3(.9647, .9294, .8627);
  void main(){
    float d = edge(vS.x) - vS.y, in_ = smoothstep(.0, .05, d), wet = max(in_, uWet.x);
    vec3 dry = min(texture2D(uScene, vUv).rgb / CREAM, vec3(1.)); if (wet < .004) { gl_FragColor = vec4(dry, 0.); return; }
    vec2 k = vec2(vS.x, vS.y - uWave.z * .25), big = texture2D(uTide, k * .42 + .1).rg * 2. - 1., small = texture2D(uTide, k * 1.25 + vec2(.3, uWave.z * .06)).rg * 2. - 1.;
    float rill = texture2D(uTide, vec2(vS.x * 1.15 + big.x * .05, vS.y * .16 + .4)).b; rill = smoothstep(.25, .75, rill); // струйки: где-то вода бежит быстрее
    vec2 v = vec2(0., uFlow.x * (uFlow.x > 0. ? exp(-max(d, 0.) * 1.7) * (.7 + .6 * rill) : mix(.40, 1., in_) * mix(1., .25 + 1.6 * rill, uWet.w))) + (big * .75 + small * .45) * uFlow.y * vec2(1., .8);
    vec2 u = vUv - v * wet * uDt / uMap.xy, t = uTexel * 1.6; vec4 c = texture2D(uPaint, u);
    vec4 m = (texture2D(uPaint, u + vec2(t.x, 0.)) + texture2D(uPaint, u - vec2(t.x, 0.)) + texture2D(uPaint, u + vec2(0., t.y)) + texture2D(uPaint, u - vec2(0., t.y))) * .25;
    vec3 soak = mix(c.rgb, m.rgb, vec3(.34, .52, .44)); soak = min(soak, mix(soak, m.rgb, .5)); // розовый расползается дальше остальных
    float g = texture2D(uTide, vS * 1.6 + .2).b, thin = uFlow.z * (.45 + 1.1 * g); /* серое уходит раньше, коралловое держится дольше */ soak = pow(max(soak, .004), max(vec3(0.), 1. - thin * uDt * vec3(1.9, .92, .95))) + uFlow.z * uDt * .012;
    float out_ = step(1., u.y) + step(u.y, 0.); soak = mix(soak, vec3(1.), min(1., out_)); // из-за края экрана приходит чистая вода
    float foam = mix(c.a, m.a, .10) * (1. - min(1., out_)) * exp(-uDt * uFlow.w * (1.4 - .8 * rill)); foam = max(foam, smoothstep(-.002, .014, d) * exp(-max(d, 0.) / uWet.y) * uWet.z);
    gl_FragColor = vec4(mix(dry, soak, smoothstep(0., .3, wet)) + (hash(gl_FragCoord.xy + fract(uWave.z) * 91.) - .5) / 400., foam);
  }`,y=`${o} ${_}
  varying vec2 vUv, vS; uniform sampler2D uPaint, uScene; uniform vec4 uMap, uWet, uSea, uLook; uniform vec2 uTexel; // uSea: глубина, вал, блики, сколько страницы видно. uLook: идёт ли смыв, снос узора, мокрый песок, зерно
  const vec3 CREAM = vec3(.9647, .9294, .8627);
  float lace(vec2 p, float dens, out float c){ vec3 b = texture2D(uCell, p * .74).rgb, s = texture2D(uCell, p * 2.05 + .31).rgb; c = b.r * .56 + s.r * .26 + s.g * .18 + (s.b - .5) * .16; return dens * 1.30 - (1. - c) * 1.25; }
  void main(){
    float d = edge(vS.x) - vS.y, in_ = smoothstep(0., .05, d), wet = max(in_, uWet.x) * uLook.x;
    vec2 w = vec2(vS.x, vS.y - uLook.y); vec2 wob = texture2D(uTide, w * .8).rg - .5; w += wob * .10;
    float roll = smoothstep(.0, .05, d) * exp(-max(d - .07, 0.) * 4.2) * uSea.y; // сам вал: толстая вода сразу за гребнем
    vec2 off = (wob * .030 + (texture2D(uCell, w * 1.4).rg - .5) * .012) * in_ * (.35 + roll) / uMap.xy;
    // рисунок
    vec3 dry = texture2D(uScene, vUv + off * (1. - uLook.x)).rgb; vec2 t = uTexel * 1.5; vec4 p = texture2D(uPaint, vUv + off);
    vec3 px = texture2D(uPaint, vUv + off + vec2(t.x, 0.)).rgb - texture2D(uPaint, vUv + off - vec2(t.x, 0.)).rgb, py = texture2D(uPaint, vUv + off + vec2(0., t.y)).rgb - texture2D(uPaint, vUv + off - vec2(0., t.y)).rgb;
    float rim = clamp(length(px) + length(py) - .035, 0., 1.), grainy = texture2D(uCell, vS * 2.6).b - .5; // по краям мокрых пятен краска гуще, в ямках бумаги тоже
    vec3 T = clamp(p.rgb, 0., 1.), D = 1. - T; T = clamp(1. - D * (1. + rim * 1.1 + grainy * .30), 0., 1.); float lo = min(T.r, min(T.g, T.b)) * uSea.w;
    vec4 o = mix(vec4(dry, 1.), vec4((T - lo) * CREAM, 1. - lo), smoothstep(0., .25, wet));
    float damp = uLook.z * (1. - in_) * smoothstep(.62, .0, -d); o = vec4(o.rgb * (1. - damp * .09), o.a) + vec4(.80, .62, .55, 1.) * damp * .09 * (1. - o.a);
    // тень вала на ещё сухом рисунке
    float ahead = smoothstep(-.07 - .05 * uSea.y, 0., d) * (1. - smoothstep(0., .01, d)); o.rgb = mix(o.rgb, o.rgb * vec3(.60, .46, .56), ahead * .85 * (uSea.y * .8 + .2) * o.a);
    // вода
    vec3 b = texture2D(uCell, w * .74).rgb; float swell = texture2D(uTide, w * vec2(.55, 1.5) + .2).b; float deep = 1. - exp(-max(d, 0.) * uSea.x), body = max(deep, roll * .88) * smoothstep(0., .02, d);
    vec3 sea = mix(vec3(.62, .80, .77), vec3(.145, .485, .520), smoothstep(.15, 1., body)); sea = mix(sea, vec3(.985, .66, .62), smoothstep(.54, .80, swell) * (.50 - roll * .25)); sea = mix(sea, sea * .80, smoothstep(.45, .25, swell) * .6);
    body *= .94; o = vec4(o.rgb * (1. - body) + sea * body, o.a + body * (1. - o.a));
    float net = smoothstep(.62, .92, b.r + (wob.x) * .5) * uSea.z * in_ * (1. - deep * .5); o = vec4(o.rgb * (1. - net * .5) + vec3(1., .965, .90) * net * .5, o.a + net * .5 * (1. - o.a)); // солнечная сетка
    // пена
    float near_ = smoothstep(-.004, .012, d) * exp(-max(d, 0.) / uWet.y) * uWet.z, dens = max(p.a * uLook.x, near_), c, c2;
    float m = lace(w, dens, c), m2 = lace(w + vec2(.010, .007), dens, c2), foam = smoothstep(0., .13, m) * smoothstep(.02, .10, dens);
    float sh = smoothstep(0., .2, lace(w + vec2(.014, .012), dens, c2)) * (1. - foam) * smoothstep(.02, .10, dens) * step(0., d + .02); o.rgb *= 1. - sh * .20 * o.a; o = vec4(o.rgb, o.a) + vec4(.62, .42, .42, 1.) * sh * .20 * (1. - o.a);
    float hump = smoothstep(.0, .5, near_), lit = clamp(.80 + (m - m2) * 1.5 + (b.b - .5) * .30 - smoothstep(.30, .0, m) * .18 + (texture2D(uTide, w * 1.1).b - .5) * .9 * hump, 0., 1.), z = lit * 4.; lit = mix(lit, (floor(z) + smoothstep(.2, .8, fract(z))) / 4., .5);
    vec3 fc = mix(vec3(.865, .660, .660), vec3(1., .985, .950), smoothstep(.15, .75, lit)); foam *= .97; o = vec4(o.rgb * (1. - foam) + fc * foam, o.a + foam * (1. - o.a));
    gl_FragColor = vec4(o.rgb + grain() * .035 * uLook.w * o.a, o.a);
  }`;export{v as a,p as c,y as d,i as f,m as i,f as l,g as n,c as o,a as p,h as r,d as s,l as t,u};