import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Book from "@/components/Book";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import { looks, Mini, isLight } from "@/components/StageArt";
import { ArrowL, ArrowR, ArrowUR, Check } from "@/components/icons";
import { stages } from "@/lib/stages";
import { journey, layers, team, site } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = stages.find((x) => x.slug === slug);
  if (!s) return {};
  const title = `${s.name} — The Growth System | 23creativeStudio`;
  return {
    title,
    description: s.metaDescription,
    alternates: { canonical: `/system/${s.slug}/` },
    openGraph: { title, description: s.metaDescription, url: `${site.url}/system/${s.slug}/`, images: ["/logo.png"] },
  };
}

export default async function StagePage({ params }: Props) {
  const { slug } = await params;
  const idx = stages.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const s = stages[idx];
  const prev = stages[idx - 1];
  const next = stages[idx + 1];
  const light = isLight(idx);
  const leads = s.leads.map((id) => team.find((t) => t.id === id)!).filter(Boolean);
  const stageLayers = layers.filter((l) => s.layers.includes(l.n));

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="sp-hero">
          <div className="container">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><a href="/#system">The Growth System</a><span>/</span><b>{s.name}</b>
            </nav>
            <div className="sp-hero-grid">
              <div className="hero-copy sp-copy">
                <span className="eyebrow">Stage {s.n} / 08 · {s.name}</span>
                <h1 className="display">{s.title} <em className="grad-text">{s.em}</em></h1>
                <p className="lead">{s.intro}</p>
                <div className="sp-actions">
                  <a href="#contact" className="btn btn-primary">Start a Project</a>
                  <a href="#included" className="link-u">What&rsquo;s included <ArrowUR /></a>
                </div>
              </div>
              <div className="sp-card-wrap">
              <TiltCard className="sp-card" style={{ background: looks[idx], color: light ? "#111" : "#fafafa" }}>
                <div className="scard-inner" style={{ padding: 28 }}>
                  <div className="scard-n" data-depth="1" style={light ? { color: "#555" } : undefined}>{s.n} / 08</div>
                  <div data-depth="3"><Mini i={idx} /></div>
                  <div data-depth="2">
                    <div className="sp-card-name">{s.name}</div>
                    <div className="sp-card-tags">{s.tags.map((t) => (<span key={t}>{t}</span>))}</div>
                  </div>
                </div>
              </TiltCard>
              </div>
            </div>
          </div>
        </section>

        {/* Stage rail */}
        <div className="container">
          <ol className="rail" aria-label="The 8 stages of the Growth System">
            {journey.map((j, i) => (
              <li key={j.slug}>
                <a href={`/system/${j.slug}/`} aria-current={i === idx ? "page" : undefined} className={i < idx ? "done" : undefined}>
                  <span>{j.n}</span>{j.name}
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* Overview */}
        <section className="sp-overview">
          <div className="container layers-grid">
            <div className="layers-head rv">
              <p className="eyebrow" style={{ marginBottom: 18 }}>Overview</p>
              <h2 className="h2">How <em>{s.name}</em> fits the system</h2>
            </div>
            <div className="rv">
              <p className="sp-summary">{s.summary}</p>
              <div style={{ marginTop: 36 }}>
                {stageLayers.map((l) => (
                  <div key={l.n} className="layer">
                    <span className="layer-n">{l.n}</span>
                    <div><h3>{l.name}</h3><p>{l.text}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="grid-sec" id="included">
          <div className="container">
            <div className="head rv">
              <h2 className="h2">What&rsquo;s <em>included</em></h2>
              <p className="body">Every piece is built by the same team with the same data — so it plugs straight into the rest of your growth system.</p>
            </div>
            <div className="cards3">
              {s.deliverables.map((d, i) => (
                <article key={d.title} className="icard rv">
                  <span className="num">{s.n}.{i + 1}</span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes + signs (dark band) */}
        <section className="band sp-band">
          <div className="container sp-band-grid">
            <div className="rv">
              <p className="eyebrow" style={{ marginBottom: 18 }}>What you get</p>
              <h2 className="h2">Outcomes, <em>not just output.</em></h2>
              <ul className="sp-outcomes">
                {s.outcomes.map((o) => (<li key={o}><Check size={16} />{o}</li>))}
              </ul>
            </div>
            <aside className="sp-sign rv">
              <span className="label">You need this when…</span>
              <h3>{s.signs.title}</h3>
              <p>{s.signs.text}</p>
              <a href="#contact" className="link-u" style={{ marginTop: 24 }}>Talk With Our Team <ArrowUR /></a>
            </aside>
          </div>
        </section>

        {/* Who leads it */}
        <section className="grid-sec">
          <div className="container">
            <div className="head rv">
              <h2 className="h2">Who <em>leads it</em></h2>
              <p className="body">You work directly with the people doing the work. No account managers. No telephone game.</p>
            </div>
            <div className="sp-team">
              {leads.map((m) => (
                <a key={m.id} href="/#team" className="sp-member rv">
                  <div className="avatar">{m.photo ? <img src={m.photo} alt={m.name} width={64} height={64} /> : m.initials}</div>
                  <div>
                    <strong>{m.name}</strong>
                    <span>{m.role} · {m.focus}</span>
                    <p>Owns: {m.owns}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq" id="faq">
          <div className="container faq-grid">
            <div className="faq-head rv">
              <h2 className="h2">Questions about <em>{s.name}</em></h2>
              <p className="body">Have more questions? <a href="#contact" style={{ color: "var(--cyan)" }}>Book a free Growth System Assessment</a> and we&rsquo;ll answer them all.</p>
            </div>
            <Faq only={s.faqs} />
          </div>
        </section>

        {/* Prev / next */}
        <nav className="container sp-pager" aria-label="Previous and next stage">
          {prev ? (
            <a href={`/system/${prev.slug}/`} className="sp-pg">
              <span><ArrowL /> Previous · {prev.n}</span><strong>{prev.name}</strong>
            </a>
          ) : (<a href="/" className="sp-pg"><span><ArrowL /> Back to</span><strong>Home</strong></a>)}
          {next ? (
            <a href={`/system/${next.slug}/`} className="sp-pg next">
              <span>Next · {next.n} <ArrowR /></span><strong>{next.name}</strong>
            </a>
          ) : (<a href="/#pricing" className="sp-pg next"><span>Ready? <ArrowR /></span><strong>Choose your system level</strong></a>)}
        </nav>

        <Book />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
