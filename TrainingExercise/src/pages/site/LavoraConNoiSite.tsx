import { useState, useEffect } from 'react';
import { ArrowRight, Upload } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { useTranslation } from 'react-i18next';
import styles from './LavoraConNoiSite.module.scss';

export function LavoraConNoiSite() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [file, setFile] = useState<string | null>(null);

  useEffect(() => {
    document.title = t('site.lavoraConNoi.documentTitle');
  }, [t]);

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <Reveal>
            <span className={styles.eyebrow}>
              {t('site.lavoraConNoi.eyebrow')}
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={styles.heading}>{t('site.lavoraConNoi.heading')}</h1>
          </Reveal>
          <Reveal delay={200}>
            <p className={styles.body}>{t('site.lavoraConNoi.body')}</p>
          </Reveal>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className={styles.formInner}>
          <Reveal>
            <form
              className={styles.form}
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t('site.lavoraConNoi.form.name')}
                  {t('site.lavoraConNoi.form.required')}
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  className={styles.fieldInput}
                />
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t('site.lavoraConNoi.form.email')}
                  {t('site.lavoraConNoi.form.required')}
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  className={styles.fieldInput}
                />
              </label>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t('site.lavoraConNoi.form.phone')}
                </span>
                <input name="phone" type="tel" className={styles.fieldInput} />
              </label>

              <div className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t('site.lavoraConNoi.form.cv')}
                </span>
                <div className={styles.cvRow}>
                  <span className={styles.cvFilename}>
                    {file ?? t('site.lavoraConNoi.form.noFile')}
                  </span>
                  <label className={styles.cvUploadLabel}>
                    <Upload size={14} />
                    {t('site.lavoraConNoi.form.upload')}
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className={styles.cvInput}
                      onChange={(e) =>
                        setFile(e.target.files?.[0]?.name ?? null)
                      }
                    />
                  </label>
                </div>
              </div>

              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t('site.lavoraConNoi.form.message')}
                </span>
                <textarea
                  name="message"
                  rows={4}
                  className={styles.fieldTextarea}
                />
              </label>

              <button type="submit" className={styles.submitBtn}>
                {sent
                  ? t('site.lavoraConNoi.form.success')
                  : t('site.lavoraConNoi.form.submit')}{' '}
                <ArrowRight size={14} />
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
