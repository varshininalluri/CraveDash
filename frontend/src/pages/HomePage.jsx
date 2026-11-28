import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, SlidersHorizontal, Star, Sparkles, Flame, Check } from 'lucide-react';
import HeroBanner from '../components/home/HeroBanner';
import CategorySlider from '../components/home/CategorySlider';
import OffersSection from '../components/home/OffersSection';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import { restaurantApi } from '../api/endpoints';

const HomePage = () => {
  const [searchParams] = useSearchParams();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('ALL'); // 'ALL' | 'RATING' | 'VEG' | 'FAST'

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    setLoading(true);
    const res = await restaurantApi.getAll();
    if (res.success) {
      setRestaurants(res.data);
    }
    setLoading(false);
  };

  // Filter restaurants
  const filteredRestaurants = restaurants.filter((r) => {
    if (activeFilter === 'RATING') return (r.rating || 0) >= 4.5;
    if (activeFilter === 'VEG') return r.isPureVeg;
    if (activeFilter === 'FAST') {
      const time = parseInt(r.deliveryTime || '30', 10);
      return time <= 25;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Categories Slider */}
      <CategorySlider />

      {/* Special Deals & Coupons */}
      <OffersSection />

      {/* Popular Restaurants Section */}
      <section className="mb-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
              <span>Top Restaurants in Your City</span>
              <span className="text-brand-500">⚡</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Handpicked dining experiences delivered hot to your doorstep
            </p>
          </div>

          {/* Quick Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveFilter('ALL')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeFilter === 'ALL'
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                  : 'bg-dark-800 text-gray-300 border border-dark-600 hover:text-white'
              }`}
            >
              All Restaurants
            </button>
            <button
              onClick={() => setActiveFilter('RATING')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeFilter === 'RATING'
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                  : 'bg-dark-800 text-gray-300 border border-dark-600 hover:text-white'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
              <span>Ratings 4.5+</span>
            </button>
            <button
              onClick={() => setActiveFilter('VEG')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeFilter === 'VEG'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                  : 'bg-dark-800 text-gray-300 border border-dark-600 hover:text-white'
              }`}
            >
              Pure Veg
            </button>
            <button
              onClick={() => setActiveFilter('FAST')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeFilter === 'FAST'
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                  : 'bg-dark-800 text-gray-300 border border-dark-600 hover:text-white'
              }`}
            >
              ⚡ Fast Delivery
            </button>

            <Link
              to="/restaurants"
              className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-dark-800 text-brand-400 border border-brand-500/30 hover:bg-brand-500/10 transition-colors shrink-0"
            >
              <span>Explore All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Restaurants Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-72 rounded-2xl bg-dark-800 animate-pulse border border-dark-700" />
            ))}
          </div>
        ) : filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl bg-dark-800 border border-dark-600">
            <p className="text-gray-400 text-sm">No restaurants match your active filter.</p>
            <button
              onClick={() => setActiveFilter('ALL')}
              className="mt-3 px-4 py-2 bg-brand-500 text-white font-bold text-xs rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
