import{n as e}from"./paint-BKkPsIo6.js";var t=`precision highp float;
${e}
`,n=`uniform vec4 uMap; uniform vec2 uShift, uRoll; uniform float uZoom;`,r=`attribute vec2 a; varying vec2 vUv, vS; ${n} void main(){ vUv = a; vec2 s = a * uMap.xy + uMap.zw; vS = vec2(s.x * uRoll.x - s.y * uRoll.y, s.x * uRoll.y + s.y * uRoll.x) * uZoom + uShift; gl_Position = vec4(a * 2. - 1., 0., 1.); }`,i=`${t}
  varying vec2 vS; uniform mat3 uLook; uniform vec3 uEye, uLamp, uAxis, uTint; uniform float uF, uPx; uniform vec4 uMan, uPlace, uFeet; uniform sampler2D uWall, uGround, uMask, uSoft, uDab;
  const float D = 4.9, BZ = 2.7, TOP = 3.2; const vec2 C0 = vec2(.66, 4.10), G1 = vec2(-.796, -.605), G2 = vec2(.66, -.751);
  float dab(vec2 p){ p = vec2(p.x * .94 + p.y * .34, p.y * .94 - p.x * .34); return texture2D(uDab, p * vec2(.13, .46)).r * .6 + texture2D(uDab, p * vec2(.24, .80) + .37).g * .4; } // мазки длинные и косые, как от плоской кисти
  float man(vec3 p){ // тень боксёра
    if (p.z < BZ + .02) return 0.; vec3 q = mix(p, uLamp, (BZ - p.z) / (uLamp.z - p.z));
    vec2 u = (vec2((q.x - uMan.x) / uMan.y, (q.y - uMan.w) / uMan.z - .5)) * .8 + .5; vec2 e = step(0., u) * step(u, vec2(1.));
    return mix(texture2D(uMask, u).a, texture2D(uSoft, u).a, smoothstep(.0, 1.6, p.z - BZ)) * e.x * e.y * smoothstep(.02, .16, p.z - BZ);
  }
  float rung(float i, float a){ return .44 + .44 * i - .04 * sin(min(a, 3.4) * .924); } // высота каната, он чуть провис
  float cord(vec3 p, vec2 g){ // тень одного пролёта канатов
    vec2 n = vec2(-g.y, g.x); float k = dot(C0 - p.xz, n) / dot(uLamp.xz - p.xz, n); if (k <= .02 || k >= .98) return 0.;
    vec3 q = mix(p, uLamp, k); float a = dot(q.xz - C0, g), s = 0., w = .024 + .05 * k; if (a < 0.) return 0.;
    for (int i = 0; i < 3; i++) s = max(s, 1. - smoothstep(w * .35, w * 1.25, abs(q.y - rung(float(i), a)))); return s * (1. - k * .55);
  }
  float light(vec3 p, float b){ vec3 l = uLamp - p; float r2 = dot(l, l); return smoothstep(-.30, .02, dot(-l / sqrt(r2), uAxis) + (b - .5) * .05) * 7.4 / (1.5 + r2); }
  void span(vec3 o, vec3 d, vec2 g, float far, inout vec3 c){ // сами канаты
    vec2 n = vec2(-g.y, g.x); float t = dot(C0 - o.xz, n) / dot(d.xz, n); if (t < .2 || t > far) return;
    vec3 p = o + d * t; float a = dot(p.xz - C0, g); if (a < 0.) return; float R = .029, w = t * uPx / R;
    for (int i = 0; i < 3; i++) {
      float v = (p.y - rung(float(i), a)) / R, k = 1. - smoothstep(1. - w, 1. + w, abs(v)); if (k <= 0.) continue;
      float turn = abs(fract(a * 8.5 + v * .42) - .5), b = dab(vec2(a * 2.2, v * .06 + float(i))), q = light(p, .5) * (1. - .85 * man(p));
      vec3 col = i == 1 ? vec3(.78, .71, .60) : vec3(.27, .052, .078); col *= mix(.72, 1., smoothstep(.04, .13, turn)) * (.80 + .4 * b);
      c = mix(c, col * (uTint * q * mix(.20, .92, smoothstep(-.75, .8, v + (b - .5) * .7)) + vec3(.075, .062, .070)), k);
    }
  }
  void main(){
    vec3 o = uEye, d = uLook * vec3(vS, uF), n = vec3(0., 0., -1.), base; float t = d.z > .001 ? (D - o.z) / d.z : 1e5; vec2 at;
    if (d.y < 0. && -o.y / d.y < t) { t = -o.y / d.y; n = vec3(0., 1., 0.); } else if (d.y > 0. && (TOP - o.y) / d.y < t) { t = (TOP - o.y) / d.y; n = vec3(0., -1., 0.); }
    vec3 p = o + d * t; at = n.z < 0. ? p.xy : p.xz; float b = dab(at);
    at += (vec2(texture2D(uDab, at * 1.3).g, texture2D(uDab, at * 1.3 + .5).b) - .5) * .012; // края чуть рваные, как от кисти
    base = n.z < 0. ? texture2D(uWall, vec2(at.x * uPlace.x + .5, 1. - at.y / 3.4)).rgb : n.y > 0. ? texture2D(uGround, vec2(at.x * uPlace.y + .5, (at.y - uPlace.z) * uPlace.w)).rgb : vec3(.42, .37, .33) * (.8 + .4 * b);
    vec3 l = normalize(uLamp - p); float q = light(p, b) * max(dot(n, l), 0.) * (n.y > 0. ? 1.05 : 1.30), m = man(p), r = max(cord(p, G1), cord(p, G2));
    q *= (1. - .90 * m) * (1. - .62 * r) * (.84 + .32 * b);
    if (n.y > 0.) { vec4 f = vec4(p.x - uFeet.x, p.z - BZ - .05, p.x - uFeet.y, p.z - BZ - .08); f *= vec4(8.5, 12., 8.5, 12.); q *= 1. - .80 * max(exp(-dot(f.xy, f.xy)) * uFeet.z, exp(-dot(f.zw, f.zw)) * uFeet.w); }
    float z = q * 5. + (b - .5) * 1.1; q = mix(q, (floor(z) + smoothstep(.2, .8, fract(z))) / 5., .45); // свет ложится мазками, а не ровной заливкой
    float nook = n.z < 0. ? smoothstep(0., .5, p.y) : smoothstep(D, D - .8, p.z);
    vec3 c = base * (uTint * q * mix(.62, 1., nook) + vec3(.070, .060, .068) * mix(.5, 1., nook));
    float far = t; span(o, d, G1, far, c); span(o, d, G2, far, c);
    { // угловая стойка в мягком чехле
      vec2 e = C0 - o.xz; float k = dot(e, d.xz) / dot(d.xz, d.xz), y = o.y + d.y * k, R = .082, v = (d.x * e.y - d.z * e.x) / length(d.xz) / R, w = k * uPx / R, j = (1. - smoothstep(1. - w, 1. + w, abs(v))) * (1. - smoothstep(1.46 - k * uPx, 1.46 + k * uPx, y)) * step(0., y);
      if (j > 0. && k > 0.) { vec3 s = vec3(C0.x, y, C0.y - .08); float bb = dab(vec2(v * .22, y * 1.4)), qq = light(s, .5) * (1. - .85 * man(s)); float yy = y + v * v * .012, f = k * uPx; vec3 col = mix(vec3(.33, .30, .28), vec3(.27, .052, .078), smoothstep(.30 - f, .30 + f, yy) * smoothstep(1.40 + f, 1.40 - f, yy)); col = mix(vec3(.78, .71, .60), col, smoothstep(.10 - f, .10 + f, abs(yy - .86))); c = mix(c, col * (.8 + .4 * bb) * (uTint * qq * mix(.25, 1.1, smoothstep(-1.1, .5, v * sign(uLamp.x - C0.x) + (bb - .5) * .6)) + vec3(.07, .06, .066)), j); }
    }
    gl_FragColor = vec4(c, 1.);
  }`,a=`attribute vec2 a; varying vec2 vUv; ${n} uniform vec4 uBox, uPose, uArms; uniform vec2 uSpin, uPin; uniform float uFlip, uAlive;
  void main(){
    vUv = a; float h = 1. - a.y; vec2 m = vec2(0.);
    if (uAlive > .5) {
      float cut = mix(.435, .57, smoothstep(.08, .38, h)), left = smoothstep(cut + .035, cut - .035, a.x), low = smoothstep(.42, .10, h), hang = smoothstep(.84, .50, h);
      m = vec2(uPose.y * smoothstep(.04, .9, h), -uPose.x * smoothstep(.07, .46, h) + (uPose.z * left + uPose.w * (1. - left)) * low);
      m += uArms.xy * smoothstep(.28, .19, a.x) * hang + uArms.zw * smoothstep(.75, .84, a.x) * hang;
    }
    vec2 p = uBox.xy + vec2((a.x - .5) * uFlip, h) * uBox.zw + m * uBox.w - uPin; p = uPin + vec2(p.x * uSpin.x - p.y * uSpin.y, p.x * uSpin.y + p.y * uSpin.x);
    p = (p - uShift) / uZoom; p = vec2(p.x * uRoll.x + p.y * uRoll.y, -p.x * uRoll.y + p.y * uRoll.x); gl_Position = vec4((p - uMap.zw) / uMap.xy * 2. - 1., 0., 1.);
  }`,o=`precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform vec4 uLit; uniform vec3 uWarm; uniform float uAlpha; // uLit: с какой стороны лампа, сила света, свет у ног, 1 для голого силуэта
  void main(){
    vec4 c = texture2D(uTex, vUv); if (uLit.w > .5) { gl_FragColor = vec4(0., 0., 0., c.a); return; }
    float side = (vUv.x - .47) * uLit.x, l = uLit.y * mix(.46, 1.10, smoothstep(-.40, .26, side)) * mix(1., uLit.z, smoothstep(.12, 1., vUv.y));
    float rim = c.a * (1. - texture2D(uTex, vUv + vec2(uLit.x * .013, -.005)).a) * smoothstep(-.1, .2, side) * abs(uLit.x) * (.35 + dot(c.rgb, vec3(.6)));
    gl_FragColor = vec4(c.rgb * l * uWarm + rim * vec3(.95, .62, .34) * .55 * uLit.y, c.a) * uAlpha;
  }`,s=`${t}
  varying vec2 vS; uniform vec4 uBulb; uniform vec3 uTint; uniform float uPow; // где лампа и куда она светит
  void main(){
    vec2 d = vS - uBulb.xy; float r = length(d), a = dot(d / max(r, 1e-4), uBulb.zw), dust = .75 + .5 * noise(vS * vec2(5., 3.) + uBulb.xy * 6.);
    float g = .030 / (r * r + .014) * .30 + .10 * exp(-r * 4.2), cone = smoothstep(.12, .62, a) * exp(-r * 2.0) * smoothstep(0., .05, r) * .20 * dust;
    gl_FragColor = vec4(uTint * (g * mix(.16, 1., smoothstep(-.35, .30, a)) + cone) * uPow, 0.);
  }`,c=`${t}
  varying vec2 vUv; uniform sampler2D uTex; uniform vec3 uTwin; uniform vec4 uRush; uniform float uDim, uGrain; uniform vec4 uMap;
  vec3 take(vec2 u){
    if (uRush.z < .004) return texture2D(uTex, u).rgb; vec3 s = vec3(0.); float j = hash(gl_FragCoord.xy);
    for (int i = 0; i < TAPS; i++) s += texture2D(uTex, uRush.xy + (u - uRush.xy) * (1. - uRush.z * (float(i) + j) / float(TAPS))).rgb; return s / float(TAPS);
  }
  void main(){
    vec3 c = take(vUv + uTwin.xy * .5); if (uTwin.z > 0.) c = mix(c, take(vUv - uTwin.xy * .5), uTwin.z);
    vec2 v = (vUv - .5) * vec2(min(1., uMap.x / uMap.y), 1.); c *= (1. - dot(v, v) * .55) * uDim; gl_FragColor = vec4(c + grain() * .045 * uGrain, 1.);
  }`,l=`precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uStep;
  void main(){ vec4 c = texture2D(uTex, vUv) * .1585; c += (texture2D(uTex, vUv + uStep * 1.4584) + texture2D(uTex, vUv - uStep * 1.4584)) * .2541; c += (texture2D(uTex, vUv + uStep * 3.4040) + texture2D(uTex, vUv - uStep * 3.4040)) * .1254; c += (texture2D(uTex, vUv + uStep * 5.3518) + texture2D(uTex, vUv - uStep * 5.3518)) * .0412; gl_FragColor = c; }`,u=`${t}
  varying vec2 vUv; uniform sampler2D uTex; uniform vec4 uSwim; uniform float uDim; uniform vec4 uWarm, uMap; // сдвиг двойника, размах волны, фаза
  void main(){
    vec2 s = vUv * uMap.xy, w = vec2(sin(s.y * 5.2 + uSwim.w * 1.3) + .5 * sin(s.y * 9.1 - uSwim.w * 2.1), sin(s.x * 4.3 + uSwim.w) * .8) * uSwim.z / uMap.xy;
    vec3 c = mix(texture2D(uTex, vUv + w + uSwim.xy).rgb, texture2D(uTex, vUv + w * .6 - uSwim.xy).rgb, .5); vec2 v = vUv - .5;
    c = mix(c, dot(c, vec3(.3, .55, .15)) * uWarm.rgb, uWarm.a); // белая сердцевина лампы вполсилы кажется зелёной: держим весь свет тёплым
    gl_FragColor = vec4(c * (1. - dot(v, v) * 1.3) * uDim + grain() * .02 * uDim, 1.);
  }`,d=`${t}
  varying vec2 vUv; uniform sampler2D uP0, uP1, uP2, uP3, uP4; uniform vec4 uLids, uSee; uniform vec4 uMap;
  vec3 page(vec2 u){ vec3 c = vec3(0.); float l = uSee.x;
    if (l < 1.) c += texture2D(uP0, u).rgb * (1. - l); if (l < 2.) c += texture2D(uP1, u).rgb * max(0., 1. - abs(l - 1.)); if (l > 1. && l < 3.) c += texture2D(uP2, u).rgb * (1. - abs(l - 2.)); if (l > 2. && l < 4.) c += texture2D(uP3, u).rgb * (1. - abs(l - 3.)); if (l > 3.) c += texture2D(uP4, u).rgb * (l - 3.); return c; }
  void main(){
    float asp = uMap.x / uMap.y; vec2 p = (vUv - .5) * 2.; float wide = max(1.12, 1.7 / max(asp, .8)), x = p.x / wide, arc = max(0., 1. - x * x); // уголки глаз чуть за краем экрана
    float s = uLids.z, rest = -.14 - .10 * arc, up = rest + uLids.x * (.40 + .60 * arc), low = rest - uLids.y * (.40 + .60 * arc);
    float a = 1. - smoothstep(up - s, up + s, p.y), b = smoothstep(low - s * .8, low + s * .8, p.y), open = a * b; // веки у самого глаза, поэтому край у них всегда не в фокусе
    vec2 two = vec2(uSee.y, uSee.y * .22) / uMap.xy; vec3 c = uSee.y > .0005 ? (page(vUv + two) + page(vUv - two)) * .5 : page(vUv);
    c = 1. - pow(1. - min(c, vec3(.995)), vec3(uSee.z)); // после темноты свет слепит, потом глаз привыкает
    float glow = smoothstep(1.5, 0., abs(p.y - rest)); vec3 skin = vec3(.052, .029, .023) * uLids.w * (.25 + .75 * glow); // сквозь закрытое веко чуть теплеет
    c = mix(skin, c, pow(vec3(open), vec3(1.05, 1.22, 1.38))); gl_FragColor = vec4(c + grain() * .010 * (1. - open), 1.) * uSee.w;
  }`,f=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},p=(e,t)=>{let n=document.createElement(`canvas`);return n.width=Math.round(e),n.height=Math.round(t),[n,n.getContext(`2d`)]},m=(e,t,n)=>{let r=t+(e()-.5)*n;return`${Math.round(166*r)} ${Math.round(152*r)} ${Math.round(134*r)}`};function h(e,t,n,r,i,a,o,s,c,l){for(let u=0;u<n;u++){let n=t()*r,u=t()*i,d=s+(t()-.5)*.9+(t()<.25?1.3:0),f=a*(.5+t()),p=o*(.5+t());e.save(),e.translate(n,u),e.rotate(d),e.fillStyle=`rgb(${m(t,1,c)} / ${l*(.5+t()*.8)})`,e.beginPath(),e.moveTo(-f/2,-p*.3),e.lineTo(f*.46,-p/2),e.lineTo(f/2,p*.34),e.lineTo(-f*.44,p/2),e.closePath(),e.fill(),e.restore()}}var g=(e,t,n,r)=>{e.strokeStyle=r,e.lineWidth=n,e.lineJoin=`round`,e.beginPath(),t.forEach(([t,n])=>e.lineTo(t,n)),e.stroke()},_={h:3.4};function v(e,t){let[n,r]=p(e*2*t,_.h*t),i=f(21),a=n.width,o=n.height,s=e=>e*t,c=e=>o-s(e),l=1.24;r.fillStyle=`rgb(${m(i,1,0)})`,r.fillRect(0,0,a,o);let u=-Math.ceil(e/l)*l-.35;for(let t=u;t<e;t+=l)for(let e=0;e<_.h;e+=.94)r.fillStyle=`rgb(${m(i,.99,.2)})`,r.fillRect(a/2+s(t),c(e+.94),s(l)+1,s(.94)+1);h(r,i,Math.round(a*o/(t*t)*105),a,o,s(.4),s(.085),.12,.34,.26),h(r,i,Math.round(a*o/(t*t)*60),a,o,s(.17),s(.04),-.5,.52,.22);for(let t=0;t<e*5;t++){let t=(i()*2-1)*e,n=(1+Math.floor(i()*3))*.94,o=.25+i()*.7,l=.05+i()*.16,u=r.createLinearGradient(0,c(n),0,c(n-o));u.addColorStop(0,`rgb(74 62 52 / 0.26)`),u.addColorStop(1,`rgb(74 62 52 / 0)`),r.fillStyle=u,r.beginPath(),r.moveTo(a/2+s(t),c(n)),r.lineTo(a/2+s(t+l),c(n)),r.lineTo(a/2+s(t+l*.7),c(n-o)),r.lineTo(a/2+s(t+l*.35),c(n-o*.96)),r.closePath(),r.fill()}let d=()=>(i()-.5)*s(.014);for(let e=.94;e<_.h;e+=.94){let t=[];for(let n=-10;n<=a+60;n+=s(.3))t.push([n,c(e)+d()]);g(r,t,s(.026),`rgb(58 48 41 / 0.78)`),g(r,t.map(([e,t])=>[e,t+s(.022)]),s(.014),`rgb(222 206 180 / 0.55)`)}for(let t=u;t<e;t+=l){let e=[];for(let n=0;n<=o+40;n+=s(.3))e.push([a/2+s(t)+d(),n]);g(r,e,s(.024),`rgb(58 48 41 / 0.70)`),g(r,e.map(([e,t])=>[e+s(.02),t]),s(.012),`rgb(222 206 180 / 0.42)`);for(let e=0;e<_.h;e+=.94)for(let[n,i]of[[.2,.2],[.8,.2],[.2,.78],[.8,.78]]){let o=a/2+s(t+l*n),u=c(e+.94*i);r.fillStyle=`rgb(214 198 172 / 0.5)`,r.beginPath(),r.ellipse(o,u+s(.006),s(.03),s(.029),0,0,7),r.fill(),r.fillStyle=`rgb(48 39 33 / 0.85)`,r.beginPath(),r.ellipse(o,u,s(.022),s(.021),0,0,7),r.fill()}}let v=[],y=a/2-s(Math.min(1.7,e*.75)),b=0;for(let e=0;e<15;e++)v.push([y,b]),y+=(i()-.35)*s(.13),b+=s(.05+i()*.1);g(r,v,s(.01),`rgb(50 41 35 / 0.7)`);let x=(t,n,i)=>{r.fillStyle=`rgb(40 32 27 / 0.55)`,r.fillRect(0,c(t)+s(n*.4),a,s(n*.9));let o=r.createLinearGradient(0,c(t+n/2),0,c(t-n/2));for(let[e,t]of[[0,.62],[.2,.9],[.45,.72],[.8,.42],[1,.3]])o.addColorStop(e,`rgb(${Math.round(150*t*i)} ${Math.round(112*t*i)} ${Math.round(92*t*i)})`);r.fillStyle=o,r.fillRect(0,c(t+n/2),a,s(n));for(let i=-e+.9;i<e;i+=2.3)r.fillStyle=`rgb(66 50 41)`,r.fillRect(a/2+s(i),c(t+n*.62),s(.1),s(n*1.24)),r.fillStyle=`rgb(150 116 92 / 0.8)`,r.fillRect(a/2+s(i),c(t+n*.62),s(.1),s(n*.24))};x(2.66,.13,1),x(2.88,.075,.85);let S=r.createLinearGradient(0,c(.5),0,o);return S.addColorStop(0,`rgb(70 56 45 / 0)`),S.addColorStop(1,`rgb(70 56 45 / 0.5)`),r.fillStyle=S,r.fillRect(0,c(.5),a,s(.5)),n}function y(e,t,n,r){let[i,a]=p(e*2*r,(n-t)*r),o=f(8),s=i.width,c=i.height,l=e=>e*r;a.fillStyle=`rgb(${m(o,.96,0)})`,a.fillRect(0,0,s,c),h(a,o,Math.round(s*c/(r*r)*90),s,c,l(.42),l(.1),.05,.3,.26),h(a,o,Math.round(s*c/(r*r)*70),s,c,l(.16),l(.045),.4,.5,.22);for(let e=0;e<16;e++){let e=o()*s,t=o()*c,n=l(.1+o()*.32),r=a.createRadialGradient(0,0,0,0,0,n);r.addColorStop(0,`rgb(64 52 43 / 0.42)`),r.addColorStop(.6,`rgb(64 52 43 / 0.24)`),r.addColorStop(1,`rgb(64 52 43 / 0)`),a.save(),a.translate(e,t),a.scale(1,.55),a.fillStyle=r,a.beginPath(),a.arc(0,0,n,0,7),a.fill(),a.restore()}for(let e of[-1.55,1.25]){let t=[],n=s/2+l(e),r=l(.25);for(let e=0;e<16;e++)t.push([n,r]),n+=(o()-.5)*l(.24),r+=l(.05+o()*.12);g(a,t,l(.011),`rgb(54 44 37 / 0.62)`)}return i}function b(){let[e,t]=p(256,1024),n=(e,n)=>{t.fillStyle=e,t.beginPath(),n.forEach(([e,n])=>t.lineTo(e,n)),t.closePath(),t.fill()};t.fillStyle=`#17110e`,t.fillRect(125,0,6,822),t.fillStyle=`#5a4433`,t.fillRect(125,0,2,822),n(`#241a16`,[[112,806],[144,806],[150,842],[106,842]]),n(`#6b5140`,[[112,806],[121,806],[116,842],[106,842]]),n(`#3a1218`,[[104,838],[152,838],[176,872],[244,950],[12,950],[80,872]]),n(`#5e1d27`,[[104,838],[128,838],[126,872],[92,950],[12,950],[80,872]]),n(`#8d3a42`,[[104,838],[112,838],[98,874],[44,950],[20,950],[84,872]]),t.fillStyle=`#1d0c0d`,t.beginPath(),t.ellipse(128,951,118,25,0,0,7),t.fill();let r=t.createRadialGradient(128,950,4,128,952,112);return r.addColorStop(0,`#fffdf2`),r.addColorStop(.45,`#ffe7ae`),r.addColorStop(1,`#d99a4c`),t.fillStyle=r,t.beginPath(),t.ellipse(128,952,110,20.5,0,0,7),t.fill(),t.fillStyle=`#fffef8`,t.beginPath(),t.ellipse(128,957,27,25,0,0,7),t.fill(),e}export{d as a,r as c,i as d,u as f,l as i,s as l,b as n,o,v as r,a as s,y as t,c as u};