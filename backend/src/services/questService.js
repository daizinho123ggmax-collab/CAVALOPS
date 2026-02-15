const db = require('../config/db');

async function completeQuest(userId, questId) {
  const { rows: questRows } = await db.query('SELECT * FROM quests WHERE id = $1', [questId]);
  const quest = questRows[0];
  if (!quest) throw new Error('Quest não encontrada.');

  await db.query(
    `INSERT INTO user_quests (user_id, quest_id, completed_at)
     VALUES ($1, $2, NOW())
     ON CONFLICT (user_id, quest_id) DO UPDATE SET completed_at = NOW()`,
    [userId, questId]
  );

  const { rows } = await db.query(
    `UPDATE users
     SET experience = experience + $2,
         level = CASE WHEN experience + $2 >= level * 100 THEN level + 1 ELSE level END,
         updated_at = NOW()
     WHERE id = $1
     RETURNING id, username, level, experience`,
    [userId, quest.reward_xp]
  );

  return {
    message: 'Quest concluída.',
    rewardXp: quest.reward_xp,
    player: rows[0]
  };
}

module.exports = { completeQuest };
