const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize.config');

const Cancha = sequelize.define('Cancha', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'canchas',
  timestamps: false
});

module.exports = Cancha;
