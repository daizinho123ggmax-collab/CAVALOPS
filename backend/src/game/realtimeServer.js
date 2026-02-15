const { Server } = require('socket.io');

const CLASS_SKILLS = {
  Guerreiro: ['Golpe Pesado', 'Provocar'],
  Mago: ['Bola de Fogo', 'Escudo Arcano'],
  Arqueiro: ['Tiro Preciso', 'Chuva de Flechas']
};

function createNpc(name, zone) {
  return {
    id: `npc-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name,
    zone,
    hp: 120,
    attack: 12,
    dropTable: ['poção', 'ouro', 'fragmento raro']
  };
}

function attachRealtimeServer(httpServer) {
  const io = new Server(httpServer, { cors: { origin: '*' } });
  const players = new Map();
  const npcs = [createNpc('Goblin', 'Floresta'), createNpc('Esqueleto', 'Dungeon')];

  io.on('connection', (socket) => {
    socket.on('join-world', (player) => {
      players.set(socket.id, {
        ...player,
        hp: player.hp || 100,
        mp: player.mp || 50,
        xp: player.xp || 0,
        x: player.x || 0,
        y: player.y || 0,
        classSkills: CLASS_SKILLS[player.className] || [],
        lastActionAt: 0
      });
      io.emit('world-state', { players: [...players.values()], npcs });
    });

    socket.on('chat-global', (message) => {
      io.emit('chat-global', { from: players.get(socket.id)?.username || 'anon', message, ts: Date.now() });
    });

    socket.on('move', ({ x, y, zone }) => {
      const player = players.get(socket.id);
      if (!player) return;

      // Anti-cheat básico: bloqueia teleporte extremo entre frames.
      const maxDelta = 12;
      if (Math.abs(x - player.x) > maxDelta || Math.abs(y - player.y) > maxDelta) {
        socket.emit('anti-cheat-warning', 'Movimento inválido detectado.');
        return;
      }

      player.x = x;
      player.y = y;
      player.zone = zone;
      io.emit('player-moved', player);
    });

    socket.on('attack-npc', ({ npcId, skill }) => {
      const player = players.get(socket.id);
      const npc = npcs.find((n) => n.id === npcId);
      if (!player || !npc) return;

      const now = Date.now();
      if (now - player.lastActionAt < 450) {
        socket.emit('anti-cheat-warning', 'Ataque rápido demais.');
        return;
      }
      player.lastActionAt = now;

      const damage = skill ? 25 : 10;
      npc.hp -= damage;

      if (npc.hp <= 0) {
        const loot = npc.dropTable[Math.floor(Math.random() * npc.dropTable.length)];
        player.xp += 25;
        io.emit('npc-defeated', { npcId, by: player.username, loot, xp: 25 });
      } else {
        player.hp -= npc.attack;
      }

      io.emit('combat-update', { player, npc });
    });

    socket.on('guild-message', ({ guildId, message }) => {
      io.emit(`guild-${guildId}`, { from: players.get(socket.id)?.username, message });
    });

    socket.on('disconnect', () => {
      players.delete(socket.id);
      io.emit('world-state', { players: [...players.values()], npcs });
    });
  });
}

module.exports = { attachRealtimeServer, CLASS_SKILLS };
