import { stage, lite } from '../motion.jsx'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

// Ashima 3D simplex noise (MIT)
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

const VERT = /* glsl */ `
uniform float uTime, uAmp, uFreq;
varying vec3 vN; varying vec3 vView; varying float vD;
${NOISE}
void main(){
  float d = snoise(normal*uFreq + uTime*.32)*uAmp + snoise(normal*uFreq*2.7 - uTime*.55)*uAmp*.35;
  vec3 p = position + normal*d;
  vD = d / max(uAmp, .001);
  vec4 mv = modelViewMatrix*vec4(p,1.);
  vN = normalize(normalMatrix*normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix*mv;
}`

const FRAG = /* glsl */ `
uniform float uGlow;
varying vec3 vN; varying vec3 vView; varying float vD;
void main(){
  float f = pow(1. - max(dot(vN, vView), 0.), 3.);
  float t = smoothstep(-.8, 1.2, vD);
  vec3 deep = vec3(.012,.0,.002), red = vec3(.42,.012,.025), hot = vec3(1.,.32,.24);
  vec3 c = mix(deep, red, t*t);
  c += hot * pow(t, 7.) * 1.4;      // thin hot veins on the ridges
  c += vec3(.9,.05,.08) * f * 1.1;  // crimson rim
  gl_FragColor = vec4(c * uGlow, 1.);
}`

// Scene keyframes, keyed by each section's data-scene name. x/y in world units.
export const KEYS = {
  // dead centre: the intro's red i-dot grows into the nucleus exactly here
  intro: { x: 0, y: 0, s: 1.0, amp: 0.3, freq: 1.5, glow: 1.0, spin: 0.35 },
  // The nucleus holds still behind the motto; after it the page switches to the pixel pond (orb hidden)
  motto: { x: -2.0, y: 0, s: 1.05, amp: 0.55, freq: 2.2, glow: 1.0, spin: 0.6 },
  about: { x: -2.0, y: 0, s: 1.05, amp: 0.55, freq: 2.2, glow: 1.0, spin: 0.6 },
  works: { x: -2.0, y: 0, s: 1.05, amp: 0.55, freq: 2.2, glow: 1.0, spin: 0.6 },
  practice: { x: -2.0, y: 0, s: 1.05, amp: 0.55, freq: 2.2, glow: 1.0, spin: 0.6 },
  taste: { x: -2.0, y: 0, s: 1.05, amp: 0.55, freq: 2.2, glow: 1.0, spin: 0.6 },
  notes: { x: 0, y: 0, s: 0.6, amp: 0.3, freq: 1.6, glow: 0.8, spin: 0.4 },
  contact: { x: 2.5, y: -0.2, s: 1.15, amp: 0.42, freq: 1.8, glow: 1.1, spin: 0.5 },
}

function dotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  r.addColorStop(0, 'rgba(255,255,255,1)')
  r.addColorStop(0.3, 'rgba(255,140,120,.6)')
  r.addColorStop(1, 'rgba(255,0,0,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

// Creates the red energy scene on a canvas. getState() returns the current target keyframe.
export function createEnergy(canvas, getState, { still = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1 : 1.6))
  renderer.toneMapping = THREE.ACESFilmicToneMapping // rolls off highlights so the core never blows out
  renderer.toneMappingExposure = 0.85
  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#0b0707')
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
  camera.position.z = 7

  const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.1 }, uFreq: { value: 1.2 }, uGlow: { value: 1 } }
  const orb = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.4, lite ? 24 : 48),
    new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms }),
  )
  const group = new THREE.Group()
  group.add(orb)

  // A thin outer shell of lines that breathes with the orb
  const shell = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.05, 2)),
    new THREE.LineBasicMaterial({ color: '#e1252f', transparent: true, opacity: 0.16 }),
  )
  group.add(shell)

  // Sparks: a drifting cloud around the orb
  const N = lite ? 600 : 1400
  const pos = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    const r = 2.1 + Math.random() ** 2 * 4.5
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(2 * Math.random() - 1)
    pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.55, r * Math.sin(ph) * Math.sin(th)], i * 3)
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const sparks = new THREE.Points(pGeo, new THREE.PointsMaterial({
    size: 0.05, map: dotTexture(), transparent: true, opacity: 0.65, depthWrite: false,
    blending: THREE.AdditiveBlending, color: '#ff6a5c',
  }))
  group.add(sparks)
  scene.add(group)

  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene, camera))
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.6, 0.45, 0.3)
  composer.addPass(bloom)
  composer.addPass(new OutputPass())

  const resize = () => {
    const w = innerWidth, h = innerHeight
    renderer.setSize(w, h, false)
    composer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  addEventListener('resize', resize)

  const mouse = { x: 0, y: 0 }
  const onMove = (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5 }
  addEventListener('pointermove', onMove)

  const cur = { ...KEYS.intro }
  const clock = new THREE.Clock()
  let raf = 0
  const frame = () => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(clock.getDelta(), 0.05)
    const d = document.documentElement.dataset
    if (d.theme === 'light' || d.bg === 'pond') return // canvas hidden (Framed mode or pond): skip the GPU work
    const k = getState()
    // frame-rate independent smoothing; none during the opening, where the nucleus must track the i-dot exactly
    const ease = still || stage.introOn ? 1 : 1 - Math.pow(0.002, dt)
    for (const key in cur) cur[key] += (k[key] - cur[key]) * ease
    const narrow = innerWidth < 760
    group.position.set(cur.x * (narrow ? 0.25 : 1), cur.y, 0)
    group.scale.setScalar(cur.s * (narrow ? 0.62 : 1))
    if (!still) {
      uniforms.uTime.value += dt
      orb.rotation.y += dt * cur.spin * 0.5
      shell.rotation.y -= dt * 0.08
      shell.rotation.x += dt * 0.03
      sparks.rotation.y += dt * 0.04 * (1 + cur.spin)
    }
    group.rotation.x += (mouse.y * 0.4 - group.rotation.x) * 0.05
    group.rotation.z += (-mouse.x * 0.25 - group.rotation.z) * 0.05
    uniforms.uAmp.value = cur.amp
    uniforms.uFreq.value = cur.freq
    uniforms.uGlow.value = cur.glow
    shell.material.opacity = 0.08 + cur.amp * 0.25
    // sparks orbit far out: while the nucleus is still small they would bunch into a haze, so they arrive last
    sparks.material.opacity = 0.65 * (stage.introOn ? Math.min(1, Math.max(0, (stage.intro - 0.7) / 0.3)) : 1)
    bloom.strength = 0.25 + cur.glow * 0.45
    composer.render()
  }
  frame()

  return () => {
    cancelAnimationFrame(raf)
    removeEventListener('resize', resize)
    removeEventListener('pointermove', onMove)
    renderer.dispose()
  }
}
