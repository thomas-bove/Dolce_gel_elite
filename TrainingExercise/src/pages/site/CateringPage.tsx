import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { useTranslation } from 'react-i18next';
import { categories } from '@/lib/content';
import styles from './CateringPage.module.scss';

const CATERING_TAG_KEYS = [
  'matrimoni',
  'compleanni',
  'eventiAziendali',
  'cerimonie',
] as const;

export function CateringPage() {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = t('site.catering.documentTitle');
  }, [t]);

  const cateringImage = categories.find((c) => c.slug === 'catering')?.image;

  return (
    <SiteLayout>
      <section className={styles.hero}>
        {cateringImage && (
          <img
            src={cateringImage}
            alt=""
            loading="eager"
            className={styles.heroBgImg}
          />
        )}
        <div className={styles.heroBgGrad} />
        <div className={styles.heroInner}>
          <Reveal>
            <div className={styles.heroContent}>
              <span className={styles.eyebrow}>
                {t('site.catering.eyebrow')}
              </span>
              <h1 className={styles.heading}>
                {t('site.catering.heading1')}
                <br />
                {t('site.catering.heading2')}
              </h1>
              <p className={styles.body}>{t('site.catering.body')}</p>
              <div className={styles.tags}>
                {CATERING_TAG_KEYS.map((key) => (
                  <div key={key} className={styles.tag}>
                    {t(`site.catering.tags.${key}`)}
                  </div>
                ))}
              </div>
              <Link to="/contatti" className={styles.cta}>
                {t('site.catering.cta')} <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
