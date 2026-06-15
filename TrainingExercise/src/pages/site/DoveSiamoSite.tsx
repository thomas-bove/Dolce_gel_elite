import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { useTranslation } from 'react-i18next';
import styles from './DoveSiamoSite.module.scss';

export function DoveSiamoSite() {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = t('site.doveSiamo.documentTitle');
  }, [t]);

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <Reveal>
            <span className={styles.eyebrow}>
              {t('site.doveSiamo.eyebrow')}
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={styles.heading}>
              {t('site.doveSiamo.city')}
              <br />
              {t('site.doveSiamo.region')}
            </h1>
          </Reveal>
        </div>
      </section>
      <section className={styles.mapSection}>
        <div className={styles.mapInner}>
          <div className={styles.mapFrame}>
            <iframe
              title={t('site.doveSiamo.mapTitle')}
              src="https://www.openstreetmap.org/export/embed.html?bbox=15.78%2C40.62%2C15.84%2C40.66&amp;layer=mapnik"
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <section className={styles.infoSection}>
        <div className={styles.infoInner}>
          <Reveal>
            <div className={styles.infoGroup}>
              <Row
                icon={<MapPin size={18} />}
                title={t('site.doveSiamo.address.label')}
              >
                {t('site.doveSiamo.address.line1')}
                <br />
                {t('site.doveSiamo.address.line2')}
              </Row>
              <Row
                icon={<Phone size={18} />}
                title={t('site.doveSiamo.phone.label')}
              >
                {t('site.doveSiamo.phone.value')}
              </Row>
              <Row
                icon={<Mail size={18} />}
                title={t('site.doveSiamo.email.label')}
              >
                {t('site.doveSiamo.email.value')}
              </Row>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <Row
              icon={<Clock size={18} />}
              title={t('site.doveSiamo.orari.label')}
            >
              {t('site.doveSiamo.orari.week')}
              <br />
              {t('site.doveSiamo.orari.sunday')}
              <br />
              <span className={styles.rowNote}>
                {t('site.doveSiamo.orari.note')}
              </span>
            </Row>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}

function Row({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.row}>
      <div className={styles.rowIcon}>{icon}</div>
      <div>
        <div className={styles.rowLabel}>{title}</div>
        <div className={styles.rowBody}>{children}</div>
      </div>
    </div>
  );
}
