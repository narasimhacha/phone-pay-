# 🗂️ Quick Reference Card

**Print this page for quick reference while coding!**

---

## 🔗 API Endpoints at a Glance

```javascript
// 1. LOGIN
fetch('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ identifier: '9xxxxxxxxx' })
})
// Response: { id, name, identifier, balance, message }

// 2. LOGOUT  
fetch('/api/auth/logout', {
  method: 'POST'
})
// Response: { message }

// 3. GET PROFILE
fetch('/api/user/profile', {
  method: 'GET'
})
// Response: { id, name, identifier, balance }

// 4. ADD MONEY
fetch('/api/wallet/add-money', {
  method: 'POST',
  body: JSON.stringify({ amount: 100 })
})
// Response: { balance, message }

// 5. SEND MONEY
fetch('/api/transaction/send', {
  method: 'POST',
  body: JSON.stringify({ 
    recipientUpi: 'user@upi',
    amount: 50 
  })
})
// Response: { transactionId, balance, message }
```

---

## ✅ What Was Updated

### package.json
```diff
+ "proxy": "http://localhost:8080",
```

### PhonePeAuth.js
```diff
+ const handleSubmit = async (e) => {
+   const response = await fetch('/api/auth/login', {...})
+   if (response.ok) onLogin()
+ }
```

### Dashboard.js
```diff
+ useEffect(() => { fetchUserData() }, [])
+ const fetchUserData = async () => { 
+   fetch('/api/user/profile', {...})
+ }
+ const handleAddMoney = async () => {
+   fetch('/api/wallet/add-money', {...})
+ }
+ const handleSend = async () => {
+   fetch('/api/transaction/send', {...})
+ }
+ const handleLogout = async () => {
+   fetch('/api/auth/logout', {...})
+ }
```

---

## 🛠️ Backend Code Snippet

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String,String> body) {
        String id = body.get("identifier");
        return ResponseEntity.ok(Map.of(
            "id", "user-123",
            "name", "User Name",
            "identifier", id,
            "balance", 5000.0
        ));
    }
    
    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        return ResponseEntity.ok(Map.of("message", "Logout successful"));
    }
}
```

---

## 🚀 Commands to Run

```bash
# Backend
cd /path/to/spring-boot
mvn spring-boot:run

# Frontend
cd D:\fintech_deeptech\phonepay frontend\phonepay_frontend
npm install
npm start
```

---

## 📍 Where to Find Things

| Need | File |
|------|------|
| Quick start | QUICKSTART.md |
| Full guide | COMPLETE_GUIDE.md |
| Backend code | BACKEND_SETUP_GUIDE.md |
| Code changes | UPDATED_FILES_REFERENCE.md |
| Navigation | INDEX.md |
| Checklist | IMPLEMENTATION_CHECKLIST.md |

---

## 🎯 5-Minute Checklist

```
[ ] Spring Boot running on 8080
[ ] CorsConfig added to Spring Boot
[ ] 5 endpoints implemented
[ ] npm install completed
[ ] npm start runs on 3000
[ ] Login works
[ ] Dashboard shows user name
[ ] Dashboard shows balance
[ ] Add Money updates balance
[ ] Send Money works
```

---

## 🐛 Quick Debugging

| Problem | Solution |
|---------|----------|
| "Cannot connect" | Backend not on 8080 |
| "CORS error" | Add CorsConfig |
| "API returns error" | Check response format |
| "Balance is 0" | Check /profile endpoint |
| "Button not working" | Check console for errors |

Open DevTools (F12) → Network tab to see API calls

---

**That's it! You're ready to code! 🚀**

