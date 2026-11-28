import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, IndianRupee } from 'lucide-react';

const RestaurantCard = ({ restaurant }) => {
  const {
    id,
    name,
    image,
    rating = 4.5,
    ratingCount = '500+',
    deliveryTime = '25-30 mins',
    distance = '2.5 km',
    costForTwo = 400,
    cuisines = ['Multi-Cuisine'],
    discountTag,
    isOpen = true,
    isPureVeg = false
  } = restaurant;

  return (
    <Link
      to={`/restaurants/${id}`}
      className="group flex flex-col rounded-2xl bg-dark-800 border border-dark-600/80 overflow-hidden hover:border-brand-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-dark-900">
        <img
          src={image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80'}
          alt={name}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
            !isOpen ? 'grayscale opacity-60' : ''
          }`}
          loading="lazy"
        />

        {/* Gradient shadow for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />

        {/* Discount Badge */}
        {discountTag && isOpen && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-brand-500 text-white font-extrabold text-[11px] shadow-md shadow-brand-500/30 uppercase tracking-wide">
            {discountTag}
          </div>
        )}

        {/* Veg Badge */}
        {isPureVeg && (
          <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-emerald-600 text-white font-bold text-[10px] tracking-wider uppercase">
            Pure Veg
          </div>
        )}

        {/* Status Badge */}
        {!isOpen && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-[2px]">
            <span className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-bold text-xs uppercase tracking-wider">
              Currently Closed
            </span>
          </div>
        )}

        {/* Delivery Time & Distance Pill */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 text-[11px] font-bold text-white/95">
          <span className="flex items-center gap-1 bg-dark-900/80 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
            <Clock className="w-3.5 h-3.5 text-brand-400" />
            {deliveryTime}
          </span>
          <span className="bg-dark-900/80 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
            {distance}
          </span>
        </div>
      </div>

      {/* Info Content */}
      <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-extrabold text-base text-white group-hover:text-brand-400 transition-colors line-clamp-1">
              {name}
            </h3>
            {/* Rating */}
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-600 text-white font-bold text-xs shrink-0">
              <span>{rating}</span>
              <Star className="w-3 h-3 fill-current" />
            </div>
          </div>

          {/* Cuisines */}
          <p className="text-xs text-gray-400 line-clamp-1">
            {Array.isArray(cuisines) ? cuisines.join(', ') : cuisines}
          </p>
        </div>

        {/* Footer info: Cost for two & address */}
        <div className="pt-2 border-t border-dark-700/60 flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center text-gray-300 font-semibold">
            <span>₹{costForTwo} for two</span>
          </div>
          <span className="text-[11px] text-gray-500 font-medium">
            {ratingCount} reviews
          </span>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
