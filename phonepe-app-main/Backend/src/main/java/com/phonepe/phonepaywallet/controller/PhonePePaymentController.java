package com.phonepe.phonepaywallet.controller;

import com.phonepe.phonepaywallet.dto.ApiResponse;
import com.phonepe.phonepaywallet.dto.PhonePeInitRequest;
import com.phonepe.phonepaywallet.dto.PhonePeInitResponse;
import com.phonepe.phonepaywallet.service.PhonePePaymentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments/phonepe")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@Tag(name = "PhonePe Payments", description = "Endpoints to initiate and handle PhonePe payments")
public class PhonePePaymentController {

    private final PhonePePaymentService phonePePaymentService;

    @Operation(summary = "Initiate PhonePe payment", description = "Create a payment payload and return redirect data for the mobile frontend")
    @PostMapping("/initiate")
    public ResponseEntity<ApiResponse> initiate(@Valid @RequestBody PhonePeInitRequest request) {
        try {
            PhonePeInitResponse response = phonePePaymentService.initiatePayment(request);
            return ResponseEntity.ok(new ApiResponse(true, "Payment initiated", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, e.getMessage()));
        }
    }

    @Operation(summary = "PhonePe callback", description = "PhonePe will call this endpoint to notify payment status; verify signature and update records")
    @PostMapping("/callback")
    public ResponseEntity<String> callback(@RequestHeader(value = "X-PhonePe-Signature", required = false) String signature,
                                           @RequestBody String body) {
        boolean ok = phonePePaymentService.verifyCallbackSignature(body, signature);
        if (!ok) {
            return ResponseEntity.status(400).body("invalid-signature");
        }
        // TODO: parse body and update PhonePePayment/Transaction accordingly
        return ResponseEntity.ok("ok");
    }
}

