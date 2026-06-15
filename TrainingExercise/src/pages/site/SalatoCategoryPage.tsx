import { Link, useLocation, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { GocceBeigeTitlePattern } from '@/components/branding/GocceBeigeTitlePattern';
import { EditorialCutoutProduct } from '@/components/catalog/EditorialCutoutProduct';
import { editorialProductAnchorId, findSalatoCategory } from '@/lib/content';
import { useTranslation } from 'react-i18next';
import styles from './SalatoCategoryPage.module.scss';

export function SalatoCategoryPage() {
  const { t } = useTranslation();
  const { slug = '' } = useParams();
  const location = useLocation();
  const category = findSalatoCategory(slug);

  useEffect(() => {
    document.title = category
      ? category.title + t('site.salatoCategory.documentTitleSuffix')
      : t('site.salatoCategory.documentTitleFallback');
  }, [category, t]);

  useEffect(() => {
    if (!category) return;
    const raw = location.hash.replace(/^#/, '');
    if (!raw) return;
    const id = decodeURIComponent(raw);
    const el = document.getElementById(id);
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(raf);
  }, [category, location.hash]);

  if (!category) {
    return (
      <SiteLayout>
        <div className={styles.notFound}>
          <div>
            <h1 className={styles.notFoundHeading}>
              {t('site.salatoCategory.notFound')}
            </h1>
            <Link to="/salato" className={styles.notFoundLink}>
              {t('site.salatoCategory.backLink')}
            </Link>
          </div>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <GocceBeigeTitlePattern className="z-0" />
        <div className={styles.heroInner}>
          <Reveal>
            <div className={styles.breadcrumb}>
              <Link to="/salato" className={styles.breadcrumbLink}>
                {t('site.salatoCategory.breadcrumbParent')}
              </Link>
              <span className={styles.breadcrumbSpan}>{category.title}</span>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={styles.heading}>{category.title}</h1>
          </Reveal>
          <Reveal delay={250}>
            <p className={styles.body}>{category.desc}</p>
          </Reveal>
        </div>
      </section>

      <section className={styles.productsSection}>
        <div className={styles.productsInner}>
          {category.products.map((p, i) => (
            <Reveal key={p.slug}>
              <EditorialCutoutProduct
                product={p}
                index={i}
                domId={editorialProductAnchorId(category.slug, p.slug)}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
