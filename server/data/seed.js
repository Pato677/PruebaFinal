const Cancha = require('../models/cancha.model');

const seed = async () => {
  const canchas = [
    { nombre: 'canchaPoli 1' },
    { nombre: 'canchaPoli 2' },
    { nombre: 'canchaPoli 3' },
    { nombre: 'canchaPoli 4' }
  ];
  for (const cancha of canchas) {
    await Cancha.findOrCreate({ where: { nombre: cancha.nombre } });
  }
};

module.exports = seed;
