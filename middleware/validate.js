// ROLE 8: validation (400 on failure)
const isValidDate = (value) =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

// partial = true for PUT: only validate the fields that were sent
module.exports = (partial = false) => (req, res, next) => {
  const { title, amount, date, category } = req.body || {};
  const errors = [];

  if (!partial || title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) errors.push('title is required');
  }
  if (!partial || amount !== undefined) {
    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0)
      errors.push('amount must be a number greater than 0');
  }
  if (!partial || date !== undefined) {
    if (!isValidDate(date)) errors.push('date must be a valid date in YYYY-MM-DD format');
  }
  if (!partial || category !== undefined) {
    if (typeof category !== 'string' || !category.trim()) errors.push('category is required');
  }
  if (partial && [title, amount, date, category].every((v) => v === undefined))
    errors.push('send at least one field to update');

  if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors });
  next();
};
