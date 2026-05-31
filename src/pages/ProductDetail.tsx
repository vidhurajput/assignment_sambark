import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Product } from '../types';
import { getProductById } from '../utils/api';

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const numericId = Number(id);

    if (!numericId) {
      setErrorMessage('Invalid product id.');
      setIsLoading(false);
      return;
    }

    let active = true;

    setIsLoading(true);
    setErrorMessage('');

    getProductById(numericId)
      .then((response) => {
        if (!active) {
          return;
        }

        setProduct(response);
      })
      .catch(() => {
        if (!active) {
          return;
        }

        setErrorMessage('Product not found.');
      })
      .finally(() => {
        if (!active) {
          return;
        }

        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
      <Link to="/" className="inline-flex rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
        Back to Home
      </Link>

      {isLoading ? <p className="mt-4 text-sm text-slate-600">Loading product...</p> : null}

      {errorMessage ? (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{errorMessage}</p>
      ) : null}

      {product ? (
        <section className="mt-5 grid gap-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl bg-slate-100">
            <img
              src={product.images[0] }
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {product.category?.name}
            </span>
            <h1 className="text-2xl font-bold text-slate-900">{product.title}</h1>
            <p className="text-sm leading-6 text-slate-600">{product.description}</p>
            <p className="text-3xl font-extrabold text-slate-900">${product.price}</p>
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Add to Cart
            </button>
          </div>
        </section>
      ) : null}
    </main>
  );
};
