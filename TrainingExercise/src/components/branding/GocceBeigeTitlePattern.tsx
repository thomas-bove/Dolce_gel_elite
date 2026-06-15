import classNames from 'classnames';
import patternUrl from '@/assets/branding/pattern-gocce-mega-soft.png';
import styles from './GocceBeigeTitlePattern.module.scss';

export function GocceBeigeTitlePattern({
  className = '',
  opacity = 0.022,
}: {
  className?: string;
  opacity?: number;
}) {
  return (
    <div
      className={classNames(styles.pattern, className)}
      aria-hidden
      style={{
        backgroundImage: `url("${patternUrl}")`,
        opacity,
      }}
    />
  );
}
