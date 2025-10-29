const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Specialty = sequelize.define('Specialty', {
  name: { type: DataTypes.STRING, unique: true, allowNull: false }
}, {
  tableName: 'specialties',   // 👈 match your DB table name
  timestamps: false
});

module.exports = Specialty;
