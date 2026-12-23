import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { Lang } from "@/lib/i18n";
import { drawScreen, drawScreenshot } from "./app-screens";

const COUNT = 4;
const W = 1.5;
const H = 3.14;
const RADIUS = 0.25;
const DEPTH = 0.1;
const BEVEL = 0.035;

const lerp = THREE.MathUtils.lerp;
const smooth = (v: number) => THREE.MathUtils.smoothstep(v, 0, 1);

// The turntable follows the scroll the whole way: it slows a little as an app
// faces the front but never stops, so there is no jump from one to the next.
export const glide = (v: number) => v - (Math.sin(v * Math.PI * 2) / (Math.PI * 2)) * 0.4;

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const [x, y] = [-w / 2, -h / 2];
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

export interface AppsScene {
  /** 0 = hero, 1–4 = that app facing the viewer */
  setStep: (step: number) => void;
  setPointer: (x: number, y: number) => void;
  setLang: (lang: Lang) => void;
  setActive: (active: boolean) => void;
  dispose: () => void;
}

// Four phones on a turntable. The scroll position turns it; at the top of the page it spins slowly.
// Throws if WebGL is unavailable, so the caller can show pictures instead.
export function createAppsScene(canvas: HTMLCanvasElement, opts: { lang: Lang; still: boolean; screenshots?: (string | undefined)[] }): AppsScene {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.55;

  const key = new THREE.DirectionalLight("#ffe2c4", 2.6);
  key.position.set(3, 4, 5);
  const rim = new THREE.DirectionalLight("#c98b5a", 3.2);
  rim.position.set(-5, 1.5, -3);
  scene.add(key, rim);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.z = 9.5;

  const turntable = new THREE.Group();
  const rig = new THREE.Group();
  rig.add(turntable);
  scene.add(rig);

  const bodyGeo = new THREE.ExtrudeGeometry(roundedRect(W, H, RADIUS), {
    depth: DEPTH, bevelEnabled: true, bevelSize: BEVEL, bevelThickness: BEVEL, bevelSegments: 5, curveSegments: 20,
  });
  bodyGeo.translate(0, 0, -DEPTH / 2);
  const bodyMat = new THREE.MeshStandardMaterial({ color: "#6b432b", metalness: 0.85, roughness: 0.34 });

  const [sw, sh] = [W - 0.05, H - 0.05];
  const screenGeo = new THREE.ShapeGeometry(roundedRect(sw, sh, RADIUS - 0.025), 20);
  const pos = screenGeo.attributes.position;
  const uv = screenGeo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / sw + 0.5, pos.getY(i) / sh + 0.5);

  const phones = Array.from({ length: COUNT }, () => {
    const texture = new THREE.CanvasTexture(document.createElement("canvas"));
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const screenMat = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
    const phone = new THREE.Group();
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.z = DEPTH / 2 + BEVEL + 0.002;
    phone.add(new THREE.Mesh(bodyGeo, bodyMat), screen);
    turntable.add(phone);
    return { phone, texture, screenMat };
  });

  let lang = opts.lang;
  let disposed = false;
  // Real screenshots replace the drawn screens as they load
  const shots: (HTMLImageElement | undefined)[] = [];
  opts.screenshots?.forEach((src, i) => {
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      if (disposed) return;
      shots[i] = img;
      paint();
    };
    img.src = src;
  });
  const paint = () => {
    phones.forEach(({ texture }, i) => {
      const shot = shots[i];
      if (shot) {
        // The canvas changes size, so the old texture has to go first
        texture.dispose();
        drawScreenshot(texture.image as HTMLCanvasElement, shot);
      } else drawScreen(texture.image as HTMLCanvasElement, i, lang);
      texture.needsUpdate = true;
    });
    if (!running) frame();
  };

  let target = 0;
  let step = 0;
  let idle = -0.5;
  let entrance = opts.still ? 1 : 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0;
  let running = false;
  let last = 0;
  let speed = 0;
  let clock = 0;

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (!running) frame();
  };

  function frame(now = performance.now()) {
    if (disposed) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const ease = opts.still ? 1 : 1 - Math.exp(-dt * 7);
    const before = step;
    step = lerp(step, target, ease);
    // Scroll speed, smoothed; the phones lean into it
    if (!opts.still && dt > 0) speed = lerp(speed, THREE.MathUtils.clamp((step - before) / dt, -3, 3), 1 - Math.exp(-dt * 5));
    clock += opts.still ? 0 : dt;
    if (Math.abs(step - target) < 0.0005) step = target;
    pointer.x = lerp(pointer.x, pointer.tx, ease * 0.5);
    pointer.y = lerp(pointer.y, pointer.ty, ease * 0.5);
    entrance = Math.min(1, entrance + dt / 1.4);

    const intoApps = smooth(step);
    if (!opts.still && intoApps < 0.02) idle += dt * 0.22;
    // Shortest way round from wherever the idle spin stopped to the first app
    const spin = Math.atan2(Math.sin(idle), Math.cos(idle)) * (1 - intoApps);
    const turn = glide(Math.max(0, step - 1));

    const portrait = camera.aspect < 0.9;
    const radius = lerp(1.35, 2.5, intoApps);
    phones.forEach(({ phone, screenMat }, i) => {
      const a = ((i - turn) / COUNT) * Math.PI * 2 + spin;
      // Each phone floats on its own beat
      const float = Math.sin(clock * 0.9 + i * 1.7);
      phone.position.set(Math.sin(a) * radius, float * 0.045, Math.cos(a) * radius - radius * intoApps);
      phone.rotation.set(Math.sin(clock * 0.7 + i) * 0.025, a + Math.sin(clock * 0.55 + i * 2.1) * 0.05 * (opts.still ? 0 : 1) - speed * 0.09, 0);
      // Screens dim as they turn away
      const facing = Math.max(0, Math.cos(a));
      screenMat.color.setScalar(lerp(0.25, 1, facing));
    });

    const rise = 1 - Math.pow(1 - entrance, 4);
    if (portrait) {
      rig.position.set(0, lerp(-0.7, 0.92, intoApps) - (1 - rise) * 3.5, 0);
      rig.scale.setScalar(lerp(0.5, 0.58, intoApps));
    } else {
      rig.position.set(lerp(1.35, 1.9, intoApps), lerp(0.4, -0.18, intoApps) - (1 - rise) * 4, 0);
      rig.scale.setScalar(lerp(0.84, 1.05, intoApps));
    }
    rig.rotation.x = lerp(0.16, 0.03, intoApps) + pointer.y * 0.06;
    rig.rotation.y = lerp(0, -0.24, portrait ? 0 : intoApps) + pointer.x * 0.12;
    rig.rotation.z = lerp(-0.09, 0, intoApps) - speed * 0.035;
    renderer.render(scene, camera);
  }

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    frame(now);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  paint();
  // Text on the screens needs the web fonts; repaint once they are in
  document.fonts?.ready.then(() => !disposed && paint());
  resize();

  return {
    setStep: (s) => {
      target = s;
      if (opts.still && !disposed) frame();
    },
    setPointer: (x, y) => {
      if (opts.still) return;
      pointer.tx = x;
      pointer.ty = y;
    },
    setLang: (next) => {
      if (next === lang) return;
      lang = next;
      paint();
    },
    setActive: (active) => {
      if (opts.still || active === running || disposed) return;
      running = active;
      cancelAnimationFrame(raf);
      if (active) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      phones.forEach(({ texture, screenMat }) => {
        texture.dispose();
        screenMat.dispose();
      });
      bodyGeo.dispose();
      screenGeo.dispose();
      bodyMat.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
