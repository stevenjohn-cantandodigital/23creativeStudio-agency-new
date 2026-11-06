import { ArrowUR, Social } from "./icons";
import { site, journey } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <a href="/#contact" className="partner"><span>Talk With Our Team</span><ArrowUR size={34} /></a>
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
            <ul>{journey.map((j) => (<li key={j.slug}><a href={`/system/${j.slug}/`}>{j.name}</a></li>))}</ul>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/#team">About</a></li>
              <li><a href="/#process">Insights</a></li>
              <li><a href="/#contact">Contact</a></li>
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
  );
}
