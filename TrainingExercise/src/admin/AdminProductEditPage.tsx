import { FormEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  useCreateProductMutation,
  useGetAdminProductQuery,
  useGetCategoriesQuery,
  useUpdateProductMutation,
} from '../api/apiSlice';
import type { Product } from '../types/product';
import styles from './adminPages.module.css';

const empty: Omit<Product, 'lastUpdated'> = {
  id: '',
  name: '',
  description: '',
  imageUrl: '',
  price: 0,
  categoryId: '',
  ingredients: '',
  allergens: '',
  isSeasonal: false,
  available: true,
  madeToOrder: false,
};

export function AdminProductEditPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isNew = id === 'nuovo';
  const { data: existing, isLoading } = useGetAdminProductQuery(id!, {
    skip: isNew || !id,
  });
  const { data: categories = [] } = useGetCategoriesQuery();
  const [createProduct, { isLoading: creating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();

  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (existing) {
      setForm({
        id: existing.id,
        name: existing.name,
        description: existing.description,
        imageUrl: existing.imageUrl,
        price: existing.price,
        categoryId: existing.categoryId,
        ingredients: existing.ingredients,
        allergens: existing.allergens,
        isSeasonal: existing.isSeasonal,
        available: existing.available,
        madeToOrder: existing.madeToOrder,
      });
    } else if (isNew) {
      setForm({
        ...empty,
        categoryId: categories[0]?.id ?? '',
      });
    }
  }, [existing, isNew, categories]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      if (isNew) {
        const payload = {
          name: form.name,
          description: form.description,
          imageUrl: form.imageUrl,
          price: form.price,
          categoryId: form.categoryId,
          ingredients: form.ingredients,
          allergens: form.allergens,
          isSeasonal: form.isSeasonal,
          available: form.available,
          madeToOrder: form.madeToOrder,
          ...(form.id.trim() ? { id: form.id.trim() } : {}),
        };
        await createProduct(payload).unwrap();
      } else if (id) {
        await updateProduct({
          id,
          patch: {
            name: form.name,
            description: form.description,
            imageUrl: form.imageUrl,
            price: form.price,
            categoryId: form.categoryId,
            ingredients: form.ingredients,
            allergens: form.allergens,
            isSeasonal: form.isSeasonal,
            available: form.available,
            madeToOrder: form.madeToOrder,
          },
        }).unwrap();
      }
      navigate('/admin/prodotti');
    } catch {
      window.alert('Salvataggio non riuscito. Controlla i campi e la rete.');
    }
  }

  if (!isNew && id && isLoading) {
    return <p>{t('admin.loading')}</p>;
  }

  return (
    <div>
      <div className={styles.toolbar}>
        <h1 className={styles.pageTitle}>
          {isNew ? 'Nuovo prodotto' : 'Modifica prodotto'}
        </h1>
        <Link to="/admin/prodotti" className={styles.btnGhost}>
          Annulla
        </Link>
      </div>
      <form className={styles.formGrid} onSubmit={onSubmit}>
        {isNew && (
          <label className={styles.label}>
            ID slug (opzionale, auto se vuoto)
            <input
              className={styles.input}
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
              placeholder="es. torta-rosa"
            />
          </label>
        )}
        <label className={styles.label}>
          Nome
          <input
            required
            className={styles.input}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
        <label className={styles.label}>
          URL immagine
          <input
            required
            className={styles.input}
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          />
        </label>
        <label className={styles.label}>
          Prezzo (€)
          <input
            required
            type="number"
            step="0.01"
            min="0"
            className={styles.input}
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: parseFloat(e.target.value) || 0 })
            }
          />
        </label>
        <label className={styles.label}>
          Categoria
          <select
            required
            className={styles.input}
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
          >
            <option value="">—</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.label}>
          Descrizione
          <textarea
            required
            className={`${styles.input} ${styles.textarea}`}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>
        <label className={styles.label}>
          Ingredienti principali
          <textarea
            required
            className={`${styles.input} ${styles.textarea}`}
            value={form.ingredients}
            onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
          />
        </label>
        <label className={styles.label}>
          Allergeni
          <textarea
            required
            className={`${styles.input} ${styles.textarea}`}
            value={form.allergens}
            onChange={(e) => setForm({ ...form, allergens: e.target.value })}
          />
        </label>
        <label className={styles.checkRow}>
          <input
            type="checkbox"
            checked={form.isSeasonal}
            onChange={(e) => setForm({ ...form, isSeasonal: e.target.checked })}
          />
          Stagionale
        </label>
        <label className={styles.checkRow}>
          <input
            type="checkbox"
            checked={form.available}
            onChange={(e) => setForm({ ...form, available: e.target.checked })}
          />
          Disponibile in vetrina
        </label>
        <label className={styles.checkRow}>
          <input
            type="checkbox"
            checked={form.madeToOrder}
            onChange={(e) =>
              setForm({ ...form, madeToOrder: e.target.checked })
            }
          />
          Su ordinazione
        </label>
        <button
          type="submit"
          className={styles.btn}
          disabled={creating || updating}
        >
          Salva
        </button>
      </form>
    </div>
  );
}
