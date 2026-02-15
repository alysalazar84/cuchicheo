// backend/models/InstitutionProposal.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const InstitutionProposal = sequelize.define('InstitutionProposal', {
    name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    type: {
      type: DataTypes.STRING(100),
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
    proposer_ip_hash: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    proposer_device_fingerprint: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected'),
      defaultValue: 'pending'
    },
    admin_notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    reviewed_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    reviewed_by: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    tableName: 'institution_proposals',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });

  return InstitutionProposal;
};