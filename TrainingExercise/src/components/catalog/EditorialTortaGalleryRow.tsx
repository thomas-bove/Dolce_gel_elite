import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import type { Product } from '@/lib/content';
import styles from './EditorialTortaGalleryRow.module.scss';

export function EditorialTortaGalleryRow({
  cake,
  index,
}: {
  cake: Product;
  index: number;
}) {
  const { t } = useTranslation();
  const imageOnRight = index % 2 === 1;

  return (
    <article className={styles.article}>
      <div
        className={classNames(styles.imageCol, {
          [styles['imageCol--right']]: imageOnRight,
        })}
      >
        <div className={styles.imageFrame}>
          <img src={cake.img} alt={cake.name} loading="lazy" />
        </div>
      </div>
      <div
        className={classNames(styles.textCol, {
          [styles['textCol--left']]: imageOnRight,
        })}
      >
        <span className={styles.eyebrow}>
          Creazione {String(index + 1).padStart(2, '0')}
        </span>
        <h2 className={styles.title}>{cake.name}</h2>
        <p className={styles.desc}>{cake.desc}</p>
        <Link to="/dolce/torte/gusti" className={styles.cta}>
          {t('site.torteGusti.cta')} <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
