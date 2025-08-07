const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize.config');
const Cancha = require('./cancha.model');

const Reserva = sequelize.define('Reserva', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nombreUsuario: {
    type: DataTypes.STRING,
    allowNull: false
  },
  fecha: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  horaInicio: {
    type: DataTypes.TIME,
    allowNull: false
  },
  horaFin: {
    type: DataTypes.TIME,
    allowNull: false
  }
}, {
  tableName: 'reservas',
  timestamps: false
});

Reserva.belongsTo(Cancha, { foreignKey: 'canchaId' });
Cancha.hasMany(Reserva, { foreignKey: 'canchaId' });

module.exports = Reserva;
