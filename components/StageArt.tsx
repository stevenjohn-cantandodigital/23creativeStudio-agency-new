export const looks = [
  "radial-gradient(120% 80% at 0% 0%, #00eaff 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #ee2b8c 0%, transparent 60%), #101010",
  "linear-gradient(160deg, #1b1b1b 0%, #0e0e0e 100%)",
  "radial-gradient(100% 80% at 100% 0%, #ffbf00 0%, transparent 55%), radial-gradient(90% 70% at 0% 100%, #ee2b8c 0%, transparent 60%), #111",
  "linear-gradient(200deg, #00eaff 0%, #0b5b66 45%, #0b0b0b 100%)",
  "radial-gradient(110% 80% at 50% 0%, #ee2b8c 0%, transparent 60%), #0f0f0f",
  "linear-gradient(160deg, #fafafa 0%, #d9d9d9 100%)",
  "radial-gradient(120% 90% at 0% 100%, #ffbf00 0%, transparent 55%), radial-gradient(80% 60% at 100% 0%, #00eaff 0%, transparent 60%), #0f0f0f",
  "linear-gradient(140deg, #ee2b8c 0%, #ffbf00 100%)",
];

const chip = { padding: "7px 10px", borderRadius: 8, background: "rgba(10,10,10,.55)", border: "1px solid rgba(255,255,255,.14)", fontSize: 11, display: "flex", alignItems: "center", gap: 8 } as const;

export function Mini({ i }: { i: number }) {
  // one motif per stage: Brand, Create, Launch, Attract, Convert, Automate, Measure, Scale
  switch (i % 8) {
    case 0: // Brand — palette + wordmark
      return (
        <div aria-hidden style={{ display: "grid", gap: 10 }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["#00eaff", "#ee2b8c", "#ffbf00", "#fafafa", "#0a0a0a"].map((c) => (
              <span key={c} style={{ width: 30, height: 30, borderRadius: 99, background: c, border: "1px solid rgba(255,255,255,.25)" }} />
            ))}
          </div>
          <div style={{ fontWeight: 700, fontSize: 26, letterSpacing: "-.03em", lineHeight: 1 }}>Aa <span style={{ fontWeight: 300, fontStyle: "italic" }}>Aa</span></div>
        </div>
      );
    case 1: // Create — video frame with play button
      return (
        <div aria-hidden style={{ position: "relative", height: 86, borderRadius: 10, border: "1px solid rgba(255,255,255,.18)", background: "linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.02))", display: "grid", placeItems: "center" }}>
          <span style={{ position: "absolute", top: 8, left: 10, fontSize: 9, letterSpacing: ".12em", display: "flex", alignItems: "center", gap: 5 }}><i style={{ width: 6, height: 6, borderRadius: 9, background: "#ee2b8c" }} />REC</span>
          <span style={{ position: "absolute", bottom: 8, right: 10, fontSize: 9, opacity: .7 }}>00:15</span>
          <span style={{ width: 34, height: 34, borderRadius: 99, background: "rgba(250,250,250,.92)", display: "grid", placeItems: "center" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#111"><path d="M7 4v16l13-8z" /></svg>
          </span>
        </div>
      );
    case 2: // Launch — browser window
      return (
        <div aria-hidden style={{ borderRadius: 9, overflow: "hidden", border: "1px solid rgba(255,255,255,.18)", background: "rgba(10,10,10,.5)" }}>
          <div style={{ display: "flex", gap: 4, padding: "6px 8px", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
            {[0, 1, 2].map((k) => <i key={k} style={{ width: 6, height: 6, borderRadius: 9, background: "rgba(255,255,255,.4)" }} />)}
          </div>
          <div style={{ padding: 10, display: "grid", gap: 6 }}>
            <span style={{ height: 8, width: "70%", borderRadius: 4, background: "rgba(255,255,255,.85)" }} />
            <span style={{ height: 6, width: "50%", borderRadius: 4, background: "rgba(255,255,255,.35)" }} />
            <span style={{ height: 16, width: 64, borderRadius: 99, background: "#00eaff", marginTop: 4 }} />
          </div>
        </div>
      );
    case 3: // Attract — rising traffic line
      return (
        <svg viewBox="0 0 200 70" width="100%" height="70" aria-hidden>
          <path d="M0 60 C30 55 40 30 70 34 S120 10 150 18 S190 4 200 2" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="2" />
          <path d="M0 60 C30 55 40 30 70 34 S120 10 150 18 S190 4 200 2 V70 H0Z" fill="rgba(255,255,255,.12)" />
        </svg>
      );
    case 4: // Convert — form + new lead
      return (
        <div aria-hidden style={{ display: "grid", gap: 6 }}>
          <span style={chip}>Name</span>
          <span style={chip}>Email</span>
          <span style={{ ...chip, background: "rgba(250,250,250,.92)", color: "#111", justifyContent: "center", fontWeight: 600 }}>Book a call →</span>
        </div>
      );
    case 5: // Automate — lead flow
      return (
        <div aria-hidden style={{ display: "grid", gap: 6 }}>
          {["Lead captured", "Routed to CRM", "Follow-up sent"].map((t, k) => (
            <span key={t} style={{ ...chip, background: "rgba(10,10,10,.08)", border: "1px solid rgba(0,0,0,.12)", color: "#111" }}>
              <i style={{ width: 6, height: 6, borderRadius: 9, background: ["#00a8b8", "#d9a200", "#2fae5f"][k] }} />{t}
            </span>
          ))}
        </div>
      );
    case 6: // Measure — bar chart
      return (
        <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 70 }} aria-hidden>
          {[30, 48, 38, 62, 54, 76, 70].map((h, k) => (
            <span key={k} style={{ width: 16, height: h, borderRadius: 4, background: "rgba(255,255,255,.85)", opacity: 0.35 + k * 0.09 }} />
          ))}
        </div>
      );
    default: // Scale — new lead notification
      return (
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 999, background: "rgba(250,250,250,.92)", color: "#111", fontSize: 11 }} aria-hidden>
          <span style={{ width: 22, height: 22, borderRadius: 99, background: "linear-gradient(90deg,#00eaff,#ee2b8c,#ffbf00)" }} />
          New lead: Apex Homes
        </div>
      );
  }
}

export const isLight = (i: number) => i % looks.length === 5;
