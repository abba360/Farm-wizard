const { getAsync, runAsync } = require('../config/db');

async function findByUsername(username) {
  return getAsync('SELECT id, username, email, password_hash FROM users WHERE username = ?;', [username]);
}

async function findByEmail(email) {
  return getAsync('SELECT id FROM users WHERE email = ?;', [email]);
}

async function createUser(username, email, passwordHash) {
  return runAsync('INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?);', [username, email, passwordHash]);
}

module.exports = {
  findByUsername,
  findByEmail,
  createUser,
};
