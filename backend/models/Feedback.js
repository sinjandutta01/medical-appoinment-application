const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Appointment = require('./Appointment');

const Feedback = sequelize.define('Feedback', {
  rating: DataTypes.INTEGER,
  comment: DataTypes.TEXT
});

Appointment.hasOne(Feedback, { onDelete: 'CASCADE' });
Feedback.belongsTo(Appointment);

module.exports = Feedback;
