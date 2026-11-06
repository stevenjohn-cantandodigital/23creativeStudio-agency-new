import Header from "@/components/Header";
import HeroStage from "@/components/HeroStage";
import AskPill from "@/components/AskPill";
import TeamTabs from "@/components/TeamTabs";
import ProcessReel from "@/components/ProcessReel";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { ArrowUR, ArrowR, Check, InfraIcon, Social, Spark } from "@/components/icons";
import {
  hero, flow, problem, solution, management, capabilities, layers, infrastructure,
  tiers, why, who, seo, story, site, footerServices,
} from "@/lib/content";

function Tags({ items }: { items: string[] }) {
  return <div className="wtags">{items.map((t) => (<span key={t} className="tag">{t}</span>))}</div>;
}

export default function Home() {
  const marqueeA = [...flow, ...capabilities];
  const marqueeB = [...layers.map((l) => l.name)];
  return (
    <>
      <Header />
      <main>
        {/* 1 · Hero */}
        <section className="hero" id="top">
          <div className="container hero-copy">
            <span className="eyebrow">{hero.eyebrow}</span>
            <h1 className="display">{hero.title[0]}<br /><em className="grad-text">{hero.title[1]}</em></h1>
            <p className="lead">{hero.sub}</p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">Start a Project</a>
              <a href="#system" className="link-u">See the System <ArrowUR /></a>
            </div>
          </div>
          <HeroStage />
        </section>

        {/* 2 · Clients-style marquee */}
        <section className="clients" aria-label="The connected system">
          <p className="clients-label small">One connected system — every layer built by the same team</p>
          <div className="marquee">
            <div className="marquee-row">
              {[...marqueeA, ...marqueeA].map((t, i) => (
                <span key={i} className="marquee-item"><Spark size={14} />{t}</span>
              ))}
            </div>
          </div>
          <div className="marquee rev">
            <div className="marquee-row">
              {[...marqueeB, ...marqueeB].map((t, i) => (
                <span key={i} className="marquee-item">{t}</span>
              ))}
            </div>
          </div>
        </section>

        {/* 3 · Positioning band + team spotlight */}
        <section className="band" id="team">
          <div className="container early">
            <p className="eyebrow rv" style={{ marginBottom: 20 }}>{problem.eyebrow}</p>
            <h2 className="display rv">
              Most companies don&rsquo;t have a growth problem.<br />
              They have a <span className="script grad-text" style={{ fontSize: "1.15em" }}>systems</span> problem.
            </h2>
            <p className="body rv">{problem.intro}</p>
            <div className="leaks rv">{problem.leadsTo.map((l) => (<span key={l} className="tag">{l}</span>))}</div>
            <p className="outro rv">{problem.outro}</p>
          </div>
          <div className="container founders">
            <p className="eyebrow rv" style={{ textAlign: "center", marginBottom: 14 }}>The Team Behind the System</p>
            <p className="lead rv" style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 48px", fontSize: 22 }}>
              Five specialists who cover every layer of your digital growth system. No outsourcing. No handoffs. No gaps.
            </p>
            <TeamTabs />
            <p className="story rv">{story}</p>
          </div>
        </section>

        {/* 4 · Featured work cards */}
        <section className="work" id="system">
          <div className="container">
            <a href="#contact" className="wcard rv">
              <div className="wvis">
                <div className="v-flow">
                  <div className="v-flow-grid" />
                  <div className="v-flow-row">
                    {problem.connected.map((n, i) => (
                      <span key={n} style={{ display: "contents" }}>
                        <span className={`v-node${i === problem.connected.length - 1 ? " end" : ""}`}>{n}</span>
                        {i < problem.connected.length - 1 && <span className="v-arrow"><ArrowR /></span>}
                      </span>
                    ))}
                  </div>
                  <p className="v-caption">Every stage connected. Nothing lost.</p>
                </div>
              </div>
              <div className="wmeta">
                <div>
                  <h3 className="h3">{solution.title}</h3>
                  <p className="body">{solution.text} {solution.outro}</p>
                </div>
                <Tags items={["Brand", "Website", "Lead Capture", "CRM", "Automation", "Analytics"]} />
              </div>
            </a>

            <a href="#contact" className="wcard rv">
              <div className="wvis">
                <div className="v-dash">
                  <div className="dash">
                    <div className="dash-top"><span>23CM DASHBOARD</span><span className="dash-live"><i />Live</span></div>
                    <div className="dash-stats">
                      <div><strong>24</strong><span>New Leads</span></div>
                      <div><strong>18</strong><span>In Pipeline</span></div>
                      <div><strong>7</strong><span>Converted</span></div>
                    </div>
                    <div className="dash-rows">
                      <div className="dash-row">Apex Homes<span className="pill c">Qualified</span></div>
                      <div className="dash-row">TechStart Inc<span className="pill g">Proposal Sent</span></div>
                      <div className="dash-row">Growth Labs<span className="pill m">Closed Won</span></div>
                    </div>
                  </div>
                  <div className="dash-toast">New lead: Apex Homes</div>
                </div>
              </div>
              <div className="wmeta">
                <div>
                  <h3 className="h3">{management.title}</h3>
                  <p className="body">{management.tagline} {management.text}</p>
                </div>
                <Tags items={management.features} />
              </div>
            </a>
          </div>
        </section>

        {/* 5 · Stages / pricing stair */}
        <section className="stages" id="pricing">
          <div className="container">
            <div className="stages-grid">
              <svg className="stair-line" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
                <line x1="0" y1="360" x2="1000" y2="40" stroke="#a6a6a6" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="stages-head rv">
                <h2 className="display" style={{ fontSize: "clamp(36px,4vw,50px)" }}>Choose your system level, <em>at every stage.</em></h2>
                <p className="body">Start where you are. Build toward the full system.</p>
              </div>
              {tiers.map((t, i) => (
                <article key={t.name} className={`tcard rv${i === 2 ? " inverse" : ""}`}>
                  <div className="tcard-top">
                    <div>
                      <div className="t-name">{t.name}</div>
                      <div className="t-for">{t.for}</div>
                    </div>
                    {t.popular && <span className="t-badge">Most Popular</span>}
                  </div>
                  <div className="t-price">{t.price}</div>
                  <div className="t-head">{t.headline}</div>
                  <p className="body">{t.text}</p>
                  <ul>{t.items.map((x) => (<li key={x}>{x}</li>))}</ul>
                  <a href="#contact" className={`btn ${i === 1 ? "btn-primary" : "btn-light"}`}>Get Started</a>
                  <span className="stair-foot" aria-hidden="true" />
                </article>
              ))}
            </div>
            <p className="stages-note small rv">Not sure which tier is right for you? <a href="#contact">Book a free discovery call</a> and we&rsquo;ll help you decide.</p>
          </div>
        </section>

        {/* 6 · More work */}
        <section className="work" style={{ paddingTop: 40 }}>
          <div className="container">
            <a href="#contact" className="wcard rv">
              <div className="wvis">
                <div className="v-tiles">
                  {infrastructure.items.map((it) => (
                    <div key={it.name} className="tile">
                      <span className="tile-ic"><InfraIcon name={it.name} /></span>
                      <div><strong>{it.name}</strong><p>{it.text}</p></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="wmeta">
                <div>
                  <h3 className="h3">{infrastructure.title}</h3>
                  <p className="body">{infrastructure.text} {infrastructure.outro}</p>
                </div>
                <Tags items={["Always Running", "Hosting", "Security", "Backups"]} />
              </div>
            </a>
            <a href="#contact" className="wcard rv" id="seo">
              <div className="wvis tall">
                <div className="v-seo">
                  {seo.map((c) => (
                    <div key={c.title} className="seo-col">
                      <h4>{c.title}</h4>
                      <ul>{c.items.map((x) => (<li key={x}><Check size={12} />{x}</li>))}</ul>
                    </div>
                  ))}
                </div>
              </div>
              <div className="wmeta">
                <div>
                  <h3 className="h3">SEO Is Built Into the System. Not Bolted On.</h3>
                  <p className="body">We build search visibility into the foundation of every site — structure, speed, and content that ranks. Want to see how your current site stacks up? We&rsquo;ll run a visibility + performance audit and show exactly what to fix first.</p>
                </div>
                <Tags items={["Technical SEO", "Keyword Strategy", "On-Page SEO", "Free SEO Audit"]} />
              </div>
            </a>
          </div>
        </section>

        {/* 7 · Inside the system (layers + capabilities) */}
        <section className="layers">
          <div className="container">
            <div className="layers-grid">
              <div className="layers-head rv">
                <p className="eyebrow" style={{ marginBottom: 18 }}>The Complete System</p>
                <h2 className="h2">Inside the Digital <em>Growth System</em></h2>
                <p className="body">Every part of modern business growth works better when strategy, brand, content, visibility, lead capture, CRM, automation, and analytics are connected.</p>
                <p className="body">23creativeStudio builds each layer of that system — helping businesses create the infrastructure that turns attention into measurable growth.</p>
              </div>
              <div>
                {layers.map((l) => (
                  <div key={l.n} className="layer rv">
                    <span className="layer-n">{l.n}</span>
                    <div><h3>{l.name}</h3><p>{l.text}</p></div>
                  </div>
                ))}
                <p className="layers-outro rv">The goal is not one campaign — the goal is a system that keeps compounding.</p>
              </div>
            </div>
            <div className="caps">
              <p className="eyebrow rv">Capabilities</p>
              <h2 className="h2 rv" style={{ marginTop: 14 }}>Capabilities That Work as <em>One System</em></h2>
              <p className="body rv" style={{ marginTop: 14 }}>Six integrated layers power the entire growth infrastructure.</p>
              <div className="caps-grid rv">
                {capabilities.map((c, i) => (
                  <div key={c} className="cap"><span>0{i + 1}</span><strong>{c}</strong></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8 · Philosophy band */}
        <section className="band easy">
          <div className="container">
            <h2 className="display rv">Building is the easy bit.<br /><em>Connecting it is the system.</em></h2>
            <p className="body rv">{solution.outro}</p>
            <a href="#process" className="link-u rv">How We Build Your Growth System <ArrowUR /></a>
            <svg className="iso" viewBox="0 0 420 240" aria-hidden="true">
              <path className="l1" d="M210 150 L390 180 L210 230 L30 180 Z" />
              <path className="l2" d="M210 110 L390 140 L210 190 L30 140 Z" />
              <path className="l3" d="M210 70 L390 100 L210 150 L30 100 Z" />
              <path className="l1" d="M210 30 L390 60 L210 110 L30 60 Z" />
            </svg>
          </div>
        </section>

        {/* 9 · Process reel */}
        <section className="reel" id="process">
          <div className="container">
            <div className="reel-head rv">
              <div>
                <h2 className="h2">How We Build Your <em>Growth System</em></h2>
                <p className="body">From first conversation to a fully connected digital growth engine — here&rsquo;s how every engagement unfolds.</p>
              </div>
              <a href="#contact" className="link-u">Start a Project <ArrowUR /></a>
            </div>
            <ProcessReel />
          </div>
        </section>

        {/* 10 · Why one system */}
        <section className="grid-sec">
          <div className="container">
            <div className="head rv">
              <h2 className="h2">Why One System Beats <em>Five Vendors</em></h2>
              <p className="body">When everything is built by the same team with the same data, every piece makes every other piece work harder.</p>
            </div>
            <div className="cards3">
              {why.map((w, i) => (
                <article key={w.title} className="icard rv">
                  <span className="num">0{i + 1}</span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11 · Who needs it */}
        <section className="grid-sec">
          <div className="container">
            <div className="head rv">
              <h2 className="h2">Who Needs a <em>Growth System</em></h2>
              <p className="body">If any of these sound familiar, your marketing has a system problem — not a talent problem.</p>
            </div>
            <div className="who-list">
              {who.map((w, i) => (
                <div key={w.title} className="who-row rv">
                  <span>0{i + 1}</span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12 · FAQ */}
        <section className="faq" id="faq">
          <div className="container faq-grid">
            <div className="faq-head rv">
              <h2 className="h2">Frequently Asked <em>Questions</em></h2>
              <p className="body">Straight answers to common questions about the Growth System.</p>
              <p className="body">Have more questions? <a href="#contact" style={{ color: "var(--cyan)" }}>Book a free Growth System Assessment</a> and we&rsquo;ll answer them all.</p>
            </div>
            <Faq />
          </div>
        </section>

        {/* 13 · Book */}
        <section className="book" id="contact">
          <div className="container book-grid">
            <div className="rv">
              <h2 className="h2">Have a project in mind?</h2>
              <p className="lead">Build the System Behind Your Growth</p>
              <p className="body">Whether your business is launching, rebranding, improving visibility, capturing more content, generating better leads, or building stronger systems behind the scenes — 23creativeStudio creates the infrastructure that helps every stage work together.</p>
              <div className="book-contact">
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <a href={site.phoneHref}>{site.phone}</a>
                <span>{site.address.join(", ")}</span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      {/* 14 · Footer */}
      <footer className="footer">
        <div className="container">
          <a href="#contact" className="partner"><span>Talk With Our Team</span><ArrowUR size={34} /></a>
          <div className="fcols">
            <div>
              <img src="/logo.png" alt="23creativeStudio" width={110} height={60} style={{ height: 60, width: "auto", marginBottom: 14 }} />
              <p className="fbrand-tag">The complete digital growth system. Brand. Website. Marketing. Content. Optimization. All connected.</p>
              <div className="fsocial">
                {site.social.map((s) => (<a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><Social name={s.label} /></a>))}
              </div>
            </div>
            <div>
              <h4>The Growth System</h4>
              <ul>{footerServices.map((l) => (<li key={l.label}><a href={l.href}>{l.label}</a></li>))}</ul>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#top">Home</a></li>
                <li><a href="#team">About</a></li>
                <li><a href="#process">Insights</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
                <li><a href={site.phoneHref}>{site.phone}</a></li>
                <li>{site.address[0]}</li>
                <li>{site.address[1]}</li>
              </ul>
            </div>
          </div>
          <div className="wordmark" aria-hidden="true">
            two three<span className="wordmark-stripe" />
          </div>
          <div className="fbottom">
            <span>© 2026 23creativeStudio. All rights reserved.</span>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Preferences</a>
          </div>
        </div>
      </footer>

      <AskPill />
      <Reveal />
    </>
  );
}
