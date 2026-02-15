const express = require('express');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const db = require('../config/db');
const userModel = require('../models/userModel');

const router = express.Router();

async function logAction(adminUser, action, payload) {
  await db.query(
    'INSERT INTO admin_logs (admin_user, action, payload) VALUES ($1, $2, $3)',
    [adminUser, action, payload]
  );
}

router.use(requireAuth, requireAdmin);

router.post('/items', async (req, res) => {
  const { itemName, rarity } = req.body;
  const { rows } = await db.query(
    'INSERT INTO items (name, rarity) VALUES ($1, $2) RETURNING *',
    [itemName, rarity || 'common']
  );
  await logAction(req.user.username, 'CREATE_ITEM', req.body);
  return res.status(201).json(rows[0]);
});

router.post('/grant-item/:userId', async (req, res) => {
  const { itemId, amount = 1 } = req.body;
  await db.query(
    `INSERT INTO inventory (user_id, item_id, amount)
     VALUES ($1, $2, $3)
     ON CONFLICT (user_id, item_id)
     DO UPDATE SET amount = inventory.amount + EXCLUDED.amount`,
    [req.params.userId, itemId, amount]
  );
  await logAction(req.user.username, 'GRANT_ITEM', { userId: req.params.userId, itemId, amount });
  return res.status(201).json({ ok: true });
});

router.post('/ban/:userId', async (req, res) => {
  const user = await userModel.setBanStatus(req.params.userId, true);
  await logAction(req.user.username, 'BAN_PLAYER', { userId: req.params.userId });
  return res.json(user);
});

router.post('/unban/:userId', async (req, res) => {
  const user = await userModel.setBanStatus(req.params.userId, false);
  await logAction(req.user.username, 'UNBAN_PLAYER', { userId: req.params.userId });
  return res.json(user);
});

router.post('/teleport/:userId', async (req, res) => {
  const { x_pos, y_pos, zone } = req.body;
  const user = await userModel.updateStats(req.params.userId, { x_pos, y_pos, zone });
  await logAction(req.user.username, 'TELEPORT_PLAYER', { userId: req.params.userId, x_pos, y_pos, zone });
  return res.json(user);
});

router.patch('/status/:userId', async (req, res) => {
  const allowed = ['hp', 'mp', 'level', 'experience'];
  const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const user = await userModel.updateStats(req.params.userId, updates);
  await logAction(req.user.username, 'EDIT_STATUS', { userId: req.params.userId, updates });
  return res.json(user);
});

router.post('/reset-player/:userId', async (req, res) => {
  const user = await userModel.updateStats(req.params.userId, {
    hp: 100,
    mp: 50,
    level: 1,
    experience: 0,
    zone: 'cidade_inicial',
    x_pos: 0,
    y_pos: 0
  });
  await logAction(req.user.username, 'RESET_PLAYER', { userId: req.params.userId });
  return res.json(user);
});

router.post('/spawn-npc', async (req, res) => {
  const { name, zone, hp = 100, attack = 10 } = req.body;
  const { rows } = await db.query(
    'INSERT INTO npcs (name, zone, hp, attack) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, zone, hp, attack]
  );
  await logAction(req.user.username, 'SPAWN_NPC', rows[0]);
  return res.status(201).json(rows[0]);
});

router.delete('/npc/:npcId', async (req, res) => {
  await db.query('DELETE FROM npcs WHERE id = $1', [req.params.npcId]);
  await logAction(req.user.username, 'REMOVE_NPC', { npcId: req.params.npcId });
  return res.json({ ok: true });
});

router.get('/players/search', async (req, res) => {
  const { username = '' } = req.query;
  const { rows } = await db.query(
    `SELECT id, username, class_name, level, hp, mp, banned
     FROM users
     WHERE username ILIKE $1
     ORDER BY username ASC
     LIMIT 50`,
    [`%${username}%`]
  );
  return res.json(rows);
});

router.post('/announce', async (req, res) => {
  const message = String(req.body.message || '').trim();
  if (!message) {
    return res.status(400).json({ error: 'Mensagem obrigatória.' });
  }
  await logAction(req.user.username, 'GLOBAL_ANNOUNCEMENT', { message });
  return res.json({ ok: true, message });
});

router.get('/logs', async (_req, res) => {
  const { rows } = await db.query('SELECT * FROM admin_logs ORDER BY created_at DESC LIMIT 200');
  return res.json(rows);
});

module.exports = router;
