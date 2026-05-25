# Frontend-Backend Connection Setup - Summary

## ✅ Changes Made to React Frontend

### 1. **package.json** - Added Proxy Configuration
```json
"proxy": "http://localhost:8080"
```
This routes all API requests to your Spring Boot backend during development.

### 2. **PhonePeAuth.js** - Updated with Backend Login API
**Changes:**
- Added state management for `loading` and `error`
- Implemented `async handleSubmit()` that calls `/api/auth/login` endpoint
- Sends `{ identifier }` to backend
- Shows loading state while requesting
- Displays error messages if login fails
- Includes `credentials: "include"` to support session cookies

**API Call:**
```javascript
POST /api/auth/login
Body: { "identifier": "user@upi or 9xxxxxxxxx" }
```

### 3. **Dashboard.js** - Updated with Multiple Backend APIs
**Changes:**
- Added `useEffect` hook to fetch user profile on mount
- Fetches user data from `/api/user/profile` endpoint
- Dynamic user name display (from backend)
- Dynamic balance management (from backend)
- Updated `handleAddMoney()` to call `/api/wallet/add-money`
- Updated `handleSend()` to call `/api/transaction/send`
- Updated `handleLogout()` to call `/api/auth/logout`
- Added loading and error states for all operations

**API Calls:**
```javascript
GET  /api/user/profile
POST /api/wallet/add-money
POST /api/transaction/send
POST /api/auth/logout
```

---

## 📋 Backend Requirements

Your Spring Boot backend must provide these endpoints:

### Authentication
- **POST `/api/auth/login`** - Authenticate user with phone/UPI
- **POST `/api/auth/logout`** - Clear session

### User
- **GET `/api/user/profile`** - Get user details and balance

### Wallet
- **POST `/api/wallet/add-money`** - Add funds to wallet

### Transactions
- **POST `/api/transaction/send`** - Send money to another UPI

### CORS Configuration
Add CORS config to allow requests from `http://localhost:3000`:

```java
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

---

## 🚀 Running the Full Stack

**Step 1: Start Spring Boot Backend**
```bash
# Navigate to your Spring Boot project
cd /path/to/your/spring-boot-project
mvn spring-boot:run
```
Backend runs on: `http://localhost:8080`

**Step 2: Start React Frontend**
```bash
cd D:\fintech_deeptech\phonepay frontend\phonepay_frontend
npm install  # if you haven't already
npm start
```
Frontend runs on: `http://localhost:3000`

---

## ✅ API Response Format Expected

### Login Success (200)
```json
{
  "id": "user-123",
  "name": "User Name",
  "identifier": "user@upi",
  "balance": 5000.00,
  "message": "Login successful"
}
```

### Get Profile (200)
```json
{
  "id": "user-123",
  "name": "User Name",
  "identifier": "user@upi",
  "balance": 5000.00
}
```

### Add Money (200)
```json
{
  "balance": 5100.00,
  "message": "Money added successfully"
}
```

### Send Money (200)
```json
{
  "transactionId": "txn-12345",
  "balance": 4950.00,
  "message": "Transaction successful"
}
```

### Error Response (4xx/5xx)
```json
{
  "message": "Error description"
}
```

---

## 🔐 Security Notes

1. **Session Management**: Uses `credentials: "include"` to send cookies
2. **CORS**: Configured to only allow localhost:3000
3. **Error Handling**: User-friendly error messages displayed in UI
4. **Validation**: Frontend validates inputs before sending
5. **HTTP Methods**: Proper REST conventions (GET for fetch, POST for mutations)

---

## 📚 Complete Backend Setup Guide

A detailed guide with example controller implementations has been created at:
`BACKEND_SETUP_GUIDE.md`

This includes:
- Full CORS configuration
- Example controller implementations
- Request/Response formats
- How to run both services

---

## 🧪 Testing the Integration

1. Open `http://localhost:3000`
2. Try logging in with a phone number
3. Check browser console for API responses
4. Verify user name and balance load from backend
5. Test Add Money and Send Money operations

If you see errors, check:
- Spring Boot backend is running on port 8080
- CORS is properly configured
- API endpoints return correct JSON structure
- Check browser console for error details

---

## 📝 Next Steps

1. **Implement Backend Controllers** - Use the guide in `BACKEND_SETUP_GUIDE.md`
2. **Database Integration** - Connect to your database for persistent storage
3. **Authentication** - Add proper authentication (JWT, OAuth, etc.)
4. **Validation** - Add comprehensive input validation
5. **Production Deployment** - Configure CORS for production domain

---

For detailed backend implementation examples, see: `BACKEND_SETUP_GUIDE.md`

