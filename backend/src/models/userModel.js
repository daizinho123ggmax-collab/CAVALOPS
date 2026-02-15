const db = require('../config/db');

async function createUser({ username, passwordHash, className }) {
  const query = `
    INSERT INTO users (username, password_hash, class_name)
    VALUES ($1, $2, $3)
    RETURNING id, username, class_name, level, experience, hp, mp, role, banned;
  `;
  const values = [username, passwordHash, className];
  const { rows } = await db.query(query, values);
  return rows[0];
}

async function findByUsername(username) {
  const { rows } = await db.query('SELECT * FROM users WHERE username = $1', [username]);
  return rows[0];
}

async function findPublicById(id) {
  const { rows } = await db.query(
    `SELECT id, username, class_name, level, experience, hp, mp, role, guild_id, x_pos, y_pos, zone, banned
       FROM users WHERE id = $1`,
    [id]
  );
  return rows[0];
}

async function updateStats(id, stats) {
  const keys = Object.keys(stats);
  if (!keys.length) return findPublicById(id);
  const setClause = keys.map((key, i) => `${key} = $${i + 2}`).join(', ');
  const values = [id, ...keys.map((k) => stats[k])];
  const { rows } = await db.query(
    `UPDATE users SET ${setClause}, updated_at = NOW() WHERE id = $1 RETURNING id, username, class_name, level, experience, hp, mp, role, banned`,
    values
  );
  return rows[0];
}

async function setBanStatus(id, banned) {
  const { rows } = await db.query(
    `UPDATE users SET banned = $2, updated_at = NOW() WHERE id = $1 RETURNING id, username, banned`,
    [id, banned]
  );
  return rows[0];
}

module.exports = {
  createUser,
  findByUsername,
  findPublicById,
  updateStats,
  setBanStatus
};
