"use client";
import { useEffect, useRef } from "react";
import { journey } from "@/lib/content";
import { looks, Mini } from "./StageArt";
import { ArrowUR } from "./icons";

export default function HeroStage() {
  const track = useRef<HTMLDivElement>(null);
  const items = [...journey, ...journey];

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let offset = 0;
    let last = performance.now();
    let paused = false;

    const layout = () => {
      const w = window.innerWidth;
      const gap = w < 860 ? 240 : 300; // card pitch
      const total = gap * cards.length;
      const R = Math.max(900, w * 0.9); // cylinder radius
      cards.forEach((c, i) => {
        let x = ((i * gap - offset) % total + total) % total;
        if (x > total / 2) x -= total;
        const a = x / R; // radians
        const tx = Math.sin(a) * R;
        const tz = (1 - Math.cos(a)) * R * 0.9; // edges come toward viewer (concave)
        const deg = (-a * 180) / Math.PI * 1.15;
        const far = Math.min(1, Math.abs(x) / (w * 0.55));
        c.style.transform = `translate3d(${tx}px,0,${tz}px) rotateY(${deg}deg)`;
        c.style.filter = far > 0.72 ? `blur(${(far - 0.72) * 22}px)` : "none";
        c.style.zIndex = String(1000 - Math.round(Math.abs(x)));
        c.style.opacity = Math.abs(x) > w * 0.85 ? "0" : "1";
      });
    };
    const tick = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      if (!paused && !reduce) offset += dt * 0.045;
      layout();
      raf = requestAnimationFrame(tick);
    };
    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="stage" aria-label="The 8 stages of the growth system">
      <div className="stage-glow" />
      <div className="stage-track" ref={track}>
        {items.map((s, i) => {
          const look = looks[i % looks.length];
          const light = i % looks.length === 5;
          return (
            <a key={i} href={`/system/${s.slug}/`} className="scard" style={{ background: look, color: light ? "#111" : "#fafafa" }} aria-hidden={i >= journey.length || undefined} tabIndex={i >= journey.length ? -1 : undefined} aria-label={i >= journey.length ? undefined : `${s.name} — learn more`}>
              <div className="scard-inner">
                <div>
                  <div className="scard-n" style={light ? { color: "#555" } : undefined}>{s.n} / 08</div>
                </div>
                <Mini i={i} />
                <div>
                  <div className="scard-name">{s.name}</div>
                  <p className="scard-text" style={light ? { color: "#444" } : undefined}>{s.text}</p>
                  <span className="scard-more">Explore {s.name} <ArrowUR size={12} /></span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
