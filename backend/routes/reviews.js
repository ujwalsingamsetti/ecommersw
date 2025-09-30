const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/reviews
// @desc    Get reviews
// @access  Public
router.get('/', async (req, res) => {
  try {
    res.json({ message: 'Reviews endpoint ready' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;