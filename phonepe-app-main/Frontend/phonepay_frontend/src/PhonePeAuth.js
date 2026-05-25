import React, { useState } from "react";
import "./PhonePeAuth.css";

function PhonePeAuth({ onLogin = () => { } }) {
    const [isLogin, setIsLogin] = useState(true);

    // Form States
    const [identifier, setIdentifier] = useState(""); // Phone Number
    const [pin, setPin] = useState("");
    const [name, setName] = useState("");
    const [upiId, setUpiId] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Validation
        if (!identifier.trim() || !pin.trim()) {
            setError("Phone Number and PIN are required");
            return;
        }
        if (!isLogin && (!name.trim() || !upiId.trim())) {
            setError("All fields are mandatory for signup");
            return;
        }

        setLoading(true);

        try {
            const endpoint = isLogin ? "/api/users/login" : "/api/users/register";

            const payload = isLogin ? {
                phoneNumber: identifier,
                pin: pin
            } : {
                name: name,
                phoneNumber: identifier,
                upiId: upiId,
                pin: pin
            };

            const response = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            let data;
            try {
                data = await response.json();
            } catch (parseError) {
                // This usually happens when the backend is down and the proxy returns a text error
                throw new Error("Failed to connect to server. Is the backend running?");
            }

            if (!response.ok) {
                throw new Error(data.message || (isLogin ? "Login failed" : "Registration failed"));
            }

            console.log(isLogin ? "✅ Login successful:" : "✨ Registration successful:", data);

            if (!isLogin) {
                alert("Registration successful! You can now login.");
                setIsLogin(true);
            } else {
                // Pass the user object (data.data contains the User entity)
                onLogin(data.data);
            }

        } catch (err) {
            console.error("Auth error:", err.message);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="auth-card">
                <h3 className="title">MRU PAY</h3>
                <div className="subtitle">
                    {isLogin ? "LOGIN" : "REGISTER"}
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Additional fields for Signup */}
                    {!isLogin && (
                        <>
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={loading}
                                className="auth-input"
                            />
                            <input
                                type="text"
                                placeholder="UPI ID (e.g. harsha@ybl)"
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                disabled={loading}
                                className="auth-input"
                            />
                        </>
                    )}

                    <input
                        type="text"
                        placeholder="Phone Number (10 digits)"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        disabled={loading}
                    />

                    <input
                        type="password"
                        placeholder="4-6 Digit PIN"
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        disabled={loading}
                        style={{ marginTop: "10px" }}
                    />

                    <button type="submit" className="auth-btn" disabled={loading} style={{ marginTop: "20px" }}>
                        {loading ? "Processing..." : (isLogin ? "PROCEED TO LOGIN" : "REGISTER")}
                    </button>

                    {error && <div style={{ color: "red", marginTop: "10px", fontSize: "14px" }}>{error}</div>}
                </form>

                <div className="switch" style={{ marginTop: "15px", cursor: "pointer", color: "#6739b7" }}>
                    <span onClick={() => { setIsLogin(!isLogin); setError(""); }}>
                        {isLogin ? "New here? Sign up" : "Already have an account? Sign in"}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default PhonePeAuth;