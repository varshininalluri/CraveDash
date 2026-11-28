package com.cravedash.orderservice.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.cravedash.orderservice.client.PaymentClient;
import com.cravedash.orderservice.client.RestaurantClient;
import com.cravedash.orderservice.dto.PaymentRequest;
import com.cravedash.orderservice.entity.Order;
import com.cravedash.orderservice.repository.OrderRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final RestaurantClient restaurantClient;
    private final PaymentClient paymentClient;

    public OrderService(OrderRepository orderRepository,
                        RestaurantClient restaurantClient,
                        PaymentClient paymentClient) {
        this.orderRepository = orderRepository;
        this.restaurantClient = restaurantClient;
        this.paymentClient = paymentClient;
    }

    public Order createOrder(Order order) {

        // Step 1: Check restaurant
        Object restaurant = restaurantClient.getRestaurantById(order.getRestaurantId());

        if (restaurant == null) {
            throw new RuntimeException("Restaurant not found");
        }

        // Step 2: Set order status
        if (order.getOrderStatus() == null || order.getOrderStatus().isEmpty()) {
            order.setOrderStatus("PLACED");
        }

        // Step 3: Save order
        Order savedOrder = orderRepository.save(order);

        // Step 4: Create payment
        PaymentRequest paymentRequest =
                new PaymentRequest(
                        savedOrder.getOrderId(),
                        savedOrder.getTotalAmount()
                );

        paymentClient.createPayment(paymentRequest);

        return savedOrder;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id).orElse(null);
    }

    public Order updateOrderStatus(Long id, String status) {

        Order order = orderRepository.findById(id).orElse(null);

        if (order != null) {
            order.setOrderStatus(status);
            return orderRepository.save(order);
        }

        return null;
    }
}