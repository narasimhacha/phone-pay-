# Complete Updated Files Reference

This document shows all the changes made to connect your frontend to the backend.

## 1. Updated package.json

```json
{
  "name": "phonepay_frontend",
  "version": "0.1.0",
  "private": true,
  "proxy": "http://localhost:8080",
  "dependencies": {
    "@testing-library/dom": "^10.4.1",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.2",
    "@testing-library/user-event": "^13.5.0",
    "react": "^19.2.4",
    "react-dom": "^19.2.4",
    "react-scripts": "5.0.1",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}
```

**Key Change:** Added `"proxy": "http://localhost:8080"` after `"private": true`

---

## 2. Updated PhonePeAuth.js

```javascript
import React, { useState } from "react";
import "./PhonePeAuth.css";

function PhonePeAuth({ onLogin = () => {} }) {
    const [identifier, setIdentifier] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!identifier.trim()) {
            setError("Please enter your UPI or phone number");
            return;
        }
        
        setLoading(true);
        setError("");
        
        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ 
                    identifier: identifier 
                }),
                credentials: "include", // Include cookies for session
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || "Login failed. Please try again.");
            }

            const data = await response.json();
            console.log("Login successful:", data);
            onLogin();
        } catch (err) {
            setError(err.message);
            console.error("Login error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h3 className="title">PhonePe — Sign in</h3>
                <div className="subtitle">Enter your UPI ID or phone to continue</div>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="example@upi or 9xxxxxxxxx"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        disabled={loading}
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Continue"}
                    </button>
                    
                    {error && <div style={{ color: "red", marginTop: "10px" }}>{error}</div>}
                </form>

                <div className="switch">
                    New here? <span onClick={() => alert("Signup not implemented")}>Sign up</span>
                </div>
            </div>
        </div>
    );
}

export default PhonePeAuth;
```

**Key Changes:**
- Added `loading` and `error` state
- Changed `handleSubmit` to `async` and added API call
- Sends POST to `/api/auth/login` with `{ identifier }`
- Shows loading state and error messages
- Disabled input during loading

---

## 3. Updated Dashboard.js

```javascript
import React, { useState, useEffect } from "react";
import "./Dashboard.css";

function Dashboard({ onLogout = () => {} }) {
    const [balance, setBalance] = useState(0);
    const [userName, setUserName] = useState("User");
    const [upi, setUpi] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch user data and balance on component mount
    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {
            const response = await fetch("/api/user/profile", {
                method: "GET",
                credentials: "include",
            });

            if (response.ok) {
                const data = await response.json();
                setUserName(data.name || "User");
                setBalance(data.balance || 0);
            } else {
                console.error("Failed to fetch user data");
            }
        } catch (err) {
            console.error("Error fetching user data:", err);
        }
    };

    const handleAddMoney = async () => {
        const val = parseFloat(prompt("Enter amount to add", "100")) || 0;
        if (val <= 0) return;

        setLoading(true);
        setError("");

        try {
            const response = await fetch("/api/wallet/add-money", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ amount: val }),
                credentials: "include",
            });

            if (response.ok) {
                const data = await response.json();
                setBalance(data.balance || balance + val);
                alert(`Added ₹${val.toFixed(2)} to wallet`);
            } else {
                setError("Failed to add money. Please try again.");
            }
        } catch (err) {
            setError(err.message);
            console.error("Error adding money:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        const val = parseFloat(amount) || 0;
        if (!upi || val <= 0) {
            alert("Enter valid UPI and amount");
            return;
        }
        if (val > balance) {
            alert("Insufficient balance");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch("/api/transaction/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ 
                    recipientUpi: upi, 
                    amount: val 
                }),
                credentials: "include",
            });

            if (response.ok) {
                const data = await response.json();
                setBalance(data.balance || balance - val);
                alert(`Sent ₹${val.toFixed(2)} to ${upi}`);
                setUpi("");
                setAmount("");
            } else {
                const errorData = await response.json().catch(() => ({}));
                setError(errorData.message || "Transaction failed");
            }
        } catch (err) {
            setError(err.message);
            console.error("Transaction error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "include",
            });
        } catch (err) {
            console.error("Logout error:", err);
        } finally {
            onLogout();
        }
    };

    return (
        <div className="app-root">
            <header className="app-header">
                <div className="brand">
                    <div className="logo">MRU Pay</div>
                    <div className="college">Malla Reddy College of Engineering</div>
                </div>
                <div className="user-area">
                    <span className="welcome">Welcome, {userName}</span>
                    <button className="logout" onClick={handleLogout} disabled={loading}>
                        {loading ? "Logging out..." : "Logout"}
                    </button>
                </div>
            </header>

            <main className="dashboard">
                <section className="wallet-card card">
                    <h3 className="card-title">Wallet Balance</h3>
                    <div className="balance">₹{balance.toFixed(2)}</div>
                    <button className="btn btn-primary" onClick={handleAddMoney} disabled={loading}>
                        {loading ? "Processing..." : "Add Money"}
                    </button>
                    {error && <div style={{ color: "red", marginTop: "10px" }}>{error}</div>}
                </section>

                <section className="send-card card">
                    <h3 className="card-title">Send Money</h3>
                    <form className="send-form" onSubmit={handleSend}>
                        <label>Recipient UPI ID</label>
                        <input
                            type="text"
                            value={upi}
                            onChange={(e) => setUpi(e.target.value)}
                            placeholder="Enter UPI ID"
                            disabled={loading}
                        />

                        <label>Amount (₹)</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Enter amount"
                            disabled={loading}
                        />

                        <button className="btn btn-success" type="submit" disabled={loading}>
                            {loading ? "Processing..." : "Send Money"}
                        </button>
                        
                        {error && <div style={{ color: "red", marginTop: "10px" }}>{error}</div>}
                    </form>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
```

**Key Changes:**
- Added `useEffect` to fetch user profile on mount
- Added `userName` state for dynamic name display
- Updated `handleAddMoney()` to call `/api/wallet/add-money`
- Updated `handleSend()` to call `/api/transaction/send`
- Added `handleLogout()` that calls `/api/auth/logout`
- Added `loading` and `error` states for all operations
- All inputs and buttons disabled during loading
- Error messages displayed in UI

---

## Summary of Changes

### Files Modified:
1. ✅ `package.json` - Added proxy
2. ✅ `src/PhonePeAuth.js` - Added login API call
3. ✅ `src/Dashboard.js` - Added all wallet/transaction API calls

### New State Variables:
- `loading` - Shows loading state during API calls
- `error` - Displays error messages
- `userName` - Dynamic user name from backend

### New API Calls:
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/user/profile` - Fetch user data
- `POST /api/wallet/add-money` - Add funds
- `POST /api/transaction/send` - Send money

---

## Testing Checklist

- [ ] npm install (if needed)
- [ ] npm start (frontend on localhost:3000)
- [ ] Backend running on localhost:8080
- [ ] Backend has CORS config for localhost:3000
- [ ] All 5 API endpoints implemented
- [ ] Login works and shows user name
- [ ] Dashboard loads with balance
- [ ] Add Money updates balance
- [ ] Send Money decreases balance
- [ ] Logout clears session

All files are now ready for integration! 🎉

