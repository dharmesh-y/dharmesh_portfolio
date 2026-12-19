/** Fixed background scene: floating gradient orbs + subtle grid + noise. */
export default function Orbs() {
  return (
    <div className="bg-scene" aria-hidden="true">
      <div className="orb orb-violet" />
      <div className="orb orb-blue" />
      <div className="orb orb-cyan" />
      <div className="orb orb-pink" />
      <div className="bg-grid" />
      <div className="bg-noise" />
    </div>
  );
}
