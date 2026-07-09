const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend clients
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' })); // Support base64 image payloads
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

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

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/sync', syncRoutes);
app.use('/api/beneficiary', beneficiaryRoutes);
app.use('/api/financial', financialRoutes);
app.use('/api/traffic', trafficRoutes);
app.use('/api/volunteer', volunteerRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 Agathiya Express Server is running on port ${PORT}`);
  console.log(`👉 API Endpoint: http://localhost:${PORT}/health`);
  console.log(`==================================================\n`);
});
