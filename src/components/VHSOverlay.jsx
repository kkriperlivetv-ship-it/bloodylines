/**
 * Global VHS treatment applied over the whole app: film grain, scanlines,
 * a rolling brightness band, an occasional tracking glitch, vignette + flicker.
 * Purely decorative, pointer-events: none, sits above content.
 */
export default function VHSOverlay() {
  return (
    <div className="vhs" aria-hidden="true">
      <div className="vhs-scan" />
      <div className="vhs-roll" />
      <div className="vhs-track" />
      <div className="vhs-grain" />
      <div className="vhs-flicker" />
      <div className="vhs-vignette" />
    </div>
  );
}
