import React, { useState } from 'react';
import { Tag, Copy, Check, Sparkles, ArrowRight } from 'lucide-react';
import { SPECIAL_OFFERS } from '../../data/mockFallbackData';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';

const OffersSection = () => {
  const { applyCoupon, appliedCoupon } = useCart();
  const { notifySuccess, notifyError } = useNotification();
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    notifySuccess(`Code ${code} copied to clipboard!`);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleApply = (code) => {
    const res = applyCoupon(code);
    if (res.success) {
      notifySuccess(res.message);
    } else {
      notifyError(res.message);
    }
  };

  return (
    <div className="mb-14">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <span>Exclusive Deals & Offers</span>
            <Sparkles className="w-5 h-5 text-amber-400" />
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">Save big on your feast with verified promo codes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SPECIAL_OFFERS.map((offer) => {
          const isApplied = appliedCoupon?.code === offer.code;
          return (
            <div
              key={offer.id}
              className={`relative overflow-hidden rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br ${offer.bgGradient} bg-opacity-20 border-white/10 shadow-lg`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl font-black text-white tracking-tight">
                  {offer.discount}
                </span>
                <span className="p-1.5 rounded-lg bg-black/30 text-white/90">
                  <Tag className="w-4 h-4" />
                </span>
              </div>

              <p className="text-xs text-white/90 font-medium mb-4 line-clamp-2 leading-relaxed">
                {offer.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-white/15">
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-white bg-black/40 px-2.5 py-1 rounded-lg border border-white/20">
                  <span>{offer.code}</span>
                  <button
                    onClick={() => handleCopy(offer.code)}
                    className="hover:text-amber-300 transition-colors"
                    title="Copy code"
                  >
                    {copiedCode === offer.code ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-white/70" />
                    )}
                  </button>
                </div>

                <button
                  onClick={() => handleApply(offer.code)}
                  className={`text-xs font-bold px-3 py-1 rounded-lg transition-colors shadow-sm ${
                    isApplied
                      ? 'bg-emerald-500 text-white cursor-default'
                      : 'bg-white text-dark-900 hover:bg-gray-100'
                  }`}
                >
                  {isApplied ? 'Applied' : 'Apply'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OffersSection;
