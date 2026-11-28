import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Flame, Zap, ShieldCheck, ArrowRight, Star } from 'lucide-react';

const HeroBanner = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/restaurants?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/restaurants');
    }
  };

  const handleTagClick = (tag) => {
    navigate(`/restaurants?q=${encodeURIComponent(tag)}`);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-dark-800 via-dark-850 to-dark-900 border border-dark-600/80 p-6 sm:p-10 lg:p-14 mb-12 shadow-2xl">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-500/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Headlines & Search */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold tracking-wide uppercase">
            <Flame className="w-3.5 h-3.5" />
            <span>Multi-Hub Cloud Kitchen Delivery Engine</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
            Feast On Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-orange-400 to-amber-300">
              Cravings
            </span>{' '}
            In Minutes.
          </h1>

          <p className="text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
            Order from top gourmet restaurants, cloud kitchens, and beloved local hubs. Seamlessly orchestrated with Spring Boot microservices & real-time delivery tracking.
          </p>

          {/* Large Search Input */}
          <form onSubmit={handleSearch} className="max-w-xl">
            <div className="relative flex items-center shadow-xl">
              <Search className="w-5 h-5 absolute left-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search food, cuisines, or restaurants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-dark-900/90 border-2 border-dark-600 rounded-2xl py-3.5 pl-12 pr-32 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 transition-all shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md shadow-brand-500/25 transition-all flex items-center gap-1.5 active:scale-95"
              >
                <span>Find Food</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Quick Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-gray-400">
            <span className="font-semibold text-gray-300">Trending:</span>
            {['Biryani', 'Pizza', 'Double Smash Burger', 'Schezwan Dim Sums', 'Dosa'].map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className="px-2.5 py-1 rounded-lg bg-dark-800 hover:bg-brand-500/15 hover:text-brand-400 border border-dark-600/80 transition-colors"
              >
                #{tag}
              </button>
            ))}
          </div>

          {/* Metric Badges */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-dark-700/60 max-w-lg">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-white font-bold text-xs sm:text-sm">25 Mins</p>
                <p className="text-[10px] text-gray-400">Avg Delivery</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0">
                <Star className="w-4 h-4 fill-brand-400 text-brand-400" />
              </div>
              <div>
                <p className="text-white font-bold text-xs sm:text-sm">4.8 / 5.0</p>
                <p className="text-[10px] text-gray-400">Customer Rating</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-white font-bold text-xs sm:text-sm">100%</p>
                <p className="text-[10px] text-gray-400">Hygiene Certified</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Mock Floating Cards */}
        <div className="lg:col-span-5 relative hidden lg:block">
          <div className="relative mx-auto w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl border border-dark-600 group">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80"
              alt="Food Feast"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-80" />

            {/* Floating Card 1: Dum Biryani */}
            <div className="absolute top-6 left-6 p-3 rounded-2xl glass-card border border-white/10 shadow-xl flex items-center gap-3 animate-float">
              <img
                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=120&auto=format&fit=crop&q=80"
                alt="Biryani"
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div>
                <p className="text-xs font-bold text-white">Hyderabadi Dum</p>
                <p className="text-[11px] text-brand-400 font-semibold">₹320 · ★ 4.8</p>
                <span className="text-[9px] text-emerald-400 font-medium">Bestseller</span>
              </div>
            </div>

            {/* Floating Card 2: Delivery Partner Tracker */}
            <div className="absolute bottom-6 right-6 p-3.5 rounded-2xl glass-card border border-white/10 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center text-white font-black text-xs shadow-lg shadow-brand-500/40">
                🚴
              </div>
              <div>
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  Out for Delivery
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                </p>
                <p className="text-[10px] text-gray-300">Arriving in 18 mins</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
