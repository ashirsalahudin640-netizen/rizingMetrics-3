/** Slow drifting light behind every page. Plain CSS transforms, so it costs the page nothing. */
export default function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="ambient-cool" />
      <span className="ambient-warm" />
      <span className="ambient-light" />
    </div>
  );
}
