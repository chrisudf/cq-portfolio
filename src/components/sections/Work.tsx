import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

export default function Work() {
  return (
    <section className="section" id="work">
      <SectionHeading
        code="02"
        kicker="Work"
        title="Selected work"
        sub="A few projects that show how I think: problem, solution, result."
      />
      <div className="grid-cards">
        {projects.map((p) => (
          <article className="panel" key={p.slug}>
            <div className="work-meta">{p.meta}</div>
            <h3 className="panel-title">{p.name}</h3>
            <p className="panel-text">{p.summary}</p>
            <div className="work-prs">
              <div>
                <b>Problem</b>
                {p.problem}
              </div>
              <div>
                <b>Solution</b>
                {p.solution}
              </div>
              <div>
                <b>Result</b>
                {p.result}
              </div>
            </div>
            <div className="tags">
              {p.tech.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
            {p.link ? (
              <a className="work-link" href={p.link} target="_blank" rel="noopener noreferrer">
                View project →
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
