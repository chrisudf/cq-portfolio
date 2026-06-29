import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/content/site";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <SectionHeading
        code="04"
        kicker="Contact"
        title="Start a project"
        sub="Tell me what you're building. I usually reply within a day."
      />
      <div className="contact-grid">
        <ContactForm />
        <div className="contact-side">
          <p className="about-bio">
            Prefer email, or just want to say hi? Reach out directly or connect on the links below.
          </p>
          <p style={{ marginTop: 20 }}>
            <span className="k">Direct</span>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p style={{ marginTop: 16 }}>
            <span className="k">Elsewhere</span>
            <br />
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>{" "}
            ·{" "}
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>{" "}
            ·{" "}
            <a href={site.socials.x} target="_blank" rel="noopener noreferrer">
              X
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
