import{n as e}from"./paint-BKkPsIo6.js";var t={A:[[330,34],[275,68],[214,128],[168,205],[145,285],[146,345],[172,398]],B:[[785,106],[745,91],[690,84],[630,86],[560,100],[480,134],[400,182],[320,243],[240,320],[172,398],[140,450],[117,503],[96,560],[82,620],[79,671],[91,740]],C:[[172,398],[205,424],[250,438],[310,441],[390,431],[480,410],[580,386],[680,369],[770,361],[850,364],[930,384]],D:[[117,503],[214,562],[329,624],[443,681],[571,733],[686,769],[800,786],[870,780]],E:[[92,572],[143,655],[214,752],[286,840],[357,906],[443,960],[500,978]],F:[[52,340],[58,390],[80,445],[117,503]],G:[[30,541],[68,538],[95,548]]},n=[[[225,622],[270,780],[371,700],[430,857],[557,765],[615,885],[805,838],[494,966],[700,975],[930,770]],[[380,78],[231,200],[243,285],[365,152],[352,200],[510,105],[560,40],[700,62],[250,105],[160,300],[300,235]]],r=[[[0,1],[0,2],[1,2],[2,3],[3,4],[4,5],[5,6],[3,7],[5,7],[5,8],[6,9],[6,8],[`155 668`,0],[1,`300 850`]],[[0,1],[1,2],[0,3],[3,4],[0,5],[0,6],[6,5],[6,7],[0,8],[1,9],[1,10],[7,`790 108`],[6,`640 25`]]],i=.94,a={cream:`#efe4cf`,cream2:`#e6d6ba`,clay:`#a5452a`,gold:`#d79a3a`,goldDark:`#7a4418`,chain:`#dfa24f`},o=`attribute vec2 a; varying vec2 vQ; uniform vec4 uBox; uniform vec2 uSize; void main(){ vQ = a; vec2 p = uBox.xy + a * uBox.zw; gl_Position = vec4(p.x / uSize.x * 2. - 1., 1. - p.y / uSize.y * 2., 0., 1.); }`,s=`precision highp float;
  ${e}
  varying vec2 vQ; uniform vec2 uSize;
  uniform sampler2D uBoy, uCast; uniform vec4 uRect, uCastBox; uniform vec3 uView; uniform vec2 uWorld; uniform vec4 uHoop; // x, y, радиус, сдвиг вверх
  uniform float uPlug, uPull, uFold, uEven, uOpen, uFar, uNet, uUnit, uGrain;

  const vec3 ORANGE = vec3(.886, .468, .226), DEEP = vec3(.640, .235, .100), MILK = vec3(.988, .902, .760);

  const vec2 TILT = vec2(.9816, .1908); // кольцо и разметка чуть повёрнуты, 11 градусов

  float line(float d, float w, float dry){ return (1. - smoothstep(w - 1., w + 1., d)) * smoothstep(.08, .24, dry); }

  vec3 court(vec2 m){
    vec2 w0 = (m - uView.xy) / uView.z; // точки рисунка: на любом экране он один и тот же
    float dry = noise(w0 * vec2(.025, .17)), rough = noise(w0 * .055) * .8 + noise(w0 * .21) * .2, big = noise(w0 * .0032);
    vec3 col = ORANGE * (.955 + .075 * big + .025 * noise(w0 * vec2(.012, .05)));
    col = mix(col, col * vec3(1.05, 1.08, 1.12), smoothstep(.0, 1., 1. - length(w0 / uWorld)) * .6);
    float wob = (rough - .5) * uUnit * .0028, w = uUnit * .0135, k = dry + rough * .3;
    // разметка: дуга, край «краски» и штрафная линия
    vec2 h = uHoop.xy, ax = vec2(TILT.y, TILT.x), ay = vec2(-ax.y, ax.x), q = vec2(dot(m - h, ay), dot(m - h, ax));
    float l = abs(length(q) - uUnit * .98);
    l = min(l, q.y > -uUnit * .4 ? abs(length(q - vec2(0., uUnit * .62)) - uUnit * .30) : 1e4);
    l = min(l, max(abs(abs(q.x) - uUnit * .30), q.y - uUnit * .62));
    l = min(l, max(abs(q.y - uUnit * .62), abs(q.x) - uUnit * .30));
    col = mix(col, MILK, line(l + wob, w * .62, k) * .92);
    // длинная закатная тень: силуэт парня, положенный на землю
    vec2 s = (m - uCastBox.xy) / uCastBox.zw;
    if (s.x > 0. && s.x < 1. && s.y > 0. && s.y < 1.) col = mix(col, DEEP, smoothstep(.40, .60, texture2D(uCast, s).a) * .80);
    vec2 b = (m - uRect.xy) / uRect.zw;
    if (b.x > 0. && b.x < 1. && b.y > 0. && b.y < 1.) { vec4 t = texture2D(uBoy, b); col = col * (1. - t.a) + t.rgb; }
    return col;
  }

  float fold(vec2 e, float k){ return noise(e * 4.6 + k * 1.1 + 40.) * .68 + noise(e * 11. + k * 2.3 + 90.) * .32; }

  // плавная волна по кругу: ею гнётся рисунок и край ткани, без изломов
  float sway(vec2 e, float k){ return .56 * sin(dot(e, vec2(4.3, 2.1)) + k * 1.5 + .7) + .36 * sin(dot(e, vec2(-3.1, 6.4)) + 2.1 - k) + .08 * sin(dot(e, vec2(9.2, -7.3)) + k * 2. + 4.); }

  // m: точка ткани, f: высота складки, g: её наклон, a: насколько ткань собрана
  void warp(vec2 p, out vec2 m, out float f, out float g, out float a, out float r){
    vec2 d = p - uHoop.xy; r = max(length(d), .5); vec2 e = d / r; float k = r / uFar;
    float pull = uPull * (1. + .10 * sway(e * .6, 0.));
    float rho = r + pull * mix(exp(-r / (.36 * uFar)), 1., uEven) + max(0., uOpen - r) * 2.6;
    a = uFold * smoothstep(0., .75, 1. - r / rho);
    vec2 t = vec2(-e.y, e.x) * .035;
    f = fold(e, k); g = (fold(normalize(e + t), k) - fold(normalize(e - t), k)) / .07;
    rho += sway(e * 1.45, k) * a * uFar * .066 * mix(.22, 1., smoothstep(uHoop.z, uHoop.z * 3.6, r)); // у самого кольца волна гаснет: линии не заламываются
    float w = a * .022 * sway(e * 1.5 + 3., k); e = normalize(e + vec2(-e.y, e.x) * w);
    m = uHoop.xy + e * rho;
  }
  // то же без складок: для мягкой тени хватает
  vec2 drag(vec2 p, out float r){
    vec2 d = p - uHoop.xy; r = max(length(d), .5); vec2 e = d / r; float pull = uPull * (1. + .10 * sway(e * .6, 0.));
    return uHoop.xy + e * (r + pull * mix(exp(-r / (.36 * uFar)), 1., uEven) + max(0., uOpen - r) * 2.6);
  }
  float cloth(vec2 m, float soft){ vec2 q = min(m + 14., uSize + 14. - m); return clamp(min(q.x, q.y) / soft + .5, 0., 1.); }

  vec4 over(vec4 a, vec3 c, float k){ return vec4(a.rgb * (1. - k) + c * k, a.a + k * (1. - a.a)); }

  void main(){
    vec2 p = vQ * uSize; vec4 o = vec4(0.); float R = uHoop.z;
    vec2 m = p; float f = .5, g = 0., a = 0., r = length(p - uHoop.xy);
    if (uPull > 0.) warp(p, m, f, g, a, r);
    vec3 col = court(m);
    if (uPull > 0.) {
      float on = cloth(m, 1.);
      // в самом кольце ткань сбита в тугой ком: он закрывает дыру, пока не уйдёт хвост
      float plug = uPlug * (.94 + .10 * f); on = max(on, 1. - smoothstep(plug - 1.5, plug + .5, r));
      // ткань держит тень над кремовой страницей
      float r2; vec2 m2 = drag(p - vec2(.6, .8) * uUnit * .022, r2);
      float sh = smoothstep(0., 1., cloth(m2, uUnit * .05)) * .30 * (1. - smoothstep(R * 5., R * 8., r2)); o = vec4(vec3(.30, .13, .07) * sh, sh);
      if (on > 0.) {
        vec2 e = (p - uHoop.xy) / r;
        col = mix(ORANGE * .92, col, smoothstep(uOpen * .86, uOpen * 1.04, r));
        float lit = dot(vec2(e.y, -e.x), vec2(-.58, -.81)) * g * .55; lit = lit / (.45 + abs(lit)); // резкие грани, как мазок
        float dark = clamp(-lit, 0., 1.) * a, light = clamp(lit, 0., 1.) * a, pit = smoothstep(.50, .22, f) * a;
        col = mix(col, col * vec3(.52, .33, .27), clamp(dark * .95 + pit * .55, 0., 1.));
        col = mix(col, min(vec3(1.), col * 1.12 + vec3(.13, .10, .06)), light * .75);
        float in_ = smoothstep(uOpen * .05, uOpen * 1.03, r); col = mix(vec3(.17, .055, .03), col, in_ * in_ * .55 + in_ * .45);
        vec2 q = min(m + 14., uSize + 14. - m); col = mix(col, col * 1.12 + .05, (1. - smoothstep(1., 7. , min(q.x, q.y))) * step(.02, a) * step(0., min(q.x, q.y)) * .7);
        o = vec4(mix(o.rgb, col, on), max(o.a, on));
      }
    } else o = vec4(col, 1.);

    // тень кольца на площадке
    vec2 c = vec2(uHoop.x, uHoop.y - uHoop.w), z = p - c;
    float solid = step(.5, o.a) * (1. - smoothstep(0., .5, a));
    vec2 z2 = z - vec2(.62, .50) * R; float sr = abs(length(z2) - R * 1.05);
    float shade = 1. - smoothstep(R * .03, R * .14, sr);
    vec2 zt = vec2(dot(z2, vec2(TILT.x, -TILT.y)), dot(z2, vec2(TILT.y, TILT.x)));
    shade = max(shade, (1. - smoothstep(R * .06, R * .16, abs(zt.y + R * 1.98))) * (1. - smoothstep(R * 2.2, R * 2.4, abs(zt.x))));
    o.rgb = mix(o.rgb, DEEP, shade * .42 * solid);

    // сетка: шнуры сходятся вниз, ткань внутри их закрывает
    float rr = length(z), th = atan(z.y, z.x);
    float low = .56 + uNet * .22, v = (1. - rr / R) / (1. - low);
    float seen = o.a < .5 ? 1. : 1. - smoothstep(.25, .95, uPlug / R);
    if (v > -.05 && v < 1.04 && seen > 0.) {
      float s = th * 12. / 6.2831853, v2 = 1.5 * v, px = 6.2831853 * rr / 12.;
      float n = min(abs(fract(s + v2) - .5), abs(fract(s - v2) - .5)) * px / 1.35;
      n = min(n, abs(v - 1.) * R * (1. - low));
      float cw = R * mix(.022, .015, v);
      o = over(o, vec3(.60, .26, .13), (1. - smoothstep(cw, cw + R * .035, length(vec2(n, 0.)) - R * .004)) * .35 * step(.5, o.a) * seen);
      o = over(o, mix(MILK, vec3(.86, .66, .47), smoothstep(.2, 1., v) * .75), (1. - smoothstep(cw - .7, cw + .7, n)) * seen);
    }
    // щит сверху и кронштейн
    float y = dot(z, vec2(TILT.y, TILT.x)) / R, x = dot(z, vec2(TILT.x, -TILT.y)) / R, e1 = (noise(z / uView.z * .035) - .5) * .022;
    float arm = step(-1.9, y) * step(y, -1.0) * (1. - smoothstep(-.7, .7, (abs(x) - mix(.30, .17, smoothstep(-1.9, -1.0, y)) + e1) * R));
    o = over(o, x < -.02 + e1 ? vec3(.66, .235, .125) : vec3(.44, .130, .075), arm);
    float slab = (1. - smoothstep(-.7, .7, (abs(y + 1.98) - .105 + e1) * R)) * (1. - smoothstep(-.7, .7, (abs(x) - 2.15 + e1) * R));
    o = over(o, y < -1.985 + e1 ? vec3(1., .945, .84) : vec3(.86, .70, .54), slab);
    // обод
    float rw = R * .068, t = (rr - R * 1.06 + e1 * R * .35) / rw, rim = 1. - smoothstep(1. - .8 / rw, 1. + .8 / rw, abs(t));
    float face = dot(z / max(rr, 1.), vec2(-.58, -.81)) * t; // свет слева сверху по трубе
    vec3 rc = face > .16 + e1 * 3. ? vec3(.86, .36, .19) : face > -.30 + e1 * 3. ? vec3(.70, .235, .115) : vec3(.42, .115, .065);
    rc = mix(rc, vec3(.93, .69, .33), 1. - smoothstep(.05, .13, abs(t - .12)));
    o = over(o, rc, rim);
    gl_FragColor = vec4(o.rgb + grain() * .05 * uGrain * o.a, o.a);
  }`,c=`precision highp float;
  ${e}
  varying vec2 vQ; uniform sampler2D uMap; uniform mat3 uTurn; uniform float uR, uDim, uShow, uGrain;
  void main(){
    vec2 q = (vQ * 2. - 1.) * (1. + 2. / uR); vec2 px = q * uR;
    float dry = noise(px * vec2(.03, .16) + 9.), rough = noise(px * .13);
    float l = length(q) + (rough - .5) * min(.012, 1.6 / uR), edge = 1. - smoothstep(1. - 1.2 / uR, 1. + 1.2 / uR, l);
    if (edge <= 0.) discard;
    q *= min(1., .9995 / max(length(q), 1e-4)); vec3 n = vec3(q, sqrt(max(0., 1. - dot(q, q)))), s = uTurn * n;
    float ang = acos(min(1., abs(s.z))) / 1.5707963;
    vec3 col = texture2D(uMap, .5 + .47 * ang * s.xy / max(length(s.xy), 1e-4)).rgb;
    // закатный свет слева сверху, три мягкие ступени
    float d = dot(n, normalize(vec3(-.52, -.62, .60))) + (dry - .5) * .05 + (rough - .5) * .07;
    col *= mix(vec3(.50, .31, .25), vec3(.86, .74, .66), smoothstep(-.42, .10, d));
    col = mix(col, col * vec3(1.18, 1.32, 1.44), smoothstep(.10, .62, d));
    col = mix(col, vec3(1., .975, .91), smoothstep(.80, .97, d) * .10);
    col = mix(col, vec3(.86, .40, .19), smoothstep(.78, 1., l) * smoothstep(.25, -.5, d) * .45); // отсвет площадки
    col = mix(col, vec3(.13, .045, .025), uDim);
    float k = edge * uShow; gl_FragColor = vec4((col + grain() * .06 * uGrain) * k, k);
  }`,l=`precision mediump float; varying vec2 vQ; uniform sampler2D uMap; void main(){ gl_FragColor = texture2D(uMap, vQ); }`,u=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),d=(e,t,n)=>e+(t-e)*n,f=(e,t,n)=>u((e-t)/(n-t)),p=e=>e*e*(3-2*e),m={throw:.36,top:.86,fall:.98,sink:1.2,pull:1.13,gone:2,drop:2,land:2.2,hop:2.4,rest:2.52,end:2.64},h=1/14,g={w:1145,h:1374},_=[{ball:[548,612,122],shade:{wide:{up:87,k:[.86,.86],hip:[1300,1062],side:!0},tall:{up:26,k:[.76,.76],hip:[880,985]}}},{ball:[372,318,216],shade:{wide:{up:7,k:[.8,.8],hip:[1e3,940]},tall:{up:9,k:[.8,.8],hip:[880,835]}}}],v=[300,60,1900,1440],y=[[0,0],[1145,0],[1145,700],[800,720],[800,862],[640,884],[490,850],[450,740],[330,690],[0,600]],b=[[-5,0,92,30,-250,96],[40,-290,50,66,-370,46],[86,-426,88,76,-440,92],...[-62,-88,-114,-140,-166,-194].map((e,t)=>{let n=Math.cos(e*Math.PI/180),r=Math.sin(e*Math.PI/180),i=[104,118,126,134,146,158][t];return[82+n*60,-432+r*60,36,82+n*i,-432+r*i,19]}),[34,-232,48,112,-92,40],[112,-92,40,204,-150,28],[282,-190,104,282,-190,104]],x={w210:[1890,900],w178:[1600,900],w160:[1440,900],w133:[1200,900],w110:[990,900],t090:[600,667],t072:[600,833],t057:[390,684],t047:[390,830]},S=()=>[...document.querySelectorAll(`.first source[data-frame]`)].find(e=>matchMedia(e.media).matches)?.dataset.frame??`t047`,C=[430,505,280,200],w=[`430,505 455,505 460,520 460,548 470,560 480,553 488,542 500,538 513,531 524,530 531,526 537,525 541,530 540,537 532,545 522,549 513,553 508,563 505,572 502,577 509,580 514,585 515,590 512,595 507,597 498,595 480,590 473,593 477,598 478,602 486,606 489,610 500,612 510,612 516,616 518,622 515,627 510,630 498,628 485,625 484,633 482,637 490,646 500,652 512,657 518,662 518,667 514,670 505,667 492,664 492,668 500,674 506,682 504,687 499,685 488,678 478,670 470,662 463,650 457,640 454,630 448,612 440,598 430,588`,`587,528 591,525 598,530 604,536 613,536 620,540 630,550 640,558 650,575 662,590 672,599 700,602 710,602 710,650 688,651 676,652 660,660 648,663 632,669 622,675 610,686 598,690 585,693 574,697 568,694 566,689 570,684 580,681 592,678 600,671 608,668 612,665 606,667 596,673 580,675 565,677 556,677 552,671 553,665 560,662 572,661 585,656 596,651 602,648 607,641 595,640 580,639 560,640 554,636 552,629 555,624 565,622 585,621 600,619 612,615 615,607 611,602 598,599 580,597 566,597 560,592 560,585 565,581 580,580 600,579 612,580 621,581 620,570 614,560 607,552 598,549 590,540`].map(e=>e.split(` `).map(e=>e.split(`,`).map(Number)));function T(e,{lite:T,slot:E,word:D,crouch:O,toss:k,frame:A,sharp:j}){let M=e.getContext(`webgl`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});if(!M)throw Error(`нет WebGL`);let N=(e,t)=>{let n=M.createShader(e);return M.shaderSource(n,t),M.compileShader(n),n},P=N(M.VERTEX_SHADER,o),F=[s,c,l].map(e=>{let t=M.createProgram();M.attachShader(t,P),M.attachShader(t,N(M.FRAGMENT_SHADER,e)),M.bindAttribLocation(t,0,`a`),M.linkProgram(t);let n={};return{p:t,u:e=>n[e]??=M.getUniformLocation(t,e)}});for(let{p:e}of F)if(!M.getProgramParameter(e,M.LINK_STATUS))throw Error(M.getAttachedShaders(e).map(e=>M.getShaderInfoLog(e)).join()||M.getProgramInfoLog(e));let[I,L,R]=F;M.bindBuffer(M.ARRAY_BUFFER,M.createBuffer()),M.bufferData(M.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),M.STATIC_DRAW),M.enableVertexAttribArray(0),M.vertexAttribPointer(0,2,M.FLOAT,!1,0,0),M.enable(M.BLEND),M.blendFunc(M.ONE,M.ONE_MINUS_SRC_ALPHA),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let z=(e,t)=>{let n=e;t&&(n=document.createElement(`canvas`),n.width=n.height=t,n.getContext(`2d`).drawImage(e,0,0,t,t));let r=M.createTexture();return M.bindTexture(M.TEXTURE_2D,r),M.texImage2D(M.TEXTURE_2D,0,M.RGBA,M.RGBA,M.UNSIGNED_BYTE,n),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_WRAP_S,M.CLAMP_TO_EDGE),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_WRAP_T,M.CLAMP_TO_EDGE),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_MIN_FILTER,t?M.LINEAR_MIPMAP_LINEAR:M.LINEAR),t&&M.generateMipmap(M.TEXTURE_2D),r},B={},V=[O,k].map(e=>z(e,1024)),H=z(function(e){let o=document.createElement(`canvas`);o.width=o.height=e;let s=o.getContext(`2d`),c=e/2,l=([e,t])=>{let n=(e-500.5)/485.5,r=(t-500.5)/497.5,a=Math.hypot(n,r)||1e-6,o=Math.asin(Math.min(1,a))/(Math.PI/2);return[c+n/a*o*c*i,c+r/a*o*c*i]},u=(e,t)=>{let n=Math.hypot(e[0]-t[0],e[1]-t[1])||1,r=c*.3/n;return Math.hypot(e[0]-c,e[1]-c)<c*i*.66?[]:[[e[0]+(e[0]-t[0])*r,e[1]+(e[1]-t[1])*r]]},d=e=>{let t=e.map(l);return[...u(t[0],t[1]),...t,...u(t.at(-1),t.at(-2))]},f=(e,t=!0)=>{let n=d(e);t?s.moveTo(...n[0]):s.lineTo(...n[0]);for(let e=0;e<n.length-1;e++){let t=n[e-1]??n[e],r=n[e],i=n[e+1],a=n[e+2]??i;s.bezierCurveTo(r[0]+(i[0]-t[0])/6,r[1]+(i[1]-t[1])/6,i[0]-(a[0]-r[0])/6,i[1]-(a[1]-r[1])/6,i[0],i[1])}},p=(e,t)=>{let n=Math.atan2(e[1]-c,e[0]-c),r=Math.atan2(t[1]-c,t[0]-c)-n;r>Math.PI&&(r-=2*Math.PI),r<-Math.PI&&(r+=2*Math.PI);for(let e=0;e<=12;e++)s.lineTo(c+Math.cos(n+r*e/12)*c,c+Math.sin(n+r*e/12)*c)};s.fillStyle=a.cream,s.fillRect(0,0,e,e),s.fillStyle=a.cream2,s.beginPath(),f(t.D.slice().reverse()),f(t.C,!1),p(d(t.C).at(-1),d(t.D).at(-1)),s.fill();let m=t,h=m.B.findIndex(e=>e[0]===172);[()=>{f(m.D),p(d(m.D).at(-1),d(m.E).at(-1)),f(m.E.slice().reverse(),!1)},()=>{f(m.A.slice().reverse()),p(d(m.A)[0],d(m.B)[0]),f(m.B.slice(0,h+1),!1)}].forEach((t,i)=>{s.save(),s.beginPath(),t(),s.closePath(),s.fillStyle=a.clay,s.fill(),s.clip();let o=e=>typeof e==`string`?e.split(` `).map(Number):n[i][e],c=e/1e3;s.strokeStyle=a.chain;for(let[e,t]of r[i]){let n=l(o(e)),r=l(o(t)),i=Math.hypot(r[0]-n[0],r[1]-n[1]),a=Math.atan2(r[1]-n[1],r[0]-n[0]),u=Math.max(2,Math.round((i-14*c)/(15*c)));s.lineWidth=2.6*c;for(let e=0;e<u;e++){let t=(8*c+(i-16*c)*(e+.5)/u)/i;s.beginPath(),s.ellipse(n[0]+(r[0]-n[0])*t,n[1]+(r[1]-n[1])*t,(i-14*c)/u*.56,(e%2?1.6:3.6)*c,a,0,7),s.stroke()}}s.lineWidth=3.6*c;for(let e of n[i]){let t=l(e);s.beginPath(),s.ellipse(...t,8*c,10*c,.4,0,7),s.stroke()}s.restore()}),s.lineCap=s.lineJoin=`round`;for(let[n,r,i]of[[15,a.goldDark,0],[10.5,a.gold,0],[3.2,`#f2c878`,-2.2]]){s.strokeStyle=r,s.lineWidth=n*e/1e3,s.save(),s.translate(i*e/1e3,i*e/1e3);for(let e of Object.values(t))s.beginPath(),f(e),s.stroke();s.restore()}return o}(T?1024:2048),T?1024:2048),U=z(function(e){let t=e.naturalWidth/g.w,[n,r,i,a]=C,o=()=>{let e=document.createElement(`canvas`);return e.width=Math.round(i*t),e.height=Math.round(a*t),[e,e.getContext(`2d`)]},[s,c]=o(),[l,u]=o(),d=(e,i)=>[((e[0]+i[0])/2-n)*t,((e[1]+i[1])/2-r)*t];c.beginPath();for(let e of w)c.moveTo(...d(e.at(-1),e[0])),e.forEach((i,a)=>c.quadraticCurveTo((i[0]-n)*t,(i[1]-r)*t,...d(i,e[(a+1)%e.length])));return c.clip(),c.drawImage(e,-n*t,-r*t),u.shadowColor=`rgb(70 24 10 / 0.55)`,u.shadowBlur=7*t,u.shadowOffsetX=4*t,u.shadowOffsetY=5*t,u.drawImage(s,0,0),l}(O)),W,G;function K(){let t=e.clientWidth,n=e.clientHeight;G=j??Math.min(devicePixelRatio||1,2,Math.sqrt((T?8e5:17e5)/(t*n))),e.width=Math.round(t*G),e.height=Math.round(n*G),M.viewport(0,0,e.width,e.height);let[r,i]=x[A??S()],a=i>r,o=Math.max(t/r,n/i),s=(t-r*o)/2,c=(n-i*o)/2,l=e=>s+e*o,u=e=>c+e*o,d=a?{x:l(r*.64),y:u(i*.235),R:o*Math.min(r*.185,i*.105)}:{x:l(r*.7),y:u(i*.455),R:o*Math.min(i*.185,r*.125)},f=o*(a?Math.min(i*.66,r*1.42):Math.min(i*.97,r*.72)),p=f/g.h,m=a?[l(r*.47),u(i*.985)-f*.5]:[l(r*.27),u(i*.5)],h=o*(a?i*.62:Math.max(i,r*.6)),C=Math.hypot(Math.max(d.x,t-d.x),Math.max(d.y,n-d.y)),w=a?{x:l(r*.54),y:u(i*.36),r:o*r*.6}:{x:l(r*.6),y:u(i*.47),r:o*i*.56},N=_.map((e,t)=>{let n=p*(t?1.05:1),r=m[0]-g.w*n*(t?.56:.575),i=m[1]-g.h*n*.5,o=([e,t])=>[r+e*n,i+t*n];return{rect:[r,i,g.w*n,g.h*n],cast:[...o(v),v[2]*n,v[3]*n],shade:((e,t)=>B[`${e}${t}`]??=z(function(e,t,n){let r=document.createElement(`canvas`),[i,a,o,s]=v,c=r.width=Math.round(o*.26),l=r.height=Math.round(s*.26),u=r.getContext(`2d`,{willReadFrequently:!0}),{up:d,k:f,hip:p,side:m}=_[t].shade[n?`tall`:`wide`],h=d*Math.PI/180,x=t?[640,720]:[640,800];u.scale(.26,.26),u.translate(-i,-a);let S=([e,t])=>{let n=(e-x[0])*f[0],r=(t-x[1])*f[1];return[p[0]+n*Math.cos(h)-r*Math.sin(h),p[1]+n*Math.sin(h)+r*Math.cos(h)]},C=(e,t,n,r)=>{let i=Math.atan2(n[1]-e[1],n[0]-e[0]);u.beginPath(),u.arc(...e,t,i+Math.PI/2,i-Math.PI/2),u.arc(...n,r,i-Math.PI/2,i+Math.PI/2),u.closePath(),u.fill()};if(m){for(let[e,t,n]of[[[455,1085],[900,1118],[-12,-4]],[[965,1270],[1166,1236],[6,18]]])C(e,44,t,50),C(t,50,S([n[0]+x[0],n[1]+x[1]]),80);for(let[e,t,n,r,i,a]of b)C(S([e+x[0],t+x[1]]),n*f[0],S([r+x[0],i+x[1]]),a*f[0])}else if(!t)for(let[e,t,n]of[[[455,1085],.45,545],[[965,1270],.5,735]]){let r=S([n,815]),i=[e[0]+(r[0]-e[0])*t,e[1]+(r[1]-e[1])*t+(n<640?-26:34)];C(e,44,i,46),C(i,46,r,88*f[0])}m||(u.save(),u.translate(...p),u.rotate(h),u.scale(...f),u.translate(-x[0],-x[1]),t||(u.beginPath(),y.forEach(e=>u.lineTo(...e)),u.clip()),u.drawImage(e,0,0,g.w,g.h),t||(u.beginPath(),u.arc(_[0].ball[0],_[0].ball[1],_[0].ball[2],0,7),u.fill()),u.restore());let w=u.getImageData(0,0,c,l),T=w.data,E=new Float32Array(c*l),D=new Float32Array(c*l);for(let e=0;e<E.length;e++)E[e]=T[e*4+3];for(let e=0;e<4;e++){let[t,n]=e%2?[0,1]:[1,0];for(let e=0;e<l;e++)for(let r=0;r<c;r++){let i=0;for(let a=-3;a<=3;a++){let o=r+a*t,s=e+a*n;o>=0&&s>=0&&o<c&&s<l&&(i+=E[s*c+o])}D[e*c+r]=i/7}[E,D]=[D,E]}let O=new Uint8Array(c*l);for(let e=0;e<O.length;e++)if(!O[e]&&E[e]<128){let t=[e];O[e]=1;let n=!1;for(let e=0;e<t.length;e++){let r=t[e],i=r%c;if(!i||i===c-1||r<c||r>=c*(l-1))n=!0;else for(let e of[r-1,r+1,r-c,r+c])!O[e]&&E[e]<128&&(O[e]=1,t.push(e))}if(!n&&t.length<1200)for(let e of t)E[e]=255}for(let e=0;e<E.length;e++)T[e*4]=T[e*4+1]=T[e*4+2]=0,T[e*4+3]=E[e];return u.putImageData(w,0,0),r}([O,k][e],e,t)))(t,a),ball:{x:o(e.ball)[0],y:o(e.ball)[1],r:e.ball[2]*n},s:n,to:o}}),P=E.getBoundingClientRect(),F=e.getBoundingClientRect();W={w:t,h:n,view:[s,c,o],world:[r,i],hoop:d,poses:N,unit:h,far:C,big:w,above:P.bottom-F.top,size:P.width*1.025,em:parseFloat(getComputedStyle(D).fontSize)}}let q=(e,t,n,r,i)=>{M.uniform2f(e.u(`uSize`),W.w,W.h),M.uniform4f(e.u(`uBox`),t,n,r,i)},J=()=>M.drawArrays(M.TRIANGLE_STRIP,0,4),Y=``;function X(t,n=0){let r=t<m.fall?Math.floor(t/h+1e-6)*h:t,i=t<m.fall&&!n?r:``;if(i!==``&&i===Y)return;Y=i;let{hoop:a,big:o,poses:s,far:c}=W,l=t>=m.throw,g=s[+l],_=f(t,0,.28);(function(e,t){let n=(t,n,r)=>e>t&&e<n?r*4*f(e,t,n)*(1-f(e,t,n)):0,r=f(e,m.drop,m.land),i=e<m.land?-(W.above+W.size*.1)*(1-(r*.55+r*r*.45)):-(n(m.land,m.hop,W.size*.19)+n(m.hop,m.rest,W.size*.065)),a=0,o=0;for(let[t,n]of[[m.land,1],[m.hop,.45],[m.rest,.18]]){let r=e-t;r<0||(a+=n*Math.exp(-r/.022),o+=n*Math.exp(-r/.055)*Math.sin(r*62))}let s=1-t,c=-16*(1-f(e,m.drop,m.rest))**1.5;E.style.visibility=e>=m.drop||t?`visible`:`hidden`,E.style.setProperty(`--y`,`${(e<m.drop?0:i)*s}px`),E.style.setProperty(`--turn`,`${(e<m.drop?0:c)*s}deg`),E.style.setProperty(`--sx`,1+.03*a*s),E.style.setProperty(`--sy`,1-.05*a*s),E.style.setProperty(`--shadow`,Math.max(t,e<m.drop?0:u(1+i/(W.size*.9))**2)),E.style.opacity=e<m.drop&&t?t:``,D.style.transform=o*s?`translateY(${(o*W.em*.045*s).toFixed(2)}px) rotate(${(o*.35*s).toFixed(3)}deg)`:``})(t,n),e.style.opacity=1-n,M.clearColor(0,0,0,0),M.clear(M.COLOR_BUFFER_BIT);let v=f(t,m.pull,m.gone),y=f(t,m.gone-.05,m.gone+.11)**2*(a.y+a.R*1.4);if(t<m.gone+.11){M.useProgram(I.p),q(I,0,0,W.w,W.h),M.uniform1f(I.u(`uDpr`),G),M.uniform1f(I.u(`uUnit`),W.unit),M.activeTexture(M.TEXTURE1),M.bindTexture(M.TEXTURE_2D,g.shade),M.uniform1i(I.u(`uCast`),1),M.activeTexture(M.TEXTURE0),M.bindTexture(M.TEXTURE_2D,V[+l]),M.uniform1i(I.u(`uBoy`),0);let e=l?0:p(f(r,.1,m.throw-.05))*.018,n=l?f(r,m.throw,m.top)*.035:0,i=1-e+n,[o,s,u,d]=g.rect;M.uniform4f(I.u(`uRect`),o+u*(1-i)*.5,s+d*(1-i)*(l?.7:.85),u*i,d*i),M.uniform4f(I.u(`uCastBox`),...g.cast),M.uniform3f(I.u(`uView`),...W.view),M.uniform2f(I.u(`uWorld`),...W.world),M.uniform1f(I.u(`uGrain`),_),M.uniform4f(I.u(`uHoop`),a.x,a.y,a.R,y),M.uniform1f(I.u(`uFar`),c),M.uniform1f(I.u(`uPull`),v?c*1.22*(v**2.1*.93+v*.07):0),M.uniform1f(I.u(`uFold`),p(f(t,m.pull,m.pull+.22))),M.uniform1f(I.u(`uEven`),p(f(v,.18,.75))),M.uniform1f(I.u(`uOpen`),a.R*1.02*(1-(1-f(t,m.pull-.02,m.pull+.2))**2)),M.uniform1f(I.u(`uPlug`),a.R*1.02*(1-(1-f(t,m.pull,m.pull+.16))**2)*(1-p(f(v,.86,.99)))),M.uniform1f(I.u(`uNet`),Math.sin(Math.PI*f(t,m.sink-.06,m.gone))),J()}if(t<m.sink+.08){let e,n=[0,0,0],i=0,s=1;if(!l){let t=g.ball;e={x:t.x,y:t.y+p(f(r,.1,m.throw-.05))*W.h*.006,r:t.r},n=[.3,-.5,-.5]}else if(t<m.fall){let t=f(r,m.throw-.01,m.top-h*.6),i=g.ball,a=i.r*(o.r/i.r)**t**1.25,s=d((a-i.r)/(o.r-i.r),t,.35);e={x:d(i.x,o.x,s),y:d(i.y,o.y,s)-Math.sin(s*Math.PI)*W.h*.04,r:a},n=[(1-t)*.42,(1-t)*-.34,(1-t)*-2.3]}else{let r=f(t,m.fall,m.sink),c=a.R*.5,l=1/d(1/o.r,1/c,r*r),u=(o.r-l)/(o.r-c);e={x:d(o.x,a.x,u),y:d(o.y,a.y,u),r:l},n=[-r*.9,r*.25,0];let p=f(t,m.sink-.03,m.sink+.08);e.r*=1-p*.3,i=p*.9,s=1-f(t,m.sink+.03,m.sink+.08)}let c=e.r*(1+2/e.r);M.useProgram(L.p),q(L,e.x-c,e.y-c,c*2,c*2),M.uniform1f(L.u(`uDpr`),G),M.uniform1f(L.u(`uGrain`),_),M.bindTexture(M.TEXTURE_2D,H),M.uniform1i(L.u(`uMap`),0),M.uniformMatrix3fv(L.u(`uTurn`),!1,function(e,t,n){let[r,i,a,o,s,c]=[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return new Float32Array([a*s,i*o*s+r*c,-r*o*s+i*c,-a*c,-i*o*c+r*s,r*o*c+i*s,o,-i*a,r*a])}(...n)),M.uniform1f(L.u(`uR`),e.r),M.uniform1f(L.u(`uDim`),i),M.uniform1f(L.u(`uShow`),s),J()}if(!l){let[e,t]=g.to(C);M.useProgram(R.p),M.bindTexture(M.TEXTURE_2D,U),M.uniform1i(R.u(`uMap`),0),q(R,e,t,C[2]*g.s,C[3]*g.s),J()}}K();for(let e of[m.pull+.3,m.throw,0])Y=``,X(e),M.readPixels(0,0,1,1,M.RGBA,M.UNSIGNED_BYTE,new Uint8Array(4));return{draw:X,relayout(){Y=``,K()},dispose(){for(let e of[`--y`,`--turn`,`--sx`,`--sy`,`--shadow`,`visibility`,`opacity`])E.style.removeProperty(e);D.style.transform=``,M.getExtension(`WEBGL_lose_context`)?.loseContext()}}}export{x as FRAMES,m as T,T as createIntro};