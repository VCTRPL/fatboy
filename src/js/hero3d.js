// Cena 3D do hero: hambúrguer real (glTF, PBR) com iluminação de brasa, flutuação,
// reação ao mouse e animação sincronizada com o scroll.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Box3, Vector3, Color, DirectionalLight, PointLight,
  HemisphereLight, PMREMGenerator, ACESFilmicToneMapping, SRGBColorSpace, Mesh, PlaneGeometry,
  MeshBasicMaterial, CanvasTexture, MeshPhysicalMaterial, MathUtils,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(0,0,0,0.85)');
  grd.addColorStop(0.45, 'rgba(0,0,0,0.45)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(255,110,40,0.55)');
  grd.addColorStop(0.4, 'rgba(200,20,0,0.22)');
  grd.addColorStop(1, 'rgba(120,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export async function createHero3D(container, { mobile = false, reduced = false, onProgress } = {}) {
  const renderer = new WebGLRenderer({ antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.28;
  pmrem.dispose();

  const camera = new PerspectiveCamera(26, 1, 0.05, 50);
  camera.position.set(0, 0.32, 5.2);

  // ---------- Luzes: key quente, rim vermelho de brasa, preenchimento frio sutil ----------
  const key = new DirectionalLight(0xffcf9a, 2.3);
  key.position.set(2.2, 3, 3.2);
  const rim = new DirectionalLight(0xff3a12, 5.5);
  rim.position.set(-2.6, 1.4, -2.4);
  const rim2 = new DirectionalLight(0xff7a2a, 2.4);
  rim2.position.set(2.8, 0.2, -2.2);
  const ember = new PointLight(0xff4a14, 2.6, 4, 1.6);
  ember.position.set(0, -1.1, 0.6);
  const hemi = new HemisphereLight(0xffe6cc, 0x120302, 0.12);
  scene.add(key, rim, rim2, ember, hemi);

  // brilho de brasa atrás do burger
  const glow = new Mesh(new PlaneGeometry(4.6, 4.6), new MeshBasicMaterial({ map: glowTexture(), transparent: true, depthWrite: false }));
  glow.position.set(0, -0.05, -1.6);
  scene.add(glow);

  // ---------- Modelo ----------
  const root = new Group(); // posição/escala controlada por scroll
  const spin = new Group(); // rotação contínua + mouse
  const float = new Group(); // flutuação
  root.add(float);
  float.add(spin);
  scene.add(root);

  const shadow = new Mesh(new PlaneGeometry(1.9, 1.9), new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.75 }));
  shadow.rotation.x = -Math.PI / 2;
  root.add(shadow);

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const url = mobile ? '/models/burger-mobile.glb' : '/models/burger.glb';
  const gltf = await new Promise((resolve, reject) =>
    loader.load(url, resolve, (e) => e.total && onProgress?.(e.loaded / e.total), reject),
  );
  const model = gltf.scene;

  // Material físico: leve verniz no pão (brilho natural do brioche) e tom mais quente.
  model.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material;
    const phys = new MeshPhysicalMaterial({
      map: m.map, normalMap: m.normalMap, roughnessMap: m.roughnessMap, metalnessMap: m.metalnessMap, aoMap: m.aoMap,
      roughness: 0.82, metalness: 0, aoMapIntensity: 1,
      clearcoat: 0.22, clearcoatRoughness: 0.38,
      sheen: 0.18, sheenRoughness: 0.7, sheenColor: new Color(0xffb070),
      color: new Color(0.98, 0.88, 0.78),
    });
    if (m.normalScale) phys.normalScale.copy(m.normalScale).multiplyScalar(1.25);
    o.material = phys;
    m.dispose();
  });

  // normaliza: altura = 1, centrado
  const box = new Box3().setFromObject(model);
  const size = box.getSize(new Vector3());
  const center = box.getCenter(new Vector3());
  const s = 1 / size.y;
  model.scale.setScalar(s);
  model.position.copy(center).multiplyScalar(-s);
  spin.add(model);
  const halfH = 0.5;
  shadow.position.y = -halfH - 0.02;
  const halfW = (size.x * s) / 2;

  // ---------- Estado ----------
  const state = {
    intro: reduced ? 1 : 0, // 0..1 animação de entrada
    scroll: 0, // 0..1 progresso do hero
    mx: 0, my: 0, tmx: 0, tmy: 0,
    visible: true,
    running: false,
    width: 1, height: 1,
    t: 0,
  };

  function layout() {
    const r = container.getBoundingClientRect();
    state.width = Math.max(1, r.width);
    state.height = Math.max(1, r.height);
    renderer.setSize(state.width, state.height, false);
    camera.aspect = state.width / state.height;
    // distância para o burger ocupar ~44% da altura (desktop) / ~62% da largura (mobile)
    const vFov = MathUtils.degToRad(camera.fov);
    const targetH = state.width < 768 ? 0.3 : 0.36;
    const distH = (1 / targetH) / 2 / Math.tan(vFov / 2);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    const distW = ((halfW * 2) / (state.height > state.width * 1.2 ? 0.56 : 0.66)) / 2 / Math.tan(hFov / 2);
    state.baseDist = Math.max(distH, distW);
    camera.updateProjectionMatrix();
    render();
  }

  // ---------- Interação ----------
  const onMove = (e) => {
    state.tmx = (e.clientX / innerWidth) * 2 - 1;
    state.tmy = (e.clientY / innerHeight) * 2 - 1;
  };
  if (!mobile) addEventListener('pointermove', onMove, { passive: true });

  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const easeOutBack = (t) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

  let last = performance.now();
  let introStart = null;

  function render() {
    const t = state.t;
    const p = state.scroll;
    const intro = state.intro;
    const ie = easeOutBack(Math.min(1, intro));

    // mouse suavizado
    state.mx += (state.tmx - state.mx) * 0.05;
    state.my += (state.tmy - state.my) * 0.05;

    // entrada: desce girando e cresce
    const introY = (1 - ease(Math.min(1, intro))) * 1.6;
    const introRot = (1 - ease(Math.min(1, intro))) * -Math.PI * 1.5;

    // flutuação
    const fl = reduced ? 0 : Math.sin(t * 1.15) * 0.045;
    float.position.y = fl + introY;
    float.rotation.z = reduced ? 0 : Math.sin(t * 0.7) * 0.025 - state.mx * 0.08;
    float.rotation.x = reduced ? 0.12 : 0.12 + Math.sin(t * 0.9) * 0.02 + state.my * 0.16;

    // rotação contínua + scroll
    spin.rotation.y = (reduced ? -0.5 : t * 0.32) + introRot + p * Math.PI * 1.6 + state.mx * 0.35;

    // composição durante o scroll: desloca para a direita e afasta levemente
    const desk = state.width >= 900;
    root.position.x = desk ? MathUtils.lerp(0, 0.95, ease(p)) : 0;
    const tall = state.height > state.width * 1.2;
    root.position.y = MathUtils.lerp(desk ? -0.02 : tall ? 0.98 : 0.08, desk ? 0.05 : tall ? 1.2 : 0.55, ease(p));
    const sc = Math.max(0.001, ie) * MathUtils.lerp(1, desk ? 0.82 : 0.7, ease(p));
    root.scale.setScalar(sc);

    // sombra reage à altura
    shadow.material.opacity = 0.7 - fl * 2 - introY * 0.4;
    shadow.scale.setScalar(1 - fl * 1.2);

    // câmera
    camera.position.z = state.baseDist * (1 + p * 0.06);
    camera.position.x = state.mx * 0.12;
    camera.position.y = 0.32 - state.my * 0.08;
    camera.lookAt(root.position.x * 0.35, tall ? 0 : root.position.y * 0.6, 0);

    // luz dinâmica: key segue o mouse, brasa tremula
    key.position.x = 2.2 + state.mx * 1.6;
    key.position.y = 3 - state.my * 1.2;
    const flick = reduced ? 1 : 0.85 + Math.sin(t * 7.3) * 0.08 + Math.sin(t * 13.1 + 1.3) * 0.05 + Math.sin(t * 2.1) * 0.04;
    rim.intensity = 5.5 * flick;
    ember.intensity = 2.6 * flick;
    glow.material.opacity = 0.85 * flick * Math.min(1, intro) * (1 - p * 0.6);
    glow.position.x = root.position.x * 0.8;
    glow.position.y = root.position.y;

    renderer.render(scene, camera);
  }

  function loop(now) {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    state.t += dt;
    if (introStart !== null && state.intro < 1) state.intro = Math.min(1, (now - introStart) / 1900);
    render();
    requestAnimationFrame(loop);
  }

  function start() {
    if (state.running || reduced) return;
    state.running = true;
    last = performance.now();
    requestAnimationFrame(loop);
  }
  function stop() { state.running = false; }

  const io = new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; state.visible && !document.hidden ? start() : stop(); });
  io.observe(container);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : state.visible && start()));
  new ResizeObserver(layout).observe(container);
  layout();

  return {
    playIntro() {
      if (reduced) { state.intro = 1; render(); return; }
      introStart = performance.now();
      start();
    },
    setScroll(p) {
      state.scroll = p;
      if (!state.running) render();
    },
    render,
    dispose() {
      stop();
      io.disconnect();
      removeEventListener('pointermove', onMove);
      renderer.dispose();
    },
  };
}
