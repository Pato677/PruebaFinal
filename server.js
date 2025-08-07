const express = require('express');
const cors = require('cors');
const app = express();
const port = 8000;

const sequelize = require('./server/config/sequelize.config.js');
const seed = require('./server/data/seed.js');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const canchaRoutes = require('./server/routes/cancha.routes');
const reservaRoutes = require('./server/routes/reserva.routes');

canchaRoutes(app);
reservaRoutes(app);

sequelize.sync({ force: true }).then(async () => {
  console.log('Base de datos sincronizada');
  await seed();
  app.listen(port, () => {
    console.log('Server corriendo en el puerto:', port);
  });
}).catch((error) => {
  console.error('Error al sincronizar la base de datos', error);
});
