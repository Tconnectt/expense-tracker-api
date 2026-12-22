// ROLE 2: server setup
require('dotenv').config();
const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const expenseRoutes = require('./routes/expenses');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // JSON parsing
app.use(logger);
app.use(express.static(path.join(__dirname, 'public'))); // static page at /

app.get('/api', (req, res) => res.send('Expense Tracker API is running'));
app.use('/expenses', expenseRoutes);

// ROLE 8: 404 handler and global error handler
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
