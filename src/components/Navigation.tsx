import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const activeClass = 'bg-slate-900 text-white';

export const Navigation = () => {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="text-lg font-bold text-slate-900">
          Platzi Shop
        </Link>
        <nav className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 ${
                isActive ? activeClass : ''
              }`
            }
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 ${
                isActive ? activeClass : ''
              }`
            }
          >
            Cart ({totalItems})
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
