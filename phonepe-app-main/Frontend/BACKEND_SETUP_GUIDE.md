# Spring Boot Backend Setup Guide

This guide helps you configure your Spring Boot backend to work with the React frontend.

## 1. CORS Configuration

Add this class to your Spring Boot backend to enable CORS:

### File: `src/main/java/com/example/config/CorsConfig.java`

```java
package com.example.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
```

## 2. Required API Endpoints

Your backend must implement these endpoints:

### Authentication Endpoints

#### POST `/api/auth/login`
**Request:**
```json
{
  "identifier": "user@upi or 9xxxxxxxxx"
}
```

**Response (Success - 200):**
```json
{
  "id": "user-id",
  "name": "User Name",
  "identifier": "user@upi",
  "balance": 1000.00,
  "message": "Login successful"
}
```

**Response (Failure - 401/400):**
```json
{
  "message": "Invalid credentials or user not found"
}
```

#### POST `/api/auth/logout`
**Response (Success - 200):**
```json
{
  "message": "Logout successful"
}
```

### User Endpoints

#### GET `/api/user/profile`
**Response (Success - 200):**
```json
{
  "id": "user-id",
  "name": "User Name",
  "identifier": "user@upi",
  "balance": 1000.00
}
```

### Wallet Endpoints

#### POST `/api/wallet/add-money`
**Request:**
```json
{
  "amount": 100.00
}
```

**Response (Success - 200):**
```json
{
  "balance": 1100.00,
  "message": "Money added successfully"
}
```

### Transaction Endpoints

#### POST `/api/transaction/send`
**Request:**
```json
{
  "recipientUpi": "recipient@upi",
  "amount": 50.00
}
```

**Response (Success - 200):**
```json
{
  "transactionId": "txn-12345",
  "balance": 950.00,
  "message": "Transaction successful"
}
```

**Response (Failure - 400):**
```json
{
  "message": "Insufficient balance or invalid recipient"
}
```

## 3. Example Controller Implementation

### File: `src/main/java/com/example/controller/AuthController.java`

```java
package com.example.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body, HttpSession session) {
        String identifier = body.get("identifier");
        
        // TODO: Validate user against database
        // For now, simple validation
        if (identifier == null || identifier.trim().isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Identifier is required");
            return ResponseEntity.badRequest().body(error);
        }
        
        // Create session
        Map<String, Object> response = new HashMap<>();
        response.put("id", "user-123");
        response.put("name", "Test User");
        response.put("identifier", identifier);
        response.put("balance", 5000.00);
        response.put("message", "Login successful");
        
        session.setAttribute("userId", "user-123");
        session.setAttribute("identifier", identifier);
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        Map<String, String> response = new HashMap<>();
        response.put("message", "Logout successful");
        return ResponseEntity.ok(response);
    }
}
```

### File: `src/main/java/com/example/controller/UserController.java`

```java
package com.example.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(HttpSession session) {
        String userId = (String) session.getAttribute("userId");
        String identifier = (String) session.getAttribute("identifier");
        
        if (userId == null) {
            return ResponseEntity.status(401).body(new HashMap<>());
        }
        
        Map<String, Object> profile = new HashMap<>();
        profile.put("id", userId);
        profile.put("name", "Test User");
        profile.put("identifier", identifier);
        profile.put("balance", 5000.00); // TODO: Fetch from database
        
        return ResponseEntity.ok(profile);
    }
}
```

### File: `src/main/java/com/example/controller/WalletController.java`

```java
package com.example.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/wallet")
public class WalletController {

    @PostMapping("/add-money")
    public ResponseEntity<?> addMoney(@RequestBody Map<String, Double> body, HttpSession session) {
        String userId = (String) session.getAttribute("userId");
        
        if (userId == null) {
            return ResponseEntity.status(401).body(new HashMap<>());
        }
        
        Double amount = body.get("amount");
        if (amount == null || amount <= 0) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Invalid amount");
            return ResponseEntity.badRequest().body(error);
        }
        
        // TODO: Update balance in database
        Double newBalance = 5000.00 + amount;
        
        Map<String, Object> response = new HashMap<>();
        response.put("balance", newBalance);
        response.put("message", "Money added successfully");
        
        return ResponseEntity.ok(response);
    }
}
```

### File: `src/main/java/com/example/controller/TransactionController.java`

```java
package com.example.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/transaction")
public class TransactionController {

    @PostMapping("/send")
    public ResponseEntity<?> sendMoney(@RequestBody Map<String, Object> body, HttpSession session) {
        String userId = (String) session.getAttribute("userId");
        
        if (userId == null) {
            return ResponseEntity.status(401).body(new HashMap<>());
        }
        
        String recipientUpi = (String) body.get("recipientUpi");
        Double amount = ((Number) body.get("amount")).doubleValue();
        
        if (recipientUpi == null || recipientUpi.trim().isEmpty() || amount <= 0) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Invalid recipient or amount");
            return ResponseEntity.badRequest().body(error);
        }
        
        // TODO: Verify recipient exists, check balance, update both accounts
        
        Double newBalance = 5000.00 - amount;
        
        Map<String, Object> response = new HashMap<>();
        response.put("transactionId", "txn-" + System.currentTimeMillis());
        response.put("balance", newBalance);
        response.put("message", "Transaction successful");
        
        return ResponseEntity.ok(response);
    }
}
```

## 4. Dependencies to Add

Add these to your `pom.xml`:

```xml
<!-- Spring Web (if not already added) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

## 5. Running Both Services

**Terminal 1 - Start Spring Boot Backend:**
```bash
cd /path/to/your/spring-boot-project
mvn spring-boot:run
```

**Terminal 2 - Start React Frontend:**
```bash
cd D:\fintech_deeptech\phonepay frontend\phonepay_frontend
npm start
```

The frontend will run on `http://localhost:3000` and proxy API calls to `http://localhost:8080`.

## 6. Testing the Integration

1. Open `http://localhost:3000` in your browser
2. Enter a phone number or UPI ID to login
3. If you see the Dashboard with the user name, the integration is working!
4. Test Add Money and Send Money features

## Notes

- The `proxy` setting in `package.json` only works in development mode
- For production, you'll need to either:
  - Build frontend and serve from the same Spring Boot app, OR
  - Deploy frontend separately and configure CORS properly
- The examples use session-based authentication; you can replace with JWT if preferred
- All API responses include proper error handling and HTTP status codes

