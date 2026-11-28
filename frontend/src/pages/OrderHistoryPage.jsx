import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, ShoppingBag, ArrowRight, RotateCcw, CheckCircle2, ChevronRight, Store } from 'lucide-react';
import { orderApi, restaurantApi } from '../api/endpoints';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';

const OrderHistoryPage = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { notifySuccess } = useNotification();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    const res = await orderApi.getAll();
    if (res.success) {
      setOrders(res.data);
    }
    setLoading(false);
  };

  const handleReorder = (order) => {
    if (order.items && order.items.length > 0) {
      order.items.forEach((item) => {
        addItem(item, { id: order.restaurantId, name: 'Reordered Restaurant' });
      });
      notifySuccess('Dishes added to cart!');
      navigate('/cart');
    }
  };

  const getStatusBadge = (status = 'PLACED') => {
    const s = status.toUpperCase();
    if (s === 'DELIVERED') {
      return (
        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-950/80 text-emerald-400 border border-emerald-500/30">
          Delivered
        </span>
      );
    }
    if (s === 'OUT_FOR_DELIVERY') {
      return (
        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-brand-500/20 text-brand-400 border border-brand-500/30 animate-pulse">
          Out for Delivery
        </span>
      );
    }
    if (s === 'PREPARING') {
      return (
        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
          Preparing Food
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
        {status}
      </span>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-dark-700">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Past Orders & Delivery History
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Review your past culinary adventures and reorder favorites in a single click
          </p>
        </div>

        <button
          onClick={loadOrders}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-dark-800 hover:bg-dark-700 border border-dark-600 text-xs font-bold text-gray-300 transition-colors self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Sync Orders</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-36 rounded-3xl bg-dark-800 animate-pulse border border-dark-700" />
          ))}
        </div>
      ) : orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => {
            const orderId = order.orderId || order.id;
            return (
              <div
                key={orderId}
                className="p-5 sm:p-6 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl space-y-4 hover:border-dark-500 transition-all"
              >
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-dark-700/60">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center font-bold">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base text-white">
                        Order #{orderId}
                      </h3>
                      <p className="text-[11px] text-gray-400">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : 'Recent Order'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {getStatusBadge(order.orderStatus)}
                    <span className="text-base font-black text-brand-400">
                      ₹{order.totalAmount}
                    </span>
                  </div>
                </div>

                {/* Items summary */}
                <div className="text-xs text-gray-300">
                  {order.items && order.items.length > 0 ? (
                    <p className="line-clamp-2 leading-relaxed">
                      {order.items.map((i) => `${i.quantity || 1}x ${i.name}`).join(', ')}
                    </p>
                  ) : (
                    <p className="text-gray-400 italic">Dishes orchestrated via CraveDash Engine</p>
                  )}
                </div>

                {/* Footer action buttons */}
                <div className="pt-2 flex items-center justify-end gap-3">
                  {order.items && order.items.length > 0 && (
                    <button
                      onClick={() => handleReorder(order)}
                      className="px-4 py-2 rounded-xl bg-dark-700 hover:bg-dark-600 border border-dark-600 text-xs font-bold text-gray-200 transition-colors"
                    >
                      Reorder Dishes
                    </button>
                  )}

                  <Link
                    to={`/orders/${orderId}`}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-md shadow-brand-500/20 transition-all"
                  >
                    <span>Track Status</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-16 text-center rounded-3xl bg-dark-800 border border-dark-600 space-y-4">
          <Clock className="w-12 h-12 text-gray-500 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Orders Placed Yet</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            Place your first order and follow the live culinary preparation & delivery tracking!
          </p>
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-xs transition-all"
          >
            <span>Order Food Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
