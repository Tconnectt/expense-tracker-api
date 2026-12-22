const express = require('express');
const store = require('../data/expenses');
const validate = require('../middleware/validate');
const router = express.Router();

// ROLE 7: summary (declared before /:id so "summary" is not read as an id)
router.get('/summary', (req, res) => {
  const all = store.getAll();
  const byCategory = {};
  let total = 0;
  for (const e of all) {
    total += e.amount;
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
  }
  res.json({ count: all.length, total, byCategory });
});

// ROLE 5: read all (filters: ?category= and ?date=)
router.get('/', (req, res) => {
  let list = store.getAll();
  const { category, date } = req.query;
  if (category) list = list.filter((e) => e.category.toLowerCase() === category.toLowerCase());
  if (date) list = list.filter((e) => e.date === date);
  res.json(list);
});

// ROLE 5: read one
router.get('/:id', (req, res) => {
  const expense = store.getById(Number(req.params.id));
  if (!expense) return res.status(404).json({ error: 'Expense not found' });
  res.json(expense);
});

// ROLE 4: create
router.post('/', validate(false), (req, res) => {
  const { title, amount, date, category } = req.body;
  res.status(201).json(store.add({ title: title.trim(), amount, date, category: category.trim() }));
});

// ROLE 6: update
router.put('/:id', validate(true), (req, res) => {
  const fields = {};
  for (const key of ['title', 'amount', 'date', 'category']) {
    if (req.body[key] !== undefined) fields[key] = req.body[key];
  }
  const expense = store.update(Number(req.params.id), fields);
  if (!expense) return res.status(404).json({ error: 'Expense not found' });
  res.json(expense);
});

// ROLE 7: delete
router.delete('/:id', (req, res) => {
  if (!store.remove(Number(req.params.id))) return res.status(404).json({ error: 'Expense not found' });
  res.json({ message: 'Expense deleted' });
});

module.exports = router;
