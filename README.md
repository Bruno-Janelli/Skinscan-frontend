# SkinScan PRO — Frontend (GitHub Pages + Gemini)

## Passo a passo de deploy

### 1. Deploy do proxy na Vercel (faça isso primeiro)
Siga as instruções do `skinscan-proxy-gemini` e anote a URL gerada.

### 2. Deploy do frontend no GitHub Pages

1. Crie um repositório no GitHub com estes arquivos
2. Edite `package.json`, troque `<SEU_USUARIO>` e `<NOME_DO_REPO>`:
   ```json
   "homepage": "https://joaosilva.github.io/skinscan-pro"
   ```
3. Crie o arquivo `.env.local`:
   ```
   REACT_APP_PROXY_URL=https://skinscan-proxy.vercel.app/api/claude
   ```
4. Instale e faça o deploy:
   ```bash
   npm install
   npm run deploy
   ```
5. No GitHub: **Settings → Pages → Branch: gh-pages → Save**

## Desenvolvimento local

```bash
cp .env.example .env.local
# edite .env.local com a URL do proxy
npm install
npm start
```
