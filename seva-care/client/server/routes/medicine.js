const express = require('express');
const router = express.Router();

// Placeholder route for medicine
router.get('/', (req, res) => {
  res.json({ message: 'Medicine routes' });
});

module.exports = router;
