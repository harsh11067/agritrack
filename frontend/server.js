const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// Contract address from deployment
let contractAddress = '0x5fbdb2315678afecb367f032d93f642f64180aa3';

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // API endpoints
    if (req.url === '/api/contract-address') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
            address: contractAddress,
            status: 'deployed'
        }));
        return;
    }

    if (req.url === '/api/deploy') {
        if (req.method === 'POST') {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Deployment started' }));
            return;
        }
    }

    // Serve static files
    let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
    
    // Set content type
    const extname = path.extname(filePath);
    let contentType = 'text/html';
    
    switch (extname) {
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.css':
            contentType = 'text/css';
            break;
        case '.json':
            contentType = 'application/json';
            break;
    }

    // Read and serve file
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>');
            } else {
                res.writeHead(500);
                res.end('Server Error: ' + error.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

// Start server with port fallback
function startServer(port) {
    server.listen(port, () => {
        console.log(`🌾 AgriTrack Frontend running at http://localhost:${port}`);
        console.log('📋 Contract API available at http://localhost:' + port + '/api/contract-address');
        console.log('🔗 Make sure Hardhat node is running on http://localhost:8545');
        console.log('📝 Deploy contracts with: cd y && npx hardhat run scripts/deploy-localhost.js --network localhost');
    }).on('error', (err) => {
        if (err.code === 'EADDRINUSE' && port === 3000) {
            const fallback = 3001;
            console.log(`Port ${port} in use, retrying on ${fallback}...`);
            startServer(fallback);
        } else {
            console.error('Server listen error:', err);
            process.exit(1);
        }
    });
}

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down gracefully...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});

// Start the server
startServer(PORT);