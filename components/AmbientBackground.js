// Soft gradients use transform/opacity only; no canvas, pointer tracking, or timers.
export default function AmbientBackground() {
  return <div className="ambient-background" aria-hidden="true">
    <div className="ambient-glow ambient-glow-blue" />
    <div className="ambient-glow ambient-glow-violet" />
    <div className="ambient-grid" />
    <div className="ambient-reticle">
      <span className="reticle-ring reticle-ring-outer" />
      <span className="reticle-ring reticle-ring-inner" />
      <span className="reticle-axis reticle-axis-x" />
      <span className="reticle-axis reticle-axis-y" />
      <span className="reticle-center">+</span>
    </div>
    <div className="ambient-rail ambient-rail-left"><span lang="ja">創造</span><i /><small>CREATE</small></div>
    <div className="ambient-rail ambient-rail-right"><small>EXPLORE</small><i /><span lang="ja">探求</span></div>
    <div className="ambient-trace ambient-trace-one"><span /></div>
    <div className="ambient-trace ambient-trace-two"><span /></div>
    <div className="ambient-stars">
      {[[12, 19], [31, 67], [48, 13], [66, 40], [82, 18], [91, 72], [7, 83], [56, 88]].map(([x, y], i) =>
        <span key={i} style={{ left: `${x}%`, top: `${y}%`, '--star-delay': `${i * -1.7}s` }} />
      )}
    </div>
  </div>;
}
