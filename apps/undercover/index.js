const path = require('path');
const { WORD_PAIRS } = require('./pairs');

module.exports = {
  id: 'undercover',
  name: 'Undercover',
  description: 'Démasquez l’imposteur qui n’a pas le même mot. Un seul téléphone qui tourne.',
  publicDir: path.join(__dirname, 'public'),
  register,
};

function register({ router }) {
  router.get('/api/pairs', (req, res) => {
    res.json(WORD_PAIRS);
  });
}
