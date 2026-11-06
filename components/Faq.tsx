"use client";
import { useEffect, useState } from "react";
import { faqs } from "@/lib/content";

export default function Faq({ only }: { only?: number[] }) {
  const list = only ? only.map((i) => faqs[i]) : faqs;
  const [open, setOpen] = useState<number | null>(0);
  useEffect(() => {
    const h = (e: Event) => setOpen((e as CustomEvent<number>).detail);
    window.addEventListener("open-faq", h);
    return () => window.removeEventListener("open-faq", h);
  }, []);
  return (
    <div>
      {list.map((f, i) => (
        <div key={f.q} className={`faq-item${open === i ? " open" : ""}`}>
          <button className="faq-q" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
            {f.q}<span className="faq-plus" aria-hidden="true" />
          </button>
          <div className="faq-a" id={`faq-${i}`} role="region">
            <div><p>{f.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
