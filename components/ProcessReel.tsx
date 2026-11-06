"use client";
import { useEffect, useRef, useState } from "react";
import { process } from "@/lib/content";
import { ArrowL, ArrowR, Check } from "./icons";

const bgs = [
  "radial-gradient(90% 90% at 0% 0%, rgba(0,234,255,.55), transparent 60%), radial-gradient(70% 70% at 100% 100%, rgba(238,43,140,.45), transparent 60%), #0e0e0e",
  "radial-gradient(90% 90% at 100% 0%, rgba(255,191,0,.5), transparent 60%), #0e0e0e",
  "linear-gradient(135deg, rgba(238,43,140,.55), rgba(255,191,0,.35)), #0e0e0e",
  "radial-gradient(80% 90% at 50% 100%, rgba(0,234,255,.5), transparent 60%), #0e0e0e",
  "radial-gradient(90% 90% at 0% 100%, rgba(255,191,0,.45), transparent 60%), radial-gradient(70% 70% at 100% 0%, rgba(0,234,255,.35), transparent 60%), #0e0e0e",
  "linear-gradient(160deg, rgba(0,234,255,.45), rgba(238,43,140,.45) 60%, rgba(255,191,0,.4)), #0e0e0e",
];

export default function ProcessReel() {
  const [i, setI] = useState(0);
  const [w, setW] = useState(720);
  const first = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const m = () => setW((first.current?.offsetWidth ?? 700) + 20);
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);

  const n = process.length;
  return (
    <>
      <div className="reel-track" style={{ transform: `translateX(${-i * w}px)` }}>
        {process.map((p, k) => (
          <div key={p.n} ref={k === 0 ? first : undefined} className={`rslide${k === i ? " active" : ""}`} onClick={() => setI(k)}>
            <div className="rvis" style={{ background: bgs[k] }}>
              <div className="rvis-inner">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span className="rvis-n">{p.n}</span>
                  {p.tag && <span className="tag" style={{ background: "#fafafa", color: "#111" }}>{p.tag}</span>}
                </div>
                <ul className="rvis-list">
                  {p.points.map((pt) => (<li key={pt}><Check />{pt}</li>))}
                </ul>
              </div>
            </div>
            <div className="rmeta">
              <div>
                <h3>{p.title}</h3>
                <p className="body">{p.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="reel-ctrl">
        <span className="reel-count"><b>{String(i + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}</span>
        <span className="reel-bar"><i style={{ width: `${((i + 1) / n) * 100}%` }} /></span>
        <div className="reel-arrows">
          <button aria-label="Previous step" disabled={i === 0} onClick={() => setI(Math.max(0, i - 1))}><ArrowL /></button>
          <button aria-label="Next step" disabled={i === n - 1} onClick={() => setI(Math.min(n - 1, i + 1))}><ArrowR /></button>
        </div>
      </div>
    </>
  );
}
