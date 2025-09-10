// Express app: mounts middleware + routes
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const storesRoutes = require('./routes/stores');
const ratingsRoutes = require('./routes/ratings');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/stores', storesRoutes);
app.use('/api/ratings', ratingsRoutes);

app.get('/', (req, res) => res.json({ message: 'Rating Platform API' }));

module.exports = app;
