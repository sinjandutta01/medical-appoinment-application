const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const DoctorProfile = require('./DoctorProfile');

const AvailabilitySlot = sequelize.define('availability_slots', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  doctor_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  day_of_week: {
    type: DataTypes.STRING,
    allowNull: false
  },
  start_time: {
    type: DataTypes.TIME,
    allowNull: false
  },
  end_time: {
    type: DataTypes.TIME,
    allowNull: false
  }
}, {
  tableName: 'availability_slots',
  timestamps: false
});

// Associations
DoctorProfile.hasMany(AvailabilitySlot, { foreignKey: 'doctor_id', as: 'AvailabilitySlots', onDelete: 'CASCADE' });
AvailabilitySlot.belongsTo(DoctorProfile, { foreignKey: 'doctor_id', as: 'Doctor' });

module.exports = AvailabilitySlot;
