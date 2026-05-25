import React, { useState, useEffect } from "react";
import "./Dashboard.css";

function Dashboard({ user, onLogout = () => { } }) {
    const [balance, setBalance] = useState(user?.balance || 0);
    const [userName, setUserName] = useState(user?.name || "User");
    const [senderUpi, setSenderUpi] = useState(user?.upiId || "");
    const [upi, setUpi] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [transactions, setTransactions] = useState([]);

    // Fetch updated balance and history when user loads
    useEffect(() => {
        if (user?.upiId) {
            setSenderUpi(user.upiId);
            fetchWalletBalance();
            fetchTransactionHistory();
        }
    }, [user]);

    const fetchWalletBalance = async () => {
        try {
            const response = await fetch(`/api/wallet/${user.upiId}`);
            if (response.ok) {
                try {
                    const data = await response.json();
                    if (data.success) {
                        setBalance(data.data.balance);
                    }
                } catch (e) {
                    console.error("Invalid JSON from server", e);
                }
            }
        } catch (err) {
            console.error("Error fetching wallet balance:", err);
        }
    };

    const fetchTransactionHistory = async () => {
        try {
            const response = await fetch(`/api/transaction/history/${user.upiId}`);
            if (response.ok) {
                try {
                    const data = await response.json();
                    if (data.success) {
                        setTransactions(data.data || []);
                    }
                } catch (e) {
                    console.error("Invalid JSON from server for transactions", e);
                }
            }
        } catch (err) {
            console.error("Error fetching transaction history:", err);
        }
    };


    const handleAddMoney = async () => {
        const val = parseFloat(prompt("Enter amount to add", "100")) || 0;
        if (val <= 0) return;

        setLoading(true);
        setError("");

        try {
            // Updated endpoint to match backend WalletController
            const response = await fetch("/api/wallet/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                // Send UPI ID along with amount as required by backend DTO
                body: JSON.stringify({
                    upiId: user.upiId,
                    amount: val
                })
            });

            let data;
            try {
                data = await response.json();
            } catch (e) {
                throw new Error("Server returned invalid response. Is the backend running?");
            }

            if (response.ok && data.success) {
                setBalance(data.data.balance); // Update balance from response
                alert(`Added ₹${val.toFixed(2)} to wallet! New Balance: ₹${data.data.balance}`);
            } else {
                setError(data.message || "Failed to add money");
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
                    senderUpi: senderUpi,
                    receiverUpi: upi,
                    amount: val
                }),
                credentials: "include",
            });

            if (response.ok) {
                let data;
                try {
                    data = await response.json();
                } catch (e) {
                    throw new Error("Invalid response from server");
                }
                setBalance(data.balance || balance - val);
                alert(`Sent ₹${val.toFixed(2)} to ${upi}`);
                setUpi("");
                setAmount("");
                fetchTransactionHistory(); // Refresh history after sending
            } else {
                let errorData = {};
                try {
                    errorData = await response.json();
                } catch (e) { }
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


    const handleDeleteAccount = async () => {
        if (!window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch(`/api/users/${user.upiId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.ok) {
                alert("Account deleted successfully!");
                onLogout(); // Log out after deletion
            } else {
                let data;
                try {
                    data = await response.json();
                } catch (e) {
                    throw new Error("Invalid response from server");
                }
                setError(data.message || "Failed to delete account");
            }
        } catch (err) {
            setError(err.message);
            console.error("Delete account error:", err);
        } finally {
            setLoading(false);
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
                    <span className="header-balance" style={{ color: "white", fontWeight: "bold", marginRight: "10px" }}>
                        ₹{balance.toFixed(2)}
                    </span>
                    <button
                        onClick={handleAddMoney}
                        disabled={loading}
                        style={{
                            background: "rgba(255, 255, 255, 0.2)",
                            border: "1px solid rgba(255, 255, 255, 0.5)",
                            borderRadius: "50%",
                            width: "30px",
                            height: "30px",
                            color: "white",
                            cursor: "pointer",
                            marginRight: "20px",
                            fontSize: "18px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: 0
                        }}
                        title="Add Money"
                    >
                        +
                    </button>
                    <span className="welcome">Welcome, {userName}</span>
                    <button className="logout" onClick={handleLogout} disabled={loading}>
                        {loading ? "Logging out..." : "Logout"}
                    </button>
                </div>
            </header>

            <main className="dashboard">

                <section className="send-card card">
                    <h3 className="card-title">Send Money</h3>
                    <form className="send-form" onSubmit={handleSend}>
                        <label>From (Sender UPI ID)</label>
                        <input
                            type="text"
                            value={senderUpi}
                            onChange={(e) => setSenderUpi(e.target.value)}
                            placeholder="Enter Sender UPI ID"
                            disabled={loading}
                        />

                        <label>To (Recipient UPI ID)</label>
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

                <section className="transaction-history card" style={{ marginTop: '20px' }}>
                    <h3 className="card-title">Transaction History</h3>
                    {transactions.length === 0 ? (
                        <p style={{ textAlign: "center", color: "#666", padding: "20px" }}>No transactions yet.</p>
                    ) : (
                        <div className="transaction-list">
                            {transactions.map((tx) => {
                                const isReceived = tx.receiverUpi === user.upiId;
                                const dateObj = new Date(tx.date);
                                const formattedDate = `${dateObj.toLocaleDateString()} ${dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

                                return (
                                    <div key={tx.id} className="transaction-item" style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        padding: '12px',
                                        borderBottom: '1px solid #eee',
                                        alignItems: 'center'
                                    }}>
                                        <div className="tx-details">
                                            <div style={{ fontWeight: '500', marginBottom: '4px' }}>
                                                {isReceived ? `Received from ${tx.senderUpi}` : `Sent to ${tx.receiverUpi}`}
                                            </div>
                                            <div style={{ fontSize: '12px', color: '#888' }}>
                                                {formattedDate} • <span style={{
                                                    color: tx.status === 'SUCCESS' ? '#4caf50' :
                                                        tx.status === 'FAILED' ? '#f44336' : '#ff9800'
                                                }}>{tx.status}</span>
                                            </div>
                                        </div>
                                        <div className="tx-amount" style={{
                                            fontWeight: 'bold',
                                            color: isReceived ? '#4caf50' : '#333'
                                        }}>
                                            {isReceived ? '+' : '-'}₹{tx.amount.toFixed(2)}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>

                <button
                    onClick={handleDeleteAccount}
                    disabled={loading}
                    style={{
                        marginTop: "30px",
                        background: "transparent",
                        border: "1px solid #ff4d4f",
                        color: "#ff4d4f",
                        padding: "10px 20px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "600",
                        fontSize: "14px",
                        transition: "all 0.3s ease"
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.background = "#ff4d4f";
                        e.target.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.background = "transparent";
                        e.target.style.color = "#ff4d4f";
                    }}
                >
                    {loading ? "Processing..." : "Delete Account"}
                </button>
            </main>
        </div >
    );
}

export default Dashboard;