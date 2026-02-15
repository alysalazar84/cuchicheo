// backend/models/Institution.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Institution = sequelize.define('Institution', {
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    type: {
      type: DataTypes.ENUM('gobierno', 'ministerio', 'hospital', 'escuela', 'alcaldia', 'gobernacion', 'policia', 'tribunal', 'otro'),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    location: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      validate: {
        isEmail: true
      }
    },
    website: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    tableName: 'institutions',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  Institution.associate = function(models) {
    // Relación: Una institución tiene muchas publicaciones
    Institution.hasMany(models.AnonymousPost, {
      foreignKey: 'institution_id',
      as: 'posts'
    });
  };

  return Institution;
};