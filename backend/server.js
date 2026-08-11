const express    = require('express');
const cors       = require('cors');
const dotenv     = require('dotenv');
const connectDB  = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB (graceful — server still starts if DB is unavailable,
// controllers fall back to seed data automatically)
connectDB().catch((err) => {
  console.warn(`⚠️  MongoDB not connected: ${err.message}`);
  console.warn('   Running in offline mode — seed data will be used for products.');
});

// Initialize Express app
const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*', // Restrict in production
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Routes ───────────────────────────────────────────────────────────────────

const productRoutes    = require('./routes/productRoutes');
const calculatorRoutes = require('./routes/calculatorRoutes');
const userRoutes       = require('./routes/userRoutes');
const orderRoutes      = require('./routes/orderRoutes');

app.use('/api/products',   productRoutes);
app.use('/api/calculator', calculatorRoutes);
app.use('/api/users',      userRoutes);
app.use('/api/orders',     orderRoutes);

// ─── Health Check ─────────────────────────────────────────────────────────────

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status:    'success',
    message:   'VindSol Backend API is running',
    timestamp: new Date().toISOString(),
    env:       process.env.NODE_ENV || 'development',
  });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────

app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// ─── Start Server ─────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 VindSol Backend running on http://localhost:${PORT}`);
  console.log(`   Environment : ${process.env.NODE_ENV || 'development'}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
});
