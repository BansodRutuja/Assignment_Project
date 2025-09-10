const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../models');
const { emailValid, passwordValid, nameValid, addressValid } = require('../validators');
require('dotenv').config();

const router = express.Router();

// Register (normal user)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, address } = req.body;
    if (!nameValid(name)) return res.status(400).json({ message: 'Name must be 20-60 chars' });
    if (!emailValid(email)) return res.status(400).json({ message: 'Invalid email' });
    if (!passwordValid(password)) return res.status(400).json({ message: 'Password must be 8-16 chars, include uppercase and special char' });
    if (!addressValid(address)) return res.status(400).json({ message: 'Invalid address' });

    const existing = await db.User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already exists' });

    const user = await db.User.create({ name, email, password, address, role: 'user' });
    return res.json({ message: 'Registered', userId: user.id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Provide email and password' });
    const user = await db.User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const valid = await user.validPassword(password);
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
    return res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role }});
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
