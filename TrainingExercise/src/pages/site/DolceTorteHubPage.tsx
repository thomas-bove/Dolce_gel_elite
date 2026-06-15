import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { BrandPattern } from '@/components/branding/BrandPattern';
import { GocceBeigeTitlePattern } from '@/components/branding/GocceBeigeTitlePattern';
import { CategoryHubCard } from '@/components/catalog/CategoryHubCard';
import { torteCategories } from '@/lib/content';
import { useTranslation } from 'react-i18next';
import styles from './DolceTorteHubPage.module.scss';

export function DolceTorteHubPage() {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = t('site.torte.documentTitle');
  }, [t]);

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <BrandPattern opacity={0.05} />
        <div className={styles.heroInner}>
          <Reveal>
            <div className={styles.breadcrumb}>
              <Link to="/dolce" className={styles.breadcrumbLink}>
                {t('site.torte.breadcrumbParent')}
              </Link>
              <span className={styles.breadcrumbSpan}>Torte</span>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={styles.heading}>
              {t('site.torte.heading1')}
              <br />
              {t('site.torte.heading2')}
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className={styles.body}>{t('site.torte.body')}</p>
          </Reveal>
        </div>
      </section>

      <section className={styles.grid}>
        <div className={styles.gridInner}>
          {torteCategories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70}>
              <CategoryHubCard
                to={`/dolce/torte/${c.slug}`}
                imageUrl={c.cover}
                title={c.title}
                description={c.desc}
                index={i}
                cta={t('site.torte.ctaCreations')}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.flavoursSection}>
        <GocceBeigeTitlePattern className="z-0" opacity={0.018} />
        <div className={styles.flavoursInner}>
          <Reveal>
            <span className={styles.flavoursEyebrow}>
              {t('site.torte.flavoursHeading')}
            </span>
            <h2 className={styles.flavoursHeading}>
              {t('site.torte.flavoursSubheading')}
            </h2>
            <p className={styles.flavoursBody}>
              {t('site.torte.flavoursBody')}
            </p>
            <Link to="/dolce/torte/gusti" className={styles.flavoursCta}>
              {t('site.torte.flavoursCta')} <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
