import { CSSProperties, MouseEvent, useCallback, useState } from 'react';

const DEFAULT_MAX_TILT_DEG = 6;

export function useCardTilt3D(maxTiltDeg = DEFAULT_MAX_TILT_DEG) {
  const [tiltStyle, setTiltStyle] = useState<CSSProperties>({});

  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * (maxTiltDeg * 2);
      const rotateX = (0.5 - py) * (maxTiltDeg * 2);

      setTiltStyle({
        '--tilt-x': `${rotateX.toFixed(2)}deg`,
        '--tilt-y': `${rotateY.toFixed(2)}deg`,
        '--glare-x': `${(px * 100).toFixed(1)}%`,
        '--glare-y': `${(py * 100).toFixed(1)}%`,
        '--glare-opacity': '1',
      } as CSSProperties);
    },
    [maxTiltDeg]
  );

  const onMouseLeave = useCallback(() => {
    setTiltStyle({
      '--tilt-x': '0deg',
      '--tilt-y': '0deg',
      '--glare-opacity': '0',
    } as CSSProperties);
  }, []);

  return { tiltStyle, onMouseMove, onMouseLeave };
}
