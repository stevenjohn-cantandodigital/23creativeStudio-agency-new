"use client";
import { useState } from "react";
import { site, tiers } from "@/lib/content";
import { ArrowUR } from "./icons";

const needs = ["Brand", "Website", "Marketing", "Content", "Optimization", "Full system"];

export default function ContactForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Company: ${f.get("company") || "-"}`,
      `System level: ${f.get("tier")}`,
      `Interested in: ${picked.join(", ") || "-"}`,
      "",
      `${f.get("message") || ""}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("New project — " + (f.get("company") || f.get("name")))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="form rv" onSubmit={submit}>
      <div className="form-row">
        <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" autoComplete="organization" /></div>
        <div className="field">
          <label htmlFor="tier">System level</label>
          <select id="tier" name="tier" defaultValue="Not sure yet">
            {tiers.map((t) => (<option key={t.name}>{t.name} ({t.price})</option>))}
            <option>Not sure yet</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label>What do you need?</label>
        <div className="chips">
          {needs.map((n) => (
            <button type="button" key={n} className="chip" aria-pressed={picked.includes(n)} onClick={() => toggle(n)}>{n}</button>
          ))}
        </div>
      </div>
      <div className="field"><label htmlFor="message">Tell us about the project</label><textarea id="message" name="message" /></div>
      <button className="btn btn-primary" type="submit">Start a Project <ArrowUR /></button>
      <p className="form-note">{sent ? "Your email app should open with the details filled in." : "Not sure which tier is right for you? Book a free discovery call and we'll help you decide."}</p>
    </form>
  );
}
