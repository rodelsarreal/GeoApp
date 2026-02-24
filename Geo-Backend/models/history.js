'use strict';
const {Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class History extends Model {
    static associate(models) {
      History.belongsTo(models.User, {
        foreignKey: 'user_id'
      });
    }
  }
  
  History.init({
    user_id: {
        type:DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'User',
            key: 'id'
        }
    },
    ip:  {
        type: DataTypes.STRING,
        allowNull: false,
    },
  }, {
    timestamps:true,
    sequelize,
    modelName: 'History',
    tableName: 'histories'
  });
  
  return History;
};

