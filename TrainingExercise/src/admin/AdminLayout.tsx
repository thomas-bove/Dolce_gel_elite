import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './adminLayout.module.css';

export function AdminLayout() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem('dolcegel_admin_token');
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className={styles.shell}>
      <header className={styles.top}>
        <span className={styles.brand}>Dolcegel admin</span>
        <nav className={styles.nav}>
          <Link to="/admin/prodotti">{t('admin.nav.prodotti')}</Link>
          <Link to="/admin/categorie">{t('admin.nav.categorie')}</Link>
          <Link to="/">{t('admin.nav.vetrina')}</Link>
          <button type="button" onClick={logout} className={styles.logout}>
            Esci
          </button>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
