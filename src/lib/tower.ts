import {
  BoxGeometry,
  Color,
  DirectionalLight,
  EdgesGeometry,
  Group,
  HemisphereLight,
  LineDashedMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// 첫 화면의 블록 탑. three.js가 크기 때문에 BlockTower가 화면이 뜬 뒤에 따로 불러온다.

const WIDTH = 2.3;
const HEIGHT = 0.92;
const TWIST = 0.2; // 한 층마다 조금씩 돌려 쌓는다
const GRAVITY = 42;

type Piece = { mesh: Mesh; y: number; v: number; floor: number; wait: number; leaving: boolean };

export type Tower = {
  /** count가 0이면 점선 상자(빈칸)만 보인다 */
  set: (count: number, color: string, line: string) => void;
  dispose: () => void;
};

export function createTower(canvas: HTMLCanvasElement, calm: boolean): Tower {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 200);
  const sun = new DirectionalLight(0xffffff, 2.6);
  sun.position.set(-7, 14, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
  scene.add(sun, new HemisphereLight(0xffffff, 0xcfc6a8, 1.7));

  const floor = new Mesh(new PlaneGeometry(80, 80), new ShadowMaterial({ opacity: 0.2 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const stack = new Group();
  stack.rotation.y = -0.6;
  scene.add(stack);

  const geometry = new RoundedBoxGeometry(WIDTH, HEIGHT, WIDTH, 5, 0.16);
  const material = new MeshStandardMaterial({ roughness: 0.5 });
  const tint = new Color();

  // 입체로 된 빈칸
  const outline = new LineSegments(
    new EdgesGeometry(new BoxGeometry(WIDTH, HEIGHT, WIDTH)),
    new LineDashedMaterial({ dashSize: 0.16, gapSize: 0.11 }),
  );
  outline.computeLineDistances();
  outline.position.y = HEIGHT / 2 + 0.01;
  stack.add(outline);

  const pieces: Piece[] = [];
  const look = { y: 1, d: 12 };
  const goal = { y: 1, d: 12 };
  const lean = { x: 0, y: 0, tx: 0, ty: 0 };
  let started = false;
  let frame = 0;
  let last = 0;

  function aim() {
    const count = pieces.filter((p) => !p.leaving).length;
    const tall = Math.max(count, 1) * HEIGHT;
    const half = Math.tan((camera.fov * Math.PI) / 360);
    goal.y = tall / 2;
    goal.d = Math.max((tall + 3.2) / (2 * half), 5.2 / (2 * half * camera.aspect), 11);
    if (calm || !started) Object.assign(look, goal);
  }

  function draw(now: number) {
    const dt = Math.min((now - last) / 1000 || 0.016, 0.034);
    last = now;
    let moving = false;

    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      if (p.leaving) {
        const s = p.mesh.scale.x - dt * 6;
        if (s <= 0.02 || calm) {
          stack.remove(p.mesh);
          pieces.splice(i, 1);
        } else {
          p.mesh.scale.setScalar(s);
          p.mesh.position.y += dt * 5;
        }
        moving = true;
        continue;
      }
      if (p.y === p.floor && p.v === 0) continue;
      moving = true;
      if ((p.wait -= dt) > 0) continue;
      p.mesh.visible = true;
      p.v -= GRAVITY * dt;
      p.y += p.v * dt;
      if (p.y <= p.floor) {
        p.y = p.floor;
        p.v = p.v < -5 ? -p.v * 0.2 : 0;
      }
      p.mesh.position.y = p.y;
    }

    const k = 1 - Math.exp(-dt * 6);
    look.y += (goal.y - look.y) * k;
    look.d += (goal.d - look.d) * k;
    lean.x += (lean.tx - lean.x) * k;
    lean.y += (lean.ty - lean.y) * k;
    material.color.lerp(tint, k * 1.6);
    stack.rotation.y = -0.6 + lean.x;
    camera.position.copy(new Vector3(0, 0.42 + lean.y, 1).normalize().multiplyScalar(look.d));
    camera.position.y += look.y;
    camera.lookAt(0, look.y, 0);
    renderer.render(scene, camera);

    const settling =
      Math.abs(goal.y - look.y) + Math.abs(goal.d - look.d) > 0.01 ||
      Math.abs(lean.tx - lean.x) + Math.abs(lean.ty - lean.y) > 0.001 ||
      Math.abs(tint.r - material.color.r) + Math.abs(tint.g - material.color.g) + Math.abs(tint.b - material.color.b) > 0.01;
    // 다 멈추면 그리기도 멈춘다
    frame = moving || settling ? requestAnimationFrame(draw) : 0;
  }

  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  }

  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    aim();
    wake();
  });
  resize.observe(canvas);

  function onMove(e: PointerEvent) {
    if (calm || e.pointerType !== "mouse") return;
    lean.tx = (e.clientX / window.innerWidth - 0.5) * 1.1;
    lean.ty = (0.5 - e.clientY / window.innerHeight) * 0.25;
    wake();
  }
  window.addEventListener("pointermove", onMove, { passive: true });

  return {
    set(count, color, line) {
      tint.set(color);
      if (!started || calm) material.color.copy(tint);
      outline.material.color.set(line);
      const standing = pieces.filter((p) => !p.leaving);
      standing.slice(count).forEach((p) => (p.leaving = true));
      for (let i = standing.length; i < count; i++) {
        const mesh = new Mesh(geometry, material);
        mesh.castShadow = mesh.receiveShadow = true;
        mesh.rotation.y = i * TWIST;
        const rest = HEIGHT * (i + 0.5);
        const y = calm ? rest : rest + 7;
        mesh.position.y = y;
        mesh.visible = calm;
        stack.add(mesh);
        pieces.push({ mesh, y, v: 0, floor: rest, wait: (i - standing.length) * 0.11, leaving: false });
      }
      outline.visible = count === 0;
      aim();
      started = true;
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      frame = -1; // 뒤늦은 wake()를 막는다
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
