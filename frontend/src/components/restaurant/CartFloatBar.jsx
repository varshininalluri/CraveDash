import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const CartFloatBar = () => {
  const { cartCount, totalAmount, restaurant } = useCart();

  if (cartCount === 0) return null;

  return (
    <div className="fixed bottom-5 left-0 right-0 z-30 px-4 sm:px-6 max-w-4xl mx-auto pointer-events-none animate-slide-up">
      <div className="pointer-events-auto flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-brand-500 via-orange-600 to-amber-600 text-white shadow-2xl shadow-brand-500/40 border border-white/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-bold text-sm">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <p className="font-extrabold text-sm sm:text-base leading-tight">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} added
            </p>
            <p className="text-xs text-white/90">
              From <span className="font-bold underline">{restaurant?.name || 'Restaurant'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <span className="text-xs uppercase tracking-wider text-white/80 block">Grand Total</span>
            <span className="text-base font-black">₹{totalAmount}</span>
          </div>

          <Link
            to="/cart"
            className="flex items-center gap-2 py-2 sm:py-2.5 px-4 sm:px-5 rounded-xl bg-white text-dark-900 font-extrabold text-xs sm:text-sm hover:bg-gray-100 transition-all shadow-md active:scale-95"
          >
            <span>View Cart</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartFloatBar;
