import { useId } from 'react';
import classNames from 'classnames';
import styles from './BrandPattern.module.scss';

export function BrandPattern({
  className = '',
  opacity = 0.26,
  scale = 120,
}: {
  className?: string;
  opacity?: number;
  scale?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const patternId = `brand-pattern-${uid}`;

  return (
    <svg
      aria-hidden
      className={classNames(styles.pattern, className)}
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width={scale}
          height={scale}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M0,${scale * 0.5} a${scale * 0.5},${scale * 0.5} 0 0 1 ${scale},0 L${scale * 0.7},${scale * 0.5} a${scale * 0.2},${scale * 0.2} 0 0 0 -${scale * 0.4},0 Z`}
            fill="var(--gold-muted)"
          />
          <path
            d={`M0,${scale * 0.5} a${scale * 0.5},${scale * 0.5} 0 0 0 ${scale},0 L${scale * 0.7},${scale * 0.5} a${scale * 0.2},${scale * 0.2} 0 0 1 -${scale * 0.4},0 Z`}
            fill="var(--gold)"
            opacity={0.85}
          />
          <path
            d={`M${scale * 0.5},${scale * 0.42} L${scale * 0.55},${scale * 0.5} L${scale * 0.5},${scale * 0.58} L${scale * 0.45},${scale * 0.5} Z`}
            fill="var(--cocoa-light)"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
