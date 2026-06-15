import { FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
} from '../api/apiSlice';
import styles from './adminPages.module.css';

export function AdminCategoriesPage() {
  const { t } = useTranslation();
  const { data: categories = [], isLoading } = useGetCategoriesQuery();
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [newId, setNewId] = useState('');
  const [newName, setNewName] = useState('');

  async function onAdd(e: FormEvent) {
    e.preventDefault();
    if (!newId.trim() || !newName.trim()) {
      return;
    }
    try {
      await createCategory({
        id: newId.trim().toLowerCase().replace(/\s+/g, '-'),
        name: newName.trim(),
      }).unwrap();
      setNewId('');
      setNewName('');
    } catch {
      window.alert('Impossibile creare la categoria (id duplicato?).');
    }
  }

  return (
    <div>
      <h1 className={styles.pageTitle}>Categorie</h1>
      <form className={styles.catForm} onSubmit={onAdd}>
        <label className={styles.label}>
          Id slug
          <input
            className={styles.input}
            value={newId}
            onChange={(e) => setNewId(e.target.value)}
            placeholder="es. speciali"
          />
        </label>
        <label className={styles.label}>
          Nome
          <input
            className={styles.input}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={t('admin.categories.namePlaceholder')}
          />
        </label>
        <button type="submit" className={styles.btn}>
          Aggiungi
        </button>
      </form>
      {isLoading && <p>{t('admin.loading')}</p>}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('admin.categories.id')}</th>
              <th>{t('admin.categories.name')}</th>
              <th>{t('admin.categories.order')}</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <CategoryRow
                key={c.id}
                c={c}
                onSave={async (name, sortOrder) => {
                  try {
                    await updateCategory({
                      id: c.id,
                      name,
                      sortOrder,
                    }).unwrap();
                  } catch {
                    window.alert('Salvataggio fallito.');
                  }
                }}
                onDelete={async () => {
                  if (
                    window.confirm(
                      `Eliminare la categoria «${c.name}»? Solo se non ha prodotti.`,
                    )
                  ) {
                    try {
                      await deleteCategory(c.id).unwrap();
                    } catch {
                      window.alert(
                        'Eliminazione non riuscita: verifica che non ci siano prodotti collegati.',
                      );
                    }
                  }
                }}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CategoryRow({
  c,
  onSave,
  onDelete,
}: {
  c: { id: string; name: string; sortOrder: number };
  onSave: (name: string, sortOrder: number) => Promise<void>;
  onDelete: () => Promise<void>;
}) {
  const [name, setName] = useState(c.name);
  const [sortOrder, setSortOrder] = useState(c.sortOrder);
  return (
    <tr>
      <td>{c.id}</td>
      <td>
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </td>
      <td>
        <input
          type="number"
          className={styles.input}
          style={{ width: '5rem' }}
          value={sortOrder}
          onChange={(e) => setSortOrder(parseInt(e.target.value, 10) || 0)}
        />
      </td>
      <td>
        <div className={styles.rowActions}>
          <button
            type="button"
            className={styles.btn}
            onClick={() => onSave(name, sortOrder)}
          >
            Salva
          </button>
          <button
            type="button"
            className={`${styles.linkBtn} ${styles.danger}`}
            onClick={() => void onDelete()}
          >
            Elimina
          </button>
        </div>
      </td>
    </tr>
  );
}
