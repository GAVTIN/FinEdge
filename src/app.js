require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const { PORT } = require('./config/env');
const { ensureDataDir } = require('./utils/fileStore');

const logger = require('./middlewares/logger.middleware');
const rateLimiter = require('./middlewares/rateLimiter.middleware');
const errorHandler = require('./middlewares/errorHandler.middleware');

const userRoutes = require('./routes/user.routes');
const transactionRoutes = require('./routes/transaction.routes');
const summaryRoutes = require('./routes/summary.routes');

const app = express();

// ── Global Middleware ────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(logger);
app.use(rateLimiter);

// ── Health Check ─────────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'FinEdge API is running',
        timestamp: new Date().toISOString(),
        uptime: process.uptime().toFixed(2) + 's',
    });
});

// ── API Routes — /api prefix (used by React frontend via Vite proxy) ─────────
app.use('/api/users', userRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/summary', summaryRoutes);

// ── Legacy unprefixed routes (keeps existing Jest tests passing) ──────────────
app.use('/users', userRoutes);
app.use('/transactions', transactionRoutes);
app.use('/summary', summaryRoutes);

// ── Serve React frontend in production ───────────────────────────────────────
const DIST = path.resolve(__dirname, '../../finedge-client/dist');
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(DIST));
    // React Router SPA fallback — non-API paths serve index.html
    app.get(/^(?!\/api|\/health).*/, (_req, res) => {
        res.sendFile(path.join(DIST, 'index.html'));
    });
}

// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({
        status: 'fail',
        message: `Route ${req.method} ${req.originalUrl} not found`,
    });
});

// ── Global Error Handler (must be last) ──────────────────────────────────────
app.use(errorHandler);

// ── Start Server ─────────────────────────────────────────────────────────────
async function start() {
    await ensureDataDir();
    app.listen(PORT, () => {
        console.log(`\n🚀 FinEdge API  →  http://localhost:${PORT}`);
        console.log(`📋 Health       →  http://localhost:${PORT}/health`);
        const mode = process.env.NODE_ENV === 'production';
        console.log(mode
            ? `🌐 React app   →  http://localhost:${PORT}\n`
            : `⚡ Dev frontend →  http://localhost:5173\n`
        );
    });
}

if (require.main === module) start();

module.exports = app;
