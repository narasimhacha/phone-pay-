# Quick Start Guide - Frontend & Backend Integration

## 📦 What's Been Done

Your React frontend has been updated to connect with your Spring Boot backend:

1. ✅ **package.json** - Added `proxy` to route API calls to backend
2. ✅ **PhonePeAuth.js** - Now calls backend login API
3. ✅ **Dashboard.js** - Now fetches user data and makes transactions via backend
4. ✅ **Documentation** - Complete setup and implementation guides

---

## 🚀 Quick Start (5 minutes)

### Option A: If you have Spring Boot backend ready

1. **Update your Spring Boot backend** with CORS config:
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
   ```

2. **Implement required API endpoints** (see `BACKEND_SETUP_GUIDE.md` for examples):
   - `POST /api/auth/login`
   - `POST /api/auth/logout`
   - `GET /api/user/profile`
   - `POST /api/wallet/add-money`
   - `POST /api/transaction/send`

3. **Start both services**:
   ```bash
   # Terminal 1 - Backend (in your Spring Boot project)
   mvn spring-boot:run
   
   # Terminal 2 - Frontend
   cd D:\fintech_deeptech\phonepay frontend\phonepay_frontend
   npm start
   ```

4. **Test**: Open `http://localhost:3000` and login

### Option B: Testing with mock data first

If you want to test the frontend before backend is ready:

1. **Install npm dependencies**:
   ```bash
   cd D:\fintech_deeptech\phonepay frontend\phonepay_frontend
   npm install
   ```

2. **Start frontend**:
   ```bash
   npm start
   ```

3. **Mock API responses** by temporarily modifying `PhonePeAuth.js` and `Dashboard.js` to return dummy data instead of calling backend

---

## 📝 API Endpoints Summary

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/auth/login` | User authentication |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/user/profile` | Get user details & balance |
| POST | `/api/wallet/add-money` | Add funds to wallet |
| POST | `/api/transaction/send` | Send money to recipient |

---

## 📚 Documentation Files

- **INTEGRATION_SUMMARY.md** - Overview of all changes
- **BACKEND_SETUP_GUIDE.md** - Complete backend setup with examples
- **.env.example** - Environment variables template

---

## 🔍 Debugging

If API calls fail:

1. **Check backend is running**: `http://localhost:8080` should respond
2. **Check CORS is enabled** in your Spring Boot config
3. **Open browser DevTools** (F12) → Network tab to see API requests
4. **Check console** for error messages
5. **Verify response format** matches expected JSON structure

---

## ✅ Checklist

- [ ] Spring Boot backend running on port 8080
- [ ] CORS configuration added to backend
- [ ] All 5 API endpoints implemented
- [ ] API responses return correct JSON format
- [ ] Frontend npm dependencies installed
- [ ] Frontend running on port 3000
- [ ] Can login with phone/UPI
- [ ] Dashboard shows user name and balance
- [ ] Add Money and Send Money work

---

## 💡 Need More Help?

1. See `BACKEND_SETUP_GUIDE.md` for detailed controller implementations
2. Check the updated `PhonePeAuth.js` and `Dashboard.js` for API usage examples
3. Use browser DevTools to inspect API requests and responses
4. Verify all HTTP status codes and response formats match expectations

---

Happy coding! 🎉

