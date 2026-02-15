const db = require('../config/db');

async function getInventory(userId) {
  const { rows } = await db.query(
    `SELECT i.id, i.name, i.rarity, inv.amount
     FROM inventory inv
     JOIN items i ON i.id = inv.item_id
     WHERE inv.user_id = $1
     ORDER BY i.rarity DESC, i.name ASC`,
    [userId]
  );
  return rows;
}

async function useInventoryItem(userId, itemId) {
  const { rows } = await db.query(
    `SELECT inv.user_id, inv.item_id, inv.amount, i.name
     FROM inventory inv
     JOIN items i ON i.id = inv.item_id
     WHERE inv.user_id = $1 AND inv.item_id = $2`,
    [userId, itemId]
  );

  const item = rows[0];
  if (!item || item.amount <= 0) throw new Error('Item não encontrado no inventário.');

  await db.query(
    `UPDATE inventory
     SET amount = amount - 1
     WHERE user_id = $1 AND item_id = $2`,
    [userId, itemId]
  );

  await db.query(
    `DELETE FROM inventory
     WHERE user_id = $1 AND item_id = $2 AND amount <= 0`,
    [userId, itemId]
  );

  const healValue = item.name.toLowerCase().includes('poção') ? 20 : 0;
  if (healValue > 0) {
    await db.query(
      `UPDATE users SET hp = LEAST(hp + $2, 999), updated_at = NOW() WHERE id = $1`,
      [userId, healValue]
    );
  }

  return { usedItem: item.name, healValue };
}

async function createTradeOffer(fromUser, toUser, itemId, amount) {
  if (fromUser === toUser) throw new Error('Não é possível negociar com você mesmo.');
  if (amount <= 0) throw new Error('Quantidade inválida.');

  const { rows: ownRows } = await db.query(
    'SELECT amount FROM inventory WHERE user_id = $1 AND item_id = $2',
    [fromUser, itemId]
  );

  if (!ownRows[0] || ownRows[0].amount < amount) {
    throw new Error('Inventário insuficiente para negociar.');
  }

  const { rows } = await db.query(
    `INSERT INTO trades (from_user, to_user, item_id, amount, status)
     VALUES ($1, $2, $3, $4, 'pending')
     RETURNING *`,
    [fromUser, toUser, itemId, amount]
  );

  return rows[0];
}

async function respondTrade(userId, tradeId, accept) {
  const { rows } = await db.query('SELECT * FROM trades WHERE id = $1', [tradeId]);
  const trade = rows[0];
  if (!trade) throw new Error('Trade não encontrada.');
  if (trade.to_user !== userId) throw new Error('Somente o destinatário pode responder.');
  if (trade.status !== 'pending') throw new Error('Trade já processada.');

  if (!accept) {
    await db.query('UPDATE trades SET status = $2 WHERE id = $1', [tradeId, 'rejected']);
    return { tradeId, status: 'rejected' };
  }

  await db.query('BEGIN');
  try {
    const { rows: invRows } = await db.query(
      'SELECT amount FROM inventory WHERE user_id = $1 AND item_id = $2 FOR UPDATE',
      [trade.from_user, trade.item_id]
    );

    if (!invRows[0] || invRows[0].amount < trade.amount) {
      throw new Error('Item indisponível no inventário do remetente.');
    }

    await db.query(
      'UPDATE inventory SET amount = amount - $3 WHERE user_id = $1 AND item_id = $2',
      [trade.from_user, trade.item_id, trade.amount]
    );

    await db.query(
      'DELETE FROM inventory WHERE user_id = $1 AND item_id = $2 AND amount <= 0',
      [trade.from_user, trade.item_id]
    );

    await db.query(
      `INSERT INTO inventory (user_id, item_id, amount)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, item_id) DO UPDATE SET amount = inventory.amount + EXCLUDED.amount`,
      [trade.to_user, trade.item_id, trade.amount]
    );

    await db.query('UPDATE trades SET status = $2 WHERE id = $1', [tradeId, 'accepted']);
    await db.query('COMMIT');
  } catch (error) {
    await db.query('ROLLBACK');
    throw error;
  }

  return { tradeId, status: 'accepted' };
}

async function createGuild(userId, name) {
  const { rows } = await db.query(
    'INSERT INTO guilds (name) VALUES ($1) RETURNING *',
    [name]
  );
  const guild = rows[0];
  await db.query('UPDATE users SET guild_id = $2 WHERE id = $1', [userId, guild.id]);
  return guild;
}

async function joinGuild(userId, guildId) {
  await db.query('UPDATE users SET guild_id = $2 WHERE id = $1', [userId, guildId]);
  const { rows } = await db.query('SELECT id, username, guild_id FROM users WHERE id = $1', [userId]);
  return rows[0];
}

async function togglePvp(userId, enabled) {
  const zone = enabled ? 'arena_pvp' : 'cidade_inicial';
  const { rows } = await db.query(
    'UPDATE users SET zone = $2, updated_at = NOW() WHERE id = $1 RETURNING id, username, zone',
    [userId, zone]
  );
  return rows[0];
}

module.exports = {
  getInventory,
  useInventoryItem,
  createTradeOffer,
  respondTrade,
  createGuild,
  joinGuild,
  togglePvp
};
