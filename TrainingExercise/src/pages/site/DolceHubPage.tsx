import { useEffect } from 'react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { GocceBeigeTitlePattern } from '@/components/branding/GocceBeigeTitlePattern';
import { CategoryHubCard } from '@/components/catalog/CategoryHubCard';
import { dolceCategories } from '@/lib/content';
import { useTranslation } from 'react-i18next';
import styles from './DolceHubPage.module.scss';

export function DolceHubPage() {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = t('site.dolce.documentTitle');
  }, [t]);

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <GocceBeigeTitlePattern className="z-0" />
        <div className={styles.heroInner}>
          <Reveal>
            <span className={styles.eyebrow}>{t('site.dolce.eyebrow')}</span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={styles.heading}>
              {t('site.dolce.heading1')}
              <br />
              {t('site.dolce.heading2')}
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className={styles.body}>{t('site.dolce.body')}</p>
          </Reveal>
        </div>
      </section>
      <section className={styles.grid}>
        <div className={styles.gridInner}>
          {dolceCategories.map((c, i) => {
            const to = c.slug === 'torte' ? '/dolce/torte' : `/dolce/${c.slug}`;
            return (
              <Reveal key={c.slug} delay={i * 80}>
                <CategoryHubCard
                  to={to}
                  imageUrl={c.cover}
                  title={c.title}
                  description={c.desc}
                  index={i}
                />
              </Reveal>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
