import { CSSProperties, MouseEvent, useCallback } from 'react';

const DEFAULT_MAX_TILT_DEG = 6;
const EMPTY_STYLE: CSSProperties = {};

export function useCardTilt3D(maxTiltDeg = DEFAULT_MAX_TILT_DEG) {
  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * (maxTiltDeg * 2);
      const rotateX = (0.5 - py) * (maxTiltDeg * 2);

      el.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
      el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-opacity', '1');
    },
    [maxTiltDeg]
  );

  const onMouseLeave = useCallback((e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--glare-opacity', '0');
  }, []);

  return { tiltStyle: EMPTY_STYLE, onMouseMove, onMouseLeave };
}
