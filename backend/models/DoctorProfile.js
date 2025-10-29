const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DoctorProfile = sequelize.define('doctor_profiles', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true
  },
  bio: {
    type: DataTypes.TEXT
  },
  license_number: {
    type: DataTypes.STRING(50)
  },
  clinic_address: {
    type: DataTypes.TEXT
  },
  specialization_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  consultation_fee: {
    type: DataTypes.DECIMAL(10, 2)
  }
}, {
  tableName: 'doctor_profiles',
  timestamps: false   // because the table doesn’t have createdAt/updatedAt
});

module.exports = DoctorProfile;
