import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { useTranslation } from 'react-i18next';
import styles from './NotFoundSite.module.scss';

export function NotFoundSite() {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = t('site.notFound.documentTitle');
  }, [t]);

  return (
    <SiteLayout>
      <div className={styles.page}>
        <div className={styles.content}>
          <h1 className={styles.code}>{t('site.notFound.code')}</h1>
          <h2 className={styles.heading}>{t('site.notFound.heading')}</h2>
          <p className={styles.body}>{t('site.notFound.body')}</p>
          <div className={styles.ctaWrapper}>
            <Link to="/" className={styles.cta}>
              {t('site.notFound.cta')}
            </Link>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
