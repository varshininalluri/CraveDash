package com.cravedash.paymentservice.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "payments")
public class Payment {

@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long paymentId;

private Long orderId;

private double amount;

private String status;

public Payment() {
}

public Long getPaymentId() {
return paymentId;
}

public void setPaymentId(Long paymentId) {
this.paymentId = paymentId;
}

public Long getOrderId() {
return orderId;
}

public void setOrderId(Long orderId) {
this.orderId = orderId;
}

public double getAmount() {
return amount;
}

public void setAmount(double amount) {
this.amount = amount;
}

public String getStatus() {
return status;
}

public void setStatus(String status) {
this.status = status;
}
}