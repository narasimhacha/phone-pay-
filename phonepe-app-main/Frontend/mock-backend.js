// Mock Backend Server for Testing Frontend
// This is a temporary solution to test your frontend
// Once your Spring Boot backend is ready, update the proxy in package.json

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const app = express();
const PORT = 8080;

// Middleware
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());
app.use(cookieParser());

// Simple session storage (in production, use proper session management)
const sessions = new Map();
const users = new Map();

// Mock user data
const mockUsers = {
    '9984235566': { id: 'user-001', name: 'Harsha Kumar', balance: 5000 },
    '9999999999': { id: 'user-002', name: 'Test User', balance: 10000 },
};

// Routes
app.post('/api/auth/login', (req, res) => {
    try {
        const { identifier } = req.body;

        console.log(`📝 Login attempt: ${identifier}`);

        if (!identifier || identifier.trim() === '') {
            console.log(`❌ Login failed: Empty identifier`);
            return res.status(400).json({ message: 'Identifier is required' });
        }

        // Check if user exists or create new
        let user = mockUsers[identifier];
        if (!user) {
            // Auto-create user for any phone/UPI
            user = {
                id: 'user-' + Date.now(),
                name: identifier.includes('@') ? identifier.split('@')[0] : 'User ' + identifier.slice(-4),
                balance: 5000
            };
            mockUsers[identifier] = user;
            console.log(`✨ New user created: ${identifier} - ${user.name}`);
        } else {
            console.log(`👤 Existing user: ${identifier} - ${user.name}`);
        }

        // Create session
        const sessionId = Math.random().toString(36).substr(2, 9);
        sessions.set(sessionId, { userId: user.id, identifier });

        // Set session cookie
        res.cookie('sessionId', sessionId, {
            path: '/',
            httpOnly: true,
            sameSite: 'Lax',
            maxAge: 24 * 60 * 60 * 1000 // 24 hours
        });

        console.log(`✅ Login successful: ${identifier} (Session: ${sessionId})`);

        const response = {
            id: user.id,
            name: user.name,
            identifier,
            balance: user.balance,
            message: 'Login successful'
        };

        console.log(`📤 Response:`, response);
        res.json(response);
    } catch (error) {
        console.error(`❌ Login error:`, error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.post('/api/auth/logout', (req, res) => {
    // Clear session
    res.clearCookie('sessionId');
    console.log(`✅ Logout successful`);
    res.json({ message: 'Logout successful' });
});

app.get('/api/user/profile', (req, res) => {
    try {
        console.log(`📍 Profile request - Cookies:`, req.cookies);

        const sessionId = req.cookies?.sessionId;

        if (!sessionId) {
            console.log(`❌ Profile failed: No session ID`);
            return res.status(401).json({ message: 'Unauthorized - No session' });
        }

        const session = sessions.get(sessionId);

        if (!session) {
            console.log(`❌ Profile failed: Invalid session ${sessionId}`);
            return res.status(401).json({ message: 'Unauthorized - Invalid session' });
        }

        const identifier = session.identifier;
        const user = mockUsers[identifier];

        if (!user) {
            console.log(`❌ Profile failed: User not found ${identifier}`);
            return res.status(404).json({ message: 'User not found' });
        }

        console.log(`✅ Profile fetched: ${identifier}`);

        const response = {
            id: user.id,
            name: user.name,
            identifier,
            balance: user.balance
        };

        console.log(`📤 Response:`, response);
        res.json(response);
    } catch (error) {
        console.error(`❌ Profile error:`, error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.post('/api/wallet/add-money', (req, res) => {
    try {
        console.log(`💰 Add money request:`, req.body);

        const { amount } = req.body;
        const sessionId = req.cookies?.sessionId;

        if (!sessionId) {
            console.log(`❌ Add money failed: No session`);
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const session = sessions.get(sessionId);
        if (!session) {
            console.log(`❌ Add money failed: Invalid session`);
            return res.status(401).json({ message: 'Unauthorized' });
        }

        if (!amount || amount <= 0) {
            console.log(`❌ Add money failed: Invalid amount ${amount}`);
            return res.status(400).json({ message: 'Invalid amount' });
        }

        const identifier = session.identifier;
        const user = mockUsers[identifier];
        user.balance += amount;

        console.log(`✅ Money added: ${identifier} - ₹${amount}, New balance: ₹${user.balance}`);

        const response = {
            balance: user.balance,
            message: `Money added successfully`
        };

        console.log(`📤 Response:`, response);
        res.json(response);
    } catch (error) {
        console.error(`❌ Add money error:`, error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.post('/api/transaction/send', (req, res) => {
    try {
        console.log(`💸 Transaction request:`, req.body);

        const { recipientUpi, amount } = req.body;
        const sessionId = req.cookies?.sessionId;

        if (!sessionId) {
            console.log(`❌ Transaction failed: No session`);
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const session = sessions.get(sessionId);
        if (!session) {
            console.log(`❌ Transaction failed: Invalid session`);
            return res.status(401).json({ message: 'Unauthorized' });
        }

        if (!recipientUpi || !amount || amount <= 0) {
            console.log(`❌ Transaction failed: Invalid recipient or amount`);
            return res.status(400).json({ message: 'Invalid recipient or amount' });
        }

        const senderIdentifier = session.identifier;
        const sender = mockUsers[senderIdentifier];

        if (sender.balance < amount) {
            console.log(`❌ Transaction failed: Insufficient balance`);
            return res.status(400).json({ message: 'Insufficient balance' });
        }

        // Deduct from sender
        sender.balance -= amount;

        // Add to recipient (or create if doesn't exist)
        if (!mockUsers[recipientUpi]) {
            mockUsers[recipientUpi] = {
                id: 'user-' + Date.now(),
                name: recipientUpi.includes('@') ? recipientUpi.split('@')[0] : 'User ' + recipientUpi.slice(-4),
                balance: 0
            };
            console.log(`✨ New recipient created: ${recipientUpi}`);
        }
        mockUsers[recipientUpi].balance += amount;

        console.log(`✅ Transaction successful: ${senderIdentifier} → ${recipientUpi} - ₹${amount}`);
        console.log(`   ${senderIdentifier} balance: ₹${sender.balance}`);

        const response = {
            transactionId: 'txn-' + Date.now(),
            balance: sender.balance,
            message: 'Transaction successful'
        };

        console.log(`📤 Response:`, response);
        res.json(response);
    } catch (error) {
        console.error(`❌ Transaction error:`, error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log('');
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║          🚀 Mock PhonePay Backend Server Running            ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('');
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`✅ CORS enabled for http://localhost:3000`);
    console.log('');
    console.log('📝 Test Users:');
    console.log('   Phone: 9984235566 (Harsha Kumar) - Balance: ₹5000');
    console.log('   Phone: 9999999999 (Test User)    - Balance: ₹10000');
    console.log('   Or use any phone/UPI to auto-create user with ₹1000');
    console.log('');
    console.log('🔗 Available Endpoints:');
    console.log('   POST   /api/auth/login');
    console.log('   POST   /api/auth/logout');
    console.log('   GET    /api/user/profile');
    console.log('   POST   /api/wallet/add-money');
    console.log('   POST   /api/transaction/send');
    console.log('');
});

