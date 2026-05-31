import { SortOption } from '../types';

export const getCategoryIdFromQuery = (searchParams: URLSearchParams): number | null => {
  const directValue = searchParams.get('categoryId');

  if (directValue) {
    const parsed = Number(directValue);

    if (Number.isFinite(parsed) && parsed > 0) {
      return parsed;
    }
  }

  const legacy = searchParams.get('categories');

  if (!legacy) {
    return null;
  }

  const first = Number(legacy.split(',')[0]?.trim());

  if (!Number.isFinite(first) || first <= 0) {
    return null;
  }

  return first;
};

export const getSortFromQuery = (searchParams: URLSearchParams): SortOption => {
  const value = searchParams.get('sort');

  if (value === 'price-asc' || value === 'price-desc') {
    return value;
  }

  return 'default';
};

export const buildQueryParams = (categoryId: number | null, sort: SortOption): URLSearchParams => {
  const params = new URLSearchParams();

  if (typeof categoryId === 'number' && categoryId > 0) {
    params.set('categoryId', String(categoryId));
  }

  if (sort !== 'default') {
    params.set('sort', sort);
  }

  return params;
};
