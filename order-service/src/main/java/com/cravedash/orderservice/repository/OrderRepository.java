package com.cravedash.orderservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.cravedash.orderservice.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

}
