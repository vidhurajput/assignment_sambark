import { Link } from 'react-router-dom';
import { Product } from '../types';

type ProductCardProps = {
  product: Product;
};

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-slate-100">
          <img
            src={product.images[0]}
            alt={product.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="space-y-2 p-4">
          <p className="line-clamp-2 min-h-[3rem] text-sm font-semibold text-slate-900">{product.title}</p>
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
              {product.category?.name}
            </span>
            <span className="text-base font-bold text-slate-900">${product.price}</span>
          </div>
        </div>
      </Link>
    </article>
  );
};
