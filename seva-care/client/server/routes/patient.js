const express = require('express');
const router = express.Router();

// Placeholder route for patient
router.get('/', (req, res) => {
  res.json({ message: 'Patient routes' });
});

module.exports = router;
