package com.phonepe.phonepaywallet.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class PhonePeInitRequest {
    @NotNull
    private Long userId;
    @NotNull
    private BigDecimal amount; // in INR (use paise for PhonePe payload conversion)
    private String currency = "INR";
    private String orderId; // optional client provided order id
}

