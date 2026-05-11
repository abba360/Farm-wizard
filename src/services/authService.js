const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { findByUsername, findByEmail, createUser } = require('../models/userModel');

const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';
const SALT_ROUNDS = 10;

async function registerUser(username, email, password) {
  const existingByUsername = await findByUsername(username);
  if (existingByUsername) {
    throw new Error('Username already exists');
  }

  const existingByEmail = await findByEmail(email);
  if (existingByEmail) {
    throw new Error('Email already registered');
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const result = await createUser(username, email, passwordHash);

  return { id: result.lastID, username, email };
}

async function authenticateUser(username, password) {
  const user = await findByUsername(username);
  if (!user) {
    throw new Error('Invalid credentials');
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw new Error('Invalid credentials');
  }

  const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, {
    expiresIn: '12h',
  });

  return { token, user: { id: user.id, username: user.username, email: user.email } };
}

module.exports = {
  registerUser,
  authenticateUser,
};
