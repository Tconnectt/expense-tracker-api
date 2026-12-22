// ROLE 3: in-memory data store (resets when the server restarts)
let expenses = [
  { id: 1, title: 'Lunch', amount: 3500, date: '2026-12-01', category: 'Food' },
  { id: 2, title: 'Bus fare', amount: 800, date: '2026-12-02', category: 'Transport' },
  { id: 3, title: 'Data bundle', amount: 5000, date: '2026-12-03', category: 'Utilities' }
];
let nextId = 4;

const getAll = () => expenses;
const getById = (id) => expenses.find((e) => e.id === id);
const add = ({ title, amount, date, category }) => {
  const expense = { id: nextId++, title, amount, date, category };
  expenses.push(expense);
  return expense;
};
const update = (id, fields) => {
  const expense = getById(id);
  if (!expense) return null;
  Object.assign(expense, fields);
  return expense;
};
const remove = (id) => {
  const index = expenses.findIndex((e) => e.id === id);
  if (index === -1) return false;
  expenses.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, add, update, remove };
