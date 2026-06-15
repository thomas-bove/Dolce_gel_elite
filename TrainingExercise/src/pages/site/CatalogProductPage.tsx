import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { BrandPattern } from '@/components/branding/BrandPattern';
import { useGetProductQuery } from '@/api/apiSlice';
import { resolveMediaUrl } from '@/lib/mediaUrl';
import { useTranslation } from 'react-i18next';
import styles from './CatalogProductPage.module.scss';

export function CatalogProductPage() {
  const { t } = useTranslation();
  const { id = '' } = useParams<{ id: string }>();
  const {
    data: product,
    isLoading,
    isError,
  } = useGetProductQuery(id, { skip: !id });

  useEffect(() => {
    document.title = product
      ? product.name + t('site.product.documentTitleSuffix')
      : t('site.product.documentTitleFallback');
  }, [product, t]);

  if (isLoading) {
    return (
      <SiteLayout>
        <div className={styles.loading}>{t('site.product.loading')}</div>
      </SiteLayout>
    );
  }

  if (isError || !product) {
    return (
      <SiteLayout>
        <div className={styles.notFound}>
          <h1 className={styles.notFoundHeading}>
            {t('site.product.notFound')}
          </h1>
          <Link to="/dolce" className={styles.notFoundLink}>
            {t('site.product.backLink')}
          </Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className={styles.productSection}>
        <BrandPattern opacity={0.06} />
        <div className={styles.productInner}>
          <Reveal>
            <div className={styles.productImg}>
              <img src={resolveMediaUrl(product.imageUrl)} alt={product.name} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/dolce" className={styles.breadcrumbLink}>
              {t('site.product.breadcrumbParent')}
            </Link>
            <h1 className={styles.productName}>{product.name}</h1>
            <p className={styles.productPrice}>
              {product.price.toFixed(2)}
              {t('site.product.priceSuffix')}
            </p>
            <p className={styles.productDesc}>{product.description}</p>

            {product.ingredients && (
              <div className={styles.productMeta}>
                <span className={styles.metaLabel}>
                  {t('site.product.ingredients')}
                </span>
                <p className={styles.metaText}>{product.ingredients}</p>
              </div>
            )}

            {product.allergens && (
              <div className={styles.productMeta}>
                <span className={styles.metaLabel}>
                  {t('site.product.allergens')}
                </span>
                <p className={styles.metaTextSmall}>{product.allergens}</p>
              </div>
            )}

            <div className={styles.badges}>
              {product.isSeasonal && (
                <span className={styles.badge}>
                  {t('site.product.seasonal')}
                </span>
              )}
              {product.madeToOrder && (
                <span className={styles.badge}>
                  {t('site.product.onOrder')}
                </span>
              )}
              {!product.available && (
                <span className={styles.badgeDanger}>
                  {t('site.product.unavailable')}
                </span>
              )}
            </div>

            <Link to="/contatti" className={styles.ctaBtn}>
              {t('site.product.cta')} <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
