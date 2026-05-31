import { CartItem as CartItemType } from '../types';

type CartItemProps = {
  item: CartItemType;
  onRemove: (id: number) => void;
};

export const CartItem = ({ item, onRemove }: CartItemProps) => {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <img
          src={item.image}
          alt={item.title}
          className="h-16 w-16 rounded-lg object-cover"
        />
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
          <p className="text-sm text-slate-600">
            ${item.price} x {item.quantity}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-bold text-slate-900">${item.price * item.quantity}</span>
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-1 text-sm font-medium text-rose-700 transition hover:bg-rose-100"
        >
          Remove
        </button>
      </div>
    </article>
  );
};
