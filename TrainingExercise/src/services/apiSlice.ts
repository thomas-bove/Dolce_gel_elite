import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product } from '../types/product';
import type { Category } from '../types/category';

const toCamelCase = (str: string): string => {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
};

const transformKeys = (obj: unknown): unknown => {
  if (Array.isArray(obj)) {
    return obj.map(transformKeys);
  }
  if (obj !== null && typeof obj === 'object') {
    const result: Record<string, unknown> = {};
    const objRecord = obj as Record<string, unknown>;

    for (const key in objRecord) {
      if (Object.prototype.hasOwnProperty.call(objRecord, key)) {
        const camelKey = toCamelCase(key);
        result[camelKey] = transformKeys(objRecord[key]);
      }
    }

    return result;
  }
  return obj;
};

function parsePrice(v: unknown): number {
  if (typeof v === 'number' && !Number.isNaN(v)) {
    return v;
  }
  if (typeof v === 'string') {
    const n = parseFloat(v);
    return Number.isNaN(n) ? 0 : n;
  }
  return 0;
}

function normalizeProduct(raw: unknown): Product {
  const o = transformKeys(raw) as Record<string, unknown>;
  return {
    id: String(o.id ?? ''),
    name: String(o.name ?? ''),
    description: String(o.description ?? ''),
    imageUrl: String(o.imageUrl ?? ''),
    price: parsePrice(o.price),
    categoryId: String(o.categoryId ?? ''),
    ingredients: String(o.ingredients ?? ''),
    allergens: String(o.allergens ?? ''),
    isSeasonal: Boolean(o.isSeasonal),
    available: Boolean(o.available),
    madeToOrder: Boolean(o.madeToOrder),
    lastUpdated:
      o.lastUpdated !== undefined && o.lastUpdated !== null
        ? String(o.lastUpdated)
        : undefined,
  };
}

function normalizeCategory(raw: unknown): Category {
  const o = transformKeys(raw) as Record<string, unknown>;
  return {
    id: String(o.id ?? ''),
    name: String(o.name ?? ''),
    sortOrder:
      typeof o.sortOrder === 'number'
        ? o.sortOrder
        : parseInt(String(o.sortOrder ?? '0'), 10) || 0,
  };
}

