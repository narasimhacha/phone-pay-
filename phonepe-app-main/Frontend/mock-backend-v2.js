// Simple Mock Backend - No External Dependencies Required
// Uses only Node.js built-in modules

const http = require('http');
const url = require('url');
const querystring = require('querystring');

const PORT = 5000;

// Simple session storage
const sessions = new Map();
const users = new Map();

// Pre-created test users
const testUsers = {
    '9984235566': { id: 'user-001', name: 'Harsha Kumar', balance: 5000 },
    '9999999999': { id: 'user-002', name: 'Test User', balance: 10000 },
};

// Initialize with test users
Object.assign(users, testUsers);

// Helper: Parse JSON from request
function parseJSON(req, callback) {
    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    });
    req.on('end', () => {
        try {
            const data = body ? JSON.parse(body) : {};
            callback(data);
        } catch (e) {
            callback({});
        }
    });
}

// Helper: Send JSON response
function sendJSON(res, statusCode, data, headers = {}) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': 'http://localhost:3000',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Credentials': 'true',
        ...headers
    });
    res.end(JSON.stringify(data));
}

// Helper: Get session from cookies
function getSessionFromCookie(cookieHeader) {
    if (!cookieHeader) return null;
    const cookies = cookieHeader.split(';');
    for (let cookie of cookies) {
        const [name, value] = cookie.trim().split('=');
        if (name === 'sessionId') {
            return value;
        }
    }
    return null;
}

