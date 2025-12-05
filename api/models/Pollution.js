const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Pollution = sequelize.define('Pollution', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Type de pollution: eau, air, sol, déchet, bruit, etc.'
  },
  localisation: {
    type: DataTypes.STRING,
    allowNull: false
  },
  latitude: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  longitude: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  statut: {
    type: DataTypes.STRING,
    defaultValue: 'signalée',
    comment: 'Statut: signalée, en cours, résolue'
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'pollutions',
  timestamps: true
});

// Définir la relation
Pollution.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Pollution, { foreignKey: 'userId', as: 'pollutions' });

module.exports = Pollution;
