import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  CreditCard,
  QrCode,
  Banknote,
  Building,
  MapPin,
  Clock,
  ArrowLeft,
  CheckCircle2,
  Lock,
  Phone,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { orderApi, paymentApi } from '../api/endpoints';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { notifySuccess, notifyError } = useNotification();

  const {
    items,
    restaurant,
    totalAmount,
    subtotal,
    deliveryFee,
    taxes,
    platformFee,
    discountAmount,
    clearCart
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI' | 'CARD' | 'COD' | 'NETBANKING'
  const [address, setAddress] = useState(
    user?.address || 'Flat 402, Green Glen Layout, Indiranagar, Bengaluru - 560038'
  );
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Card payment mock state
  const [cardData, setCardData] = useState({
    number: '4532 •••• •••• 8892',
    name: user?.name || 'John Doe',
    expiry: '12/28',
    cvv: '•••'
  });

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);

    try {
      // Step 1: Create Order via Order Service (through API Gateway)
      const orderPayload = {
        userId: user?.id || 1,
        restaurantId: restaurant?.id || 1,
        totalAmount: totalAmount,
        orderStatus: 'PLACED',
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          isVeg: i.isVeg
        }))
      };

      const orderRes = await orderApi.create(orderPayload);

      if (orderRes.success) {
        const orderId = orderRes.data.orderId;

        // Step 2: Trigger Payment Service
        await paymentApi.create({
          orderId: orderId,
          amount: totalAmount,
          status: 'SUCCESS'
        });

        triggerConfetti();
        notifySuccess(`Order #${orderId} placed successfully!`);
        clearCart();

        // Step 3: Redirect to live tracking page
        setTimeout(() => {
          navigate(`/orders/${orderId}`);
        }, 1200);
      } else {
        notifyError(orderRes.error || 'Failed to place order');
      }
    } catch (err) {
      console.error('Checkout error:', err);
      notifyError('Failed to process checkout');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors mb-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Checkout & Payment
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          Complete your order with secure Spring Boot payment orchestration
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Address & Payment Options */}
        <div className="lg:col-span-7 space-y-6">
          {/* Delivery Address Card */}
          <div className="p-6 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-dark-700">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>Delivery Address</span>
              </div>
              <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                Home
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">
                  Complete Address
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">
                    Drop-off Instructions
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Leave with security"
                    value={deliveryNote}
                    onChange={(e) => setDeliveryNote(e.target.value)}
                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="p-6 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-dark-700">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <CreditCard className="w-4 h-4 text-brand-500" />
                <span>Select Payment Method</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-gray-400">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>256-Bit SSL Encrypted</span>
              </div>
            </div>

            {/* Methods Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'UPI', label: 'UPI / QR', icon: QrCode },
                { id: 'CARD', label: 'Cards', icon: CreditCard },
                { id: 'COD', label: 'Cash on Del.', icon: Banknote },
                { id: 'NETBANKING', label: 'NetBanking', icon: Building }
              ].map((m) => {
                const Icon = m.icon;
                const isSelected = paymentMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                      isSelected
                        ? 'bg-brand-500/15 border-brand-500 text-brand-400 shadow-md shadow-brand-500/10'
                        : 'bg-dark-900 border-dark-600 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs font-bold">{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sub-panel based on chosen payment */}
            <div className="p-4 rounded-2xl bg-dark-900 border border-dark-700 mt-4">
              {paymentMethod === 'UPI' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Instant UPI Apps</span>
                    <span className="text-[10px] text-emerald-400 font-bold uppercase">Zero Fee</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                    {['Google Pay', 'PhonePe', 'Paytm UPI'].map((upi) => (
                      <div
                        key={upi}
                        className="p-2.5 rounded-xl bg-dark-800 border border-dark-600 text-gray-200 hover:border-brand-500 cursor-pointer transition-colors"
                      >
                        {upi}
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-gray-500 text-center pt-1">
                    Or scan QR code upon driver arrival
                  </p>
                </div>
              )}

              {paymentMethod === 'CARD' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardData.number}
                      onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                      className="w-full bg-dark-800 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">Expiry Date</label>
                      <input
                        type="text"
                        value={cardData.expiry}
                        onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                        className="w-full bg-dark-800 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">CVV</label>
                      <input
                        type="password"
                        maxLength={3}
                        value={cardData.cvv}
                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                        className="w-full bg-dark-800 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'COD' && (
                <div className="text-center py-2 space-y-1">
                  <p className="text-xs font-bold text-white">Pay with Cash on Delivery</p>
                  <p className="text-[11px] text-gray-400">
                    Keep exact cash of <strong className="text-brand-400">₹{totalAmount}</strong> ready when the partner arrives.
                  </p>
                </div>
              )}

              {paymentMethod === 'NETBANKING' && (
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                  {['HDFC Bank', 'ICICI Bank', 'SBI NetBanking'].map((bank) => (
                    <div
                      key={bank}
                      className="p-2.5 rounded-xl bg-dark-800 border border-dark-600 text-gray-200 hover:border-brand-500 cursor-pointer"
                    >
                      {bank}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Place Order */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-3 border-b border-dark-700">
              Order Summary ({items.length} items)
            </h3>

            {/* Restaurant header */}
            <div className="flex items-center gap-3 pb-3 border-b border-dark-700/60">
              <img
                src={restaurant?.image}
                alt={restaurant?.name}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div>
                <h4 className="font-bold text-sm text-white">{restaurant?.name}</h4>
                <p className="text-[11px] text-gray-400">{restaurant?.address}</p>
              </div>
            </div>

            {/* Dishes list */}
            <div className="max-h-48 overflow-y-auto space-y-2 pr-1 text-xs">
              {items.map((i) => (
                <div key={i.id} className="flex justify-between items-center text-gray-300">
                  <span className="truncate max-w-[200px]">
                    {i.quantity}x {i.name}
                  </span>
                  <span className="font-bold text-white">₹{i.price * i.quantity}</span>
                </div>
              ))}
            </div>

            {/* Bill Summary */}
            <div className="pt-3 border-t border-dark-700 space-y-2 text-xs text-gray-300">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-white">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span className="font-semibold text-white">
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Taxes & GST (5%) + Platform</span>
                <span className="font-semibold text-white">₹{taxes + platformFee}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="pt-2 border-t border-dark-700 flex justify-between items-center text-lg font-black text-white">
                <span>Total Amount</span>
                <span className="text-brand-400 text-xl">₹{totalAmount}</span>
              </div>
            </div>

            {/* Place Order CTA Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={isPlacingOrder}
              className="w-full py-4 bg-brand-500 hover:bg-brand-600 active:scale-[0.98] text-white font-extrabold rounded-2xl shadow-xl shadow-brand-500/30 transition-all text-sm flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {isPlacingOrder ? (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Dispatching to API Gateway...</span>
                </div>
              ) : (
                <>
                  <span>Place Order • ₹{totalAmount}</span>
                  <CheckCircle2 className="w-4 h-4" />
                </>
              )}
            </button>

            <p className="text-[11px] text-gray-500 text-center">
              By placing this order you agree to CraveDash terms & microservice dispatch policies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
