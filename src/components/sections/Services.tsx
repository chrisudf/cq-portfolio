import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/content/services";

export default function Services() {
  return (
    <section className="section" id="services">
      <SectionHeading
        code="01"
        kicker="Services"
        title="What I can build for you"
        sub="Engineering, translated into things you can hire for. Pick a lane or mix them."
      />
      <div className="grid-cards">
        {services.map((s) => (
          <article className="panel" key={s.num}>
            <div className="panel-num">{s.num}</div>
            <h3 className="panel-title">{s.title}</h3>
            <p className="panel-text">{s.text}</p>
            <ul className="panel-list">
              {s.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
