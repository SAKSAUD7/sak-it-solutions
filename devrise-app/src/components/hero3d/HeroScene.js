// Framework-free Three.js engine for the home hero. Ported from
// 3d-hero-concept-reference.html. Loaded lazily by Hero3D.jsx so `three`
// stays out of the main bundle. Never import this from prerendered modules.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const FOV = 40;
const CAMZ = 14;
const CORE_Z = -6.5;
const INTRO_END = 5.6;
const REVEAL_AT = 4.6;
const STEADY_AT = 5.4;
const TAN = Math.tan((FOV / 2) * (Math.PI / 180));

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const rng = (t, a, b) => clamp((t - a) / (b - a));
const sm = (x) => x * x * (3 - 2 * x);
const eOutExpo = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const eInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eOutBack = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;

const warpSpeed = (t) => 34 * (1 - sm(rng(t, 0.4, 1.5))) + 2;
function warpDist(t) {
  let d = 0;
  const n = 120, dt = t / n;
  for (let i = 0; i < n; i++) d += warpSpeed((i + 0.5) * dt) * dt;
  return d;
}

const CARDS = [
  { title: 'Web Development', sub: 'React · Next.js · Speed', icon: 'code', hue: '#22d3ee', href: '/services/web-dynamic' },
  { title: 'Mobile Apps', sub: 'iOS · Android · Flutter', icon: 'phone', hue: '#a78bfa', href: '/services/app-crossplatform' },
  { title: 'Digital Marketing', sub: 'SEO & ads that compound', icon: 'chart', hue: '#34d399', href: '/services/marketing-seo' },
];

// Let the browser handle input and paint between the heavier setup steps.
const yieldToMain = () => (globalThis.scheduler?.yield ? globalThis.scheduler.yield() : new Promise((r) => setTimeout(r, 0)));

// Builds the scene in small steps and resolves with { skipIntro, resize, dispose }.
export async function createHeroScene(container, opts) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .4s ease-out';
  container.appendChild(canvas);
  try {
    return await buildScene(canvas, container, opts);
  } catch (err) {
    canvas.remove();
    throw err;
  }
}

