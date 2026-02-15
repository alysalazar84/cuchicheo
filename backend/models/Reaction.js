// backend/models/Reaction.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Reaction = sequelize.define('Reaction', {
    reaction_type: {
      type: DataTypes.ENUM('chevere', 'corre_la_voz'),
      allowNull: false
    },
    ip_hash: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    device_fingerprint: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  }, {
    tableName: 'reactions',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });

  Reaction.associate = function(models) {
    Reaction.belongsTo(models.AnonymousPost, {
      foreignKey: 'post_id',
      as: 'post'
    });
  };

  return Reaction;
};