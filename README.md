# OPINEAQUI

Interface pronta para publicação imediata (100% estática), sem etapa de build.

## ✅ O que esta versão entrega

- Publicação de relatos anônimos com nota 0–10
- Filtro básico de privacidade (bloqueia termos comuns de dados pessoais)
- Feed com filtro por categoria
- Ranking por média das categorias
- Persistência local no navegador via `localStorage`

## 🚀 Publicar agora (rápido)

Como a aplicação é estática, basta subir o `index.html`.

### Opção 1 — Netlify Drop
1. Acesse https://app.netlify.com/drop
2. Arraste o arquivo `index.html`
3. Pronto: ganha uma URL pública

### Opção 2 — Vercel
1. Suba este repositório no GitHub
2. Importe no Vercel
3. Framework preset: **Other**
4. Output directory: `.`

### Opção 3 — GitHub Pages
1. Envie o repositório para GitHub
2. Settings → Pages
3. Source: branch principal, pasta root (`/`)

## Rodar localmente

Use qualquer servidor HTTP simples:

```bash
python3 -m http.server 4173
```

Acesse:

- http://localhost:4173

