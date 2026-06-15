import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { EditorialTortaGalleryRow } from '@/components/catalog/EditorialTortaGalleryRow';
import { findTortaCategory } from '@/lib/content';
import { useTranslation } from 'react-i18next';
import styles from './DolceTorteCategoryPage.module.scss';

export function DolceTorteCategoryPage() {
  const { t } = useTranslation();
  const { category: categorySlug = '' } = useParams<{ category: string }>();
  const category = findTortaCategory(categorySlug);

  useEffect(() => {
    document.title = category
      ? t('site.torteCategory.documentTitlePrefix') +
        category.title +
        t('site.torteCategory.documentTitleSuffix')
      : t('site.torteCategory.documentTitleFallback');
  }, [category, t]);

  if (!category) {
    return (
      <SiteLayout>
        <div className={styles.notFound}>
          <div>
            <h1 className={styles.notFoundHeading}>
              {t('site.torteCategory.notFound')}
            </h1>
            <Link to="/dolce/torte" className={styles.notFoundLink}>
              {t('site.torteCategory.backLink')}
            </Link>
          </div>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className={styles.heroSection}>
        <div className={styles.heroImgWrapper}>
          <img
            src={category.cover}
            alt={category.title}
            className={styles.heroImg}
          />
          <div className={styles.heroImgGrad} />
          <div className={styles.heroOverlay}>
            <Reveal>
              <div className={styles.breadcrumb}>
                <Link to="/dolce/torte" className={styles.breadcrumbLinkGold}>
                  {t('site.torteCategory.breadcrumbParent')}
                </Link>
                <span className={styles.breadcrumbSpan}>{category.title}</span>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <h1 className={styles.heroHeading}>{category.title}</h1>
            </Reveal>
            <Reveal delay={250}>
              <p className={styles.heroDesc}>{category.desc}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.cakesSection}>
        <div className={styles.cakesInner}>
          {category.cakes.map((cake, i) => (
            <Reveal key={cake.slug}>
              <EditorialTortaGalleryRow cake={cake} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <Reveal>
          <h2 className={styles.ctaHeading}>
            {t('site.torteCategory.customHeading')}
          </h2>
          <p className={styles.ctaBody}>{t('site.torteCategory.customBody')}</p>
          <div className={styles.ctaButtons}>
            <Link to="/contatti" className={styles.ctaBtnPrimary}>
              {t('site.torteCategory.customCta')} <ArrowRight size={14} />
            </Link>
            <Link to="/dolce/torte/gusti" className={styles.ctaBtnOutline}>
              {t('site.torteCategory.flavoursCta')} <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
