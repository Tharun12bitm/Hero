const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { full_name, email, password } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const hashed = await bcrypt.hash(password, 12);

    db.query(
      'INSERT INTO users(full_name,email,password) VALUES(?,?,?)',
      [full_name, email, hashed],
      (err, result) => {
        if (err) {
          console.error('Register error:', err);
          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: 'Email already registered' });
          }
          return res.status(500).json({ message: 'Registration failed' });
        }
        res.json({ success: true, message: 'User registered successfully' });
      }
    );
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    db.query(
      'SELECT * FROM users WHERE email=?',
      [email],
      async (err, results) => {
        if (err) {
          console.error('Login error:', err);
          return res.status(500).json({ message: 'Login failed' });
        }

        if (results.length === 0) {
          return res.status(404).json({ message: 'User not found' });
        }

        const user = results[0];
        const valid = await bcrypt.compare(password, user.password);

        if (!valid) {
          return res.status(401).json({ message: 'Invalid password' });
        }

        const token = jwt.sign(
          { id: user.id, email: user.email },
          process.env.JWT_SECRET,
          { expiresIn: '7d' }
        );

        res.json({ token, user: { id: user.id, email: user.email, full_name: user.full_name } });
      }
    );
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;