"use client";
import { useEffect, useState } from "react";
import { faqs } from "@/lib/content";
import { Search } from "./icons";

export default function AskPill() {
  const [qi, setQi] = useState(0);
  const [text, setText] = useState("");

  useEffect(() => {
    const q = faqs[qi].q;
    let i = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      if (!deleting) {
        i++;
        setText(q.slice(0, i));
        if (i >= q.length) { deleting = true; timer = setTimeout(step, 2200); return; }
        timer = setTimeout(step, 38);
      } else {
        i -= 2;
        setText(q.slice(0, Math.max(0, i)));
        if (i <= 0) { setQi((n) => (n + 1) % faqs.length); return; }
        timer = setTimeout(step, 14);
      }
    };
    timer = setTimeout(step, 400);
    return () => clearTimeout(timer);
  }, [qi]);

  const open = () => {
    window.dispatchEvent(new CustomEvent("open-faq", { detail: qi }));
    document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button className="ask" onClick={open} aria-label={`Frequently asked: ${faqs[qi].q}`}>
      <span className="ask-text">{text}<i className="ask-caret" /></span>
      <span className="ask-icon"><Search /></span>
    </button>
  );
}
