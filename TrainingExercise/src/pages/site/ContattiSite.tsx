import { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowRight,
  Instagram,
  Facebook,
} from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { useTranslation } from 'react-i18next';
import styles from './ContattiSite.module.scss';

export function ContattiSite() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  useEffect(() => {
    document.title = t('site.contatti.documentTitle');
  }, [t]);

  return (
    <SiteLayout>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <Reveal>
            <span className={styles.eyebrow}>{t('site.contatti.eyebrow')}</span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={styles.heading}>{t('site.contatti.heading')}</h1>
          </Reveal>
          <Reveal delay={200}>
            <p className={styles.body}>{t('site.contatti.body')}</p>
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
                  {t('site.contatti.form.name')}
                  {t('site.contatti.form.required')}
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
                  {t('site.contatti.form.email')}
                  {t('site.contatti.form.required')}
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
                  {t('site.contatti.form.phone')}
                </span>
                <input name="phone" type="tel" className={styles.fieldInput} />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t('site.contatti.form.occasion')}
                </span>
                <input
                  name="occasion"
                  type="text"
                  placeholder={t('site.contatti.form.occasionPlaceholder')}
                  className={styles.fieldInput}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>
                  {t('site.contatti.form.message')}
                  {t('site.contatti.form.required')}
                </span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className={styles.fieldTextarea}
                />
              </label>
              <button type="submit" className={styles.submitBtn}>
                {sent
                  ? t('site.contatti.form.success')
                  : t('site.contatti.form.submit')}{' '}
                <ArrowRight size={14} />
              </button>
            </form>
          </Reveal>

          <Reveal delay={200}>
            <aside className={styles.aside}>
              <div className={styles.socialCard}>
                <p className={styles.socialCardLabel}>
                  {t('site.contatti.info.emailSocial')}
                </p>
                <ul className={styles.socialList}>
                  {(
                    [
                      {
                        href: 'mailto:dolcegelelite@gmail.com',
                        icon: <Mail size={20} strokeWidth={1.5} />,
                        label: t('site.contatti.info.emailAddress'),
                      },
                      {
                        href: 'https://www.instagram.com/dolcegelelite/',
                        icon: <Instagram size={20} strokeWidth={1.5} />,
                        label: t('site.contatti.info.instagram'),
                      },
                      {
                        href: 'https://www.facebook.com/DolcegelEpitaffioPotenza',
                        icon: <Facebook size={20} strokeWidth={1.5} />,
                        label: t('site.contatti.info.facebook'),
                      },
                    ] as const
                  ).map(({ href, icon, label }) => (
                    <li key={href}>
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={
                          href.startsWith('http')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        className={styles.socialRow}
                      >
                        <span className={styles.socialIcon}>{icon}</span>
                        <span className={styles.socialLabel}>{label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.infoBlock}>
                <div className={styles.infoLabel}>
                  {t('site.contatti.info.phone')}
                </div>
                <a href="tel:+390971123456" className={styles.infoLink}>
                  <Phone size={16} />
                  {t('site.contatti.info.phoneNumber')}
                </a>
              </div>

              <div className={styles.infoBlock}>
                <div className={styles.infoLabel}>
                  {t('site.contatti.info.whatsapp')}
                </div>
                <a
                  href="https://wa.me/390971123456"
                  className={styles.whatsappBtn}
                >
                  <MessageCircle size={14} />
                  {t('site.contatti.info.whatsappCta')}
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className={styles.mapInner}>
          <div className={styles.mapFrame}>
            <iframe
              title={t('site.contatti.info.map')}
              src="https://www.openstreetmap.org/export/embed.html?bbox=15.78%2C40.62%2C15.84%2C40.66&amp;layer=mapnik"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
