package com.phonepe.phonepaywallet.service;

import com.phonepe.phonepaywallet.config.PhonePeConfig;
import com.phonepe.phonepaywallet.dto.PhonePeInitRequest;
import com.phonepe.phonepaywallet.dto.PhonePeInitResponse;
import com.phonepe.phonepaywallet.entity.PhonePePayment;
import com.phonepe.phonepaywallet.repository.PhonePePaymentRepository;
import com.phonepe.phonepaywallet.util.HmacSha256Util;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PhonePePaymentService {

    private final PhonePeConfig phonePeConfig;
    private final PhonePePaymentRepository paymentRepository;

    /**
     * Build a payload for the frontend to open PhonePe SDK / deep link.
     * We'll create a local payment record and return paymentId, redirectUrl and orderId.
     */
    @Transactional
    public PhonePeInitResponse initiatePayment(PhonePeInitRequest request) {
        // minimal: generate orderId/paymentId if not provided
        String orderId = request.getOrderId();
        if (orderId == null || orderId.isBlank()) {
            orderId = "ORDER-" + UUID.randomUUID().toString();
        }
        String paymentId = "PPAY-" + UUID.randomUUID().toString();

        BigDecimal amount = request.getAmount();
        long amountPaise = amount.multiply(BigDecimal.valueOf(100)).longValue();

        // Build canonical string for signature - this is an example; follow PhonePe spec in prod
        String canonical = phonePeConfig.getMerchantId() + "|" + orderId + "|" + amountPaise + "|" + phonePeConfig.getCallbackUrl();
        String signature = HmacSha256Util.signHex(canonical, phonePeConfig.getMerchantSecret());

        // Build redirect URL or payload for mobile to use; we keep it simple: return a URL with query params
        String redirectUrl = phonePeConfig.getBaseUrl() + "/deep_link?merchantId=" + phonePeConfig.getMerchantId()
                + "&orderId=" + orderId
                + "&amount=" + amountPaise
                + "&callbackUrl=" + phonePeConfig.getCallbackUrl()
                + "&signature=" + signature;

        PhonePePayment payment = new PhonePePayment();
        payment.setOrderId(orderId);
        payment.setPaymentId(paymentId);
        payment.setAmount(amount);
        payment.setCurrency(request.getCurrency());
        payment.setStatus("PENDING");
        payment.setRawRequest(canonical);
        payment.setRawResponse("{\"signature\":\"" + signature + "\"}");
        paymentRepository.save(payment);

        return new PhonePeInitResponse(paymentId, orderId, redirectUrl, "PENDING");
    }

    public boolean verifyCallbackSignature(String rawPayload, String signature) {
        return HmacSha256Util.verifyHex(rawPayload, phonePeConfig.getMerchantSecret(), signature);
    }
}

