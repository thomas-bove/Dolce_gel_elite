import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import classNames from 'classnames';
import { BrandWordmark } from '@/components/branding/BrandWordmark';
import styles from './SiteLayout.module.scss';

const PRIMARY_NAV = [
  { to: '/', labelKey: 'site.nav.home' },
  { to: '/chi-siamo', labelKey: 'site.nav.chiSiamo' },
  { to: '/dolce', labelKey: 'site.nav.dolce' },
  { to: '/salato', labelKey: 'site.nav.salato' },
  { to: '/catering', labelKey: 'site.nav.catering' },
  { to: '/contatti', labelKey: 'site.nav.contatti' },
] as const;

const SECONDARY_NAV = [
  { to: '/dove-siamo', labelKey: 'site.nav.doveSiamo' },
  { to: '/lavora-con-noi', labelKey: 'site.nav.lavoraConNoi' },
] as const;

function LangSwitcher({ overDark }: { overDark: boolean }) {
  const { i18n } = useTranslation();
  const current = i18n.language.startsWith('it') ? 'it' : 'en';

  return (
    <div className={styles.langSwitcher}>
      <button
        type="button"
        onClick={() => i18n.changeLanguage('it')}
        className={classNames(styles.langBtn, {
          [styles['langBtn--active']]: current === 'it',
          [styles['langBtn--onDark']]: overDark,
        })}
      >
        IT
      </button>
      <span
        className={classNames(styles.langDot, {
          [styles['langDot--onDark']]: overDark,
        })}
      >
        •
      </span>
      <button
        type="button"
        onClick={() => i18n.changeLanguage('en')}
        className={classNames(styles.langBtn, {
          [styles['langBtn--active']]: current === 'en',
          [styles['langBtn--onDark']]: overDark,
        })}
      >
        EN
      </button>
    </div>
  );
}

export function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 20);
    onS();
    window.addEventListener('scroll', onS, { passive: true });
    return () => window.removeEventListener('scroll', onS);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const scrolledVisual = scrolled || open;
  const overDarkHero =
    !scrolledVisual &&
    (location.pathname === '/' || location.pathname === '/catering');

  return (
    <header
      className={classNames(styles.header, {
        [styles['header--scrolled']]: scrolledVisual,
      })}
    >
      <div className={styles.headerInner}>
        <Link to="/" className={styles.wordmarkLink}>
          <BrandWordmark
            variant={overDarkHero ? 'onDark' : 'onLight'}
            size="header"
          />
        </Link>

        <nav className={styles.navPrimary}>
          {PRIMARY_NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                classNames(styles.navLink, {
                  [styles['navLink--active']]: isActive,
                  [styles['navLink--onDark']]: overDarkHero,
                })
              }
            >
              {t(n.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className={styles.navSecondary}>
          {SECONDARY_NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                classNames(styles.navLink, {
                  [styles['navLink--active']]: isActive,
                  [styles['navLink--onDark']]: overDarkHero,
                })
              }
            >
              {t(n.labelKey)}
            </NavLink>
          ))}
          <span
            className={classNames(styles.navDivider, {
              [styles['navDivider--onDark']]: overDarkHero,
            })}
          >
            |
          </span>
          <LangSwitcher overDark={overDarkHero} />
        </div>

        <button
          type="button"
          aria-label={t('site.nav.menu')}
          className={classNames(styles.menuBtn, {
            [styles['menuBtn--onDark']]: overDarkHero,
          })}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className={styles.mobileDrawer}>
          <nav className={styles.mobileNav}>
            {[...PRIMARY_NAV, ...SECONDARY_NAV].map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={styles.mobileNavLink}
              >
                {t(n.labelKey)}
              </Link>
            ))}
            <div className={styles.mobileLangRow}>
              <LangSwitcher overDark={false} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useTranslation();

  const primaryNav = [
    { to: '/', label: t('site.nav.home') },
    { to: '/chi-siamo', label: t('site.nav.chiSiamo') },
    { to: '/dolce', label: t('site.nav.dolce') },
    { to: '/salato', label: t('site.nav.salato') },
    { to: '/catering', label: t('site.nav.catering') },
    { to: '/contatti', label: t('site.nav.contatti') },
  ] as const;

  const secondaryNav = [
    { to: '/dove-siamo', label: t('site.nav.doveSiamo') },
    { to: '/lavora-con-noi', label: t('site.nav.lavoraConNoi') },
  ] as const;

  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div>
          <BrandWordmark variant="onDark" size="footer" />
          <p className={styles.footerTagline}>{t('site.footer.tagline')}</p>
        </div>
        <div>
          <h4 className={styles.footerColHeading}>
            {t('site.footer.navigation')}
          </h4>
          <ul className={styles.footerNavList}>
            {[...primaryNav, ...secondaryNav].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={styles.footerNavLink}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className={styles.footerColHeading}>
            {t('site.footer.contatti')}
          </h4>
          <ul className={styles.footerInfoList}>
            <li>{t('site.footer.address1')}</li>
            <li>{t('site.footer.address2')}</li>
            <li>{t('site.footer.phone')}</li>
            <li>{t('site.footer.email')}</li>
          </ul>
        </div>
        <div>
          <h4 className={styles.footerColHeading}>{t('site.footer.orari')}</h4>
          <ul className={styles.footerInfoList}>
            <li>{t('site.footer.orariWeek')}</li>
            <li>{t('site.footer.orariSunday')}</li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <div className={styles.footerBottomInner}>
          <span>
            {'© '}
            {new Date().getFullYear()} {t('site.footer.copyright')}
          </span>
          <span>{t('site.footer.location')}</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <Header />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}
