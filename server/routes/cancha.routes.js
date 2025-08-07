const canchaController = require('../controllers/cancha.controller');

module.exports = (app) => {
  app.get('/api/canchas', canchaController.getAll);
};
