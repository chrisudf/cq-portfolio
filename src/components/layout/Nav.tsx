export default function Nav() {
  return (
    <nav className="site-nav">
      <div className="brand">
        CQ<span>_</span>
      </div>
      <div className="nav-links">
        <a href="#services">services</a>
        <a href="#work">work</a>
        <a href="#about">about</a>
        <a href="#contact">contact</a>
      </div>
      <div className="status">
        <span className="dot" aria-hidden />
        AVAILABLE FOR WORK
      </div>
    </nav>
  );
}
