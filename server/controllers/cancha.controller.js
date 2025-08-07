const Cancha = require('../models/cancha.model');

// Listar todas las canchas
exports.getAll = async (req, res) => {
  try {
    const canchas = await Cancha.findAll();
    res.json(canchas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener canchas' });
  }
};
