import React, { useState, useEffect } from 'react';
import {
  Store,
  DollarSign,
  ShoppingBag,
  UtensilsCrossed,
  Plus,
  Trash2,
  Check,
  X,
  Edit2,
  Clock,
  Sparkles,
  ArrowRight,
  RotateCcw,
  AlertCircle
} from 'lucide-react';
import { restaurantApi, orderApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { INITIAL_RESTAURANTS } from '../data/mockFallbackData';

const RestaurantDashboardPage = () => {
  const { user, isRestaurant } = useAuth();
  const { notifySuccess, notifyError } = useNotification();

  const [restaurant, setRestaurant] = useState(INITIAL_RESTAURANTS[0]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ORDERS'); // 'ORDERS' | 'MENU' | 'PROFILE'

  // New Dish Modal / Form State
  const [isAddDishModalOpen, setIsAddDishModalOpen] = useState(false);
  const [newDish, setNewDish] = useState({
    name: '',
    category: 'Biryani Special',
    price: '',
    description: '',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80',
    inStock: true
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    // Load restaurant
    const restId = user?.restaurantId || 1;
    const restRes = await restaurantApi.getById(restId);
    if (restRes.success) {
      setRestaurant(restRes.data);
    }

    // Load orders
    const ordersRes = await orderApi.getAll();
    if (ordersRes.success) {
      setOrders(ordersRes.data);
    }
    setLoading(false);
  };

  // Toggle store open/closed status
  const handleToggleOpen = async () => {
    const updatedStatus = !restaurant.isOpen;
    setRestaurant((prev) => ({ ...prev, isOpen: updatedStatus }));

    try {
      await restaurantApi.create({
        ...restaurant,
        isOpen: updatedStatus
      });
      notifySuccess(`Store status changed to: ${updatedStatus ? 'OPEN' : 'CLOSED'}`);
    } catch {
      notifyError('Failed to sync store status with gateway');
    }
  };

  // Update order status via backend Order Controller endpoint
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await orderApi.updateStatus(orderId, newStatus);
      if (res.success) {
        setOrders((prev) =>
          prev.map((o) => ((o.orderId || o.id) === orderId ? { ...o, orderStatus: newStatus } : o))
        );
        notifySuccess(`Order #${orderId} status updated to: ${newStatus}`);
      } else {
        notifyError('Could not update status');
      }
    } catch {
      notifyError('Failed to communicate with Order Service');
    }
  };

  // Toggle item stock availability
  const handleToggleItemStock = (itemId) => {
    setRestaurant((prev) => {
      const updatedMenu = prev.menu.map((item) =>
        item.id === itemId ? { ...item, inStock: !item.inStock } : item
      );
      return { ...prev, menu: updatedMenu };
    });
    notifySuccess('Item availability updated');
  };

  // Add new dish to menu
  const handleAddDish = (e) => {
    e.preventDefault();
    if (!newDish.name || !newDish.price) {
      notifyError('Please fill dish name and price');
      return;
    }

    const createdItem = {
      id: Date.now(),
      name: newDish.name,
      category: newDish.category,
      price: parseFloat(newDish.price),
      description: newDish.description,
      isVeg: newDish.isVeg,
      image: newDish.image,
      inStock: true,
      rating: 4.8,
      ratingCount: 1
    };

    setRestaurant((prev) => ({
      ...prev,
      menu: [createdItem, ...(prev.menu || [])]
    }));

    notifySuccess(`Added ${newDish.name} to menu!`);
    setIsAddDishModalOpen(false);
    setNewDish({
      name: '',
      category: 'Main Course',
      price: '',
      description: '',
      isVeg: false,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80',
      inStock: true
    });
  };

  // Delete dish from menu
  const handleDeleteDish = (itemId) => {
    setRestaurant((prev) => ({
      ...prev,
      menu: prev.menu.filter((m) => m.id !== itemId)
    }));
    notifySuccess('Dish removed from menu');
  };

  // Dashboard Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const activeOrdersCount = orders.filter(
    (o) => o.orderStatus !== 'DELIVERED' && o.orderStatus !== 'CANCELLED'
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner / Store Status Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-dark-800 via-dark-850 to-dark-800 border border-dark-600 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-brand-500 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 font-bold text-[10px] uppercase tracking-wider border border-amber-500/30">
                Partner Hub
              </span>
              <span className="text-xs text-gray-400 font-mono">ID #{restaurant.id}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
              {restaurant.name}
            </h1>
            <p className="text-xs text-gray-400">{restaurant.address} · {restaurant.phone}</p>
          </div>
        </div>

        {/* Store Open / Closed Switch */}
        <div className="flex items-center gap-4 self-start md:self-auto bg-dark-900/90 border border-dark-700 p-3 rounded-2xl">
          <div className="text-right">
            <p className="text-xs font-bold text-white">Store Status</p>
            <p className={`text-[11px] font-black uppercase ${restaurant.isOpen ? 'text-emerald-400' : 'text-rose-400'}`}>
              {restaurant.isOpen ? 'Accepting Orders' : 'Store Offline'}
            </p>
          </div>
          <button
            onClick={handleToggleOpen}
            className={`w-14 h-8 rounded-full transition-colors relative p-1 shadow-inner ${
              restaurant.isOpen ? 'bg-emerald-600' : 'bg-dark-700'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-white transition-transform ${
                restaurant.isOpen ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 rounded-2xl bg-dark-800 border border-dark-600/80 shadow-lg space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase tracking-wider">
            <span>Total Orders</span>
            <ShoppingBag className="w-4 h-4 text-brand-500" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white">{orders.length}</p>
          <p className="text-[11px] text-gray-400 font-medium">{activeOrdersCount} in active dispatch</p>
        </div>

        <div className="p-5 rounded-2xl bg-dark-800 border border-dark-600/80 shadow-lg space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase tracking-wider">
            <span>Gross Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-emerald-400">₹{totalRevenue.toFixed(0)}</p>
          <p className="text-[11px] text-gray-400 font-medium">Settled via Payment Service</p>
        </div>

        <div className="p-5 rounded-2xl bg-dark-800 border border-dark-600/80 shadow-lg space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase tracking-wider">
            <span>Active Menu Dishes</span>
            <UtensilsCrossed className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white">{restaurant.menu?.length || 0}</p>
          <p className="text-[11px] text-gray-400 font-medium">Across culinary categories</p>
        </div>

        <div className="p-5 rounded-2xl bg-dark-800 border border-dark-600/80 shadow-lg space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase tracking-wider">
            <span>Store Rating</span>
            <Sparkles className="w-4 h-4 text-brand-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-brand-400">★ {restaurant.rating || 4.7}</p>
          <p className="text-[11px] text-gray-400 font-medium">{restaurant.ratingCount || '1.2K+'} customer reviews</p>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center justify-between border-b border-dark-700 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('ORDERS')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'ORDERS'
                ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                : 'text-gray-400 hover:text-white hover:bg-dark-800'
            }`}
          >
            Live Orders Management ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('MENU')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'MENU'
                ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                : 'text-gray-400 hover:text-white hover:bg-dark-800'
            }`}
          >
            Menu Items & Availability ({restaurant.menu?.length || 0})
          </button>
        </div>

        {activeTab === 'MENU' && (
          <button
            onClick={() => setIsAddDishModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Dish</span>
          </button>
        )}
      </div>

      {/* TAB 1: LIVE ORDERS MANAGEMENT */}
      {activeTab === 'ORDERS' && (
        <div className="space-y-4">
          {orders.length > 0 ? (
            orders.map((order) => {
              const orderId = order.orderId || order.id;
              const status = order.orderStatus || 'PLACED';

              return (
                <div
                  key={orderId}
                  className="p-5 sm:p-6 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-dark-700">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-500 font-bold flex items-center justify-center">
                        #{orderId}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm sm:text-base text-white">
                          Customer Order #{orderId}
                        </h4>
                        <p className="text-[11px] text-gray-400">
                          User ID: {order.userId || 1} · {order.createdAt ? new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recent'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-base font-black text-brand-400">₹{order.totalAmount}</span>
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-dark-900 border border-dark-600 text-gray-200">
                        {status}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="text-xs text-gray-300">
                    {order.items && order.items.length > 0 ? (
                      <p className="leading-relaxed">
                        <strong className="text-gray-400">Dishes: </strong>
                        {order.items.map((i) => `${i.quantity || 1}x ${i.name}`).join(', ')}
                      </p>
                    ) : (
                      <p className="text-gray-400 italic">Spring Boot Orchestrated Order Items</p>
                    )}
                  </div>

                  {/* Live Status Transition Action Buttons */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-dark-700/60">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      Advance Status (PUT /api/orders/{orderId}/status):
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => handleUpdateOrderStatus(orderId, 'CONFIRMED')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          status === 'CONFIRMED'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-dark-700 text-gray-300 hover:text-white'
                        }`}
                      >
                        Accept & Confirm
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(orderId, 'PREPARING')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          status === 'PREPARING'
                            ? 'bg-amber-600 text-white shadow-md'
                            : 'bg-dark-700 text-gray-300 hover:text-white'
                        }`}
                      >
                        Preparing Food
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(orderId, 'OUT_FOR_DELIVERY')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          status === 'OUT_FOR_DELIVERY'
                            ? 'bg-brand-500 text-white shadow-md'
                            : 'bg-dark-700 text-gray-300 hover:text-white'
                        }`}
                      >
                        Hand Over to Courier
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(orderId, 'DELIVERED')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          status === 'DELIVERED'
                            ? 'bg-emerald-600 text-white shadow-md'
                            : 'bg-dark-700 text-gray-300 hover:text-white'
                        }`}
                      >
                        Mark Delivered
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center rounded-3xl bg-dark-800 border border-dark-600 space-y-3">
              <Clock className="w-10 h-10 text-gray-500 mx-auto" />
              <p className="text-white font-bold text-sm">No incoming orders yet.</p>
              <p className="text-xs text-gray-400">Incoming orders from customers will appear here in real time.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MENU ITEMS MANAGEMENT */}
      {activeTab === 'MENU' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {restaurant.menu?.map((item) => (
            <div
              key={item.id}
              className="p-4 sm:p-5 rounded-2xl bg-dark-800 border border-dark-600/80 shadow-lg flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-xl object-cover"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">{item.name}</h4>
                  <p className="text-xs text-brand-400 font-bold">₹{item.price}</p>
                  <span className="text-[10px] text-gray-400">{item.category}</span>
                </div>
              </div>

              {/* Stock Toggle & Delete */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span
                    className={`text-[10px] font-bold uppercase block ${
                      item.inStock !== false ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {item.inStock !== false ? 'In Stock' : 'Out of Stock'}
                  </span>
                  <button
                    onClick={() => handleToggleItemStock(item.id)}
                    className="text-xs text-gray-400 hover:text-white underline mt-0.5"
                  >
                    Toggle
                  </button>
                </div>

                <button
                  onClick={() => handleDeleteDish(item.id)}
                  className="p-2 text-gray-500 hover:text-rose-400 rounded-lg hover:bg-dark-700 transition-colors"
                  title="Delete Dish"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add New Dish Modal */}
      {isAddDishModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-dark-800 border border-dark-600 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIsAddDishModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-400" />
              <span>Add New Dish to Menu</span>
            </h3>

            <form onSubmit={handleAddDish} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Dish Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tandoori Chicken Tikka"
                  value={newDish.name}
                  onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
                  className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    placeholder="299"
                    value={newDish.price}
                    onChange={(e) => setNewDish({ ...newDish, price: e.target.value })}
                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Type</label>
                  <select
                    value={newDish.isVeg ? 'VEG' : 'NON_VEG'}
                    onChange={(e) => setNewDish({ ...newDish, isVeg: e.target.value === 'VEG' })}
                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-500"
                  >
                    <option value="NON_VEG">Non-Vegetarian</option>
                    <option value="VEG">Vegetarian</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Category</label>
                <input
                  type="text"
                  placeholder="e.g. Starters, Main Course, Biryani"
                  value={newDish.category}
                  onChange={(e) => setNewDish({ ...newDish, category: e.target.value })}
                  className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Freshly spiced tender tandoori cuts..."
                  value={newDish.description}
                  onChange={(e) => setNewDish({ ...newDish, description: e.target.value })}
                  className="w-full bg-dark-900 border border-dark-600 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/20 transition-all mt-2"
              >
                Save & Publish Dish
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantDashboardPage;
