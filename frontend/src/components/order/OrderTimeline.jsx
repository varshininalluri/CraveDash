import React from 'react';
import { CheckCircle2, Clock, ChefHat, Bike, Home } from 'lucide-react';

const STAGES = [
  {
    key: 'PLACED',
    title: 'Order Placed',
    desc: 'We have received your order request',
    icon: Clock
  },
  {
    key: 'CONFIRMED',
    title: 'Order Confirmed',
    desc: 'Restaurant accepted your order',
    icon: CheckCircle2
  },
  {
    key: 'PREPARING',
    title: 'Preparing Food',
    desc: 'Chef is crafting your delicious meal',
    icon: ChefHat
  },
  {
    key: 'OUT_FOR_DELIVERY',
    title: 'Out for Delivery',
    desc: 'Delivery partner has picked up your feast',
    icon: Bike
  },
  {
    key: 'DELIVERED',
    title: 'Delivered',
    desc: 'Enjoy your warm food! Bon appetit',
    icon: Home
  }
];

const OrderTimeline = ({ currentStatus = 'PLACED' }) => {
  const normalizedStatus = (currentStatus || 'PLACED').toUpperCase();

  const getStageIndex = (status) => {
    switch (status) {
      case 'PLACED':
        return 0;
      case 'CONFIRMED':
        return 1;
      case 'PREPARING':
        return 2;
      case 'OUT_FOR_DELIVERY':
        return 3;
      case 'DELIVERED':
        return 4;
      default:
        return 0;
    }
  };

  const currentIndex = getStageIndex(normalizedStatus);

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-dark-800 border border-dark-600/80 shadow-xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span>Live Order Progress</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </h3>
          <p className="text-xs text-gray-400 mt-1">Real-time status synchronized with Spring Boot microservices</p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-brand-500/20 text-brand-400 border border-brand-500/30">
          {currentStatus}
        </span>
      </div>

      {/* Timeline Steps */}
      <div className="relative">
        <div className="space-y-8">
          {STAGES.map((stage, idx) => {
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;
            const isPending = idx > currentIndex;
            const Icon = stage.icon;

            return (
              <div key={stage.key} className="relative flex items-start gap-4 sm:gap-6 group">
                {/* Connecting Line */}
                {idx < STAGES.length - 1 && (
                  <div
                    className={`absolute left-5 sm:left-6 top-10 bottom-0 w-0.5 -ml-px transition-colors duration-500 ${
                      idx < currentIndex ? 'bg-brand-500' : 'bg-dark-600'
                    }`}
                    style={{ height: 'calc(100% - 10px)' }}
                  />
                )}

                {/* Node Icon */}
                <div
                  className={`relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all duration-300 shrink-0 ${
                    isCompleted
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                      : isCurrent
                      ? 'bg-brand-500 text-white ring-4 ring-brand-500/25 shadow-glow'
                      : 'bg-dark-700 text-gray-500 border border-dark-600'
                  }`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                {/* Text Content */}
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-2">
                    <h4
                      className={`font-bold text-sm sm:text-base ${
                        isCurrent
                          ? 'text-brand-400 font-extrabold'
                          : isCompleted
                          ? 'text-white'
                          : 'text-gray-500'
                      }`}
                    >
                      {stage.title}
                    </h4>
                    {isCurrent && (
                      <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-md bg-brand-500/20 text-brand-400 border border-brand-500/30">
                        In Progress
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{stage.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrderTimeline;
