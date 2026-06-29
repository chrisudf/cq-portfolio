const Feed = () => (
  <>
    <span className="tag">[ MARKET.FEED ]</span>
    <span>
      BTC <span className="up">▲ 67,420</span>
    </span>
    <span>
      QQQ <span className="up">▲ 503.20</span>
    </span>
    <span>
      GL <span className="down">▼ 108.45</span>
    </span>
    <span className="tag">[ STACK ]</span>
    <span>TypeScript</span>
    <span>React</span>
    <span>Next.js</span>
    <span>Node</span>
    <span>Postgres</span>
    <span className="tag">[ NOW.PLAYING ]</span>
    <span>Edgerunners OST — &quot;I Really Want to Stay at Your House&quot;</span>
  </>
);

export default function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        <Feed />
        <Feed />
      </div>
    </div>
  );
}
