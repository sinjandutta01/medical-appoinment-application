// models/Role.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Role = sequelize.define('roles', {
  name: { type: DataTypes.STRING, unique: true, allowNull: false }
}, {
  tableName: 'roles',
  timestamps: false   // 👈 disables createdAt and updatedAt
});

module.exports = Role;
