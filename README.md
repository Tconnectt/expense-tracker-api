# Expense Tracker API

Group 3, BeTechified Capstone Backend Development. An Express.js REST API to add, list, update and delete expenses. Data is stored in memory, so it resets when the server restarts.

## Run it

```bash
npm install
cp .env.example .env   # sets PORT=3000
npm start
```

Open http://localhost:3000 or import `expense-tracker.postman_collection.json` into Postman.

## Expense shape

```json
{ "id": 1, "title": "Lunch", "amount": 3500, "date": "2026-12-01", "category": "Food" }
```

## Endpoints

| Method | Route | Description | Success |
| --- | --- | --- | --- |
| POST | /expenses | Add an expense | 201 |
| GET | /expenses | List all (filters `?category=`, `?date=`) | 200 |
| GET | /expenses/:id | Get one | 200, 404 if missing |
| PUT | /expenses/:id | Update one (send any fields) | 200, 404 if missing |
| DELETE | /expenses/:id | Delete one | 200, 404 if missing |
| GET | /expenses/summary | Count, total, total per category | 200 |

Invalid data returns 400 with a list of problems.

## Project structure

```
server.js              server setup (role 2)
data/expenses.js       in-memory store (role 3)
routes/expenses.js     CRUD and summary routes (roles 4 to 7)
middleware/validate.js validation (role 8)
middleware/logger.js   request logger
public/index.html      static page
```

## Team

Add each member's name and role here.
