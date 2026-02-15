const express = require('express');
const authService = require('../services/authService');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const user = await authService.register(req.body);
    return res.status(201).json(user);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const payload = await authService.login(req.body);
    return res.json(payload);
  } catch (error) {
    return res.status(401).json({ error: error.message });
  }
});

module.exports = router;
