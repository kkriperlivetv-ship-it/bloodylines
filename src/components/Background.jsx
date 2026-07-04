import { Suspense, lazy } from 'react';

// Dither is heavy (WebGL) — load it lazily so first paint is the photo scene.
const Dither = lazy(() => import('./Dither.jsx'));

/**
 * Integrated background scene:
 *   photo (graded + drifting)  →  animated dither noise (screen-blended)  →  crimson grade/vignette
 * The dither rides on top of the photo in `screen` mode so the still image
 * gains living motion and never reads like a flat pasted-on layer.
 */
export default function Background() {
  return (
    <div className="bg-stack" aria-hidden="true">
      <div className="bg-photo" />
      <div className="bg-dither">
        <Suspense fallback={null}>
          <Dither
            waveColor={[0.5, 0.5, 0.5]}
            waveSpeed={0.028}
            waveFrequency={2.4}
            waveAmplitude={0.32}
            colorNum={4}
            pixelSize={2.5}
            enableMouseInteraction
            mouseRadius={0.7}
          />
        </Suspense>
      </div>
      <div className="bg-grade" />
    </div>
  );
}
