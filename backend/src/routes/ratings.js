const express = require('express');
const db = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Submit or update rating (normal users only)
router.post('/', authenticate, authorize('user'), async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    if (!storeId || ![1,2,3,4,5].includes(Number(rating))) return res.status(400).json({ message: 'Invalid rating' });

    const existing = await db.Rating.findOne({ where: { userId: req.user.id, storeId }});
    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: 'Rating updated', rating: existing });
    } else {
      const newR = await db.Rating.create({ userId: req.user.id, storeId, rating });
      return res.json({ message: 'Rating created', rating: newR });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// delete rating
router.delete('/:storeId', authenticate, authorize('user'), async (req, res) => {
  try {
    const storeId = req.params.storeId;
    await db.Rating.destroy({ where: { storeId, userId: req.user.id }});
    res.json({ message: 'Rating removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
