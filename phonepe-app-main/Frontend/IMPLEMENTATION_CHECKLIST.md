# 📋 Implementation Checklist

Use this checklist to complete the frontend-backend integration.

---

## ✅ Phase 1: Frontend Setup (Already Done!)

- [x] Update `package.json` with proxy
- [x] Update `PhonePeAuth.js` with login API
- [x] Update `Dashboard.js` with wallet APIs
- [x] Add error handling and loading states
- [x] Create documentation files

**Status**: ✅ COMPLETE

---

## 📋 Phase 2: Backend Setup

### CORS Configuration
- [ ] Create `src/main/java/com/example/config/CorsConfig.java`
- [ ] Implement `WebMvcConfigurer`
- [ ] Add mapping for `/api/**`
- [ ] Allow origins: `http://localhost:3000`
- [ ] Allow credentials: `true`

### Authentication Controller
- [ ] Create `src/main/java/com/example/controller/AuthController.java`
- [ ] Implement `POST /api/auth/login`
  - [ ] Accept: `{ identifier }`
  - [ ] Return: `{ id, name, identifier, balance, message }`
  - [ ] Create session/token
- [ ] Implement `POST /api/auth/logout`
  - [ ] Clear session
  - [ ] Return: `{ message }`

### User Controller
- [ ] Create `src/main/java/com/example/controller/UserController.java`
- [ ] Implement `GET /api/user/profile`
  - [ ] Fetch from database by user ID
  - [ ] Return: `{ id, name, identifier, balance }`
  - [ ] Check session/token

### Wallet Controller
- [ ] Create `src/main/java/com/example/controller/WalletController.java`
- [ ] Implement `POST /api/wallet/add-money`
  - [ ] Accept: `{ amount }`
  - [ ] Update balance in database
  - [ ] Return: `{ balance, message }`

### Transaction Controller
- [ ] Create `src/main/java/com/example/controller/TransactionController.java`
- [ ] Implement `POST /api/transaction/send`
  - [ ] Accept: `{ recipientUpi, amount }`
  - [ ] Validate recipient exists
  - [ ] Check sender has sufficient balance
  - [ ] Deduct from sender, add to recipient
  - [ ] Return: `{ transactionId, balance, message }`

---

## 🧪 Phase 3: Testing

### Unit Tests
- [ ] Test each controller endpoint
- [ ] Test error handling
- [ ] Test validation

### Manual Testing
- [ ] Start backend: `mvn spring-boot:run`
- [ ] Start frontend: `npm start`
- [ ] Test login with phone number
- [ ] Verify user name displays
- [ ] Verify balance loads
- [ ] Test "Add Money" functionality
- [ ] Test "Send Money" functionality
- [ ] Test logout

### API Testing (Postman)
- [ ] Test `/api/auth/login` with valid identifier
- [ ] Test `/api/auth/login` with invalid identifier
- [ ] Test `/api/user/profile` with valid session
- [ ] Test `/api/user/profile` without session (should fail)
- [ ] Test `/api/wallet/add-money` with valid amount
- [ ] Test `/api/wallet/add-money` with invalid amount
- [ ] Test `/api/transaction/send` with valid data
- [ ] Test `/api/transaction/send` with insufficient balance

---

## 🔍 Phase 4: Verification

### Frontend
- [ ] `package.json` has `"proxy": "http://localhost:8080"`
- [ ] `PhonePeAuth.js` makes API call to `/api/auth/login`
- [ ] `Dashboard.js` fetches user profile on mount
- [ ] `Dashboard.js` calls all 4 wallet/transaction endpoints
- [ ] Error messages display in UI
- [ ] Loading states work correctly
- [ ] No console errors

### Backend
- [ ] CORS configured for localhost:3000
- [ ] All 5 endpoints implemented
- [ ] All endpoints return correct JSON structure
- [ ] Session/token management works
- [ ] Database connection works
- [ ] Error responses include message field

### Integration
- [ ] Frontend communicates with backend
- [ ] Login creates session
- [ ] User name displays after login
- [ ] Balance loads from database
- [ ] Add Money updates balance
- [ ] Send Money transfers between users
- [ ] Logout clears session

---

## 🚀 Phase 5: Deployment Prep

### Development
- [ ] Both services run on localhost
- [ ] All tests pass
- [ ] No console errors or warnings

### Production
- [ ] Update CORS to allow production domain
- [ ] Update proxy in frontend for production
- [ ] Remove proxy from `package.json`
- [ ] Build frontend: `npm run build`
- [ ] Deploy frontend to server
- [ ] Deploy backend to server
- [ ] Test on production servers
- [ ] Monitor for errors

---

## 📝 API Response Verification

For each endpoint, verify the response:

### ✅ POST /api/auth/login
```json
{
  "id": "string",
  "name": "string",
  "identifier": "string",
  "balance": number,
  "message": "string"
}
```
- [ ] Has all required fields
- [ ] Balance is a number
- [ ] Message is informative

### ✅ GET /api/user/profile
```json
{
  "id": "string",
  "name": "string",
  "identifier": "string",
  "balance": number
}
```
- [ ] Has all required fields
- [ ] Returns current user data
- [ ] Balance is correct

### ✅ POST /api/wallet/add-money
```json
{
  "balance": number,
  "message": "string"
}
```
- [ ] New balance is correct
- [ ] Old + amount = new balance

### ✅ POST /api/transaction/send
```json
{
  "transactionId": "string",
  "balance": number,
  "message": "string"
}
```
- [ ] Transaction ID is unique
- [ ] Balance is deducted correctly
- [ ] Recipient received funds

### ✅ POST /api/auth/logout
```json
{
  "message": "string"
}
```
- [ ] Session is cleared
- [ ] Message confirms logout

---

## 🎯 Success Criteria

Your integration is complete when:

- ✅ Frontend runs on `http://localhost:3000`
- ✅ Backend runs on `http://localhost:8080`
- ✅ User can login with phone/UPI
- ✅ Dashboard shows user name and balance from backend
- ✅ Add Money updates balance in database
- ✅ Send Money transfers funds between users
- ✅ Logout clears session
- ✅ No errors in browser console
- ✅ No errors in backend logs
- ✅ All API responses match expected format

---

## 📚 Reference Files

For detailed implementations, see:
- `BACKEND_SETUP_GUIDE.md` - Complete backend code examples
- `UPDATED_FILES_REFERENCE.md` - Complete frontend code
- `README_INTEGRATION.md` - Overall integration guide
- `QUICKSTART.md` - Quick setup instructions

---

## 💡 Tips

1. **Start small**: Implement one endpoint at a time
2. **Test with Postman**: Test backend separately first
3. **Check logs**: Both frontend and backend logs are helpful
4. **Use DevTools**: Browser F12 shows network requests
5. **Read errors carefully**: Error messages usually point to the issue
6. **Commit often**: Save your progress as you go

---

## 🎉 You're Ready to Start!

Print this checklist and work through each phase. You'll have a fully functional payment app integrated with your Spring Boot backend!

Good luck! 🚀

