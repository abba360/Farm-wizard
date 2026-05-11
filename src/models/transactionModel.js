const { allAsync, runAsync } = require('../config/db');

async function createTransaction(userId, amount, type, description) {
  return runAsync(
    'INSERT INTO transactions (user_id, amount, type, description) VALUES (?, ?, ?, ?);',
    [userId, amount, type, description]
  );
}

async function findByUser(userId) {
  return allAsync('SELECT id, amount, type, description, created_at FROM transactions WHERE user_id = ? ORDER BY created_at DESC;', [userId]);
}

module.exports = {
  createTransaction,
  findByUser,
};