// Create server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    // Handle CORS preflight
    if (method === 'OPTIONS') {
        res.writeHead(200, {
            'Access-Control-Allow-Origin': 'http://localhost:3000',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Credentials': 'true'
        });
        res.end();
        return;
    }

    // Login endpoint
    if (pathname === '/api/auth/login' && method === 'POST') {
        parseJSON(req, (body) => {
            const identifier = body.identifier;

            console.log(`\n📝 LOGIN ATTEMPT: ${identifier}`);

            if (!identifier || identifier.trim() === '') {
                console.log('❌ Empty identifier');
                return sendJSON(res, 400, { message: 'Identifier is required' });
            }

            // Check if user exists or create new
            let user = users[identifier];
            if (!user) {
                user = {
                    id: 'user-' + Date.now(),
                    name: identifier.includes('@') ? identifier.split('@')[0] : 'User ' + identifier.slice(-4),
                    balance: 5000
                };
                users[identifier] = user;
                console.log(`✨ NEW USER CREATED: ${identifier} - ${user.name}`);
            } else {
                console.log(`👤 EXISTING USER: ${identifier} - ${user.name}`);
            }

            // Create session
            const sessionId = 'sess_' + Math.random().toString(36).substr(2, 9);
            sessions.set(sessionId, { userId: user.id, identifier });
            console.log(`✅ SESSION CREATED: ${sessionId}`);

            const responseData = {
                id: user.id,
                name: user.name,
                identifier,
                balance: user.balance,
                message: 'Login successful'
            };

            // Set cookie
            const setCookie = `sessionId=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`;

            console.log(`✅ LOGIN SUCCESSFUL\n`);

            res.writeHead(200, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': 'http://localhost:3000',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Allow-Credentials': 'true',
                'Set-Cookie': setCookie
            });
            res.end(JSON.stringify(responseData));
        });
        return;
    }

    // Logout endpoint
    if (pathname === '/api/auth/logout' && method === 'POST') {
        console.log(`\n👋 LOGOUT REQUEST`);

        const setCookie = `sessionId=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;

        res.writeHead(200, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': 'http://localhost:3000',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Credentials': 'true',
            'Set-Cookie': setCookie
        });
        res.end(JSON.stringify({ message: 'Logout successful' }));
        return;
    }

    // Profile endpoint
    if (pathname === '/api/user/profile' && method === 'GET') {
        console.log(`\n📍 PROFILE REQUEST`);

        const sessionId = getSessionFromCookie(req.headers.cookie);
        console.log(`   Session ID from cookie: ${sessionId}`);

        if (!sessionId) {
            console.log(`❌ No session ID found`);
            return sendJSON(res, 401, { message: 'Unauthorized - No session' });
        }

        const session = sessions.get(sessionId);
        if (!session) {
            console.log(`❌ Invalid session: ${sessionId}`);
            return sendJSON(res, 401, { message: 'Unauthorized - Invalid session' });
        }

        const identifier = session.identifier;
        const user = users[identifier];

        if (!user) {
            console.log(`❌ User not found: ${identifier}`);
            return sendJSON(res, 404, { message: 'User not found' });
        }

        console.log(`✅ PROFILE FETCHED: ${identifier}\n`);

        const responseData = {
            id: user.id,
            name: user.name,
            identifier,
            balance: user.balance
        };

        sendJSON(res, 200, responseData);
        return;
    }

    // Add money endpoint
    if (pathname === '/api/wallet/add-money' && method === 'POST') {
        parseJSON(req, (body) => {
            const amount = parseFloat(body.amount);
            const sessionId = getSessionFromCookie(req.headers.cookie);

            console.log(`\n💰 ADD MONEY: ₹${amount}`);

            if (!sessionId) {
                console.log(`❌ No session`);
                return sendJSON(res, 401, { message: 'Unauthorized' });
            }

            const session = sessions.get(sessionId);
            if (!session) {
                console.log(`❌ Invalid session`);
                return sendJSON(res, 401, { message: 'Unauthorized' });
            }

            if (!amount || amount <= 0) {
                console.log(`❌ Invalid amount`);
                return sendJSON(res, 400, { message: 'Invalid amount' });
            }

            const identifier = session.identifier;
            const user = users[identifier];
            user.balance += amount;

            console.log(`✅ MONEY ADDED: ${identifier} - ₹${amount}`);
            console.log(`   New balance: ₹${user.balance}\n`);

            sendJSON(res, 200, {
                balance: user.balance,
                message: 'Money added successfully'
            });
        });
        return;
    }

    // Send money endpoint
    if (pathname === '/api/transaction/send' && method === 'POST') {
        parseJSON(req, (body) => {
            const recipientUpi = body.recipientUpi;
            const amount = parseFloat(body.amount);
            const sessionId = getSessionFromCookie(req.headers.cookie);

            console.log(`\n💸 TRANSACTION: ${amount} to ${recipientUpi}`);

            if (!sessionId) {
                console.log(`❌ No session`);
                return sendJSON(res, 401, { message: 'Unauthorized' });
            }

            const session = sessions.get(sessionId);
            if (!session) {
                console.log(`❌ Invalid session`);
                return sendJSON(res, 401, { message: 'Unauthorized' });
            }

            if (!recipientUpi || !amount || amount <= 0) {
                console.log(`❌ Invalid data`);
                return sendJSON(res, 400, { message: 'Invalid recipient or amount' });
            }

            const sender = users[session.identifier];
            if (sender.balance < amount) {
                console.log(`❌ Insufficient balance`);
                return sendJSON(res, 400, { message: 'Insufficient balance' });
            }

            // Deduct from sender
            sender.balance -= amount;

            // Add to recipient or create
            if (!users[recipientUpi]) {
                users[recipientUpi] = {
                    id: 'user-' + Date.now(),
                    name: recipientUpi.includes('@') ? recipientUpi.split('@')[0] : 'User ' + recipientUpi.slice(-4),
                    balance: 0
                };
                console.log(`✨ New recipient created: ${recipientUpi}`);
            }
            users[recipientUpi].balance += amount;

            console.log(`✅ TRANSACTION SUCCESSFUL`);
            console.log(`   From: ${session.identifier}`);
            console.log(`   To: ${recipientUpi}`);
            console.log(`   Amount: ₹${amount}`);
            console.log(`   New balance: ₹${sender.balance}\n`);

            sendJSON(res, 200, {
                transactionId: 'txn-' + Date.now(),
                balance: sender.balance,
                message: 'Transaction successful'
            });
        });
        return;
    }

    // 404
    sendJSON(res, 404, { message: 'Not found' });
});

server.listen(PORT, () => {
    console.log('');
    console.log('╔══════════════════════════════════════════════════════════╗');
    console.log('║         🚀 Mock PhonePay Backend Server (V2)              ║');
    console.log('╚══════════════════════════════════════════════════════════╝');
    console.log('');
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`✅ CORS enabled for http://localhost:3000`);
    console.log(`✅ Cookie/Session support enabled`);
    console.log('');
    console.log('📝 Test Users:');
    console.log('   • 9984235566 (Harsha Kumar) - ₹5000');
    console.log('   • 9999999999 (Test User) - ₹10000');
    console.log('   • Or use ANY phone/UPI to auto-create with ₹5000');
    console.log('');
    console.log('🔗 Endpoints:');
    console.log('   POST /api/auth/login');
    console.log('   POST /api/auth/logout');
    console.log('   GET  /api/user/profile');
    console.log('   POST /api/wallet/add-money');
    console.log('   POST /api/transaction/send');
    console.log('');
    console.log('Ready for requests...\n');
});

