const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

// Check if sequelize is available
if (!sequelize) {
  console.warn('⚠️ Sequelize not available, OTP model will not be defined');
  module.exports = null;
} else {
  const OTP = sequelize.define('OTP', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    otpCode: {
      type: DataTypes.STRING(6),
      allowNull: false,
    },
    channel: {
      type: DataTypes.ENUM('sms', 'whatsapp'),
      allowNull: false,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    attempts: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  }, {
    timestamps: true,
  });
  
  module.exports = OTP;
}