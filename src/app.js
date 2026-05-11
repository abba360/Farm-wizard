const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const farmRoutes = require('./routes/farmRoutes');
const { swaggerUi, swaggerSpec } = require('./config/swagger');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/auth', authRoutes);
app.use('/', farmRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Farm Wizard API is running',
    documentation: 'http://localhost:4001/api-docs'
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
