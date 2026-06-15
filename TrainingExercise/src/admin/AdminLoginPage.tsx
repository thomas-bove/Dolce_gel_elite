import { FormEvent, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useLoginMutation } from '../api/apiSlice';
import styles from './adminPages.module.css';

export function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [login, { isLoading, error }] = useLoginMutation();
  const navigate = useNavigate();
  const location = useLocation();
  const from =
    (location.state as { from?: { pathname: string } } | null)?.from
      ?.pathname ?? '/admin/prodotti';

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const res = await login({ password }).unwrap();
      localStorage.setItem('dolcegel_admin_token', res.accessToken);
      navigate(from, { replace: true });
    } catch {
      /* handled by UI */
    }
  }

  return (
    <div className={styles.loginWrap}>
      <div className={styles.loginCard}>
        <h1 className={styles.loginTitle}>Dolcegel — area staff</h1>
        <p className={styles.loginHint}>
          Inserisci la password amministratore.
        </p>
        <form onSubmit={onSubmit} className={styles.loginForm}>
          <label className={styles.label}>
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
            />
          </label>
          {error && <p className={styles.formError}>Accesso negato.</p>}
          <button
            type="submit"
            className={styles.btnPrimary}
            disabled={isLoading}
          >
            {isLoading ? 'Accesso…' : 'Entra'}
          </button>
        </form>
        <Link to="/" className={styles.backLink}>
          ← Torna alla vetrina
        </Link>
      </div>
    </div>
  );
}
