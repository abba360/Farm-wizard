const { registerUser, authenticateUser } = require('../services/authService');

async function register(req, res, next) {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'username, email, and password are required' });
    }

    const user = await registerUser(username, email, password);
    res.status(201).json({ user });
  } catch (err) {
    if (err.message.includes('exists') || err.message.includes('registered')) {
      return res.status(409).json({ error: err.message });
    }
    next(err);
  }
}

async function login(req, res) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'username and password are required' });
    }

    const result = await authenticateUser(username, password);
    res.json(result);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
}

module.exports = {
  register,
  login,
};
