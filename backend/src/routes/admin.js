const express = require('express');
const db = require('../models');
const { authenticate, authorize } = require('../middleware/auth');
const { nameValid, emailValid, passwordValid, addressValid } = require('../validators');

const router = express.Router();

// protect admin routes
router.use(authenticate, authorize('admin'));

// create user (admin can create admin/user/owner)
router.post('/users', async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    if (!nameValid(name)) return res.status(400).json({ message: 'Name rule failed' });
    if (!emailValid(email)) return res.status(400).json({ message: 'Invalid email' });
    if (!passwordValid(password)) return res.status(400).json({ message: 'Password rule failed' });
    if (!addressValid(address)) return res.status(400).json({ message: 'Invalid address' });
    if (!['admin','user','owner'].includes(role)) return res.status(400).json({ message: 'Invalid role' });

    const existing = await db.User.findOne({ where: { email }});
    if (existing) return res.status(400).json({ message: 'Email exists' });

    const user = await db.User.create({ name, email, password, address, role });
    return res.json({ message: 'User created', userId: user.id });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// create store
router.post('/stores', async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    if (!name || name.trim().length === 0) return res.status(400).json({ message: 'Store name required' });
    const store = await db.Store.create({ name, email, address, ownerId: ownerId || null });
    res.json({ message: 'Store created', store });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// admin dashboard totals
router.get('/dashboard', async (req, res) => {
  try {
    const totalUsers = await db.User.count();
    const totalStores = await db.Store.count();
    const totalRatings = await db.Rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// list users with filters/sort/pagination
router.get('/users', async (req, res) => {
  try {
    const { qName, qEmail, qAddress, role, sortBy='name', order='ASC', page=1, limit=20 } = req.query;
    const where = {};
    if (role) where.role = role;
    if (qName) where.name = { [db.Sequelize.Op.like]: `%${qName}%` };
    if (qEmail) where.email = { [db.Sequelize.Op.like]: `%${qEmail}%` };
    if (qAddress) where.address = { [db.Sequelize.Op.like]: `%${qAddress}%` };

    const offset = (page-1)*limit;
    const users = await db.User.findAndCountAll({ where, order: [[sortBy, order]], limit: parseInt(limit), offset: parseInt(offset) });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// list stores with avg rating
router.get('/stores', async (req, res) => {
  try {
    const { qName, qEmail, qAddress, sortBy='name', order='ASC', page=1, limit=20 } = req.query;
    const where = {};
    if (qName) where.name = { [db.Sequelize.Op.like]: `%${qName}%` };
    if (qEmail) where.email = { [db.Sequelize.Op.like]: `%${qEmail}%` };
    if (qAddress) where.address = { [db.Sequelize.Op.like]: `%${qAddress}%` };

    const offset = (page-1)*limit;
    const stores = await db.Store.findAndCountAll({
      where,
      include: [{ model: db.Rating, as: 'ratings', required: false }],
      order: [[sortBy, order]],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    const result = stores.rows.map(store => {
      const avg = store.ratings.length ? (store.ratings.reduce((s,r)=>s+r.rating,0)/store.ratings.length) : null;
      return { id: store.id, name: store.name, email: store.email, address: store.address, avgRating: avg };
    });

    res.json({ count: stores.count, rows: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
