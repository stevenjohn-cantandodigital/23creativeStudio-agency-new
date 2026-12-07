"use client";
import { useState } from "react";
import { nav } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="header">
        <nav className="nav" aria-label="Main">
          <a href="/" className="nav-logo" aria-label="23creativeStudio home">
            <img src="/logo.png" alt="23creativeStudio — Two Three Creative Studio" width={146} height={80} />
          </a>
          <div className="nav-links">
            <span className="nav-slash" aria-hidden="true">/</span>
            {nav.slice(1, 3).map((l) => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
            <span className="nav-dot" aria-hidden="true" />
            {nav.slice(3).map((l) => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
            <a href="/#contact">Contact</a>
            <span className="nav-slash" aria-hidden="true">/</span>
          </div>
          <div className="nav-cta">
            <a href="/#contact" className="btn btn-light">Get In Touch</a>
            <button className="nav-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </nav>
      </header>
      <div className={`mnav${open ? " open" : ""}`} onClick={() => setOpen(false)}>
        {nav.map((l) => (<a key={l.label} href={l.href}>{l.label}</a>))}
        <a href="/#contact">Get In Touch</a>
      </div>
    </>
  );
}
