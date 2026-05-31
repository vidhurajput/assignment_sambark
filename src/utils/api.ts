import { Category, Product, SortOption } from '../types';

const API_BASE_URL = 'https://api.escuelajs.co/api/v1';
const PRODUCT_LIMIT = 40;

const fetchJson = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Unable to load data right now.');
  }

  return response.json() as Promise<T>;
};

export const getCategories = async (): Promise<Category[]> => {
  return fetchJson<Category[]>(`${API_BASE_URL}/categories`);
};

type ProductFilter = {
  categoryId?: number;
  offset?: number;
  limit?: number;
};

const buildProductsUrl = (filter: ProductFilter = {}): string => {
  const params = new URLSearchParams();

  if (typeof filter.categoryId === 'number') {
    params.set('categoryId', String(filter.categoryId));
  }

  params.set('offset', String(filter.offset ?? 0));
  params.set('limit', String(filter.limit ?? PRODUCT_LIMIT));

  return `${API_BASE_URL}/products?${params.toString()}`;
};

const getProductsByCategory = async (categoryId: number): Promise<Product[]> => {
  return fetchJson<Product[]>(buildProductsUrl({ categoryId }));
};

export const getProducts = async (categoryId: number | null): Promise<Product[]> => {
  if (typeof categoryId !== 'number' || categoryId <= 0) {
    return fetchJson<Product[]>(buildProductsUrl());
  }

  return getProductsByCategory(categoryId);
};

export const getProductById = async (id: number): Promise<Product> => {
  return fetchJson<Product>(`${API_BASE_URL}/products/${id}`);
};

export const sortProducts = (products: Product[], sort: SortOption): Product[] => {
  const copy = [...products];

  if (sort === 'price-asc') {
    return copy.sort((first, second) => first.price - second.price);
  }

  if (sort === 'price-desc') {
    return copy.sort((first, second) => second.price - first.price);
  }

  return copy;
};
