// backend/models/Share.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Share = sequelize.define('Share', {
    platform: {
      type: DataTypes.ENUM('twitter', 'facebook', 'instagram', 'whatsapp', 'telegram', 'otro'),
      allowNull: false
    },
    share_url: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    ip_hash: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  }, {
    tableName: 'shares',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });

  Share.associate = function(models) {
    Share.belongsTo(models.AnonymousPost, {
      foreignKey: 'post_id',
      as: 'post'
    });
  };

  return Share;
};