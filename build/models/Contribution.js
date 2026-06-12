"use strict";

var _sequelize = _interopRequireDefault(require("sequelize"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
module.exports = function (sequelizeConnection) {
  var Contribution = sequelizeConnection.define('Contribution', {
    id: {
      type: _sequelize["default"].UUID,
      defaultValue: _sequelize["default"].UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    userId: {
      field: 'user_id',
      type: _sequelize["default"].UUID,
      allowNull: false,
      references: {
        model: 'users',
        // name of Target model
        key: 'id' // key in Target model that we're referencing
      }
    },
    languageActivityId: {
      field: 'language_activity_id',
      type: _sequelize["default"].UUID,
      allowNull: false,
      references: {
        model: 'language_activities',
        // name of Target model
        key: 'id' // key in Target model that we're referencing
      }
    },
    externalUserId: {
      field: 'external_user_id',
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    startTime: {
      field: 'start_time',
      type: _sequelize["default"].DATE,
      allowNull: false
    },
    externalLanguageId: {
      field: 'external_language_id',
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    status: {
      type: _sequelize["default"].ENUM('pending', 'completed'),
      allowNull: false
    },
    activityType: {
      field: 'activity_type',
      type: _sequelize["default"].ENUM('connect', 'script', 'match', 'hyphenation'),
      allowNull: false,
      defaultValue: 'connect'
    },
    createdAt: {
      field: 'created_at',
      type: _sequelize["default"].DATE,
      defaultValue: _sequelize["default"].fn('now'),
      allowNull: false
    },
    updatedAt: {
      field: 'updated_at',
      type: _sequelize["default"].DATE,
      defaultValue: _sequelize["default"].fn('now'),
      allowNull: false
    },
    deletedAt: {
      field: 'deleted_at',
      type: _sequelize["default"].DATE,
      allowNull: true
    }
  }, {
    freezeTableName: true,
    tableName: 'contributions',
    paranoid: true
  });
  Contribution.associate = function (models) {
    Contribution.hasMany(models.ContributionConnectDetail, {
      as: 'contributionConnectDetails',
      foreignKey: 'contributionId'
    });
  };
  return Contribution;
};
//# sourceMappingURL=Contribution.js.map