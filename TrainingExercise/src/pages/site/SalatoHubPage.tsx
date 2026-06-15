import { useEffect } from 'react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { GocceBeigeTitlePattern } from '@/components/branding/GocceBeigeTitlePattern';
import { CategoryHubCard } from '@/components/catalog/CategoryHubCard';
import { salatoCategories } from '@/lib/content';
import salatoPhoto from '@/assets/category-salato.jpg';
import aboutPhoto from '@/assets/about-laboratory.jpg';
import cakePhoto from '@/assets/cake-1.jpg';
import { useTranslation } from 'react-i18next';
import styles from './SalatoHubPage.module.scss';

export function SalatoHubPage() {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = t('site.salato.documentTitle');
  }, [t]);

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden>
          <img
            src={salatoPhoto}
            alt=""
            className={`${styles.heroBgImg} ${styles['heroBgImg--dim1']}`}
          />
          <img
            src={aboutPhoto}
            alt=""
            className={`${styles.heroBgImg} ${styles['heroBgImg--dim2']}`}
          />
          <img
            src={cakePhoto}
            alt=""
            className={`${styles.heroBgImg} ${styles['heroBgImg--dim1']}`}
          />
        </div>
        <div className={styles.heroBgGrad1} />
        <div className={styles.heroBgGrad2} />
        <GocceBeigeTitlePattern className="z-[3]" />
        <div className={styles.heroInner}>
          <Reveal>
            <span className={styles.eyebrow}>{t('site.salato.eyebrow')}</span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={styles.heading}>
              {t('site.salato.heading1')}
              <br />
              {t('site.salato.heading2')}
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className={styles.body}>{t('site.salato.body')}</p>
          </Reveal>
        </div>
      </section>
      <section className={styles.grid}>
        <div className={styles.gridInner}>
          {salatoCategories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 80}>
              <CategoryHubCard
                to={`/salato/${c.slug}`}
                imageUrl={c.cover}
                title={c.title}
                description={c.desc}
                index={i}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
