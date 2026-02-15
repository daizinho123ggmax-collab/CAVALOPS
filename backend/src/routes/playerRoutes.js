const express = require('express');
const { requireAuth } = require('../middleware/authMiddleware');
const userModel = require('../models/userModel');
const questService = require('../services/questService');
const playerService = require('../services/playerService');

const router = express.Router();

router.get('/me', requireAuth, async (req, res) => {
  const player = await userModel.findPublicById(req.user.userId);
  return res.json(player);
});

router.post('/quests/:questId/complete', requireAuth, async (req, res) => {
  try {
    const reward = await questService.completeQuest(req.user.userId, req.params.questId);
    return res.json(reward);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.get('/inventory', requireAuth, async (req, res) => {
  const inventory = await playerService.getInventory(req.user.userId);
  return res.json(inventory);
});

router.post('/inventory/use', requireAuth, async (req, res) => {
  try {
    const result = await playerService.useInventoryItem(req.user.userId, req.body.itemId);
    return res.json(result);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.post('/trade/offer', requireAuth, async (req, res) => {
  try {
    const trade = await playerService.createTradeOffer(
      req.user.userId,
      Number(req.body.toUserId),
      Number(req.body.itemId),
      Number(req.body.amount)
    );
    return res.status(201).json(trade);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.post('/trade/:tradeId/respond', requireAuth, async (req, res) => {
  try {
    const response = await playerService.respondTrade(req.user.userId, Number(req.params.tradeId), Boolean(req.body.accept));
    return res.json(response);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.post('/guild/create', requireAuth, async (req, res) => {
  try {
    const guild = await playerService.createGuild(req.user.userId, req.body.name);
    return res.status(201).json(guild);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.post('/guild/join/:guildId', requireAuth, async (req, res) => {
  try {
    const player = await playerService.joinGuild(req.user.userId, Number(req.params.guildId));
    return res.json(player);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.post('/pvp/toggle', requireAuth, async (req, res) => {
  const player = await playerService.togglePvp(req.user.userId, Boolean(req.body.enabled));
  return res.json(player);
});

module.exports = router;
