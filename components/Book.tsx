import ContactForm from "./ContactForm";
import { site } from "@/lib/content";

export default function Book() {
  return (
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
  );
}
