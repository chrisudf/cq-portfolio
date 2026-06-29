import Typewriter from "@/components/fx/Typewriter";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <span className="corner corner-tl" aria-hidden />
      <span className="corner corner-br" aria-hidden />
      <div className="side-hud" aria-hidden>
        SYS.STATUS // ONLINE — V2.0.77 — LAT 37.77 LON -122.41
      </div>

      <p className="eyebrow">Freelance · Consulting · Night City Remote</p>
      <h1 className="glitch" data-text="CHENG QIU">
        CHENG QIU
      </h1>
      <p className="role">
        Full-stack <b>software engineer</b>
      </p>
      <Typewriter />
      <p className="lede">
        I build <strong>fast, reliable web apps</strong> and ship MVPs from idea to
        production. Available for freelance projects and technical consulting —{" "}
        <strong>let&apos;s build something that runs.</strong>
      </p>
      <div className="cta-row">
        <a className="btn btn-primary" href="#work">
          View work →
        </a>
        <a className="btn btn-ghost" href="#contact">
          Start a project
        </a>
      </div>
    </section>
  );
}
