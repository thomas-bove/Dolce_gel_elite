import classNames from 'classnames';
import type { Product } from '@/lib/content';
import styles from './EditorialCutoutProduct.module.scss';

type EditorialCutoutProductProps = {
  product: Product;
  index: number;
  domId?: string;
};

export function EditorialCutoutProduct({
  product,
  index,
  domId,
}: EditorialCutoutProductProps) {
  const imageOnRight = index % 2 === 1;

  return (
    <article id={domId} className={styles.article}>
      <div
        className={classNames(styles.imageCol, {
          [styles['imageCol--right']]: imageOnRight,
        })}
      >
        <div className={styles.imageFrame}>
          <img
            src={product.img}
            alt={product.name}
            loading="lazy"
            className={styles.image}
          />
        </div>
      </div>
      <div
        className={classNames(styles.textCol, {
          [styles['textCol--left']]: imageOnRight,
        })}
      >
        <h3 className={styles.title}>{product.name}</h3>
        <p className={styles.desc}>{product.desc}</p>
        {product.ingredients && product.ingredients.length > 0 && (
          <ul
            className={styles.ingredients}
            aria-label={`Ingredienti: ${product.ingredients.join(', ')}`}
          >
            {product.ingredients.map((ing, i) => (
              <li key={ing} className={styles.ingredientItem}>
                <span className={styles.ingredientSep} aria-hidden>
                  {i === 0 ? '· ' : ' · '}
                </span>
                {ing}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
