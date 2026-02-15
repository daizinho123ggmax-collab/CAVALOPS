# Design base do MMORPG

## Mapa (mundo aberto)
- `cidade_inicial`: cidade segura (sem PvP).
- `campos_do_norte`: exploração/quests.
- `arena_pvp`: zona PvP liberada.
- `dungeon_sombria`: dungeon com NPCs agressivos e loot raro.

## Fluxo de autenticação
1. Cliente chama `POST /api/auth/register`.
2. Cliente chama `POST /api/auth/login`.
3. Backend retorna JWT.
4. Cliente usa `Authorization: Bearer <token>` em rotas protegidas.
5. Para painel admin, backend exige `username === "hero"`.

## Multiplayer
- REST para conta/progressão/inventário/quests.
- Socket.IO para combate real-time, chat global, presença e guildas.
- Funciona LAN (IP local) e dedicado (IP público).
