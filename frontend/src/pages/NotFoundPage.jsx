import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Utensils } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <div className="w-20 h-20 rounded-3xl bg-dark-800 border border-dark-600 flex items-center justify-center mx-auto mb-6 text-brand-500 shadow-xl">
        <Utensils className="w-10 h-10" />
      </div>
      <h1 className="text-4xl font-black text-white mb-2">404</h1>
      <h2 className="text-xl font-bold text-gray-200 mb-3">Dish or Page Not Found</h2>
      <p className="text-xs sm:text-sm text-gray-400 mb-8 leading-relaxed">
        The table you're trying to reserve doesn't exist. Let's get you back to delicious culinary hubs.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-brand-500/25 transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to CraveDash Home</span>
      </Link>
    </div>
  );
};

export default NotFoundPage;
