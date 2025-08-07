const reservaController = require('../controllers/reserva.controller');

module.exports = (app) => {
  app.get('/api/reservas', reservaController.getAll);
  app.post('/api/reservas', reservaController.create);
};
