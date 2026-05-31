import { CartItem } from '../components/CartItem';
import { useCart } from '../context/CartContext';

export const Cart = () => {
  const { items, removeFromCart, totalItems, totalValue } = useCart();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-6 sm:px-6">
      <section className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Cart</h1>
        <p className="text-sm text-slate-600">Total items: {totalItems}</p>
        <p className="text-sm font-semibold text-slate-800">Total value: ${totalValue}</p>
      </section>

      {items.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">Your cart is empty.</p>
      ) : (
        <section className="space-y-3">
          {items.map((item) => (
            <CartItem key={item.id} item={item} onRemove={removeFromCart} />
          ))}
        </section>
      )}
    </main>
  );
};
