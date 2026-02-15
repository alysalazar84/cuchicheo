// backend/models/AnonymousPost.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const AnonymousPost = sequelize.define('AnonymousPost', {
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [10, 10000] // Mínimo 10 caracteres, máximo 10,000
      }
    },
    media_type: {
      type: DataTypes.ENUM('text', 'image', 'video', 'document', 'audio'),
      defaultValue: 'text'
    },
    media_url: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    thumbnail_url: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    document_type: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    file_size: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    mime_type: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    ip_hash: {
      type: DataTypes.STRING(255),
      allowNull: false  // ✅ Cambiado a NOT NULL para garantizar anonimato
    },
    device_fingerprint: {
      type: DataTypes.TEXT,  // ✅ Cambiado a TEXT para almacenar más información
      allowNull: true
    },
    user_agent_hash: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true
    },
    is_verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    is_hidden: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    is_anonymous: {  // ✅ NUEVO CAMPO: Indica si la publicación es anónima
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    report_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  }, {
    tableName: 'anonymous_posts',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  AnonymousPost.associate = function(models) {
    // Relación: Una publicación pertenece a una institución
    AnonymousPost.belongsTo(models.Institution, {
      foreignKey: 'institution_id',
      as: 'institution'
    });

    // Relación: Una publicación pertenece a un usuario (opcional) ✅ NUEVO
    AnonymousPost.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user',
      allowNull: true  // El usuario es opcional (publicaciones anónimas)
    });

    // Relación: Una publicación tiene muchas reacciones
    AnonymousPost.hasMany(models.Reaction, {
      foreignKey: 'post_id',
      as: 'reactions'
    });

    // Relación: Una publicación tiene estadísticas
    AnonymousPost.hasOne(models.PostStat, {
      foreignKey: 'post_id',
      as: 'stats'
    });

    // Relación: Una publicación tiene muchos compartidos
    AnonymousPost.hasMany(models.Share, {
      foreignKey: 'post_id',
      as: 'shares'
    });

    // Relación: Una publicación puede tener múltiples reportes
    AnonymousPost.hasMany(models.PostReport, {
      foreignKey: 'post_id',
      as: 'reports'
    });
  };

  return AnonymousPost;
};