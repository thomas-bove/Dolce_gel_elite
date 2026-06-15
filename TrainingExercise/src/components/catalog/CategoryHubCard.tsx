import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import classNames from 'classnames';
import styles from './CategoryHubCard.module.scss';

type CategoryHubCardProps = {
  to: string;
  imageUrl: string;
  title: string;
  description: string;
  index: number;
  cta?: string;
};

export function CategoryHubCard({
  to,
  imageUrl,
  title,
  description,
  index,
  cta = 'Esplora',
}: CategoryHubCardProps) {
  const n = String(index + 1).padStart(2, '0');

  return (
    <Link to={to} className={classNames(styles.card)}>
      <div className={styles.cardImageWrapper}>
        <div className={styles.cardImageInner}>
          <img
            src={imageUrl}
            alt={title}
            loading="lazy"
            className={styles.cardImage}
          />
        </div>
      </div>
      <div className={styles.cardMeta}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <span className={styles.cardIndex}>{n}</span>
      </div>
      <p className={styles.cardDesc}>{description}</p>
      <div className={styles.cardCta}>
        {cta} <ArrowRight size={12} />
      </div>
    </Link>
  );
}
