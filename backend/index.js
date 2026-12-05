
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./config/db');

const {
  notFound,
  errorHandler
} = require('./middleware/errorHandler');

const app = express();

// CORS Configuration
const allowedOrigins = (
  process.env.CORS_ORIGIN || 'http://localhost:3000'
)
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {

    // Allow requests without an Origin header
    // and requests from configured frontend origins
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(
      new Error(`CORS blocked for origin: ${origin}`)
    );
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Backend is running successfully'
  });
});

// API Routes
app.use('/api', require('./routes'));

// Error Handling
app.use(notFound);
app.use(errorHandler);

// Server Start
const port = process.env.PORT || 5000;

pool.getConnection()
  .then((connection) => {
    connection.release();

    console.log('MySQL connected');

    app.listen(port, () => {
      console.log(`API running on http://localhost:${port}`);
      console.log('Allowed frontend origins:', allowedOrigins);
    });
  })
  .catch((error) => {
    console.error('MySQL connection failed:', error.message);
    process.exit(1);
  });
