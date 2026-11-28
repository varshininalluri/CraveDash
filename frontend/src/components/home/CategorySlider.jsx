import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Utensils } from 'lucide-react';
import { FOOD_CATEGORIES } from '../../data/mockFallbackData';

const CategorySlider = ({ selectedCategory, onSelectCategory }) => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleCategoryClick = (category) => {
    if (onSelectCategory) {
      onSelectCategory(category.id);
    } else {
      navigate(`/restaurants?category=${category.id}`);
    }
  };

  return (
    <div className="mb-14">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <span>What's on your mind?</span>
            <span className="text-brand-500">🔥</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">Explore curated culinary categories</p>
        </div>

        {/* Scroll Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-dark-800 hover:bg-dark-700 border border-dark-600 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
            aria-label="Previous categories"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-dark-800 hover:bg-dark-700 border border-dark-600 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
            aria-label="Next categories"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Categories Row */}
      <div
        ref={scrollRef}
        className="flex items-center gap-5 sm:gap-7 overflow-x-auto pb-4 scrollbar-none no-scrollbar scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {FOOD_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat)}
              className="flex flex-col items-center shrink-0 group focus:outline-none"
            >
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 border-2 transition-all duration-300 group-hover:scale-110 shadow-lg ${
                  isSelected
                    ? 'border-brand-500 shadow-glow bg-brand-500/20'
                    : 'border-dark-600 group-hover:border-brand-500/50 bg-dark-800'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full"
                  loading="lazy"
                />
              </div>
              <span
                className={`mt-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  isSelected ? 'text-brand-400' : 'text-gray-300 group-hover:text-white'
                }`}
              >
                {cat.name}
              </span>
              <span className="text-[10px] text-gray-500 font-normal">{cat.tagline}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySlider;
