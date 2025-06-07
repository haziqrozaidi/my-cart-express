const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const { securityHeaders } = require('./middleware/security');

// Database
const sequelize = require('./config/database');

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Apply security headers
app.use(securityHeaders);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));

// We'll add product routes later
// app.use('/api/products', require('./routes/product'));

// Default route
app.get('/', (req, res) => {
  res.send('MyCartExpress API is running - ' + new Date().toISOString());
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Sync database and start server
const PORT = process.env.PORT || 3000;

// Sync models with database
sequelize.sync({ alter: true })
  .then(() => {
    console.log('Database synced');
    
    // Start the server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Current date and time: ${new Date().toISOString()}`);
      console.log(`Current user: mhaziqrozaidi`);
    });
  })
  .catch(err => {
    console.error('Failed to sync database:', err);
  });
  