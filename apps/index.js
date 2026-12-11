// Liste des jeux disponibles. Pour ajouter un jeu :
// 1. créer un dossier apps/<id>/ avec un index.js (id, name, description, publicDir, register)
// 2. l'ajouter ici
module.exports = [
  require('./insider'),
  require('./undercover'),
];
