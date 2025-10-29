const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const DoctorProfile = require('./DoctorProfile');

const Appointment = sequelize.define('appointments', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  patient_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  doctor_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  appointment_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  appointment_time: {
    type: DataTypes.TIME,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'pending'
  },
  notes: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'appointments',
  timestamps: false
});

// Associations
User.hasMany(Appointment, { foreignKey: 'patient_id', as: 'Appointments' });
Appointment.belongsTo(User, { foreignKey: 'patient_id', as: 'Patient' });

DoctorProfile.hasMany(Appointment, { foreignKey: 'doctor_id', as: 'Appointments' });
Appointment.belongsTo(DoctorProfile, { foreignKey: 'doctor_id', as: 'Doctor' });

module.exports = Appointment;
