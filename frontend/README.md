# ⚡ CraveDash – Multi-Restaurant Food Ordering & Delivery Orchestration Engine

> **Hackathon Edition** – Built with modern React.js + Vite, styled with Tailwind CSS, and integrated with Spring Boot Microservices architecture via Spring Cloud API Gateway (Port 8080).

---

## 🌟 Key Highlights & Features

1. **Modern Swiggy & Zomato Inspired UI**:
   - Signature Crave Orange (`#FF5200`), Charcoal Dark (`#121212`), and clean card surfaces.
   - High-resolution food photography, micro-interactions, responsive mobile/desktop layouts.

2. **Spring Boot Microservices Integration**:
   - **API Gateway (Port 8080)**: Central reverse proxy for all REST requests (`/api/auth/**`, `/api/restaurants/**`, `/api/orders/**`, `/api/payments/**`).
   - **JWT Authentication Filter**: Bearer token injected into Axios requests via interceptor.
   - **Resilient Dual-Mode**: Live real-time connection with automatic graceful demo fallback if services or MySQL are offline during presentation.

3. **Customer Journey**:
   - **Home Page**: Hero banner with instant search, location selector modal, 9+ food categories slider, special promo voucher cards.
   - **Restaurant Explorer**: Filter by Cuisines, Pure Veg, Ratings (4.0+, 4.5+), and sort by Delivery Time, Cost, or Rating.
   - **Restaurant & Menu View**: Dish cards with Veg/Non-Veg badges, real-time stock availability, and dynamic quantity counters `[- 1 +]`.
   - **Cart & Bill Summary**: Real-time tax (5% GST), delivery fee calculation (free over ₹499 or with `DASHFREE`), platform charges, coupon deduction, and conflict warnings if mixing restaurants.
   - **Checkout & Payment**: Address management, payment options (Cash on Delivery, UPI, Cards, NetBanking), and order dispatch triggering backend `OrderService` + `PaymentService`.
   - **Order Tracking**: Visual 5-stage timeline (`PLACED` ➔ `CONFIRMED` ➔ `PREPARING` ➔ `OUT_FOR_DELIVERY` ➔ `DELIVERED`), live simulated GPS delivery route with animated partner bike, and partner details.
   - **Order History**: Track past orders and 1-click reorder.

4. **Restaurant Partner Hub (`/dashboard`)**:
   - Store Open/Closed switch directly updating backend `Restaurant` entity.
   - Menu Management: Add new dishes, toggle In-Stock / Out-of-Stock, and remove dishes.
   - Live Order Management: Advance order stages (`PLACED` ➔ `CONFIRMED` ➔ `PREPARING` ➔ `OUT_FOR_DELIVERY` ➔ `DELIVERED`) via `PUT /api/orders/{id}/status?status=...`.

---

## 🚀 How to Run the Frontend

### 1. Start Development Server
In your terminal, navigate to the `FoodDelivery` folder:
```bash
cd c:\Users\siddh\Desktop\soa\FoodDelivery
npm run dev
```
The website will launch at **`http://localhost:5173`**.

### 2. Connect to Spring Boot Backend
The Vite dev server is pre-configured with a reverse proxy in `vite.config.js`:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true,
    secure: false,
  }
}
```
Any request to `/api/*` is automatically proxied to your Spring Boot API Gateway running on port `8080`.

---

## 🔌 Backend Microservices Recommended Startup Order

To run all backend services together:
1. **Eureka Server**: Port `8761`
2. **User Service**: Port `8085`
3. **JWT Service**: Port `8084`
4. **Restaurant Service**: Port `8081`
5. **Order Service**: Port `8082`
6. **Payment Service**: Port `8083`
7. **API Gateway**: Port `8080`

---

## 🔑 Demo Test Credentials (1-Click Login Available)

| Role | Username | Password | Notes |
|---|---|---|---|
| **Customer** | `john_customer` | `password123` | Browses food, orders, tracks live delivery |
| **Restaurant Partner** | `biryani_partner` | `password123` | Manages menu, updates order statuses |
