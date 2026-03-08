const express = require('express');
const cors = require('cors');

const matrixRoutes = require('./routes/matrix');
const logicRoutes = require('./routes/logic');
const setsRoutes = require('./routes/sets');
const conversionRoutes = require('./routes/conversion');
const algebraRoutes = require('./routes/algebra');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/matrix', matrixRoutes);
app.use('/api/logic', logicRoutes);
app.use('/api/sets', setsRoutes);
app.use('/api/conversion', conversionRoutes);
app.use('/api/algebra', algebraRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Math System API running' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

app.listen(PORT, () => {
  console.log(`Math System API running at http://localhost:${PORT}`);
});
