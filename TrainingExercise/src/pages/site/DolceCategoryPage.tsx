import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { GocceBeigeTitlePattern } from '@/components/branding/GocceBeigeTitlePattern';
import { EditorialCutoutProduct } from '@/components/catalog/EditorialCutoutProduct';
import {
  editorialProductAnchorId,
  findDolceCategory,
  type Product,
} from '@/lib/content';
import { useGetProductsQuery } from '@/api/apiSlice';
import { resolveMediaUrl } from '@/lib/mediaUrl';
import { useTranslation } from 'react-i18next';
import styles from './DolceCategoryPage.module.scss';

const API_CATEGORY_BY_DOLCE_SLUG: Record<string, string> = {
  mignon: 'mignon',
  gelato: 'gelati',
};

export function DolceCategoryPage() {
  const { t } = useTranslation();
  const { slug = '' } = useParams();
  const location = useLocation();
  const { data: products = [] } = useGetProductsQuery();
  const category = findDolceCategory(slug);

  useEffect(() => {
    document.title = category
      ? category.title + t('site.dolceCategory.documentTitleSuffix')
      : t('site.dolceCategory.documentTitleFallback');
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

  if (slug === 'torte') return <Navigate to="/dolce/torte" replace />;

  if (!category) {
    return (
      <SiteLayout>
        <div className={styles.notFound}>
          <div>
            <h1 className={styles.notFoundHeading}>
              {t('site.dolceCategory.notFound')}
            </h1>
            <Link to="/dolce" className={styles.notFoundLink}>
              {t('site.dolceCategory.backLink')}
            </Link>
          </div>
        </div>
      </SiteLayout>
    );
  }

  const apiCategoryId = API_CATEGORY_BY_DOLCE_SLUG[slug];
  const apiProducts = apiCategoryId
    ? products.filter((p) => p.categoryId === apiCategoryId && p.available)
    : [];

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <GocceBeigeTitlePattern className="z-0" />
        <div className={styles.heroInner}>
          <Reveal>
            <div className={styles.breadcrumb}>
              <Link to="/dolce" className={styles.breadcrumbLink}>
                {t('site.dolceCategory.breadcrumbParent')}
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
          {category.products.map((p: Product, i: number) => (
            <Reveal key={p.slug}>
              <EditorialCutoutProduct
                product={p}
                index={i}
                domId={editorialProductAnchorId(slug, p.slug)}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {apiProducts.length > 0 && (
        <section className={styles.showcaseSection}>
          <div className={styles.showcaseInner}>
            <Reveal>
              <span className={styles.showcaseEyebrow}>
                {t('site.dolceCategory.showcase')}
              </span>
              <h2 className={styles.showcaseHeading}>
                {t('site.dolceCategory.available')}
              </h2>
              <p className={styles.showcaseNote}>
                {t('site.dolceCategory.availableNote')}
              </p>
            </Reveal>
            <div className={styles.showcaseGrid}>
              {apiProducts.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 80}>
                  <Link
                    to={`/dolce/prodotto/${encodeURIComponent(p.id)}`}
                    className={styles.productCard}
                  >
                    <div className={styles.productCardImg}>
                      <div className={styles.productCardImgInner}>
                        <img
                          src={resolveMediaUrl(p.imageUrl)}
                          alt={p.name}
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <h3 className={styles.productName}>{p.name}</h3>
                    <p className={styles.productPrice}>
                      {p.price.toFixed(2)}
                      {t('site.dolceCategory.priceSuffix')}
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={styles.ctaSection}>
        <Reveal>
          <h2 className={styles.ctaHeading}>
            {t('site.dolceCategory.customHeading')}
          </h2>
          <Link to="/contatti" className={styles.ctaBtn}>
            {t('site.dolceCategory.customCta')} <ArrowRight size={14} />
          </Link>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
