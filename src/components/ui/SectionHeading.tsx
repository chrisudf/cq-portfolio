type Props = {
  code: string;
  kicker: string;
  title: string;
  sub?: string;
};

export default function SectionHeading({ code, kicker, title, sub }: Props) {
  return (
    <div className="section-head">
      <div className="section-index">
        // {code} — {kicker}
      </div>
      <h2 className="section-title">{title}</h2>
      {sub ? <p className="section-sub">{sub}</p> : null}
    </div>
  );
}
