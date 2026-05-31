import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterBar } from '../components/FilterBar';
import { ProductCard } from '../components/ProductCard';
import { getCategories, getProducts, sortProducts } from '../utils/api';
import { buildQueryParams, getCategoryIdFromQuery, getSortFromQuery } from '../utils/url';
import { Category, Product, SortOption } from '../types';

export const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const selectedCategoryId = getCategoryIdFromQuery(searchParams);
  const sort = getSortFromQuery(searchParams);

  useEffect(() => {
    let active = true;

    setIsLoadingCategories(true);

    getCategories()
      .then((response) => {
        if (!active) {
          return;
        }

        setCategories(response);
      })
      .catch(() => {
        if (!active) {
          return;
        }

        setErrorMessage('Unable to load categories.');
      })
      .finally(() => {
        if (!active) {
          return;
        }

        setIsLoadingCategories(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const queryCategoryId = getCategoryIdFromQuery(searchParams);

    setIsLoadingProducts(true);
    setErrorMessage('');

    getProducts(queryCategoryId)
      .then((response) => {
        if (!active) {
          return;
        }

        setProducts(response);
      })
      .catch(() => {
        if (!active) {
          return;
        }

        setErrorMessage('Unable to load products.');
      })
      .finally(() => {
        if (!active) {
          return;
        }

        setIsLoadingProducts(false);
      });

    return () => {
      active = false;
    };
  }, [selectedCategoryId]);

  const visibleProducts = sortProducts(products, sort);

  const updateQuery = (nextCategoryId: number | null, nextSort: SortOption) => {
    setSearchParams(buildQueryParams(nextCategoryId, nextSort));
  };

  const handleCategoryChange = (nextCategoryId: number | null) => {
    updateQuery(nextCategoryId, sort);
  };

  const handleSortChange = (nextSort: SortOption) => {
    updateQuery(selectedCategoryId, nextSort);
  };

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6">
      <section className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900">Products</h1>
        <p className="text-sm text-slate-600">Browse products, filter by category, and sort by price.</p>
      </section>

      <FilterBar
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        sort={sort}
        onCategoryChange={handleCategoryChange}
        onSortChange={handleSortChange}
      />

      {isLoadingCategories || isLoadingProducts ? (
        <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">Loading...</p>
      ) : null}

      {errorMessage ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{errorMessage}</p>
      ) : null}

      {!isLoadingProducts && !errorMessage ? (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      ) : null}

      {!isLoadingProducts && !errorMessage && visibleProducts.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">No products found.</p>
      ) : null}
    </main>
  );
};
