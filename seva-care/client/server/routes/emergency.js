const express = require('express');
const auth = require('../middleware/auth');
const db = require('../config/db');

const router = express.Router();

router.post('/send', auth, (req, res) => {
  try {
    const { location } = req.body;

    if (!location) {
      return res.status(400).json({ message: 'Location is required' });
    }

    db.query(
      'INSERT INTO emergency_logs(patient_id,location,message) VALUES(?,?,?)',
      [req.user.id, location, 'Emergency Alert'],
      (err, result) => {
        if (err) {
          console.error('Emergency error:', err);
          return res.status(500).json({ message: 'Failed to send emergency alert' });
        }

        global.io.emit('emergency', {
          patientId: req.user.id,
          location,
          timestamp: new Date()
        });

        res.json({ success: true, message: 'Emergency Alert Sent Successfully' });
      }
    );
  } catch (error) {
    console.error('Emergency error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;