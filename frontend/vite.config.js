import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import http from 'http';

let currentRestaurantPort = 8081;
let instance2Online = false;

function checkInstance2() {
  const req = http.get('http://127.0.0.1:8086/api/restaurants', { timeout: 1500 }, (res) => {
    instance2Online = (res.statusCode < 500);
  });
  req.on('error', () => { instance2Online = false; });
  req.on('timeout', () => { req.destroy(); instance2Online = false; });
}
setInterval(checkInstance2, 4000);
checkInstance2();

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Load-Balanced Restaurant Service: Round-Robin across Instance 1 (8081) and Instance 2 (8086)
      '/api/restaurants': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        secure: false,
        bypass: (req, res, options) => {
          if (instance2Online) {
            currentRestaurantPort = (currentRestaurantPort === 8081) ? 8086 : 8081;
            options.target = `http://localhost:${currentRestaurantPort}`;
          }
          return null; // Proceed with proxying
        },
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes) => {
            proxyRes.headers['x-served-by-instance'] = `RESTAURANT-SERVICE:${currentRestaurantPort}`;
            proxyRes.headers['x-load-balancer'] = instance2Online
              ? 'Spring Cloud / Vite Round-Robin LoadBalancer (8081 & 8086 Active)'
              : 'Spring Cloud LoadBalancer (Instance 8081 Active)';
          });
        }
      },
      '/api/orders': {
        target: 'http://localhost:8082',
        changeOrigin: true,
        secure: false,
      },
      '/api/payments': {
        target: 'http://localhost:8083',
        changeOrigin: true,
        secure: false,
      },
      '/api/auth': {
        target: 'http://localhost:8084',
        changeOrigin: true,
        secure: false,
      },
      '/api/users': {
        target: 'http://localhost:8085',
        changeOrigin: true,
        secure: false,
      },
      // Direct route to Spring Cloud API Gateway (Port 8080) for JWT Filter verification
      '/api/gateway': {
        target: 'http://localhost:8080',
        rewrite: (path) => path.replace(/^\/api\/gateway/, '/api'),
        changeOrigin: true,
        secure: false,
      },
      // Central fallback to Spring Cloud API Gateway (Port 8080)
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
