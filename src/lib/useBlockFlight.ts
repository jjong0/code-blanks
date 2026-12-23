"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";

/** 컨테이너 왼쪽 위를 기준으로 한 위치. 화면을 스크롤해도 어긋나지 않는다 */
type Box = { x: number; y: number; w: number; h: number; text: string };

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * 블록을 누르면 아래에서 빈칸으로 날아가 끼워지고, 빼면 제자리로 돌아온다.
 * 고를 블록에는 data-tile, 끼운 블록에는 data-placed로 같은 번호를 붙인다.
 * 상태는 바로 바뀌고 움직임은 그 위에 얹기만 하므로, 빨리 이어 눌러도 기다리지 않는다.
 * - placed: 지금 끼워진 블록 번호
 * - scene: 문제가 바뀌었는지 (바뀌면 날리지 않고 새 문제를 옆에서 밀어 넣는다)
 */
export function useBlockFlight(root: RefObject<HTMLElement | null>, placed: number[], scene: number) {
  const before = useRef<{ scene: number; boxes: Map<number, Box> } | null>(null);
  const key = placed.join();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const origin = el.getBoundingClientRect();
    const boxOf = (node: Element): Box => {
      const r = node.getBoundingClientRect();
      return { x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height, text: node.textContent ?? "" };
    };
    const slots = new Map<number, HTMLElement>();
    el.querySelectorAll<HTMLElement>("[data-placed]").forEach((n) => {
      stop(n); // 움직이던 중이면 멈추고 진짜 자리를 잰다
      slots.set(Number(n.dataset.placed), n);
    });
    const boxes = new Map([...slots].map(([k, n]) => [k, boxOf(n)]));
    const old = before.current;
    before.current = { scene, boxes };

    if (!old) return; // 처음 열 때 이미 끼워져 있던 블록은 날리지 않는다
    if (old.scene !== scene) {
      window.scrollTo(0, 0);
      if (!calm()) el.animate([{ transform: "translateX(28px)", opacity: 0.2 }, { transform: "none", opacity: 1 }], { duration: 260, easing: EASE });
      return;
    }
    if (calm()) return;

    const tile = (k: number) => el.querySelector<HTMLElement>(`[data-tile="${k}"]`);
    for (const [k, to] of boxes) {
      const node = slots.get(k)!;
      const from = old.boxes.get(k);
      if (from) {
        // 앞의 블록이 빠져 자리가 밀렸으면 미끄러져 옮겨 간다
        const [dx, dy] = [from.x - to.x, from.y - to.y];
        if (Math.abs(dx) + Math.abs(dy) > 1) play(node, [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], 200);
      } else {
        const start = tile(k);
        if (start) fly(origin, boxOf(start), to, node, "in");
      }
    }
    for (const [k, from] of old.boxes) {
      const home = !boxes.has(k) && tile(k);
      if (home) fly(origin, from, boxOf(home), home, "out");
    }
  }, [root, key, scene]);
}

function play(node: HTMLElement, frames: Keyframe[], duration: number) {
  stop(node);
  node.animate(frames, { duration, easing: EASE, id: "flight" });
}

function stop(node: HTMLElement) {
  node.getAnimations().forEach((a) => a.id === "flight" && a.cancel());
}

/** 편집기는 넘친 부분을 가리므로, 화면 위에 띄운 복사본을 날리고 그동안 도착할 자리는 빈 것처럼 보인다 */
function fly(origin: DOMRect, from: Box, to: Box, target: HTMLElement, way: "in" | "out") {
  const duration = way === "in" ? 260 : 180;
  const ghost = document.createElement("span");
  ghost.className = `flyer ${way}`;
  ghost.setAttribute("aria-hidden", "true");
  ghost.textContent = from.text;
  Object.assign(ghost.style, {
    left: `${origin.left + to.x}px`,
    top: `${origin.top + to.y}px`,
    width: `${to.w}px`,
    height: `${to.h}px`,
  });
  document.body.append(ghost);
  const dx = from.x + from.w / 2 - (to.x + to.w / 2);
  const dy = from.y + from.h / 2 - (to.y + to.h / 2);
  const scale = way === "in" ? 1.2 : 0.85;
  // 끼워질 때까지 빈칸은 빈칸으로 보인다 (.slot의 빈 모습과 같은 색)
  const empty = way === "in" ? { background: "rgb(255 216 77 / 0.07)", borderColor: "#857540", color: "transparent" } : { opacity: 0 };
  play(target, [empty, empty], duration);
  const run = ghost.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${scale})` }, { transform: "none" }], { duration, easing: EASE });
  run.onfinish = run.oncancel = () => ghost.remove();
}
