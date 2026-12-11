# Jeux entre amis

Un seul serveur Node.js qui sert plusieurs jeux. En production : https://isaia-mp.nc

- `/` : page d'accueil avec la liste des jeux
- `/insider/` : Insider (multijoueur, chacun sur son téléphone, Socket.io)
- `/undercover/` : Undercover (un seul téléphone qui tourne)

## Structure

```
server.js            serveur principal (Express + Socket.io)
public/              page d'accueil (choix du jeu)
apps/index.js        liste des jeux
apps/<jeu>/index.js  module du jeu : id, name, description, publicDir, register({ router, io })
apps/<jeu>/public/   fichiers du jeu (chemins relatifs uniquement)
```

## Ajouter un jeu

1. Créer `apps/<id>/index.js` sur le modèle de `apps/undercover/index.js`.
2. Mettre ses fichiers dans `apps/<id>/public/`, avec des chemins **relatifs** (`style.css`, `api/...`).
   Pour Socket.io : `io('/<id>')` côté client, et utiliser `io` reçu dans `register` côté serveur.
3. Ajouter `require('./<id>')` dans `apps/index.js`.

## Lancer en local

```
npm install
npm start          # http://localhost:3000
```

## Déploiement

Chaque push sur `main` construit l'image `ghcr.io/isaia91/games`, puis la déploie sur le VPS
(`~/games`) avec Caddy en HTTPS devant. Secrets GitHub requis : `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`.
