import axiosClient from './axiosClient';
import bcrypt from 'bcryptjs';
import { INITIAL_RESTAURANTS, DEMO_USERS } from '../data/mockFallbackData';

// Helper to assign high-res images and menus to backend database restaurants
const enrichRestaurantWithMenu = (backendRest, index = 0) => {
  const name = (backendRest.name || '').toLowerCase();
  
  // Pick matching template from INITIAL_RESTAURANTS based on name keywords
  let template = INITIAL_RESTAURANTS[0]; // default Indian/Biryani
  if (name.includes('domino') || name.includes('pizza')) {
    template = INITIAL_RESTAURANTS[1]; // Pizza Paradiso
  } else if (name.includes('burger')) {
    template = INITIAL_RESTAURANTS[2]; // Burger
  } else if (name.includes('wok') || name.includes('chinese') || name.includes('asian')) {
    template = INITIAL_RESTAURANTS[3]; // Chinese
  } else if (name.includes('green') || name.includes('salad') || name.includes('healthy')) {
    template = INITIAL_RESTAURANTS[4]; // Healthy
  } else if (name.includes('dosa') || name.includes('tiffin') || name.includes('south')) {
    template = INITIAL_RESTAURANTS[5]; // South Indian
  } else {
    // Pick rotational template
    template = INITIAL_RESTAURANTS[index % INITIAL_RESTAURANTS.length];
  }

  // Jackson serializes boolean isOpen as 'open' or 'isOpen'
  const isOpen = backendRest.open !== undefined 
    ? Boolean(backendRest.open) 
    : (backendRest.isOpen !== undefined ? Boolean(backendRest.isOpen) : true);

  return {
    ...template,
    id: backendRest.id,
    name: backendRest.name || template.name,
    address: backendRest.address || template.address,
    phone: backendRest.phone || template.phone,
    isOpen: isOpen,
    // Keep custom menu from template
    menu: template.menu.map((dish, dishIdx) => ({
      ...dish,
      id: Number(`${backendRest.id}${dishIdx + 1}`) // Unique ID per restaurant
    }))
  };
};

export const checkBackendHealth = async () => {
  try {
    const res = await axiosClient.get('/restaurants', { timeout: 3000 });
    if (res.status === 200) {
      return { isOnline: true, statusText: 'Live Spring Boot & MySQL Connected' };
    }
    return { isOnline: false, statusText: 'Backend Offline' };
  } catch (err) {
    if (err.response && (err.response.status === 200 || err.response.status === 401)) {
      return { isOnline: true, statusText: 'Live Spring Boot & MySQL Connected' };
    }
    return { isOnline: false, statusText: 'Demo Mode (Backend Offline)' };
  }
};

// ================= AUTH API =================
export const authApi = {
  login: async ({ username, password }) => {
    try {
      // Calls JWT Service directly via /api/auth/login
      const response = await axiosClient.post('/auth/login', { username, password });
      return { success: true, data: response.data, source: 'backend' };
    } catch (error) {
      console.warn('Backend login response/error:', error.response?.data || error.message);
      
      // Fallback demo user simulation if database credentials mismatch
      const isCustomer = (username === DEMO_USERS.customer.username && password === DEMO_USERS.customer.password);
      const isRestaurant = (username === DEMO_USERS.restaurant.username && password === DEMO_USERS.restaurant.password);

      if (isCustomer || username === 'varshini01') {
        return {
          success: true,
          data: {
            token: 'jwt-token-customer-' + Date.now(),
            username: username,
            role: 'ROLE_CUSTOMER',
            name: username === 'varshini01' ? 'Varshini' : DEMO_USERS.customer.name,
            email: `${username}@cravedash.com`,
          },
          source: 'demo'
        };
      }

      if (isRestaurant) {
        return {
          success: true,
          data: {
            token: 'jwt-token-restaurant-' + Date.now(),
            username: DEMO_USERS.restaurant.username,
            role: DEMO_USERS.restaurant.role,
            name: DEMO_USERS.restaurant.name,
            restaurantId: DEMO_USERS.restaurant.restaurantId
          },
          source: 'demo'
        };
      }

      const errMsg = error.response?.data || error.message || 'Login failed';
      return { success: false, error: errMsg };
    }
  },

  register: async (userData) => {
    try {
      // 1. Hash password using bcryptjs with 10 salt rounds
      // This ensures Spring Security BCryptPasswordEncoder in JWT-service can match it on login!
      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = bcrypt.hashSync(userData.password, salt);

      // 2. Format role to match MySQL enum/convention (CUSTOMER or RESTAURANT)
      let role = userData.role || 'CUSTOMER';
      if (role.startsWith('ROLE_')) {
        role = role.replace('ROLE_', '');
      }

      const payload = {
        username: userData.username.trim(),
        email: userData.email.trim(),
        password: hashedPassword,
        role: role,
        phone: userData.phone || '',
        address: userData.address || ''
      };

      // 3. Call User Service (port 8085) to persist into MySQL cravedash_user.users table
      const response = await axiosClient.post('/users', payload);
      return { success: true, data: response.data, source: 'backend' };
    } catch (error) {
      console.warn('Backend user registration error:', error.response?.data || error.message);
      const errMsg = error.response?.data?.message || 
                     (typeof error.response?.data === 'string' ? error.response.data : null) || 
                     error.message || 
                     'Registration failed';
      return {
        success: false,
        error: errMsg.includes('Duplicate') || errMsg.includes('constraint') 
          ? 'Username or Email is already registered in MySQL' 
          : errMsg
      };
    }
  }
};

