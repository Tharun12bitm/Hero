const express = require('express');
const router = express.Router();

router.post('/suggest', (req, res) => {
  try {
    const { symptom } = req.body;

    if (!symptom) {
      return res.status(400).json({ message: 'Symptom is required' });
    }

    const symptomLower = symptom.toLowerCase();

    if (symptomLower.includes('fever')) {
      return res.json({
        symptom: 'fever',
        eat: ['Soup', 'Fruits', 'Rice', 'Vegetables', 'Warm fluids'],
        avoid: ['Cold drinks', 'Fast food', 'Oily food']
      });
    }

    if (symptomLower.includes('chest pain')) {
      return res.json({
        symptom: 'chest pain',
        eat: ['Vegetables', 'Low salt food', 'Whole grains', 'Fish'],
        avoid: ['Oily food', 'Coffee', 'Spicy food', 'Red meat']
      });
    }

    if (symptomLower.includes('headache')) {
      return res.json({
        symptom: 'headache',
        eat: ['Water-rich fruits', 'Nuts', 'Whole grains', 'Magnesium rich foods'],
        avoid: ['Processed foods', 'Caffeine', 'Alcohol', 'Chocolate']
      });
    }

    res.json({
      symptom: 'general',
      eat: ['Healthy food', 'Vegetables', 'Fruits', 'Proteins'],
      avoid: ['Junk food', 'Processed food', 'Excess sugar']
    });
  } catch (error) {
    console.error('Food suggestion error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;