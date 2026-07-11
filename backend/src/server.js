process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const app = require('./app');

const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 Agathiya Express Server is running on port ${PORT}`);
  console.log(`👉 API Endpoint: http://localhost:${PORT}/health`);
  console.log(`==================================================\n`);
});
