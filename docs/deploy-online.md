# Publicação online (Deploy) - CAVALOPS MMORPG

## 1) Preparar backend
```bash
cd backend
cp .env.example .env
```

Defina no `.env`:
- `NODE_ENV=production`
- `HOST=0.0.0.0`
- `PORT=4000` (ou porta do provedor)
- `DATABASE_URL=<postgres de produção>`
- `JWT_SECRET=<segredo forte e único>`

## 2) Criar banco
```bash
psql "$DATABASE_URL" -f sql/schema.sql
```

## 3) Instalar e iniciar
```bash
npm install
npm start
```

## 4) Expor na internet
- Configure domínio/subdomínio para seu servidor.
- Configure proxy reverso (Nginx/Caddy) com HTTPS.
- Libere a porta do app no firewall/security group.

## 5) Cliente Unity
- Aponte o cliente para o host público em `WorldConnectionSettings`.
- Gere build para plataforma alvo (Windows/WebGL/etc).

## 6) Verificações finais
- `GET /health` responde `{ "ok": true }`.
- Login funciona.
- Socket multiplayer conecta.
- Painel admin funciona com usuário `hero`.
