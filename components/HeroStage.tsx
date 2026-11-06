"use client";
import { useEffect, useRef } from "react";
import { journey } from "@/lib/content";

const looks = [
  "radial-gradient(120% 80% at 0% 0%, #00eaff 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #ee2b8c 0%, transparent 60%), #101010",
  "linear-gradient(160deg, #1b1b1b 0%, #0e0e0e 100%)",
  "radial-gradient(100% 80% at 100% 0%, #ffbf00 0%, transparent 55%), radial-gradient(90% 70% at 0% 100%, #ee2b8c 0%, transparent 60%), #111",
  "linear-gradient(200deg, #00eaff 0%, #0b5b66 45%, #0b0b0b 100%)",
  "radial-gradient(110% 80% at 50% 0%, #ee2b8c 0%, transparent 60%), #0f0f0f",
  "linear-gradient(160deg, #fafafa 0%, #d9d9d9 100%)",
  "radial-gradient(120% 90% at 0% 100%, #ffbf00 0%, transparent 55%), radial-gradient(80% 60% at 100% 0%, #00eaff 0%, transparent 60%), #0f0f0f",
  "linear-gradient(140deg, #ee2b8c 0%, #ffbf00 100%)",
];

function Mini({ i }: { i: number }) {
  // small UI motifs per stage so cards read like product shots
  switch (i % 4) {
    case 0:
      return (
        <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 70 }} aria-hidden>
          {[30, 48, 38, 62, 54, 76, 70].map((h, k) => (
            <span key={k} style={{ width: 16, height: h, borderRadius: 4, background: "rgba(255,255,255,.85)", opacity: 0.35 + k * 0.09 }} />
          ))}
        </div>
      );
    case 1:
      return (
        <div style={{ display: "grid", gap: 6 }} aria-hidden>
          {["Lead captured", "Routed to CRM", "Follow-up sent"].map((t, k) => (
            <span key={t} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", borderRadius: 8, background: "rgba(10,10,10,.55)", border: "1px solid rgba(255,255,255,.12)", fontSize: 11 }}>
              <i style={{ width: 6, height: 6, borderRadius: 9, background: ["#00eaff", "#ffbf00", "#3ee07a"][k] }} />{t}
            </span>
          ))}
        </div>
      );
    case 2:
      return (
        <svg viewBox="0 0 200 70" width="100%" height="70" aria-hidden>
          <path d="M0 60 C30 55 40 30 70 34 S120 10 150 18 S190 4 200 2" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="2" />
          <path d="M0 60 C30 55 40 30 70 34 S120 10 150 18 S190 4 200 2 V70 H0Z" fill="rgba(255,255,255,.12)" />
        </svg>
      );
    default:
      return (
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 999, background: "rgba(250,250,250,.92)", color: "#111", fontSize: 11 }} aria-hidden>
          <span style={{ width: 22, height: 22, borderRadius: 99, background: "linear-gradient(90deg,#00eaff,#ee2b8c,#ffbf00)" }} />
          New lead: Apex Homes
        </div>
      );
  }
}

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
            <article key={i} className="scard" style={{ background: look, color: light ? "#111" : "#fafafa" }} aria-hidden={i >= journey.length}>
              <div className="scard-inner">
                <div>
                  <div className="scard-n" style={light ? { color: "#555" } : undefined}>{s.n} / 08</div>
                </div>
                <Mini i={i} />
                <div>
                  <div className="scard-name">{s.name}</div>
                  <p className="scard-text" style={light ? { color: "#444" } : undefined}>{s.text}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
