import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import about from '@/assets/about-laboratory.jpg';
import cake from '@/assets/cake-1.jpg';
import gelato from '@/assets/gallery-gelato.jpg';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import styles from './ChiSiamoSite.module.scss';

const TIMELINE_YEARS = ['2005', '2010', '2015', '2020', '2025'] as const;

export function ChiSiamoSite() {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = t('site.chiSiamo.documentTitle');
  }, [t]);

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <Reveal>
            <span className={styles.eyebrow}>{t('site.chiSiamo.eyebrow')}</span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={styles.heroHeading}>
              {t('site.chiSiamo.heading1')}
              <br />
              <em>{t('site.chiSiamo.heading2')}</em>
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className={styles.heroBody}>{t('site.chiSiamo.body')}</p>
            <p className={styles.heroSub}>{t('site.chiSiamo.sub')}</p>
          </Reveal>
        </div>
      </section>

      <section className={styles.fullImg}>
        <Reveal>
          <div className={styles.fullImgZoom}>
            <img src={about} alt={t('site.chiSiamo.imgAlt')} />
          </div>
        </Reveal>
      </section>

      <section className={styles.origin}>
        <div className={styles.originInner}>
          <Reveal>
            <div>
              <span className={styles.originEyebrow}>
                {t('site.chiSiamo.origin.eyebrow')}
              </span>
              <h2 className={styles.originHeading}>
                {t('site.chiSiamo.origin.heading')}
              </h2>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className={styles.originText}>
              <p>{t('site.chiSiamo.origin.p1')}</p>
              <p>{t('site.chiSiamo.origin.p2')}</p>
              <p>{t('site.chiSiamo.origin.p3')}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.gallery}>
        <div className={styles.galleryInner}>
          <Reveal>
            <div className={styles.galleryImg}>
              <img src={cake} alt="" />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div
              className={classNames(
                styles.galleryImg,
                styles['galleryImg--offset'],
              )}
            >
              <img src={gelato} alt="" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.timeline}>
        <div className={styles.timelineInner}>
          <Reveal>
            <span className={styles.timelineEyebrow}>
              {t('site.chiSiamo.timeline.eyebrow')}
            </span>
            <h2 className={styles.timelineHeading}>
              {t('site.chiSiamo.timeline.heading')}
            </h2>
          </Reveal>
          <div className={styles.timelineList}>
            {TIMELINE_YEARS.map((year, i) => (
              <Reveal key={year} delay={i * 80}>
                <div className={styles.timelineRow}>
                  <div className={styles.timelineYear}>
                    {t(`site.chiSiamo.timeline.events.${year}.year`)}
                  </div>
                  <div>
                    <h3 className={styles.timelineTitle}>
                      {t(`site.chiSiamo.timeline.events.${year}.title`)}
                    </h3>
                    <p className={styles.timelineDesc}>
                      {t(`site.chiSiamo.timeline.events.${year}.desc`)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <Reveal>
          <h2 className={styles.ctaHeading}>
            {t('site.chiSiamo.ctaLabHeading')}
          </h2>
          <Link to="/contatti" className={styles.ctaBtn}>
            {t('site.chiSiamo.cta')} <ArrowRight size={14} />
          </Link>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
