const express = require('express');
const router = express.Router();
const { analyzeEntry } = require('../Controllers/analyzeController.js');

router.post('/analyze', analyzeEntry);

module.exports = router;

GROQ_API_KEY=process.env.GROQ_API_KEY;
PORT=5000