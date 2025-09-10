const express = require('express');
const db = require('../models');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// List/search stores for authenticated users
router.get('/', authenticate, async (req, res) => {
  try {
    const { q, address, sortBy='name', order='ASC', page=1, limit=20 } = req.query;
    const where = {};
    if (q) where.name = { [db.Sequelize.Op.like]: `%${q}%` };
    if (address) where.address = { [db.Sequelize.Op.like]: `%${address}%` };

    const offset = (page-1)*limit;
    const stores = await db.Store.findAndCountAll({
      where,
      include: [{ model: db.Rating, as: 'ratings', required: false }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortBy, order]]
    });

    const rows = await Promise.all(stores.rows.map(async store => {
      const avg = store.ratings.length ? (store.ratings.reduce((s,r)=>s+r.rating,0)/store.ratings.length) : null;
      const userRating = await db.Rating.findOne({ where: { userId: req.user.id, storeId: store.id }});
      return { id: store.id, name: store.name, address: store.address, avgRating: avg, userRating: userRating ? userRating.rating : null };
    }));

    res.json({ count: stores.count, rows });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Owner view: ratings for their stores
router.get('/owner/ratings', authenticate, async (req, res) => {
  try {
    // ensure owner role
    if (req.user.role !== 'owner') return res.status(403).json({ message: 'Forbidden' });
    const ownerStores = await db.Store.findAll({ where: { ownerId: req.user.id }});
    const storeIds = ownerStores.map(s=>s.id);
    if (!storeIds.length) return res.json([]);

    const ratings = await db.Rating.findAll({ where: { storeId: storeIds }, include: [{ model: db.User, as: 'user' }, { model: db.Store, as: 'store' }] });

    const byStore = {};
    ratings.forEach(r => {
      if (!byStore[r.storeId]) byStore[r.storeId] = { store: r.store, ratings: [] };
      byStore[r.storeId].ratings.push({ user: { id: r.user.id, name: r.user.name, email: r.user.email }, rating: r.rating, createdAt: r.createdAt });
    });

    const result = Object.values(byStore).map(s => {
      const avg = s.ratings.reduce((a,b)=>a+b.rating,0)/s.ratings.length;
      return { store: { id: s.store.id, name: s.store.name }, avgRating: avg, ratings: s.ratings };
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
