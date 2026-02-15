// backend/models/User.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        len: [3, 50],
        isAlphanumeric: true
      }
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: true  // Puede ser null para usuarios OAuth
    },
    display_name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    avatar_url: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    is_verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    is_admin: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    last_login: {
      type: DataTypes.DATE,
      allowNull: true
    },
    ip_hash: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    device_fingerprint: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    auth_provider: {
      type: DataTypes.ENUM('email', 'google', 'facebook', 'twitter'),
      defaultValue: 'email'
    },
    google_id: {
      type: DataTypes.STRING(255),
      allowNull: true,
      unique: true
    },
    preferences: {
      type: DataTypes.JSON,
      defaultValue: {
        default_anonymous: true,
        notifications: {
          email: true,
          push: false
        },
        privacy: {
          show_email: false,
          show_name: true
        }
      }
    }
  }, {
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  User.associate = function(models) {
    User.hasMany(models.AnonymousPost, {
      foreignKey: 'user_id',
      as: 'posts'
    });
    
    User.hasMany(models.Reaction, {
      foreignKey: 'user_id',
      as: 'reactions'
    });
    
    User.hasMany(models.InstitutionProposal, {
      foreignKey: 'user_id',
      as: 'proposals'
    });
  };

  return User;
};