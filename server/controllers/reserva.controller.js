const Reserva = require('../models/reserva.model');
const Cancha = require('../models/cancha.model');
const { Op } = require('sequelize');

// Listar todas las reservas
exports.getAll = async (req, res) => {
  try {
    const reservas = await Reserva.findAll({ include: Cancha });
    res.json(reservas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener reservas' });
  }
};

// Crear una reserva
exports.create = async (req, res) => {
  try {
    const { canchaId, nombreUsuario, fecha, horaInicio, horaFin } = req.body;
    // Validar que no se cruce con otra reserva...
    const existe = await Reserva.findOne({
      where: {
        canchaId,
        fecha,
        [Op.or]: [
          {
            horaInicio: {
              [Op.between]: [horaInicio, horaFin]
            }
          },
          {
            horaFin: {
              [Op.between]: [horaInicio, horaFin]
            }
          },
          {
            [Op.and]: [
              { horaInicio: { [Op.lte]: horaInicio } },
              { horaFin: { [Op.gte]: horaFin } }
            ]
          }
        ]
      }
    });
    if (existe) {
      return res.status(400).json({ error: 'Ya existe una reserva en ese horario' });
    }
    const reserva = await Reserva.create({ canchaId, nombreUsuario, fecha, horaInicio, horaFin });
    res.status(201).json(reserva);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear reserva' });
  }
};
