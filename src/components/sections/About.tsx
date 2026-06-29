import SectionHeading from "@/components/ui/SectionHeading";
import { interests } from "@/content/interests";

const SKILLS: Record<string, string[]> = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind"],
  Backend: ["Node.js", "Postgres", "REST / GraphQL", "Redis"],
  Infra: ["Vercel", "Docker", "AWS", "CI/CD"],
};

export default function About() {
  return (
    <section className="section" id="about">
      <SectionHeading
        code="03"
        kicker="About"
        title="The engineer behind the terminal"
        sub="[placeholder — drop in your real bio]"
      />
      <div className="about-grid">
        <div>
          <p className="about-bio">
            I&apos;m a full-stack software engineer with [X] years of experience building
            production web apps. By day I work on [company/domain]; on the side I take on
            select freelance and consulting work.
          </p>
          <p className="about-bio">
            I care about shipping things that are fast, reliable, and actually maintainable —
            and about being a straight, low-drama partner to work with.
          </p>
        </div>
        <div>
          {Object.entries(SKILLS).map(([group, items]) => (
            <div className="skill-group" key={group}>
              <h4>{group}</h4>
              <div className="tags">
                {items.map((i) => (
                  <span className="chip" key={i}>
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <div className="section-index">// off the clock</div>
        <div className="interests">
          {interests.map((it) => (
            <div className="interest" key={it.v}>
              <div className="k">{it.k}</div>
              <div className="v">{it.v}</div>
              <div className="d">{it.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
