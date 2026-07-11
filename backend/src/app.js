const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Enable CORS for frontend clients
app.use(cors({
  origin: '*', // Allow all origins for production
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '50mb' })); // Support base64 image payloads
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Import route modules
const authRoutes = require('./routes/auth.routes');
const contentRoutes = require('./routes/content.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const syncRoutes = require('./routes/sync.routes');
const beneficiaryRoutes = require('./routes/beneficiary.routes');
const financialRoutes = require('./routes/financial.routes');
const trafficRoutes = require('./routes/traffic.routes');
const volunteerRoutes = require('./routes/volunteer.routes');
const fundingRequestRoutes = require('./routes/fundingRequest.routes');
const paymentRoutes = require('./routes/payment.routes');

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/sync', syncRoutes);
app.use('/api/beneficiary', beneficiaryRoutes);
app.use('/api/financial', financialRoutes);
app.use('/api/traffic', trafficRoutes);
app.use('/api/volunteer', volunteerRoutes);
app.use('/api/funding-request', fundingRequestRoutes);
app.use('/api/payment', paymentRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

module.exports = app;
