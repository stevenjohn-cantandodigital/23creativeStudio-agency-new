"use client";
import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  /** Max tilt in degrees (default 14) */
  maxTilt?: number;
  /** Scale while hovering (default 1.05) */
  scaleOnHover?: number;
};

/**
 * 3D tilt card: follows the pointer with a spring, scales up, moves a shine
 * highlight and a shadow, and shifts inner `[data-depth]` layers for parallax.
 */
export default function TiltCard({ className, style, children, maxTilt = 14, scaleOnHover = 1.05 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0, s: 1, h: 0 };
    const cur = { x: 0, y: 0, s: 1, h: 0 };
    let raf = 0;
    let running = false;

    const render = () => {
      const k = 0.12; // spring-ish smoothing
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;
      cur.s += (target.s - cur.s) * k;
      cur.h += (target.h - cur.h) * k;
      el.style.transform = `perspective(1100px) rotateX(${(-cur.y * maxTilt).toFixed(2)}deg) rotateY(${(cur.x * maxTilt).toFixed(2)}deg) scale(${cur.s.toFixed(4)})`;
      el.style.setProperty("--px", cur.x.toFixed(4));
      el.style.setProperty("--py", cur.y.toFixed(4));
      el.style.setProperty("--shine-x", `${50 + cur.x * 50}%`);
      el.style.setProperty("--shine-y", `${50 + cur.y * 50}%`);
      el.style.setProperty("--hover", cur.h.toFixed(3));
      const settled =
        Math.abs(target.x - cur.x) < 0.001 && Math.abs(target.y - cur.y) < 0.001 &&
        Math.abs(target.s - cur.s) < 0.0005 && Math.abs(target.h - cur.h) < 0.002;
      if (settled) { running = false; return; }
      raf = requestAnimationFrame(render);
    };
    const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(render); } };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width) * 2 - 1;  // -1..1
      target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      target.s = scaleOnHover;
      target.h = 1;
      kick();
    };
    const onLeave = () => { target.x = 0; target.y = 0; target.s = 1; target.h = 0; kick(); };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [maxTilt, scaleOnHover]);

  return (
    <div ref={ref} className={`tilt ${className ?? ""}`} style={style}>
      {children}
      <span className="tilt-shine" aria-hidden="true" />
    </div>
  );
}
