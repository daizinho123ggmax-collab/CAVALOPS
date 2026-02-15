# CAVALOPS MMORPG Base

Base de MMORPG com arquitetura cliente-servidor para funcionar em LAN e em servidor dedicado online.

## Stack
- Backend: Node.js + Express + Socket.IO
- Banco: PostgreSQL
- Cliente: Unity (scripts C# base)

## Estrutura de pastas
```text
backend/
  public/admin/           # Interface web separada para admin
  sql/schema.sql          # Estrutura do banco
  src/
    config/               # Conexão DB
    middleware/           # Auth e permissões
    models/               # Camada de dados
    routes/               # API REST
    services/             # Regras de negócio
    game/realtimeServer.js# Multiplayer e combate real-time
    server.js             # Entrada principal
client-unity/
  Assets/Scripts/
    Network/              # Cliente de rede (REST + Socket)
    Player/               # Classes e progressão
    Combat/               # Combate e IA básica
    UI/                   # Inventário, quests, chat
    Admin/                # Painel admin in-game (opcional)
```

## Rodando backend
1. `cd backend`
2. `cp .env.example .env`
3. Configure `DATABASE_URL` no `.env`
4. Rode `psql "$DATABASE_URL" -f sql/schema.sql`
5. `npm install`
6. `npm start`

## Modo LAN e online dedicado
- LAN: mantenha `HOST=0.0.0.0` e clientes conectando no IP local do host.
- Dedicado online: publique porta (`PORT`) e use domínio/IP público.

## Admin
- Apenas usuário `hero` acessa rotas `/api/admin/*`.
- Painel: `http://<host>:<port>/admin/`

## Funcionalidades extras implementadas
- Player: inventário com uso de item, comércio entre jogadores, criação/entrada em guilda e toggle de PvP.
- Admin (`hero`): grant item, desbanimento, reset de jogador, remoção de NPC, busca de jogadores e anúncio global.
- Referência de endpoints: `docs/api-reference.md`.
- Guia de publicação online: `docs/deploy-online.md`.

