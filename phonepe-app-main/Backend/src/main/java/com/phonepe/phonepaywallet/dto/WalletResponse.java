package com.phonepe.phonepaywallet.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
public class WalletResponse {
    private Long walletId;
    private String upiId;
    private BigDecimal balance;

    public WalletResponse(Long walletId, String upiId, BigDecimal balance) {
        this.walletId = walletId;
        this.upiId = upiId;
        this.balance = balance;
    }
}
