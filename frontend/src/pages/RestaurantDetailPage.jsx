import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  Clock,
  MapPin,
  Phone,
  Search,
  ArrowLeft,
  Share2,
  Heart,
  Tag,
  AlertCircle
} from 'lucide-react';
import MenuItemCard from '../components/restaurant/MenuItemCard';
import CartFloatBar from '../components/restaurant/CartFloatBar';
import { restaurantApi } from '../api/endpoints';
import { useNotification } from '../context/NotificationContext';

const RestaurantDetailPage = () => {
  const { id } = useParams();
  const { notifySuccess } = useNotification();

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchMenuQuery, setSearchMenuQuery] = useState('');
  const [onlyVeg, setOnlyVeg] = useState(false);

  useEffect(() => {
    loadRestaurant();
  }, [id]);

  const loadRestaurant = async () => {
    setLoading(true);
    const res = await restaurantApi.getById(id);
    if (res.success) {
      setRestaurant(res.data);
    }
    setLoading(false);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    notifySuccess('Restaurant link copied to clipboard!');
  };

  // Filter menu items
  const filteredMenu = useMemo(() => {
    if (!restaurant?.menu) return [];
    return restaurant.menu.filter((item) => {
      if (onlyVeg && !item.isVeg) return false;
      if (activeCategory !== 'ALL' && item.category !== activeCategory) return false;
      if (searchMenuQuery) {
        const query = searchMenuQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(query);
        const matchDesc = item.description?.toLowerCase().includes(query);
        if (!matchName && !matchDesc) return false;
      }
      return true;
    });
  }, [restaurant, activeCategory, searchMenuQuery, onlyVeg]);

  // Group items by category for clear presentation
  const categoriesList = useMemo(() => {
    if (!restaurant?.menu) return [];
    const set = new Set(restaurant.menu.map((m) => m.category || 'Specialties'));
    return Array.from(set);
  }, [restaurant]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="h-64 rounded-3xl bg-dark-800 animate-pulse border border-dark-700 mb-8" />
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 rounded-2xl bg-dark-800 animate-pulse border border-dark-700" />
          ))}
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">Restaurant Not Found</h2>
        <p className="text-xs text-gray-400 mb-6">The restaurant you are looking for does not exist or has been removed.</p>
        <Link to="/restaurants" className="px-5 py-2.5 bg-brand-500 text-white font-bold rounded-xl text-xs">
          Browse Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28">
      {/* Back Button */}
      <div className="mb-4">
        <Link
          to="/restaurants"
          className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Restaurants</span>
        </Link>
      </div>

      {/* Hero Header Card */}
      <div className="relative rounded-3xl bg-dark-800 border border-dark-600/80 overflow-hidden shadow-2xl mb-8">
        {/* Banner Image */}
        <div className="relative h-48 sm:h-64 w-full overflow-hidden bg-dark-900">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className={`w-full h-full object-cover ${!restaurant.isOpen ? 'grayscale opacity-50' : ''}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-dark-900/80 backdrop-blur-md text-white hover:text-brand-400 border border-white/10 transition-colors"
              title="Share Restaurant"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Open/Closed Badge */}
          <div className="absolute top-4 left-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase shadow-md ${
                restaurant.isOpen
                  ? 'bg-emerald-600 text-white'
                  : 'bg-rose-600 text-white'
              }`}
            >
              {restaurant.isOpen ? 'Open Now' : 'Currently Closed'}
            </span>
          </div>
        </div>

        {/* Info Details */}
        <div className="p-6 sm:p-8 -mt-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                {restaurant.name}
              </h1>
              <p className="text-xs sm:text-sm text-gray-400">
                {Array.isArray(restaurant.cuisines)
                  ? restaurant.cuisines.join(' • ')
                  : restaurant.cuisines}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-gray-300">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-500" />
                  {restaurant.address}
                </span>
                {restaurant.phone && (
                  <span className="flex items-center gap-1 text-gray-400">
                    <Phone className="w-3.5 h-3.5 text-gray-500" />
                    {restaurant.phone}
                  </span>
                )}
              </div>
            </div>

            {/* Ratings Card */}
            <div className="flex items-center gap-3 self-start p-3 rounded-2xl bg-dark-900/90 border border-dark-600 shrink-0">
              <div className="flex flex-col items-center px-3 border-r border-dark-700">
                <div className="flex items-center gap-1 text-emerald-400 font-black text-base">
                  <span>{restaurant.rating || 4.5}</span>
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-[10px] text-gray-400 font-semibold mt-0.5">
                  {restaurant.ratingCount || '1K+'} Ratings
                </span>
              </div>
              <div className="flex flex-col px-3">
                <span className="text-xs font-black text-white">₹{restaurant.costForTwo || 400}</span>
                <span className="text-[10px] text-gray-400 font-semibold mt-0.5">For Two</span>
              </div>
            </div>
          </div>

          {/* Quick Metrics & Coupons */}
          <div className="mt-6 pt-5 border-t border-dark-700/60 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs font-bold text-gray-300">
              <span className="flex items-center gap-1.5 bg-dark-900 px-3 py-1.5 rounded-xl border border-dark-600">
                <Clock className="w-4 h-4 text-brand-500" />
                {restaurant.deliveryTime || '25-30 mins'}
              </span>
              <span className="bg-dark-900 px-3 py-1.5 rounded-xl border border-dark-600">
                {restaurant.distance || '2.5 km'} distance
              </span>
            </div>

            {restaurant.discountTag && (
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold">
                <Tag className="w-3.5 h-3.5" />
                <span>{restaurant.discountTag}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Menu Filters & Search Bar */}
      <div className="sticky top-20 z-20 glass-header border-b border-dark-600/80 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 py-3 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveCategory('ALL')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              activeCategory === 'ALL'
                ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                : 'bg-dark-800 text-gray-300 hover:text-white'
            }`}
          >
            Full Menu
          </button>
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeCategory === cat
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                  : 'bg-dark-800 text-gray-300 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Right: Veg toggle & dish search */}
        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
          {/* Pure Veg Switch */}
          <button
            onClick={() => setOnlyVeg(!onlyVeg)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
              onlyVeg
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                : 'bg-dark-800 border-dark-600 text-gray-400 hover:text-white'
            }`}
          >
            <span
              className={`w-3 h-3 rounded-full ${
                onlyVeg ? 'bg-emerald-500' : 'bg-gray-500'
              }`}
            />
            <span>Veg</span>
          </button>

          {/* Dish Search */}
          <div className="relative flex-1 sm:w-56">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search in menu..."
              value={searchMenuQuery}
              onChange={(e) => setSearchMenuQuery(e.target.value)}
              className="w-full bg-dark-800 border border-dark-600 rounded-xl py-1.5 pl-8 pr-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>
      </div>

      {/* Menu Items List */}
      <div className="space-y-4">
        {filteredMenu.length > 0 ? (
          filteredMenu.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              restaurant={restaurant}
            />
          ))
        ) : (
          <div className="p-12 text-center rounded-2xl bg-dark-800 border border-dark-600">
            <p className="text-gray-300 font-semibold text-sm">No dishes found in this category.</p>
            <button
              onClick={() => {
                setActiveCategory('ALL');
                setOnlyVeg(false);
                setSearchMenuQuery('');
              }}
              className="mt-3 px-4 py-2 bg-brand-500 text-white font-bold text-xs rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Floating Bottom Cart Bar */}
      <CartFloatBar />
    </div>
  );
};

export default RestaurantDetailPage;
