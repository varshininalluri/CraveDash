import React from 'react';
import { Star, Plus, Minus, AlertCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';

const MenuItemCard = ({ item, restaurant }) => {
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const { notifySuccess } = useNotification();

  const quantity = getItemQuantity(item.id);
  const isInStock = item.inStock !== false;

  const handleAdd = () => {
    if (!isInStock) return;
    const added = addItem(item, restaurant);
    if (added) {
      notifySuccess(`Added ${item.name} to cart`);
    }
  };

  const handleIncrement = () => {
    updateQuantity(item.id, quantity + 1);
  };

  const handleDecrement = () => {
    updateQuantity(item.id, quantity - 1);
  };

  return (
    <div className="flex items-start justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-dark-800/80 border border-dark-600/70 hover:border-dark-500 transition-all">
      {/* Left Details */}
      <div className="flex-1 space-y-2">
        {/* Veg/Non-veg icon and Bestseller */}
        <div className="flex items-center gap-2">
          {item.isVeg ? (
            <span
              className="w-4 h-4 rounded border-2 border-emerald-500 flex items-center justify-center p-0.5 shrink-0"
              title="Pure Vegetarian"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </span>
          ) : (
            <span
              className="w-4 h-4 rounded border-2 border-rose-500 flex items-center justify-center p-0.5 shrink-0"
              title="Non-Vegetarian"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            </span>
          )}

          {item.bestseller && (
            <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 font-bold text-[10px] tracking-wide uppercase border border-amber-500/30">
              ★ Bestseller
            </span>
          )}
        </div>

        {/* Name */}
        <h4 className="font-bold text-base sm:text-lg text-white tracking-tight">
          {item.name}
        </h4>

        {/* Price */}
        <p className="font-extrabold text-sm sm:text-base text-gray-200">
          ₹{item.price}
        </p>

        {/* Rating */}
        {item.rating && (
          <div className="flex items-center gap-1 text-xs text-emerald-400 font-semibold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{item.rating}</span>
            <span className="text-gray-500">({item.ratingCount || 100})</span>
          </div>
        )}

        {/* Description */}
        {item.description && (
          <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed max-w-lg">
            {item.description}
          </p>
        )}
      </div>

      {/* Right: Dish Photo & Add Button */}
      <div className="relative flex flex-col items-center shrink-0 w-28 sm:w-36">
        <div className="w-28 h-28 sm:w-36 sm:h-32 rounded-2xl overflow-hidden bg-dark-900 border border-dark-600/80 shadow-md">
          <img
            src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=80'}
            alt={item.name}
            className={`w-full h-full object-cover ${!isInStock ? 'grayscale opacity-50' : ''}`}
            loading="lazy"
          />
        </div>

        {/* Floating Add / Quantity Button */}
        <div className="absolute -bottom-3 z-10 w-24 sm:w-28 shadow-xl">
          {!isInStock ? (
            <div className="w-full py-1.5 rounded-xl bg-dark-900/90 border border-dark-600 text-[10px] font-bold text-gray-400 text-center uppercase tracking-wider">
              Out of Stock
            </div>
          ) : quantity === 0 ? (
            <button
              onClick={handleAdd}
              className="w-full py-2 rounded-xl bg-dark-900 border-2 border-brand-500 text-brand-400 hover:bg-brand-500 hover:text-white font-extrabold text-xs sm:text-sm tracking-wide uppercase transition-all active:scale-95 shadow-lg shadow-black/60"
            >
              ADD +
            </button>
          ) : (
            <div className="flex items-center justify-between w-full bg-brand-500 text-white rounded-xl px-2 py-1.5 shadow-lg shadow-brand-500/30">
              <button
                onClick={handleDecrement}
                className="p-1 hover:bg-brand-600 rounded-lg transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-extrabold text-xs sm:text-sm">{quantity}</span>
              <button
                onClick={handleIncrement}
                className="p-1 hover:bg-brand-600 rounded-lg transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;
