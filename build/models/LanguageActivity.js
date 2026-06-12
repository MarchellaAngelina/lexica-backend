"use strict";

var _sequelize = _interopRequireDefault(require("sequelize"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
module.exports = function (sequelizeConnection) {
  var LanguageActivity = sequelizeConnection.define('LanguageActivity', {
    id: {
      type: _sequelize["default"].UUID,
      defaultValue: _sequelize["default"].UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    languageId: {
      field: 'language_id',
      type: _sequelize["default"].UUID,
      allowNull: false,
      references: {
        model: 'languages',
        // name of Target model
        key: 'id' // key in Target model that we're referencing
      }
    },
    activityId: {
      field: 'activity_id',
      type: _sequelize["default"].UUID,
      allowNull: false,
      references: {
        model: 'activities',
        // name of Target model
        key: 'id' // key in Target model that we're referencing
      }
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
    tableName: 'language_activities',
    paranoid: true
  });
  LanguageActivity.associate = function (models) {
    LanguageActivity.belongsTo(models.Language, {
      as: 'language',
      foreignKey: 'languageId'
    });
    LanguageActivity.belongsTo(models.Activity, {
      as: 'activity',
      foreignKey: 'activityId'
    });
  };
  return LanguageActivity;
};
//# sourceMappingURL=LanguageActivity.js.map