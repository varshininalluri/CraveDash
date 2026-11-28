import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, Star, Check, X, RotateCcw } from 'lucide-react';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import { restaurantApi } from '../api/endpoints';

const ALL_CUISINES = [
  'Biryani',
  'Pizzas',
  'Burgers',
  'Italian',
  'Chinese',
  'Pan-Asian',
  'South Indian',
  'North Indian',
  'Healthy',
  'Desserts'
];

const RestaurantsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedCuisines, setSelectedCuisines] = useState([]);
  const [onlyVeg, setOnlyVeg] = useState(false);
  const [minRating, setMinRating] = useState(0); // 0 | 4.0 | 4.5
  const [sortBy, setSortBy] = useState('recommended'); // 'recommended' | 'rating' | 'time' | 'cost_asc' | 'cost_desc'

  useEffect(() => {
    loadRestaurants();
  }, []);

  useEffect(() => {
    if (queryParam) {
      setSearchTerm(queryParam);
    }
  }, [queryParam]);

  const loadRestaurants = async () => {
    setLoading(true);
    const res = await restaurantApi.getAll();
    if (res.success) {
      setRestaurants(res.data);
    }
    setLoading(false);
  };

  const toggleCuisine = (cuisine) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCuisines([]);
    setOnlyVeg(false);
    setMinRating(0);
    setSortBy('recommended');
    setSearchParams({});
  };

  // Filter & sort logic
  const filteredRestaurants = useMemo(() => {
    return restaurants
      .filter((r) => {
        // Search filter
        if (searchTerm) {
          const term = searchTerm.toLowerCase();
          const matchName = r.name?.toLowerCase().includes(term);
          const matchCuisines = r.cuisines?.some((c) => c.toLowerCase().includes(term));
          const matchMenu = r.menu?.some((m) => m.name.toLowerCase().includes(term));
          if (!matchName && !matchCuisines && !matchMenu) return false;
        }

        // Category URL param
        if (categoryParam) {
          const matchCat = r.cuisines?.some((c) =>
            c.toLowerCase().includes(categoryParam.toLowerCase())
          );
          if (!matchCat) return false;
        }

        // Pure veg filter
        if (onlyVeg && !r.isPureVeg) return false;

        // Min rating
        if (minRating > 0 && (r.rating || 0) < minRating) return false;

        // Cuisine filter
        if (selectedCuisines.length > 0) {
          const match = r.cuisines?.some((c) => selectedCuisines.includes(c));
          if (!match) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        if (sortBy === 'time') {
          return parseInt(a.deliveryTime || '30', 10) - parseInt(b.deliveryTime || '30', 10);
        }
        if (sortBy === 'cost_asc') return (a.costForTwo || 0) - (b.costForTwo || 0);
        if (sortBy === 'cost_desc') return (b.costForTwo || 0) - (a.costForTwo || 0);
        return 0; // 'recommended'
      });
  }, [restaurants, searchTerm, categoryParam, onlyVeg, minRating, selectedCuisines, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Title & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Explore All Restaurants
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Discover verified cloud kitchens and restaurants with real-time Spring Boot dispatch
          </p>
        </div>

        {/* Live Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search restaurants or dishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-dark-800 border border-dark-600 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Content Layout with Sidebar & Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="space-y-6 lg:col-span-1">
          <div className="p-5 rounded-2xl bg-dark-800 border border-dark-600/80 shadow-lg space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-dark-700">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <SlidersHorizontal className="w-4 h-4 text-brand-500" />
                <span>Filters</span>
              </div>
              <button
                onClick={clearFilters}
                className="text-[11px] font-semibold text-brand-400 hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Sort Dropdown */}
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Rating: High to Low</option>
                <option value="time">Delivery Time: Fastest First</option>
                <option value="cost_asc">Cost: Low to High</option>
                <option value="cost_desc">Cost: High to Low</option>
              </select>
            </div>

            {/* Pure Veg Toggle */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-bold text-gray-300">Pure Veg Only</span>
              <button
                onClick={() => setOnlyVeg(!onlyVeg)}
                className={`w-11 h-6 rounded-full transition-colors relative p-1 ${
                  onlyVeg ? 'bg-emerald-600' : 'bg-dark-700'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    onlyVeg ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Rating Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                Ratings
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Any', value: 0 },
                  { label: '4.0+ ★', value: 4.0 },
                  { label: '4.5+ ★', value: 4.5 }
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setMinRating(item.value)}
                    className={`py-1.5 text-xs font-bold rounded-lg border transition-all ${
                      minRating === item.value
                        ? 'bg-brand-500 text-white border-brand-500 shadow-md shadow-brand-500/20'
                        : 'bg-dark-900 text-gray-400 border-dark-600 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cuisines Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                Cuisines
              </label>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {ALL_CUISINES.map((cuisine) => {
                  const isChecked = selectedCuisines.includes(cuisine);
                  return (
                    <button
                      key={cuisine}
                      onClick={() => toggleCuisine(cuisine)}
                      className="w-full flex items-center justify-between p-1.5 text-left text-xs text-gray-300 hover:text-white group"
                    >
                      <span>{cuisine}</span>
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          isChecked
                            ? 'bg-brand-500 border-brand-500 text-white'
                            : 'border-dark-600 group-hover:border-gray-500'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Restaurants Results Grid */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-semibold text-gray-400">
              Showing <span className="text-white font-bold">{filteredRestaurants.length}</span>{' '}
              restaurants
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-72 rounded-2xl bg-dark-800 animate-pulse border border-dark-700" />
              ))}
            </div>
          ) : filteredRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-dark-800 border border-dark-600 space-y-3">
              <p className="text-base font-bold text-white">No restaurants match your search or filters.</p>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Try searching for something else or reset your active filters.
              </p>
              <button
                onClick={clearFilters}
                className="px-4 py-2 bg-brand-500 text-white font-bold text-xs rounded-xl shadow-md"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantsPage;
