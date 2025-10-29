const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Notification = sequelize.define('Notification', {
  message: DataTypes.TEXT,
  is_read: { type: DataTypes.BOOLEAN, defaultValue: false }
});

User.hasMany(Notification);
Notification.belongsTo(User);

module.exports = Notification;