const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export const apiSlice = createApi({
  reducerPath: 'dolcegelApi',
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('dolcegel_admin_token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Product', 'Category', 'AdminProduct'],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => '/products',
      providesTags: (result) =>
        result
          ? [
              ...result.map((p) => ({
                type: 'Product' as const,
                id: p.id,
              })),
              'Product',
            ]
          : ['Product'],
      transformResponse: (response: unknown) => {
        const o = transformKeys(response) as { products?: unknown[] };
        const list = o.products ?? [];
        return list.map(normalizeProduct);
      },
    }),
    getProduct: builder.query<Product, string>({
      query: (id) => `/products/${encodeURIComponent(id)}`,
      providesTags: (_r, _e, id) => [{ type: 'Product', id }],
      transformResponse: (response: unknown) => normalizeProduct(response),
    }),
    getCategories: builder.query<Category[], void>({
      query: () => '/categories',
      transformResponse: (response: unknown) => {
        const o = transformKeys(response) as { categories?: unknown[] };
        return (o.categories ?? []).map(normalizeCategory);
      },
      providesTags: ['Category'],
    }),
    login: builder.mutation<{ accessToken: string }, { password: string }>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body: { password: body.password },
      }),
      transformResponse: (response: unknown) => {
        const o = transformKeys(response) as { accessToken?: string };
        return { accessToken: String(o.accessToken ?? '') };
      },
    }),
    getAdminProducts: builder.query<Product[], void>({
      query: () => '/admin/products',
      transformResponse: (response: unknown) => {
        const o = transformKeys(response) as { products?: unknown[] };
        return (o.products ?? []).map(normalizeProduct);
      },
      providesTags: ['AdminProduct'],
    }),
    getAdminProduct: builder.query<Product, string>({
      query: (id) => `/admin/products/${encodeURIComponent(id)}`,
      transformResponse: (response: unknown) => normalizeProduct(response),
      providesTags: (_r, _e, id) => [{ type: 'AdminProduct', id }],
    }),
    createProduct: builder.mutation<
      Product,
      {
        id?: string;
        name: string;
        description: string;
        imageUrl: string;
        price: number;
        categoryId: string;
        ingredients: string;
        allergens: string;
        isSeasonal: boolean;
        available: boolean;
        madeToOrder: boolean;
      }
    >({
      query: (body) => ({
        url: '/admin/products',
        method: 'POST',
        body: {
          id: body.id,
          name: body.name,
          description: body.description,
          image_url: body.imageUrl,
          price: body.price,
          category_id: body.categoryId,
          ingredients: body.ingredients,
          allergens: body.allergens,
          is_seasonal: body.isSeasonal,
          available: body.available,
          made_to_order: body.madeToOrder,
        },
      }),
      transformResponse: (response: unknown) => normalizeProduct(response),
      invalidatesTags: ['AdminProduct', 'Product'],
    }),
    updateProduct: builder.mutation<
      Product,
      { id: string; patch: Partial<Product> }
    >({
      query: ({ id, patch }) => ({
        url: `/admin/products/${encodeURIComponent(id)}`,
        method: 'PATCH',
        body: {
          ...(patch.name !== undefined ? { name: patch.name } : {}),
          ...(patch.description !== undefined
            ? { description: patch.description }
            : {}),
          ...(patch.imageUrl !== undefined
            ? { image_url: patch.imageUrl }
            : {}),
          ...(patch.price !== undefined ? { price: patch.price } : {}),
          ...(patch.categoryId !== undefined
            ? { category_id: patch.categoryId }
            : {}),
          ...(patch.ingredients !== undefined
            ? { ingredients: patch.ingredients }
            : {}),
          ...(patch.allergens !== undefined
            ? { allergens: patch.allergens }
            : {}),
          ...(patch.isSeasonal !== undefined
            ? { is_seasonal: patch.isSeasonal }
            : {}),
          ...(patch.available !== undefined
            ? { available: patch.available }
            : {}),
          ...(patch.madeToOrder !== undefined
            ? { made_to_order: patch.madeToOrder }
            : {}),
        },
      }),
      transformResponse: (response: unknown) => normalizeProduct(response),
      invalidatesTags: (_r, _e, { id }) => [
        'AdminProduct',
        'Product',
        { type: 'AdminProduct', id },
      ],
    }),
    deleteProduct: builder.mutation<void, string>({
      query: (id) => ({
        url: `/admin/products/${encodeURIComponent(id)}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['AdminProduct', 'Product'],
    }),
    createCategory: builder.mutation<
      Category,
      { id: string; name: string; sortOrder?: number }
    >({
      query: (body) => ({
        url: '/admin/categories',
        method: 'POST',
        body: {
          id: body.id,
          name: body.name,
          sort_order: body.sortOrder ?? 99,
        },
      }),
      transformResponse: (response: unknown) => normalizeCategory(response),
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation<
      Category,
      { id: string; name?: string; sortOrder?: number }
    >({
      query: ({ id, name, sortOrder }) => ({
        url: `/admin/categories/${encodeURIComponent(id)}`,
        method: 'PATCH',
        body: {
          ...(name !== undefined ? { name } : {}),
          ...(sortOrder !== undefined ? { sort_order: sortOrder } : {}),
        },
      }),
      transformResponse: (response: unknown) => normalizeCategory(response),
      invalidatesTags: ['Category'],
    }),
    deleteCategory: builder.mutation<void, string>({
      query: (id) => ({
        url: `/admin/categories/${encodeURIComponent(id)}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Category'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useGetCategoriesQuery,
  useLoginMutation,
  useGetAdminProductsQuery,
  useGetAdminProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = apiSlice;
