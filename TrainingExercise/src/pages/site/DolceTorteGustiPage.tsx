import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { GocceBeigeTitlePattern } from '@/components/branding/GocceBeigeTitlePattern';
import { flavours } from '@/lib/content';
import { useTranslation } from 'react-i18next';
import styles from './DolceTorteGustiPage.module.scss';

export function DolceTorteGustiPage() {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = t('site.torteGusti.documentTitle');
  }, [t]);

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <GocceBeigeTitlePattern className="z-0" />
        <div className={styles.heroInner}>
          <Reveal>
            <div className={styles.breadcrumb}>
              <Link to="/dolce" className={styles.breadcrumbLink}>
                {t('site.torteGusti.breadcrumb1')}
              </Link>
              <Link to="/dolce/torte" className={styles.breadcrumbLink}>
                {t('site.torteGusti.breadcrumb2')}
              </Link>
              <span className={styles.breadcrumbSpan}>
                {t('site.torteGusti.breadcrumb3')}
              </span>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={styles.heading}>{t('site.torteGusti.heading')}</h1>
          </Reveal>
          <Reveal delay={250}>
            <p className={styles.body}>{t('site.torteGusti.body')}</p>
          </Reveal>
        </div>
      </section>

      <section className={styles.flavoursGrid}>
        <div className={styles.flavoursGridInner}>
          {flavours.map((f, i) => (
            <Reveal key={f.name} delay={(i % 3) * 80}>
              <article className={styles.flavourArticle}>
                <div className={styles.flavourImg}>
                  <img src={f.img} alt={f.name} loading="lazy" />
                </div>
                <h3 className={styles.flavourName}>{f.name}</h3>
                <p className={styles.flavourDesc}>{f.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <GocceBeigeTitlePattern className="z-0" opacity={0.028} />
        <div className={styles.ctaInner}>
          <Reveal>
            <p className={styles.disclaimer}>
              {t('site.torteGusti.disclaimer')}
            </p>
            <Link to="/contatti" className={styles.cta}>
              {t('site.torteGusti.cta')} <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