async function buildScene(canvas, container, opts) {
  const { section, lines, tier = 'low', reducedMotion = false, startAt = 0, onReveal, onNavigate, onFallback } = opts;
  const high = tier === 'high';
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  let disposed = false;
  const owned = []; // geometries, materials, textures, render targets to dispose
  const own = (o) => { owned.push(o); return o; };
  const cleanups = [];
  const on = (target, type, fn, o) => { target.addEventListener(type, fn, o); cleanups.push(() => target.removeEventListener(type, fn, o)); };

  // Create the single WebGL2 context ourselves, so an unsupported device fails
  // quietly here instead of three.js logging an error.
  const gl = canvas.getContext('webgl2', { antialias: high, alpha: false, depth: true, stencil: false, powerPreference: 'high-performance' });
  if (!gl) {
    const err = new Error('WebGL2 unavailable');
    err.quiet = true;
    throw err;
  }
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: high });
  // Phones have dense screens: 1.5x keeps letters sharp; the adaptive quality
  // loop drops to 1x if frames get slow.
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Some drivers (e.g. ANGLE/D3D) print harmless precision notes for three's built-in
  // shaders; skip the log checks so they don't reach the console.
  renderer.debug.checkShaderErrors = false;

  let W = Math.max(1, container.clientWidth), H = Math.max(1, container.clientHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 200);
  camera.position.set(0, 0, CAMZ);

  // ---------- background (opaque, so bloom looks right) ----------
  let bgTex = null;
  function drawBackground() {
    const w = Math.max(2, Math.round(W / 2)), h = Math.max(2, Math.round(H / 2));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    g.fillStyle = '#04030c'; g.fillRect(0, 0, w, h);
    const big = Math.max(w, h);
    let r = g.createRadialGradient(w * 0.2, h * 0.5, 0, w * 0.2, h * 0.5, big * 0.52);
    r.addColorStop(0, 'rgba(67,56,202,.42)'); r.addColorStop(1, 'rgba(67,56,202,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h);
    r = g.createRadialGradient(w * 0.88, h * 0.72, 0, w * 0.88, h * 0.72, big * 0.42);
    r.addColorStop(0, 'rgba(14,116,144,.35)'); r.addColorStop(1, 'rgba(14,116,144,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,.035)'; g.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, h); g.stroke(); }
    for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(w, y + 0.5); g.stroke(); }
    const v = g.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.65)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
    bgTex?.dispose();
    bgTex = new THREE.CanvasTexture(c); bgTex.colorSpace = THREE.SRGBColorSpace;
    scene.background = bgTex;
  }

  // The environment map is built in precompile(), after its shaders are warmed.
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null;

  const world = new THREE.Group(); scene.add(world);

  // ---------- lights ----------
  const l1 = new THREE.PointLight(0x6366f1, 80, 40); l1.position.set(-6, 4, 6); world.add(l1);
  const l2 = new THREE.PointLight(0x22d3ee, 70, 40); l2.position.set(7, -3, 5); world.add(l2);
  world.add(new THREE.AmbientLight(0x404070, 0.6));

  await yieldToMain();
  if (opts.signal?.aborted) { renderer.dispose(); throw Object.assign(new Error('aborted'), { quiet: true }); }
  // ---------- core: glass gyroscope ----------
  const core = new THREE.Group(); world.add(core);
  // Low tier (and the adaptive downgrade) use polished metal instead of glass:
  // transmission costs an extra full-scene render pass every frame.
  const metalMat = own(new THREE.MeshStandardMaterial({ color: 0x5b54e8, metalness: 1, roughness: 0.22, envMapIntensity: 1.6 }));
  const glassMat = high
    ? own(new THREE.MeshPhysicalMaterial({
      color: 0xffffff, metalness: 0, roughness: 0.06, transmission: 1, thickness: 2.2, ior: 1.45,
      iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [200, 900], clearcoat: 1, envMapIntensity: 1.6,
      attenuationColor: new THREE.Color(0x8b8cff), attenuationDistance: 3,
    }))
    : metalMat;
  const glass = new THREE.Mesh(own(new THREE.TorusGeometry(2.2, 0.62, high ? 96 : 48, high ? 220 : 120)), glassMat);
  core.add(glass);
  const heartMat = own(new THREE.MeshBasicMaterial({ color: new THREE.Color(0x6d6dff).multiplyScalar(2.2), toneMapped: false }));
  const heart = new THREE.Mesh(own(new THREE.IcosahedronGeometry(0.85, 5)), heartMat); core.add(heart);
  const heartWire = new THREE.Mesh(own(new THREE.IcosahedronGeometry(1.25, 1)), own(new THREE.MeshBasicMaterial({ color: new THREE.Color(0x22d3ee).multiplyScalar(1.6), wireframe: true, toneMapped: false, transparent: true, opacity: 0.55 })));
  core.add(heartWire);
  const ringMat = (c, k) => own(new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false }));
  const ringA = new THREE.Mesh(own(new THREE.TorusGeometry(3.4, 0.025, 12, 256)), ringMat(0x22d3ee, 2.4)); core.add(ringA);
  const ringB = new THREE.Mesh(own(new THREE.TorusGeometry(3.9, 0.018, 12, 256)), ringMat(0x818cf8, 2.4)); core.add(ringB);
  const ringC = new THREE.Mesh(own(new THREE.TorusGeometry(4.5, 0.012, 12, 256)), ringMat(0xc084fc, 2.0)); core.add(ringC);
  for (const r of [ringA, ringB, ringC]) r.userData.base = r.material.color.clone();
  const tickMat = ringMat(0xa5b4fc, 1.6);
  tickMat.userData.base = tickMat.color.clone();
  const ticks = new THREE.Group(); core.add(ticks);
  {
    const g = own(new THREE.BoxGeometry(0.02, 0.16, 0.02)), m = tickMat;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2, s = new THREE.Mesh(g, m);
      s.position.set(Math.cos(a) * 5.1, Math.sin(a) * 5.1, 0); s.rotation.z = a - Math.PI / 2; s.scale.y = i % 6 === 0 ? 2.4 : 1;
      ticks.add(s);
    }
  }

  await yieldToMain();
  if (opts.signal?.aborted) { renderer.dispose(); throw Object.assign(new Error('aborted'), { quiet: true }); }
  // ---------- fonts (use exactly what the DOM headline renders with) ----------
  // Wait (briefly) for the web fonts, so the letter textures use them.
  await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))]);
  if (opts.signal?.aborted) { renderer.dispose(); throw Object.assign(new Error('aborted'), { quiet: true }); }
  const lineStyle = lines.map((el) => getComputedStyle(el));
  const family = lineStyle[0]?.fontFamily || 'sans-serif';
  const weight = lineStyle[0]?.fontWeight || '900';
  const bodyFamily = getComputedStyle(document.body).fontFamily || 'sans-serif';

  await yieldToMain();
  if (opts.signal?.aborted) { renderer.dispose(); throw Object.assign(new Error('aborted'), { quiet: true }); }
  // ---------- particles ----------
  const N = high ? 14000 : 6000;
  function sampleText(str) {
    const c = document.createElement('canvas'); c.width = 1400; c.height = 560;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#fff'; g.font = `${weight} 470px ${family}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, 700, 290);
    const d = g.getImageData(0, 0, c.width, c.height).data, pts = [];
    let minX = Infinity, maxX = -Infinity;
    for (let y = 0; y < c.height; y += 3) for (let x = 0; x < c.width; x += 3) {
      if (d[(y * c.width + x) * 4 + 3] > 128) { const px = ((x - 700) / 1400) * 11.5; pts.push([px, (-(y - 280) / 1400) * 11.5]); minX = Math.min(minX, px); maxX = Math.max(maxX, px); }
    }
    if (!pts.length) pts.push([0, 0]);
    return { pts, width: Math.max(1, maxX - minX) };
  }
  const txt = sampleText('360');
  const aA = new Float32Array(N * 3), aB = new Float32Array(N * 3), aC = new Float32Array(N * 4), aR = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    aA.set([rand(), rand(), rand()], i * 3);
    const p = txt.pts[Math.floor(rand() * txt.pts.length)];
    aB.set([p[0] + (rand() - 0.5) * 0.03, p[1] + (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.7], i * 3);
    aC.set([4.6 + Math.pow(rand(), 1.6) * 7, rand() * Math.PI * 2, rand() - 0.5, rand()], i * 4);
    aR[i] = rand();
  }
  const pg = own(new THREE.BufferGeometry());
  pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  pg.setAttribute('aA', new THREE.BufferAttribute(aA, 3));
  pg.setAttribute('aB', new THREE.BufferAttribute(aB, 3));
  pg.setAttribute('aC', new THREE.BufferAttribute(aC, 4));
  pg.setAttribute('aR', new THREE.BufferAttribute(aR, 1));
  const pu = {
    uTime: { value: 0 }, uWarp: { value: 0 }, uM1: { value: 0 }, uM2: { value: 0 }, uPix: { value: H / 2 },
    uCore: { value: new THREE.Vector3() }, uCoreS: { value: 1 }, uTextS: { value: 1 },
    uMouse: { value: new THREE.Vector2(99, 99) }, uMouseOn: { value: 0 }, uFade: { value: 1 },
  };
  const pts = new THREE.Points(pg, own(new THREE.ShaderMaterial({
    uniforms: pu, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      uniform float uTime,uWarp,uM1,uM2,uPix,uCoreS,uTextS,uMouseOn,uFade; uniform vec3 uCore; uniform vec2 uMouse;
      attribute vec3 aA,aB; attribute vec4 aC; attribute float aR;
      varying vec3 vCol; varying float vA;
      void main(){
        float ang=aA.x*6.2831, rad=1.3+pow(aA.y,.7)*15.;
        float z=mod(aA.z*72.+uWarp,72.)-60.;
        vec3 A=vec3(cos(ang)*rad,sin(ang)*rad*.62,z);
        float aAl=smoothstep(13.,7.,z)*smoothstep(-60.,-44.,z);
        vec3 B=aB*uTextS+vec3(sin(uTime*1.7+aR*30.)*.04,cos(uTime*1.3+aR*20.)*.04,0.);
        vec3 C;
        if(aC.w>.84){ float ph=aC.y, ct=aC.z*2.; float st=sqrt(max(0.,1.-ct*ct)); float r=3.05+aR*.25; ph+=uTime*.25;
          C=vec3(cos(ph)*st,ct,sin(ph)*st)*r; }
        else { float r=aC.x; float a=aC.y+uTime*(1.9/sqrt(r)); C=vec3(cos(a)*r,aC.z*.35*(r/6.),sin(a)*r);
          float tx=.42; C=vec3(C.x,C.y*cos(tx)-C.z*sin(tx),C.y*sin(tx)+C.z*cos(tx));
          float tz=.18; C=vec3(C.x*cos(tz)-C.y*sin(tz),C.x*sin(tz)+C.y*cos(tz),C.z); }
        C=C*uCoreS+uCore;
        float m1=smoothstep(0.,1.,clamp(uM1*1.7-aR*.7,0.,1.));
        float m2=smoothstep(0.,1.,clamp(uM2*1.7-aR*.7,0.,1.));
        vec3 p=mix(A,B,m1);
        vec3 bul=normalize(aB+vec3(.001))*sin(m2*3.1416)*4.5*uTextS;
        p=mix(p,C,m2)+bul;
        vec2 d=p.xy-uMouse; float f=uMouseOn*exp(-dot(d,d)/1.6)*1.4; p.xy+=normalize(d+.0001)*f;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float sz=mix(1.,.75,m1)*(0.6+aR*1.2);
        gl_PointSize=.075*sz*uPix/-mv.z;
        vec3 c1=vec3(.40,.40,1.), c2=vec3(.13,.83,.93), c3=vec3(.75,.52,.99);
        vCol=mix(mix(c1,c2,smoothstep(.2,.8,aR)),c3,step(.88,aR));
        vCol*=mix(1.,1.25,m1*(1.-m2));
        vA=mix(aAl,1.,m1)*mix(1.,uFade,m2)*(.55+aR*.45)+f*.6;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vCol; varying float vA;
      void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.0,d); gl_FragColor=vec4(vCol*a*vA,a*vA); }`,
  })));
  pts.frustumCulled = false; world.add(pts);

  await yieldToMain();
  if (opts.signal?.aborted) { renderer.dispose(); throw Object.assign(new Error('aborted'), { quiet: true }); }
  // ---------- 3D kinetic headline (aligned to the DOM text) ----------
  const FT = 200; // texture font size in px
  const LAYERS = high ? 12 : 6;
  const SPACING = 0.028 * (12 / LAYERS);
  const plane = own(new THREE.PlaneGeometry(1, 1));
  const headline = new THREE.Group(); world.add(headline);
  const letters = [];
  const meter = document.createElement('canvas').getContext('2d');
  meter.font = `${weight} ${FT}px ${family}`;
  const fm = meter.measureText('HÁgjy');
  const ASC = fm.fontBoundingBoxAscent || FT * 0.92, DESC = fm.fontBoundingBoxDescent || FT * 0.24;
  const PAD = Math.round(FT * 0.22);
  const sweepColor = new THREE.Color(0x67e8f9);

  lines.forEach((el, li) => {
    const node = [...el.childNodes].find((n) => n.nodeType === 3);
    if (!node) return;
    const stroke = li === 2;
    const text = node.textContent;
    for (let k = 0; k < text.length; k++) {
      const ch = text[k].toUpperCase();
      if (!ch.trim()) continue;
      const adv = meter.measureText(ch).width;
      const cw = Math.ceil(adv + PAD * 2), chh = Math.ceil(ASC + DESC + PAD * 2);
      const c = document.createElement('canvas'); c.width = cw; c.height = chh;
      const g = c.getContext('2d');
      g.font = `${weight} ${FT}px ${family}`; g.textBaseline = 'alphabetic';
      if (stroke) { g.lineWidth = 6 * (FT / 182); g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.strokeText(ch, PAD, PAD + ASC); }
      else { g.fillStyle = '#fff'; g.fillText(ch, PAD, PAD + ASC); }
      const tex = own(new THREE.CanvasTexture(c)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const grp = new THREE.Group(); const layers = [];
      for (let j = LAYERS; j >= 0; j--) {
        const front = j === 0;
        const col = front
          ? new THREE.Color(li === 0 ? 0xe6e7f2 : 0xffffff).multiplyScalar(stroke ? 0.9 : 0.78)
          : new THREE.Color(0x4f46e5).lerp(new THREE.Color(0x07061a), j / LAYERS).multiplyScalar(stroke ? 1.3 : 1);
        const m = new THREE.Mesh(plane, own(new THREE.MeshBasicMaterial({ map: tex, color: col, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 })));
        m.renderOrder = 10 + (LAYERS - j); m.userData.j = j;
        grp.add(m); layers.push({ m, front, base: col.clone() });
      }
      grp.visible = false;
      grp.userData = { node, k, line: li, stroke, cw, chh, layers, i: letters.length, r1: rand() - 0.5, r2: rand() - 0.5, r3: rand() - 0.5, hx: 0, hy: 0, fw: 1, rz: 0, ry: 0, rx: 0 };
      headline.add(grp); letters.push(grp);
    }
  });

  let wpp = 0.01, visW = 10, visH = 10, sweepMin = -6, sweepMax = 6, fontWorld = 1.5;
  const range = document.createRange();
  function layoutLetters() {
    const cr = canvas.getBoundingClientRect();
    wpp = (2 * CAMZ * TAN) / H;
    visH = 2 * CAMZ * TAN; visW = visH * (W / H);
    sweepMin = Infinity; sweepMax = -Infinity;
    for (const L of letters) {
      const u = L.userData;
      const fontPx = parseFloat(getComputedStyle(lines[u.line]).fontSize) || 96;
      range.setStart(u.node, u.k); range.setEnd(u.node, u.k + 1);
      const r = range.getBoundingClientRect();
      const s = fontPx / FT;
      const x0 = r.left - cr.left - PAD * s, cy = r.top - cr.top + r.height / 2;
      const cx = x0 + (u.cw * s) / 2;
      u.hx = (cx - W / 2) * wpp; u.hy = -(cy - H / 2) * wpp;
      u.fw = fontPx * wpp;
      L.scale.set(u.cw * s * wpp, u.chh * s * wpp, 1);
      const depth = SPACING * (u.fw / 1.54);
      u.layers.forEach((ly) => { ly.m.position.z = -ly.m.userData.j * depth; });
      if (u.stroke) { sweepMin = Math.min(sweepMin, u.hx); sweepMax = Math.max(sweepMax, u.hx); }
      fontWorld = u.fw;
    }
    if (!isFinite(sweepMin)) { sweepMin = -6; sweepMax = 6; }
    pu.uTextS.value = Math.min(1, (0.8 * visW) / txt.width);
  }

  await yieldToMain();
  if (opts.signal?.aborted) { renderer.dispose(); throw Object.assign(new Error('aborted'), { quiet: true }); }
  // ---------- orbiting service cards ----------
  function cardTex({ title, sub, icon, hue }) {
    const c = document.createElement('canvas'); c.width = 720; c.height = 440; const g = c.getContext('2d');
    const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    const bg = g.createLinearGradient(0, 0, 720, 440); bg.addColorStop(0, 'rgba(99,102,241,.30)'); bg.addColorStop(1, 'rgba(8,10,30,.82)');
    rr(8, 8, 704, 424, 38); g.fillStyle = bg; g.fill();
    const bd = g.createLinearGradient(0, 0, 720, 440); bd.addColorStop(0, '#818cf8'); bd.addColorStop(1, '#22d3ee'); g.lineWidth = 4; g.strokeStyle = bd; g.stroke();
    g.save(); g.translate(70, 64); g.strokeStyle = hue; g.fillStyle = hue; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
    rr(0, 0, 120, 120, 28); g.globalAlpha = 0.18; g.fill(); g.globalAlpha = 1;
    if (icon === 'code') { g.beginPath(); g.moveTo(42, 34); g.lineTo(20, 60); g.lineTo(42, 86); g.moveTo(78, 34); g.lineTo(100, 60); g.lineTo(78, 86); g.moveTo(66, 28); g.lineTo(54, 92); g.stroke(); }
    if (icon === 'phone') { g.lineWidth = 7; rr(36, 16, 48, 88, 10); g.stroke(); g.beginPath(); g.moveTo(52, 28); g.lineTo(68, 28); g.stroke(); g.beginPath(); g.arc(60, 90, 4, 0, Math.PI * 2); g.fill(); }
    if (icon === 'chart') { g.beginPath(); g.moveTo(18, 92); g.lineTo(46, 62); g.lineTo(66, 76); g.lineTo(100, 34); g.stroke(); g.beginPath(); g.moveTo(80, 32); g.lineTo(102, 30); g.lineTo(100, 52); g.stroke(); }
    g.restore();
    g.fillStyle = '#fff'; g.font = `800 54px ${bodyFamily}`; g.fillText(title, 70, 270);
    g.fillStyle = '#b5bbdd'; g.font = `400 32px ${bodyFamily}`; g.fillText(sub, 70, 325);
    g.fillStyle = hue; g.font = `700 26px ${bodyFamily}`; g.fillText('EXPLORE  →', 70, 392);
    const t = own(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const cardGeo = own(new THREE.PlaneGeometry(3.6, 2.2));
  const cards = CARDS.map((d, i) => {
    const mat = own(new THREE.MeshBasicMaterial({ map: cardTex(d), transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, color: new THREE.Color(0.82, 0.82, 0.86) }));
    const m = new THREE.Mesh(cardGeo, mat);
    m.renderOrder = 5; m.visible = false; m.userData = { ...d, i, hover: 0, s: 0 };
    world.add(m); return m;
  });
  let cardsEnabled = W / H >= 1;
  let orbitR = 9.2;

  await yieldToMain();
  if (opts.signal?.aborted) { renderer.dispose(); throw Object.assign(new Error('aborted'), { quiet: true }); }
  // ---------- post-processing ----------
  let composer = null, bloom = null;
  if (high) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.85, 0.55, 0.82);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }
  let useBloom = !!composer;

  // ---------- sizing ----------
  function resize() {
    W = Math.max(1, container.clientWidth); H = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(W, H); }
    pu.uPix.value = (H * dpr) / 2;
    drawBackground();
    layoutLetters();
    cardsEnabled = W / H >= 1;
    const halfAtCore = TAN * (W / H) * (CAMZ - CORE_Z);
    orbitR = Math.min(9.2, Math.max(4, halfAtCore - 2.2));
    if (reducedMotion && ready) renderFrame(0);
  }

  // ---------- input ----------
  const pointer = { x: 0, y: 0, inside: false, sx: 0, sy: 0, moved: false };
  let hovered = null;
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  on(window, 'pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    pointer.cx = e.clientX; pointer.cy = e.clientY; pointer.moved = true;
  }, { passive: true });
  function readPointer() {
    if (pointer.cx === undefined) return;
    const r = section.getBoundingClientRect();
    pointer.inside = pointer.cx >= r.left && pointer.cx <= r.right && pointer.cy >= r.top && pointer.cy <= r.bottom;
    pointer.x = ((pointer.cx - r.left) / r.width) * 2 - 1;
    pointer.y = -(((pointer.cy - r.top) / r.height) * 2 - 1);
  }
  function pickCard(cx, cy) {
    if (!cardsEnabled) return null;
    const r = canvas.getBoundingClientRect();
    ndc.set(((cx - r.left) / r.width) * 2 - 1, -(((cy - r.top) / r.height) * 2 - 1));
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(cards.filter((c) => c.visible && c.userData.s > 0.5), false)[0];
    return hit ? hit.object : null;
  }
  function setHovered(card) {
    if (card === hovered) return;
    hovered = card;
    canvas.style.cursor = card ? 'pointer' : '';
    if (reducedMotion) renderFrame(0);
  }
  on(canvas, 'click', (e) => {
    const card = pickCard(e.clientX, e.clientY);
    if (card) onNavigate?.(card.userData.href);
  });

  // ---------- intro control ----------
  let t = reducedMotion ? 7 : startAt;
  let speed = 1;
  let revealed = false;
  const skipIntro = () => { if (t < INTRO_END) speed = 5; };
  if (!reducedMotion) {
    for (const ev of ['wheel', 'keydown', 'pointerdown', 'touchstart']) on(window, ev, skipIntro, { passive: true });
    on(window, 'scroll', skipIntro, { passive: true });
  }
  on(canvas, 'webglcontextlost', () => onFallback?.());

  // ---------- frame ----------
  const tmpColor = new THREE.Color();
  const hoverColor = new THREE.Color(1.15, 1.15, 1.2);
  let par = { x: 0, y: 0 };
  function renderFrame(dt) {
    const rm = reducedMotion;
    pu.uTime.value = t;
    pu.uWarp.value = warpDist(Math.min(t, 2.5));
    pu.uM1.value = eInOut(rng(t, 0.5, 1.9));
    pu.uM2.value = eInOut(rng(t, 2.0, 3.1));

    const coreFit = Math.min(1, visW / 12);
    const back = eInOut(rng(t, 4.0, 5.0));
    const cs = eOutBack(rng(t, 2.1, 3.2));
    core.visible = sceneReady;
    core.position.set(0, 0.35 * back, CORE_Z * back);
    core.scale.setScalar(Math.max(0.0001, cs * (1 + 0.12 * back) * coreFit));
    heartMat.color.setRGB(0.43, 0.43, 1).multiplyScalar(2.2 - 1.5 * back);
    heartWire.material.opacity = 0.55 - 0.3 * back;
    ringC.visible = back < 0.5; ticks.scale.setScalar(1 - 0.25 * back);
    if (bloom) { bloom.strength = 0.85 - 0.4 * back; bloom.threshold = 0.82 + 0.1 * back; }
    glass.material.envMapIntensity = 1.6 - (glass.material === metalMat ? 1.15 : 0.9) * back;
    // Dim the neon rings and dial once the core sits behind the text (readability).
    const ringDim = 1 - 0.5 * back;
    for (const r of [ringA, ringB, ringC]) r.material.color.copy(r.userData.base).multiplyScalar(ringDim);
    tickMat.color.copy(tickMat.userData.base).multiplyScalar(1 - 0.4 * back);
    pu.uCore.value.copy(core.position); pu.uCoreS.value = (1 + 0.25 * back) * coreFit;
    glass.rotation.set(t * 0.45, t * 0.62, t * 0.2);
    glass.visible = glassReady;
    if (glassReady) glass.scale.setScalar(glassFrom === -Infinity ? 1 : Math.max(0.0001, eOutBack(rng(t, glassFrom, glassFrom + 1.1))));
    heart.scale.setScalar(1 + Math.sin(t * 3) * 0.06);
    heartWire.rotation.set(-t * 0.3, t * 0.5, 0);
    ringA.rotation.set(t * 0.9, t * 0.35, 0); ringB.rotation.set(-t * 0.5, t * 0.8, 0.4); ringC.rotation.set(1.2 + t * 0.2, -t * 0.4, 0);
    ticks.rotation.z = -t * 0.15;

    // scroll dive
    let dive = 0;
    if (!rm) { const r = section.getBoundingClientRect(); dive = clamp(-r.top / Math.max(1, r.height)); }
    pu.uFade.value = 1 - 0.45 * back + 0.6 * dive;

    // camera: one full 360° orbit, then settle and dive on scroll
    const o = eInOut(rng(t, 2.2, 4.4)) * Math.PI * 2;
    const R = CAMZ + Math.sin(o / 2) * 3 - 8 * dive;
    camera.position.set(Math.sin(o) * R, Math.sin(o) * 2.5, Math.cos(o) * R);
    camera.lookAt(0, 0, 0);

    // pointer → parallax, repel, light
    readPointer();
    const mk = rm ? 0 : sm(rng(t, STEADY_AT, STEADY_AT + 0.8));
    const active = finePointer && pointer.inside;
    const tx = active ? pointer.x : 0, ty = active ? pointer.y : 0;
    const k = 1 - Math.pow(1 - 0.06, Math.max(1, dt * 60));
    par.x = lerp(par.x, tx, k); par.y = lerp(par.y, ty, k);
    if (finePointer) {
      world.rotation.y = par.x * 0.26 * mk;
      world.rotation.x = -par.y * 0.14 * mk;
    } else {
      world.rotation.y = rm ? 0 : Math.sin(t * 0.35) * 0.04 * mk;
      world.rotation.x = 0;
    }
    l1.position.set(-6 + par.x * 6 * mk, 4 + par.y * 4 * mk, 6);
    const dist = camera.position.z - core.position.z;
    pu.uMouse.value.set(par.x * TAN * (W / H) * dist, par.y * TAN * dist + core.position.y);
    pu.uMouseOn.value = active ? mk : 0;
    const mwx = par.x * visW / 2, mwy = par.y * visH / 2;

    // headline
    const sweepOn = !rm && t > INTRO_END;
    const sweepX = sweepMin - fontWorld + (((t - INTRO_END) % 3.2) / 3.2) * (sweepMax - sweepMin + fontWorld * 2);
    for (const L of letters) {
      const u = L.userData;
      const d0 = 4.2 + u.i * 0.045, p = rm ? 1 : eOutExpo(rng(t, d0, d0 + 1.2));
      // ripple near the cursor
      const dx = u.hx - mwx, dy = u.hy - mwy, rad = 1.5 * (u.fw / 1.54);
      const near = active ? Math.exp(-(dx * dx + dy * dy) / (rad * rad)) * mk : 0;
      const kk = Math.min(1, 0.12 * Math.max(1, dt * 60));
      u.rz = lerp(u.rz, -0.6 * near, kk); u.ry = lerp(u.ry, -dx * 0.25 * near, kk); u.rx = lerp(u.rx, dy * 0.25 * near, kk);
      L.position.set(
        u.hx + u.r1 * 14 * (1 - p) + u.hx * 0.8 * dive,
        u.hy + u.r2 * 8 * (1 - p) + u.hy * 0.5 * dive,
        -30 * (1 - p) + u.rz + 3 * dive,
      );
      L.rotation.set(
        u.r2 * 3 * (1 - p) + u.rx,
        u.r1 * 4 * (1 - p) + (rm ? 0 : Math.sin(t * 0.8 + u.i * 0.4) * 0.05 * p) + u.ry,
        u.r3 * 2 * (1 - p),
      );
      const glow = sweepOn && u.stroke ? Math.exp(-Math.pow(u.hx - sweepX, 2) / (0.9 * (u.fw / 1.54) ** 2)) : 0;
      const alpha = p * clamp(1 - dive * 1.3);
      for (const ly of u.layers) {
        ly.m.material.opacity = alpha;
        if (ly.front) ly.m.material.color.copy(ly.base).lerp(sweepColor, glow * 0.8).multiplyScalar(1 + glow * 2.2);
      }
      L.visible = sceneReady && alpha > 0.001;
    }

    // cards
    const anyHover = !!hovered;
    for (const m of cards) {
      const u = m.userData;
      const kIn = rm ? 1 : eOutBack(rng(t, STEADY_AT + u.i * 0.18, STEADY_AT + 0.9 + u.i * 0.18));
      if (!rm) u.phase = (u.phase ?? 0) + dt * 0.55 * (anyHover ? 0.15 : 1);
      // Reduced motion: fixed, spread-out positions (left, right, behind the core).
      const a = rm ? [-1.75, 1.75, Math.PI][u.i] : (u.phase ?? 0) + (u.i * Math.PI * 2) / 3 + 0.4;
      u.hover = lerp(u.hover, hovered === m ? 1 : 0, rm ? 1 : Math.min(1, 0.15 * Math.max(1, dt * 60)));
      m.position.set(core.position.x + Math.sin(a) * orbitR, core.position.y - 0.4 + Math.sin(a * 2) * 0.5, core.position.z + Math.cos(a) * 4.6);
      m.lookAt(camera.position);
      u.s = Math.max(0.0001, kIn);
      m.scale.setScalar(u.s * (orbitR / 9.2) * (1 + 0.12 * u.hover));
      tmpColor.setRGB(0.82, 0.82, 0.86).lerp(hoverColor, u.hover);
      m.material.color.copy(tmpColor);
      m.material.opacity = clamp(1 - dive * 1.5);
      m.visible = sceneReady && cardsEnabled && kIn > 0.001 && m.material.opacity > 0.01;
    }
    if (finePointer && pointer.inside && t > STEADY_AT) setHovered(pickCard(pointer.cx, pointer.cy));
    else if (hovered) setHovered(null);

    if (useBloom) composer.render(); else renderer.render(scene, camera);
  }

  // ---------- loop with pause, adaptive quality ----------
  let raf = 0, last = 0, visible = true, running = false;
  let frames = 0, acc = 0, level = 0;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    const frameMs = last ? now - last : 0;
    const dt = Math.min(0.05, last ? frameMs / 1000 : 0.016);
    last = now;
    t += dt * speed;
    if (t >= INTRO_END) speed = 1;
    try {
      renderFrame(dt);
    } catch (err) {
      console.warn('[hero3d]', err);
      onFallback?.();
      return;
    }
    if (!revealed && t >= REVEAL_AT) { revealed = true; onReveal?.(); }
    // Adaptive quality: from 1.2 s in, if 45 frames average over 22 ms, step down:
    // bloom off → metal core → DPR 1 → half the particles.
    if (t > 1.2 && level < 4 && frameMs > 0) {
      acc += frameMs; frames++;
      if (frames >= 45) {
        if (acc / frames > 22) stepDown();
        frames = 0; acc = 0;
      }
    }
  }
  function stepDown() {
    level++;
    if (level === 1 && useBloom) { useBloom = false; return; }
    if (level <= 2 && glass.material !== metalMat) { glass.material = metalMat; return; }
    if (level <= 3 && dpr > 1) { dpr = 1; resize(); return; }
    pg.setDrawRange(0, Math.floor(N / 2));
    level = 4;
  }
  function start() { if (running || reducedMotion || !ready) return; running = true; last = 0; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  const sync = () => (visible && !document.hidden ? start() : stop());

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
  io.observe(section);
  on(document, 'visibilitychange', sync);
  let resizeTimer = 0;
  const ro = new ResizeObserver(() => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 80); });
  ro.observe(section);

  // Compile every shader in the background (KHR_parallel_shader_compile) before
  // the first frame, so the page never freezes while the GPU compiles. Programs
  // depend on the render target, so compile for the target each pass draws into.
  // Like renderer.compileAsync, but robust: three's version throws inside its
  // polling timer (and never resolves) if a material's program is swapped while
  // compiling, e.g. when the environment map arrives. Also capped at 8 s.
  function compileSafe(object, cam, targetScene) {
    const materials = renderer.compile(object, cam, targetScene);
    const parallel = renderer.extensions.get('KHR_parallel_shader_compile') !== null;
    const started = performance.now();
    return new Promise((resolve) => {
      const check = () => {
        try {
          for (const m of materials) {
            const program = renderer.properties.get(m).currentProgram;
            if (!program || program.isReady()) materials.delete(m);
          }
        } catch {
          materials.clear();
        }
        if (materials.size === 0 || disposed || performance.now() - started > 8000) resolve();
        else setTimeout(check, 10);
      };
      if (parallel) check(); else setTimeout(check, 10);
    });
  }

  // Shaders are compiled in the background (KHR_parallel_shader_compile) so the
  // page never freezes. Programs depend on the render target, so each one is
  // compiled for the target it draws into.
  //
  // Step 1: only what the first seconds need (particles, background, post passes),
  // then the intro starts.
  async function precompile() {
    if (composer) renderer.setRenderTarget(composer.readBuffer);
    await compileSafe(pts, camera, scene);
    renderer.setRenderTarget(null);
    if (!composer) return;
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quad = new THREE.PlaneGeometry(2, 2);
    for (const pass of composer.passes) {
      const mats = Object.values(pass).flatMap((v) => (Array.isArray(v) ? v : [v])).filter((v) => v?.isMaterial);
      if (!mats.length) continue;
      const tmp = new THREE.Scene();
      mats.forEach((m) => tmp.add(new THREE.Mesh(quad, m)));
      renderer.setRenderTarget(pass.renderToScreen ? null : composer.readBuffer);
      await compileSafe(tmp, cam);
    }
    renderer.setRenderTarget(null);
    quad.dispose();
  }

  // Step 2 (during the warp): the core, letters and cards. compile() runs
  // synchronously and only visits visible objects, so show them just for that call.
  let sceneReady = false;
  async function prepareScene() {
    const shown = [core, ...letters, ...cards];
    const before = shown.map((o) => o.visible);
    shown.forEach((o) => { o.visible = true; });
    glass.visible = false;
    if (composer) renderer.setRenderTarget(composer.readBuffer);
    const done = compileSafe(scene, camera);
    renderer.setRenderTarget(null);
    shown.forEach((o, i) => { o.visible = before[i]; });
    await done;
    if (disposed) return;
    sceneReady = true;
    if (reducedMotion) renderFrame(0);
  }

  // Step 3 (runs while the intro plays): the environment map and the glass.
  // PMREM's filter shaders are slow to compile on some GPUs (ANGLE/D3D), so the
  // glass scales in once it is ready instead of delaying the whole intro.
  let glassReady = false, glassFrom = -Infinity;
  async function prepareGlass() {
    const room = new RoomEnvironment();
    const warmRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
    renderer.setRenderTarget(warmRT);
    await compileSafe(room, new THREE.PerspectiveCamera(90, 1, 0.1, 100));
    // PMREM creates its blur/GGX filters lazily, so compileAsync can't see them.
    // Warm them explicitly (guarded: private API of three 0.181).
    if (typeof pmrem._setSize === 'function' && typeof pmrem._allocateTargets === 'function') {
      pmrem._setSize(256);
      pmrem._allocateTargets().dispose();
      const filters = [pmrem._ggxMaterial, pmrem._blurMaterial].filter((m) => m?.isMaterial);
      if (filters.length) {
        const tmp = new THREE.Scene();
        const g = new THREE.BufferGeometry();
        filters.forEach((m) => tmp.add(new THREE.Mesh(g, m)));
        renderer.setRenderTarget(warmRT);
        await compileSafe(tmp, new THREE.OrthographicCamera());
        g.dispose();
      }
    }
    renderer.setRenderTarget(null);
    warmRT.dispose();
    if (disposed) { room.dispose?.(); return; }
    envRT = pmrem.fromScene(room, 0.04);
    room.dispose?.();
    scene.environment = envRT.texture;
    glass.visible = true;
    if (composer) renderer.setRenderTarget(composer.readBuffer);
    await compileSafe(glass, camera, scene);
    renderer.setRenderTarget(null);
    if (disposed) return;
    if (composer) {
      // Warm the variants the adaptive downgrade switches to (bloom off draws
      // straight to the screen; then the metal core), so stepping down never stalls.
      // They finish in the background; the glass shows as soon as it is ready.
      const probe = new THREE.Mesh(glass.geometry, metalMat);
      queueMicrotask(async () => {
        try {
          await compileSafe(scene, camera);
          await compileSafe(probe, camera, scene);
        } catch { /* not critical */ }
      });
    }
    glassReady = true;
    // Ready before its cue (2.1 s): it scales in with the core as designed.
    // Ready later: it scales in from now.
    glassFrom = t < 2.1 ? -Infinity : t;
    if (reducedMotion && ready) renderFrame(0);
  }

  let ready = false;
  resize();
  // Fonts can change line boxes; re-measure once they are ready.
  document.fonts?.ready.then(() => { if (!disposed) resize(); });
  precompile()
    .catch(() => {})
    .then(() => {
      if (disposed) return;
      ready = true;
      canvas.style.opacity = '1';
      opts.onReady?.();
      if (reducedMotion) { renderFrame(0); revealed = true; onReveal?.(); } else sync();
      prepareScene().then(prepareGlass).catch(() => {});
    });

  function dispose() {
    if (disposed) return;
    disposed = true;
    stop();
    clearTimeout(resizeTimer);
    io.disconnect(); ro.disconnect();
    cleanups.forEach((fn) => fn());
    if (hovered) { canvas.classList.remove('magnetic'); hovered = null; }
    owned.forEach((o) => o.dispose?.());
    bgTex?.dispose();
    envRT?.dispose(); pmrem.dispose();
    if (composer) { composer.passes.forEach((p) => p.dispose?.()); composer.dispose(); }
    renderer.dispose();
    canvas.remove();
  }

  return { skipIntro, resize, dispose };
}
