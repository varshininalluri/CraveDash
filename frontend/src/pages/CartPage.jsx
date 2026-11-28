import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Clock,
  Sparkles,
  Info
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const CartPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { notifySuccess, notifyError } = useNotification();

  const {
    items,
    restaurant,
    cartCount,
    subtotal,
    deliveryFee,
    taxes,
    platformFee,
    discountAmount,
    totalAmount,
    appliedCoupon,
    updateQuantity,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [cookingInstruction, setCookingInstruction] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      notifySuccess(res.message);
      setCouponInput('');
    } else {
      notifyError(res.message);
    }
  };

  const handleQuickApply = (code) => {
    const res = applyCoupon(code);
    if (res.success) {
      notifySuccess(res.message);
    } else {
      notifyError(res.message);
    }
  };

  if (cartCount === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-3xl bg-dark-800 border border-dark-600 flex items-center justify-center mx-auto mb-6 text-gray-500 shadow-xl">
          <ShoppingBag className="w-10 h-10 text-brand-500" />
        </div>
        <h2 className="text-2xl font-black text-white mb-2">Your Cart is Empty</h2>
        <p className="text-xs sm:text-sm text-gray-400 mb-8 leading-relaxed">
          Good food is always cooking! Explore our top-rated restaurants and add delicious meals to your cart.
        </p>
        <Link
          to="/restaurants"
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-brand-500/25 transition-all"
        >
          <span>Explore Restaurants</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Title */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-dark-700">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <span>Your Food Cart</span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Ordering from <strong className="text-brand-400">{restaurant?.name}</strong>
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1.5 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Items List & Instructions */}
        <div className="lg:col-span-7 space-y-6">
          {/* Items Card */}
          <div className="p-6 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">
              Selected Dishes
            </h3>

            <div className="divide-y divide-dark-700">
              {items.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                  {/* Veg indicator & title */}
                  <div className="flex items-center gap-3 flex-1">
                    {item.isVeg ? (
                      <span className="w-3.5 h-3.5 rounded border border-emerald-500 flex items-center justify-center p-0.5 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      </span>
                    ) : (
                      <span className="w-3.5 h-3.5 rounded border border-rose-500 flex items-center justify-center p-0.5 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      </span>
                    )}
                    <div>
                      <h4 className="font-bold text-sm sm:text-base text-white">{item.name}</h4>
                      <p className="text-xs text-gray-400 font-semibold">₹{item.price} each</p>
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-dark-900 rounded-xl border border-dark-600 p-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-dark-700 text-gray-300 hover:text-white rounded-lg transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 font-bold text-xs text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-dark-700 text-brand-400 hover:text-brand-300 rounded-lg transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="font-extrabold text-sm sm:text-base text-white w-16 text-right">
                      ₹{item.price * item.quantity}
                    </p>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-500 hover:text-rose-400 p-1 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cooking Instructions Input */}
          <div className="p-6 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl space-y-2">
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
              Cooking / Delivery Instructions (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Less spicy, extra green chutney, leave at reception..."
              value={cookingInstruction}
              onChange={(e) => setCookingInstruction(e.target.value)}
              className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Delivery Hub Note */}
          <div className="p-4 rounded-2xl bg-dark-800/60 border border-dark-700 flex items-center gap-3 text-xs text-gray-400">
            <Clock className="w-4 h-4 text-brand-500 shrink-0" />
            <span>
              Estimated delivery time from <strong>{restaurant?.name}</strong> is <strong>25-30 minutes</strong>.
            </span>
          </div>
        </div>

        {/* Right Column: Coupons & Bill Details */}
        <div className="lg:col-span-5 space-y-6">
          {/* Coupon Code Section */}
          <div className="p-6 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Tag className="w-4 h-4 text-amber-400" />
              <span>Apply Coupons & Promos</span>
            </div>

            {appliedCoupon ? (
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs">
                <div>
                  <p className="font-extrabold">{appliedCoupon.code} Applied!</p>
                  <p className="text-[11px] text-emerald-400/80">{appliedCoupon.description}</p>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs font-bold text-rose-400 hover:text-rose-300 uppercase ml-2"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code (e.g. CRAVE50)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 bg-dark-900 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white uppercase placeholder-gray-500 focus:outline-none focus:border-brand-500 font-mono font-bold"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                >
                  Apply
                </button>
              </form>
            )}

            {/* Quick coupon pills */}
            {!appliedCoupon && (
              <div className="flex flex-wrap gap-2 pt-1">
                {['CRAVE50', 'DASHFREE', 'FLAT100'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleQuickApply(code)}
                    className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-dark-900 hover:bg-brand-500/10 text-brand-400 border border-brand-500/30 transition-colors"
                  >
                    %{code}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Bill Summary Card */}
          <div className="p-6 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-3 border-b border-dark-700">
              Bill Details
            </h3>

            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex justify-between">
                <span>Item Total</span>
                <span className="font-semibold text-white">₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span className="flex items-center gap-1">
                  Delivery Partner Fee
                  {deliveryFee === 0 && (
                    <span className="text-[10px] text-emerald-400 font-bold uppercase">(Free)</span>
                  )}
                </span>
                <span className={`font-semibold ${deliveryFee === 0 ? 'text-emerald-400' : 'text-white'}`}>
                  {deliveryFee === 0 ? '₹0' : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Platform Fee</span>
                <span className="font-semibold text-white">₹{platformFee}</span>
              </div>

              <div className="flex justify-between">
                <span>GST & Restaurant Taxes (5%)</span>
                <span className="font-semibold text-white">₹{taxes}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-bold pt-1">
                  <span>Coupon Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}

              <div className="pt-3 border-t border-dark-700 flex justify-between items-center text-base sm:text-lg font-black text-white">
                <span>To Pay</span>
                <span className="text-brand-400 text-xl font-black">₹{totalAmount}</span>
              </div>
            </div>

            {/* Savings Notice */}
            {discountAmount > 0 && (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>You saved ₹{discountAmount} on this order!</span>
              </div>
            )}

            {/* Proceed to Checkout Button */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 bg-gradient-to-r from-brand-500 to-amber-600 hover:from-brand-600 hover:to-amber-700 active:scale-[0.98] text-white font-extrabold rounded-2xl shadow-xl shadow-brand-500/25 transition-all text-sm flex items-center justify-center gap-2 mt-4"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
