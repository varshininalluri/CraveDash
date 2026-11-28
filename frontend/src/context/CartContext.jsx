import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { SPECIAL_OFFERS } from '../data/mockFallbackData';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem('cravedash_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [restaurant, setRestaurant] = useState(() => {
    try {
      const stored = localStorage.getItem('cravedash_cart_restaurant');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [conflictModal, setConflictModal] = useState({ isOpen: false, pendingItem: null, pendingRestaurant: null });

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('cravedash_cart', JSON.stringify(items));
    if (items.length === 0) {
      setRestaurant(null);
      setAppliedCoupon(null);
      localStorage.removeItem('cravedash_cart_restaurant');
    } else if (restaurant) {
      localStorage.setItem('cravedash_cart_restaurant', JSON.stringify(restaurant));
    }
  }, [items, restaurant]);

  // Add Item
  const addItem = (item, itemRestaurant) => {
    // If cart has items from a different restaurant
    if (restaurant && restaurant.id !== itemRestaurant.id && items.length > 0) {
      setConflictModal({
        isOpen: true,
        pendingItem: item,
        pendingRestaurant: itemRestaurant
      });
      return false;
    }

    if (!restaurant) {
      setRestaurant(itemRestaurant);
    }

    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });

    return true;
  };

  // Resolve conflict by clearing and adding new
  const resolveConflict = (proceed) => {
    if (proceed && conflictModal.pendingItem && conflictModal.pendingRestaurant) {
      setItems([{ ...conflictModal.pendingItem, quantity: 1 }]);
      setRestaurant(conflictModal.pendingRestaurant);
      setAppliedCoupon(null);
    }
    setConflictModal({ isOpen: false, pendingItem: null, pendingRestaurant: null });
  };

  // Remove Item
  const removeItem = (itemId) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  // Update Quantity
  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity } : i)));
  };

  // Get quantity of a single item
  const getItemQuantity = (itemId) => {
    const item = items.find((i) => i.id === itemId);
    return item ? item.quantity : 0;
  };

  // Clear Cart
  const clearCart = () => {
    setItems([]);
    setRestaurant(null);
    setAppliedCoupon(null);
    localStorage.removeItem('cravedash_cart');
    localStorage.removeItem('cravedash_cart_restaurant');
  };

  // Coupon handling
  const applyCoupon = (couponCode) => {
    const code = couponCode.trim().toUpperCase();
    const coupon = SPECIAL_OFFERS.find((c) => c.code === code);
    if (!coupon) {
      return { success: false, message: 'Invalid promo code' };
    }
    if (subtotal < coupon.minOrder) {
      return {
        success: false,
        message: `Add items worth ₹${coupon.minOrder - subtotal} more to apply this coupon`
      };
    }
    setAppliedCoupon(coupon);
    return { success: true, message: `Coupon ${code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Calculation metrics
  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  const cartCount = useMemo(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;
    if (appliedCoupon?.code === 'DASHFREE') return 0;
    if (subtotal >= 499) return 0; // Free delivery above 499
    return 40;
  }, [subtotal, appliedCoupon]);

  const taxes = useMemo(() => {
    return Math.round(subtotal * 0.05); // 5% GST
  }, [subtotal]);

  const platformFee = useMemo(() => {
    return subtotal > 0 ? 5 : 0;
  }, [subtotal]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || subtotal === 0) return 0;
    if (appliedCoupon.code === 'CRAVE50') {
      return Math.min(Math.round(subtotal * 0.5), appliedCoupon.maxDiscount);
    }
    if (appliedCoupon.code === 'FLAT100') {
      return Math.min(100, subtotal);
    }
    if (appliedCoupon.code === 'GOURMET30') {
      return Math.min(Math.round(subtotal * 0.3), appliedCoupon.maxDiscount);
    }
    return 0;
  }, [subtotal, appliedCoupon]);

  const totalAmount = useMemo(() => {
    if (subtotal === 0) return 0;
    const calc = subtotal + deliveryFee + taxes + platformFee - discountAmount;
    return Math.max(0, calc);
  }, [subtotal, deliveryFee, taxes, platformFee, discountAmount]);

  return (
    <CartContext.Provider
      value={{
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
        addItem,
        removeItem,
        updateQuantity,
        getItemQuantity,
        clearCart,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}

      {/* Different Restaurant Alert Modal */}
      {conflictModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-dark-800 border border-dark-600 rounded-2xl max-w-md w-full p-6 shadow-2xl text-center animate-scale">
            <div className="w-14 h-14 bg-brand-500/10 text-brand-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              !
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Replace cart items?</h3>
            <p className="text-sm text-gray-300 mb-6">
              Your cart contains dishes from <strong className="text-brand-400">{restaurant?.name}</strong>.
              Do you want to discard them and add dishes from <strong className="text-brand-400">{conflictModal.pendingRestaurant?.name}</strong>?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => resolveConflict(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-dark-600 text-gray-300 hover:bg-dark-700 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => resolveConflict(true)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold shadow-lg shadow-brand-500/25 transition-colors"
              >
                Yes, Start Fresh
              </button>
            </div>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
