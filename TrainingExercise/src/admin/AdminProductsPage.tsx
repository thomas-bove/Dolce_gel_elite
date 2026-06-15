import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  useDeleteProductMutation,
  useGetAdminProductsQuery,
} from '../api/apiSlice';
import styles from './adminPages.module.css';

const eur = (n: number) =>
  new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
  }).format(n);

export function AdminProductsPage() {
  const { t } = useTranslation();
  const { data: products = [], isLoading, error } = useGetAdminProductsQuery();
  const [deleteProduct, { isLoading: deleting }] = useDeleteProductMutation();

  return (
    <div>
      <div className={styles.toolbar}>
        <h1 className={styles.pageTitle}>Prodotti</h1>
        <Link to="/admin/prodotti/nuovo" className={styles.btn}>
          + Nuovo prodotto
        </Link>
      </div>
      {isLoading && <p>{t('admin.loading')}</p>}
      {error && <p>{t('admin.errorLoading')}</p>}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('admin.products.name')}</th>
              <th>{t('admin.products.category')}</th>
              <th>{t('admin.products.price')}</th>
              <th>{t('admin.products.status')}</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.categoryId}</td>
                <td>{eur(p.price)}</td>
                <td>
                  {!p.available && 'non disp. '}
                  {p.isSeasonal && 'stag. '}
                  {p.madeToOrder && 'ord. '}
                  {p.available && !p.isSeasonal && !p.madeToOrder && '—'}
                </td>
                <td>
                  <div className={styles.rowActions}>
                    <Link
                      to={`/admin/prodotti/${p.id}`}
                      className={styles.btnGhost}
                    >
                      Modifica
                    </Link>
                    <button
                      type="button"
                      className={`${styles.linkBtn} ${styles.danger}`}
                      disabled={deleting}
                      onClick={() => {
                        if (
                          window.confirm(
                            `Eliminare «${p.name}»? L’azione è irreversibile.`,
                          )
                        ) {
                          void deleteProduct(p.id);
                        }
                      }}
                    >
                      Elimina
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
