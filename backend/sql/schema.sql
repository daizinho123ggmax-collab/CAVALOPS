CREATE TABLE IF NOT EXISTS guilds (
  id SERIAL PRIMARY KEY,
  name VARCHAR(40) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(24) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  class_name VARCHAR(20) NOT NULL CHECK (class_name IN ('Guerreiro', 'Mago', 'Arqueiro')),
  role VARCHAR(12) NOT NULL DEFAULT 'player',
  level INT NOT NULL DEFAULT 1,
  experience INT NOT NULL DEFAULT 0,
  hp INT NOT NULL DEFAULT 100,
  mp INT NOT NULL DEFAULT 50,
  zone VARCHAR(50) NOT NULL DEFAULT 'cidade_inicial',
  x_pos INT NOT NULL DEFAULT 0,
  y_pos INT NOT NULL DEFAULT 0,
  guild_id INT REFERENCES guilds(id),
  banned BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  rarity VARCHAR(20) NOT NULL DEFAULT 'common',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS inventory (
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  item_id INT REFERENCES items(id) ON DELETE CASCADE,
  amount INT NOT NULL DEFAULT 1,
  PRIMARY KEY (user_id, item_id)
);

CREATE TABLE IF NOT EXISTS npcs (
  id SERIAL PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  zone VARCHAR(50) NOT NULL,
  hp INT NOT NULL,
  attack INT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quests (
  id SERIAL PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  reward_xp INT NOT NULL DEFAULT 25
);

CREATE TABLE IF NOT EXISTS user_quests (
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  quest_id INT REFERENCES quests(id) ON DELETE CASCADE,
  completed_at TIMESTAMP,
  PRIMARY KEY (user_id, quest_id)
);

CREATE TABLE IF NOT EXISTS trades (
  id SERIAL PRIMARY KEY,
  from_user INT REFERENCES users(id),
  to_user INT REFERENCES users(id),
  item_id INT REFERENCES items(id),
  amount INT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_logs (
  id SERIAL PRIMARY KEY,
  admin_user VARCHAR(24) NOT NULL,
  action VARCHAR(40) NOT NULL,
  payload JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO quests (name, description, reward_xp)
VALUES ('Primeiro Sangue', 'Derrote 3 Goblins', 50)
ON CONFLICT DO NOTHING;
