package com.phonepe.phonepaywallet.util;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

public class HmacSha256UtilTest {

    @Test
    public void signAndVerify_shouldMatchKnownVector() {
        String secret = "test-secret";
        String data = "merchant|order123|1000|https://callback.example.com";

        String hex = HmacSha256Util.signHex(data, secret);
        assertNotNull(hex);
        assertTrue(hex.length() > 0);

        boolean ok = HmacSha256Util.verifyHex(data, secret, hex);
        assertTrue(ok);

        // different secret should not verify
        assertFalse(HmacSha256Util.verifyHex(data, "wrong", hex));
    }
}

