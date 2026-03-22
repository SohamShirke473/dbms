const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: '*' })); // Allowing all origins for easier dev, change for production
app.use(express.json());

// Basic health check route
app.get('/', (req, res) => {
  res.send('NGO Platform API is running...');
});

// Routes
app.use('/api/ngo', require('./routes/ngo'));
app.use('/api/influencer', require('./routes/influencer'));
app.use('/api/campaigns', require('./routes/campaign'));
app.use('/api/collaborations', require('./routes/collaboration'));
app.use('/api/content', require('./routes/content'));
app.use('/api/reports', require('./routes/report'));

// Global error handler
app.use(require('./middleware/errorHandler'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
