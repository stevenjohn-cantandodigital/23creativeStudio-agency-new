"use client";
import { useState } from "react";
import { team } from "@/lib/content";
import { Laurel } from "./icons";

export default function TeamTabs() {
  const [active, setActive] = useState(0);
  const m = team[active];
  return (
    <div className="fpanel rv">
      <div className="ftabs" role="tablist" aria-label="Team">
        {team.map((t, i) => (
          <button key={t.id} role="tab" id={`tab-${t.id}`} aria-controls={`panel-${t.id}`} aria-selected={i === active} className="ftab" onClick={() => setActive(i)}>
            {t.name.split(" ")[0]}
          </button>
        ))}
      </div>
      <div className="fbody" role="tabpanel" id={`panel-${m.id}`} aria-labelledby={`tab-${m.id}`} key={m.id}>
        <div className="fleft">
          <div>
            <p className="eyebrow" style={{ marginBottom: 16 }}>{m.role} · {m.focus}</p>
            <h3 className="h3">Owns: {m.owns}</h3>
            <p className="body">{m.bio}</p>
          </div>
          <div className="laurel">
            <Laurel />
            <div className="laurel-num">
              <strong>{m.initials}</strong>
              <span>{m.cofounder ? "Co-Founder" : "Core Team"}</span>
            </div>
            <Laurel flip />
          </div>
        </div>
        <aside className="fright">
          <span className="label">Team member</span>
          <div className="person">
            <div className="avatar">{m.photo ? <img src={m.photo} alt={m.name} width={64} height={64} /> : m.initials}</div>
            <div>
              <strong>{m.name}</strong>
              <span>{m.role}</span>
            </div>
          </div>
          <div>
            <span className="label">Expertise</span>
            <div className="skills" style={{ marginTop: 12 }}>
              {m.skills.map((s) => (<span key={s} className="tag">{s}</span>))}
            </div>
          </div>
          <div>
            <span className="label">How {m.name.split(" ")[0]} complements the team</span>
            <p style={{ marginTop: 12 }}>{m.complements}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
