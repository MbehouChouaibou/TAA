# General Express Web

Frontend Next.js 16 de General Express avec:
- authentification via BFF interne
- workspaces `administrateur` et `client`
- appels backend vers Railway
- configuration de deploiement Vercel et conteneur Docker

## Prerequisites

- Node.js 20.9+  
- npm 10+  

## Local Development

1. Copiez [.env.example](c:/Users/EVERMATE/Nkoabang/dbdigital-web/.env.example) vers `.env`
2. Renseignez les variables si besoin
3. Lancez:

```bash
npm ci
npm run dev
```

Application locale: `http://localhost:3000`

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

Ou en une seule commande:

```bash
npm run check
```

## Environment Variables

Les variables attendues sont documentees dans [.env.example](c:/Users/EVERMATE/Nkoabang/dbdigital-web/.env.example).

Les plus importantes:
- `BACKEND_URL`
- `NEXT_PUBLIC_APP_URL`
- `APP_URL`
- `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY`
- `DEPLOYMENT_VERSION`

Pour un environnement multi-instance, gardez une valeur stable pour `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY`.

## Deploy On Vercel

Le projet est pret pour un deploiement source classique sur Vercel:

1. Importez le repository dans Vercel
2. Gardez `npm ci` comme install command
3. Gardez `npm run build` comme build command
4. Configurez les variables d'environnement de [.env.example](c:/Users/EVERMATE/Nkoabang/dbdigital-web/.env.example)
5. Definissez `NEXT_PUBLIC_APP_URL` avec votre domaine Vercel

Le fichier [vercel.json](c:/Users/EVERMATE/Nkoabang/dbdigital-web/vercel.json) fournit une configuration minimale explicite.

## Docker Deployment

Le projet utilise `output: "standalone"` et fournit un [Dockerfile](c:/Users/EVERMATE/Nkoabang/dbdigital-web/Dockerfile) de production.

Build:

```bash
npm run docker:build
```

Run:

```bash
npm run docker:run
```

Ou directement:

```bash
docker build -t general-express-web .
docker run --rm -p 3000:3000 --env-file .env general-express-web
```

Avec Docker Compose:

```bash
npm run docker:up
```

Arret:

```bash
npm run docker:down
```

Le fichier de composition est [compose.yaml](c:/Users/EVERMATE/Nkoabang/dbdigital-web/compose.yaml).

## Health Check

Health endpoint:

```text
GET /actions/health
```

## Production Notes

- `next.config.ts` active `standalone`, des headers de securite, et un `deploymentId`
- la route logout a ete normalisee en minuscule pour eviter les problemes Linux
- les polices ne dependent plus d'un telechargement Google Fonts pendant le build
- `tsconfig.json` a ete corrige pour permettre `npm run typecheck`
