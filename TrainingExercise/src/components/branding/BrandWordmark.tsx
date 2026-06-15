import classNames from 'classnames';
import styles from './BrandWordmark.module.scss';

type BrandWordmarkProps = {
  variant: 'onDark' | 'onLight';
  size: 'header' | 'hero' | 'footer';
  className?: string;
};

export function BrandWordmark({
  variant,
  size,
  className = '',
}: BrandWordmarkProps) {
  return (
    <span
      className={classNames(
        styles.wordmark,
        styles[variant],
        styles[size],
        className,
      )}
    >
      <span className={classNames(styles.main, styles[`main--${size}`])}>
        Dolcegel
      </span>
      <span className={classNames(styles.sub, styles[`sub--${size}`])}>
        Elite
      </span>
    </span>
  );
}
