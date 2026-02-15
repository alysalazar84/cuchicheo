// backend/models/PostStat.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const PostStat = sequelize.define('PostStat', {
    chevere_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    corre_voz_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    share_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    view_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  }, {
    tableName: 'post_stats',
    timestamps: true,
    createdAt: false,
    updatedAt: 'last_updated'
  });

  PostStat.associate = function(models) {
    PostStat.belongsTo(models.AnonymousPost, {
      foreignKey: 'post_id',
      as: 'post'
    });
  };

  return PostStat;
};