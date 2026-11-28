import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Zap, Layers, Server } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-dark-700/80 pt-14 pb-10 text-gray-400 text-xs mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Architecture Banner */}
        <div className="mb-12 p-6 rounded-2xl bg-gradient-to-r from-dark-800 via-dark-800 to-dark-700 border border-dark-600 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center shrink-0">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm sm:text-base flex items-center gap-2">
                Powered by Java Spring Boot Microservices
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-400 font-semibold border border-brand-500/30">
                  SOA Hackathon
                </span>
              </h4>
              <p className="text-gray-400 text-xs mt-0.5">
                API Gateway (8080) · Eureka Service Registry (8761) · JWT Auth (8084) · Restaurant (8081) · Order (8082) · Payment (8083)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex -space-x-2">
              <span className="px-2.5 py-1 rounded-lg bg-dark-900 border border-dark-600 text-[11px] font-mono text-emerald-400">
                Gateway :8080
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-dark-900 border border-dark-600 text-[11px] font-mono text-amber-400">
                Eureka :8761
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-dark-900 border border-dark-600 text-[11px] font-mono text-cyan-400">
                React + Vite
              </span>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl font-black text-white">
                CRAVE<span className="text-brand-500">DASH</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed text-xs">
              Next-generation multi-restaurant food ordering and delivery orchestration engine. Built with enterprise microservices architecture.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>JWT Bearer Protected APIs</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
              Explore
            </h5>
            <ul className="space-y-2">
              <li>
                <Link to="/restaurants" className="hover:text-brand-400 transition-colors">
                  Popular Restaurants
                </Link>
              </li>
              <li>
                <Link to="/restaurants?veg=true" className="hover:text-brand-400 transition-colors">
                  Pure Veg Options
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-brand-400 transition-colors">
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-brand-400 transition-colors">
                  Cart & Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Partner & Microservices */}
          <div>
            <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
              Partner & Dev Hub
            </h5>
            <ul className="space-y-2">
              <li>
                <Link to="/dashboard" className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
                  Restaurant Dashboard
                </Link>
              </li>
              <li>
                <span className="text-gray-500">API Gateway WebMVC</span>
              </li>
              <li>
                <span className="text-gray-500">Netflix Eureka Discovery</span>
              </li>
              <li>
                <span className="text-gray-500">OpenFeign Inter-service RPC</span>
              </li>
            </ul>
          </div>

          {/* Popular Cities */}
          <div>
            <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
              Delivery Cities
            </h5>
            <ul className="space-y-2">
              <li><span>Bengaluru (Indiranagar, Koramangala)</span></li>
              <li><span>Mumbai (Bandra, Andheri)</span></li>
              <li><span>Delhi NCR (Connaught Place)</span></li>
              <li><span>Hyderabad (Hitec City)</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-dark-700/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-gray-500 text-[11px]">
          <p>© 2026 CraveDash Inc. All rights reserved. Hackathon Project.</p>
          <p className="flex items-center gap-1.5 justify-center">
            Built with <Zap className="w-3.5 h-3.5 text-brand-500" /> for High Performance & Microservice Orchestration
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
