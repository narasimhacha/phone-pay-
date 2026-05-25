import React, { useState } from "react";
import PhonePeAuth from "./PhonePeAuth";
import Dashboard from "./Dashboard";

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);

    const handleLogin = (userData) => {
        setUser(userData);
        setIsAuthenticated(true);
    };

    return (
        <div>
            {!isAuthenticated ? (
                <PhonePeAuth onLogin={handleLogin} />
            ) : (
                <Dashboard user={user} onLogout={() => setIsAuthenticated(false)} />
            )}
        </div>
    );
}

export default App;