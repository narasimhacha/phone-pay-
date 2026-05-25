package com.phonepe.phonepaywallet.repository;

import com.phonepe.phonepaywallet.entity.PhonePePayment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PhonePePaymentRepository extends JpaRepository<PhonePePayment, Long> {
    Optional<PhonePePayment> findByPaymentId(String paymentId);
    Optional<PhonePePayment> findByOrderId(String orderId);
}

