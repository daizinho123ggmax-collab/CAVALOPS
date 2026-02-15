# API adicional (Players e Administrador)

## Players (`/api/player`)
- `GET /me` dados públicos do personagem.
- `POST /quests/:questId/complete` concluir quest e receber XP.
- `GET /inventory` listar inventário.
- `POST /inventory/use` usar item do inventário.
- `POST /trade/offer` criar oferta de comércio.
- `POST /trade/:tradeId/respond` aceitar/rejeitar comércio.
- `POST /guild/create` criar guilda.
- `POST /guild/join/:guildId` entrar em guilda.
- `POST /pvp/toggle` alternar zona PvP.

## Admin (`/api/admin`, apenas `hero`)
- `POST /items` criar item.
- `POST /grant-item/:userId` entregar item a jogador.
- `POST /ban/:userId` banir jogador.
- `POST /unban/:userId` desbanir jogador.
- `POST /teleport/:userId` teleportar jogador.
- `PATCH /status/:userId` editar status de jogador.
- `POST /reset-player/:userId` resetar progresso básico.
- `POST /spawn-npc` spawn de NPC.
- `DELETE /npc/:npcId` remover NPC.
- `GET /players/search?username=...` busca de jogadores.
- `POST /announce` anúncio global administrativo.
- `GET /logs` logs de ações administrativas.
