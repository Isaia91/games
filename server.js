const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');
const games = require('./apps');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/api/games', (req, res) => {
  res.json(games.map(({ id, name, description }) => ({ id, name, description })));
});

for (const game of games) {
  const base = `/${game.id}`;

  // /insider -> /insider/ pour que les chemins relatifs du jeu fonctionnent
  app.use((req, res, next) => {
    if (req.path !== base) return next();
    const query = req.originalUrl.slice(req.path.length);
    res.redirect(301, `${base}/${query}`);
  });

  const router = express.Router();
  game.register({ router, io: io.of(base) });
  app.use(base, router);
  app.use(base, express.static(game.publicDir));
}

app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Games server running on http://0.0.0.0:${PORT}`);
  games.forEach((g) => console.log(`  - ${g.name}: /${g.id}/`));
});
