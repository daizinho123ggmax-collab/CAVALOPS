require('dotenv').config();

const http = require('http');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const playerRoutes = require('./routes/playerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { attachRealtimeServer } = require('./game/realtimeServer');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.static('public'));

app.use((req, res, next) => {
  req.receivedAt = Date.now();
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/player', playerRoutes);
app.use('/api/admin', adminRoutes);

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Erro interno.' });
});

const server = http.createServer(app);
attachRealtimeServer(server);

const port = Number(process.env.PORT || 4000);
const host = process.env.HOST || '0.0.0.0'; // LAN + dedicado

server.listen(port, host, () => {
  console.log(`MMORPG server running on ${host}:${port}`);
});
