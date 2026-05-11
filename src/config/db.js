const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const databaseFile = process.env.DATABASE_FILE || path.join(__dirname, '..', 'data', 'farm.db');
const databaseDir = path.dirname(databaseFile);

if (!fs.existsSync(databaseDir)) {
  fs.mkdirSync(databaseDir, { recursive: true });
}

const db = new sqlite3.Database(databaseFile);

function runAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve(this);
    });
  });
}

function allAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

function getAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

async function initDb() {
  await runAsync(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );`);

  await runAsync(`CREATE TABLE IF NOT EXISTS crop_types (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    growth_minutes INTEGER NOT NULL,
    reward_points INTEGER NOT NULL,
    description TEXT
  );`);

  await runAsync(`CREATE TABLE IF NOT EXISTS crop_instances (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    crop_type_id INTEGER NOT NULL,
    state TEXT NOT NULL,
    planted_at TEXT NOT NULL,
    ready_at TEXT NOT NULL,
    harvested_at TEXT,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(crop_type_id) REFERENCES crop_types(id)
  );`);

  await runAsync(`CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    amount INTEGER NOT NULL,
    type TEXT NOT NULL,
    description TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );`);

  const existing = await getAsync('SELECT COUNT(1) AS count FROM crop_types;');
  if (existing && existing.count === 0) {
    await runAsync(`INSERT INTO crop_types (name, growth_minutes, reward_points, description) VALUES
      ('Wheat', 2, 10, 'Fast-growing grain crop'),
      ('Corn', 4, 20, 'Standard field crop'),
      ('Potato', 6, 30, 'High-value tuber crop');
    `);
  }

  return db;
}

module.exports = {
  db,
  initDb,
  runAsync,
  allAsync,
  getAsync,
};
