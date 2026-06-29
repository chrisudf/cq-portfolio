import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        © {new Date().getFullYear()} {site.name} // built in Night City
      </div>
      <div className="footer-links">
        <a href={site.socials.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={site.socials.x} target="_blank" rel="noopener noreferrer">
          X
        </a>
        <a href={`mailto:${site.email}`}>Email</a>
      </div>
    </footer>
  );
}
