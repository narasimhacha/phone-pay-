package com.phonepe.phonepaywallet.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class PhonePeInitResponse {
    private String paymentId;
    private String orderId;
    private String redirectUrl; // to be opened by mobile frontend or deep link
    private String status;

    public PhonePeInitResponse(String paymentId, String orderId, String redirectUrl, String status) {
        this.paymentId = paymentId;
        this.orderId = orderId;
        this.redirectUrl = redirectUrl;
        this.status = status;
    }
}