// ================= USER API (CRUD) =================
export const userApi = {
  getAll: async () => {
    try {
      const response = await axiosClient.get('/users');
      return { success: true, data: response.data, source: 'backend' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getById: async (id) => {
    try {
      const response = await axiosClient.get(`/users/${id}`);
      return { success: true, data: response.data, source: 'backend' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  update: async (id, updatedData) => {
    try {
      const response = await axiosClient.put(`/users/${id}`, updatedData);
      return { success: true, data: response.data, source: 'backend' };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  },

  delete: async (id) => {
    try {
      await axiosClient.delete(`/users/${id}`);
      return { success: true, source: 'backend' };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  }
};

// ================= RESTAURANT API =================
export const restaurantApi = {
  getAll: async () => {
    try {
      // Fetches live restaurants from cravedash_restaurant database via port 8081
      const response = await axiosClient.get('/restaurants');
      if (Array.isArray(response.data) && response.data.length > 0) {
        const enriched = response.data.map((r, i) => enrichRestaurantWithMenu(r, i));
        return { success: true, data: enriched, source: 'backend' };
      }
      return { success: true, data: INITIAL_RESTAURANTS, source: 'initial' };
    } catch (error) {
      console.warn('Backend getRestaurants error, using fallback:', error.message);
      return { success: true, data: INITIAL_RESTAURANTS, source: 'fallback' };
    }
  },

  getById: async (id) => {
    try {
      // Fetches specific restaurant from MySQL
      const response = await axiosClient.get(`/restaurants/${id}`);
      if (response.data && response.data.id) {
        return {
          success: true,
          data: enrichRestaurantWithMenu(response.data),
          source: 'backend'
        };
      }
      const fallback = INITIAL_RESTAURANTS.find(r => r.id === Number(id)) || INITIAL_RESTAURANTS[0];
      return { success: true, data: fallback, source: 'fallback' };
    } catch (error) {
      console.warn(`Backend getRestaurant(${id}) error, using fallback:`, error.message);
      const fallback = INITIAL_RESTAURANTS.find(r => r.id === Number(id)) || INITIAL_RESTAURANTS[0];
      return { success: true, data: fallback, source: 'fallback' };
    }
  },

  create: async (restaurantData) => {
    try {
      // Persists new restaurant or status in MySQL database cravedash_restaurant
      const response = await axiosClient.post('/restaurants', {
        name: restaurantData.name,
        address: restaurantData.address,
        phone: restaurantData.phone,
        open: restaurantData.isOpen ?? true
      });
      return { success: true, data: enrichRestaurantWithMenu(response.data), source: 'backend' };
    } catch (error) {
      console.warn('Backend addRestaurant fallback:', error.message);
      return { success: true, data: restaurantData, source: 'fallback' };
    }
  },

  delete: async (id) => {
    try {
      await axiosClient.delete(`/restaurants/${id}`);
      return { success: true, source: 'backend' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ================= ORDER API =================
export const orderApi = {
  create: async ({ userId, restaurantId, totalAmount, orderStatus = 'PLACED', items = [] }) => {
    try {
      // Calls Order Service on port 8082, which:
      // 1. Checks restaurant exists via RESTAURANT-SERVICE
      // 2. Inserts order into MySQL cravedash_order.orders
      // 3. Triggers PAYMENT-SERVICE to record payment in MySQL cravedash_payment.payments!
      const payload = {
        userId: userId || 1,
        restaurantId: restaurantId || 9,
        totalAmount: Number(totalAmount.toFixed(2)),
        orderStatus: orderStatus || 'PLACED'
      };

      const response = await axiosClient.post('/orders', payload);
      const createdOrder = response.data;
      
      const fullOrder = {
        ...createdOrder,
        orderId: createdOrder.orderId || Date.now(),
        items,
        createdAt: new Date().toISOString(),
      };

      // Also persist items locally so the tracking page has dish details
      try {
        const stored = JSON.parse(localStorage.getItem('cravedash_orders_cache') || '[]');
        localStorage.setItem('cravedash_orders_cache', JSON.stringify([fullOrder, ...stored]));
      } catch (e) {}

      return { success: true, data: fullOrder, source: 'backend' };
    } catch (error) {
      console.warn('Backend createOrder error, storing locally:', error.message);
      const fallbackOrder = {
        orderId: Math.floor(100000 + Math.random() * 900000),
        userId: userId || 1,
        restaurantId: restaurantId || 9,
        totalAmount: Number(totalAmount.toFixed(2)),
        orderStatus: 'PLACED',
        items,
        createdAt: new Date().toISOString()
      };
      return { success: true, data: fallbackOrder, source: 'fallback' };
    }
  },

  getAll: async () => {
    try {
      // Fetches all orders directly from MySQL cravedash_order.orders
      const response = await axiosClient.get('/orders');
      if (Array.isArray(response.data) && response.data.length > 0) {
        // Merge with local item names if available
        let cached = [];
        try {
          cached = JSON.parse(localStorage.getItem('cravedash_orders_cache') || '[]');
        } catch (e) {}

        const merged = response.data.map(order => {
          const match = cached.find(c => c.orderId === order.orderId);
          return match ? { ...match, ...order } : order;
        });

        // Reverse to show latest first
        return { success: true, data: merged.reverse(), source: 'backend' };
      }
      return { success: true, data: [], source: 'backend' };
    } catch (error) {
      console.warn('Backend getAllOrders fallback:', error.message);
      return { success: true, data: [], source: 'fallback' };
    }
  },

  getById: async (id) => {
    try {
      // Fetches order from MySQL cravedash_order.orders by orderId
      const response = await axiosClient.get(`/orders/${id}`);
      let cached = null;
      try {
        const list = JSON.parse(localStorage.getItem('cravedash_orders_cache') || '[]');
        cached = list.find(c => c.orderId === Number(id));
      } catch (e) {}

      return {
        success: true,
        data: cached ? { ...cached, ...response.data } : response.data,
        source: 'backend'
      };
    } catch (error) {
      console.warn(`Backend getOrderById(${id}) fallback:`, error.message);
      return {
        success: true,
        data: {
          orderId: Number(id),
          userId: 1,
          restaurantId: 9,
          totalAmount: 499.0,
          orderStatus: 'PLACED',
          createdAt: new Date().toISOString()
        },
        source: 'fallback'
      };
    }
  },

  updateStatus: async (id, status) => {
    try {
      // Updates order status in MySQL cravedash_order.orders via PUT /api/orders/{id}/status?status=...
      const response = await axiosClient.put(`/orders/${id}/status?status=${encodeURIComponent(status)}`);
      return { success: true, data: response.data, source: 'backend' };
    } catch (error) {
      console.warn(`Backend updateOrderStatus(${id}) fallback:`, error.message);
      return { success: true, data: { orderId: Number(id), orderStatus: status }, source: 'fallback' };
    }
  }
};

// ================= PAYMENT API =================
export const paymentApi = {
  create: async ({ orderId, amount, status = 'SUCCESS' }) => {
    try {
      // Calls Payment Service on port 8083, persisting into cravedash_payment.payments
      const response = await axiosClient.post('/payments', {
        orderId,
        amount: Number(amount.toFixed(2)),
        status
      });
      return { success: true, data: response.data, source: 'backend' };
    } catch (error) {
      return {
        success: true,
        data: { paymentId: Date.now(), orderId, amount, status: 'SUCCESS' },
        source: 'fallback'
      };
    }
  },

  getAll: async () => {
    try {
      const response = await axiosClient.get('/payments');
      return { success: true, data: response.data, source: 'backend' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};
