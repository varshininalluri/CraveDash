import React from 'react';
import { MapPin, Navigation, X, Check } from 'lucide-react';
import { CITIES } from '../../data/mockFallbackData';

const LocationModal = ({ isOpen, onClose, selectedLocation, onSelectLocation }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-dark-800 border border-dark-600 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg hover:bg-dark-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Select Delivery Location</h3>
            <p className="text-xs text-gray-400">Discover restaurants delivering to your area</p>
          </div>
        </div>

        {/* Current Location button */}
        <button
          onClick={() => {
            onSelectLocation('Bengaluru, Indiranagar (Current Location)');
            onClose();
          }}
          className="w-full flex items-center gap-3 p-3.5 mb-4 rounded-xl border border-brand-500/30 bg-brand-500/5 hover:bg-brand-500/10 text-brand-400 text-sm font-semibold transition-all group"
        >
          <Navigation className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          <span>Use Current GPS Location</span>
        </button>

        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Popular Cities & Hubs</p>
        <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
          {CITIES.map((city) => {
            const isSelected = selectedLocation.includes(city);
            return (
              <button
                key={city}
                onClick={() => {
                  onSelectLocation(city);
                  onClose();
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-sm transition-colors ${
                  isSelected
                    ? 'bg-brand-500/15 text-brand-400 font-semibold border border-brand-500/30'
                    : 'text-gray-300 hover:bg-dark-700 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{city}</span>
                </div>
                {isSelected && <Check className="w-4 h-4 text-brand-500" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
