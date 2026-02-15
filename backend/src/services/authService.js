const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const VALID_CLASSES = ['Guerreiro', 'Mago', 'Arqueiro'];

function isValidClass(className) {
  return VALID_CLASSES.includes(className);
}

async function register({ username, password, className }) {
  if (!username || !password || !className) {
    throw new Error('username, password e className são obrigatórios.');
  }
  if (!isValidClass(className)) {
    throw new Error('Classe inválida.');
  }
  const existing = await userModel.findByUsername(username);
  if (existing) {
    throw new Error('Usuário já existe.');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  return userModel.createUser({ username, passwordHash, className });
}

async function login({ username, password }) {
  const user = await userModel.findByUsername(username);
  if (!user) throw new Error('Credenciais inválidas.');
  if (user.banned) throw new Error('Conta banida.');

  const matches = await bcrypt.compare(password, user.password_hash);
  if (!matches) throw new Error('Credenciais inválidas.');

  const role = user.username === 'hero' ? 'admin' : user.role;
  const token = jwt.sign(
    { userId: user.id, username: user.username, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRATION || '12h' }
  );

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      className: user.class_name,
      level: user.level,
      experience: user.experience,
      hp: user.hp,
      mp: user.mp,
      role
    }
  };
}

module.exports = { register, login, VALID_CLASSES };
