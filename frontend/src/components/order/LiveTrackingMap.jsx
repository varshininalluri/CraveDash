import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, ShieldCheck, Navigation, Sparkles, Star } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

const LiveTrackingMap = ({ orderStatus = 'PLACED', restaurantName = 'Kitchen Hub', deliveryAddress = 'Indiranagar' }) => {
  const { notifyInfo } = useNotification();
  const [timeLeft, setTimeLeft] = useState(24);

  // Live countdown timer
  useEffect(() => {
    if (orderStatus === 'DELIVERED') {
      setTimeLeft(0);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 1 ? prev - 1 : 1));
    }, 15000);
    return () => clearInterval(timer);
  }, [orderStatus]);

  const handleContact = (type) => {
    notifyInfo(`Connecting to delivery partner via ${type}... (Simulated)`);
  };

  // Bike position percentage along the path based on status
  let bikeProgress = 15;
  if (orderStatus === 'CONFIRMED') bikeProgress = 30;
  if (orderStatus === 'PREPARING') bikeProgress = 45;
  if (orderStatus === 'OUT_FOR_DELIVERY') bikeProgress = 75;
  if (orderStatus === 'DELIVERED') bikeProgress = 95;

  return (
    <div className="space-y-6">
      {/* Visual Map Simulation */}
      <div className="relative h-64 sm:h-72 w-full rounded-3xl overflow-hidden bg-dark-900 border border-dark-600/80 shadow-2xl p-4 flex flex-col justify-between">
        {/* Stylized SVG Map Grids & Road */}
        <div className="absolute inset-0 opacity-25">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3f3f46" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Dynamic Road Path */}
        <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
          <svg className="w-full h-32" viewBox="0 0 500 120" fill="none">
            {/* Background Road */}
            <path
              d="M 40 90 C 150 10, 320 130, 460 30"
              stroke="#27272a"
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Active Glow Road */}
            <path
              d="M 40 90 C 150 10, 320 130, 460 30"
              stroke="#ff5200"
              strokeWidth="4"
              strokeDasharray="8 8"
              strokeLinecap="round"
              className="animate-pulse"
            />
          </svg>
        </div>

        {/* Top Floating ETA Badge */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="px-4 py-2 rounded-2xl glass-card border border-white/10 shadow-lg flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-ping" />
            <span className="text-xs font-bold text-gray-200">
              Estimated Arrival: <strong className="text-white font-extrabold">{timeLeft} mins</strong>
            </span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-dark-800/90 border border-dark-600 text-[11px] font-semibold text-emerald-400 flex items-center gap-1.5 shadow-md">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Contactless Safe Delivery</span>
          </div>
        </div>

        {/* Restaurant Pin (Origin) */}
        <div className="relative z-10 flex items-end justify-between px-2">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-dark-900 font-bold flex items-center justify-center shadow-lg shadow-amber-500/40 text-sm">
              🏬
            </div>
            <span className="text-[10px] font-bold text-gray-300 mt-1 max-w-[100px] truncate text-center">
              {restaurantName}
            </span>
          </div>

          {/* Animated Delivery Partner Pin */}
          <div
            className="flex flex-col items-center transition-all duration-1000 -mb-2"
            style={{ transform: `translateX(${(bikeProgress - 50) * 2}px)` }}
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white font-black flex items-center justify-center shadow-glow text-lg animate-bounce">
              🛵
            </div>
            <span className="text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-dark-900 text-brand-400 border border-brand-500/30 mt-1">
              Rajesh (Partner)
            </span>
          </div>

          {/* Customer Destination Pin */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white font-bold flex items-center justify-center shadow-lg shadow-emerald-500/40 text-sm">
              🏠
            </div>
            <span className="text-[10px] font-bold text-gray-300 mt-1 max-w-[100px] truncate text-center">
              Your Location
            </span>
          </div>
        </div>
      </div>

      {/* Delivery Partner Info Card */}
      <div className="p-5 rounded-2xl bg-dark-800 border border-dark-600/80 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
              alt="Delivery Partner"
              className="w-14 h-14 rounded-2xl object-cover border-2 border-brand-500 shadow-md"
            />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-dark-800">
              ✓
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-extrabold text-base text-white">Rajesh Kumar</h4>
              <span className="flex items-center gap-0.5 text-xs font-bold text-amber-400 px-1.5 py-0.5 rounded bg-dark-700">
                <Star className="w-3 h-3 fill-current" /> 4.9
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              CraveDash Premier Courier · Ather 450X (Green Fleet)
            </p>
            <p className="text-[11px] text-emerald-400 font-medium mt-1">
              ✓ Vaccinated & Temperature Checked (98.4°F)
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => handleContact('Voice Call')}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-dark-700 hover:bg-dark-600 border border-dark-600 text-gray-200 text-xs font-bold transition-colors"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>Call</span>
          </button>
          <button
            onClick={() => handleContact('Chat')}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-dark-700 hover:bg-dark-600 border border-dark-600 text-gray-200 text-xs font-bold transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-brand-400" />
            <span>Message</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveTrackingMap;
