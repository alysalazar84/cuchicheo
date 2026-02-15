// backend/models/PostReport.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const PostReport = sequelize.define('PostReport', {
    reason: {
      type: DataTypes.ENUM('spam', 'violencia', 'contenido_inapropiado', 'falso', 'otro'),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    reporter_ip_hash: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    reporter_device_fingerprint: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('pending', 'reviewed', 'dismissed'),
      defaultValue: 'pending'
    },
    reviewed_at: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: 'post_reports',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });

  PostReport.associate = function(models) {
    PostReport.belongsTo(models.AnonymousPost, {
      foreignKey: 'post_id',
      as: 'post'
    });
  };

  return PostReport;
};