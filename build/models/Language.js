"use strict";

var _sequelize = _interopRequireDefault(require("sequelize"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
module.exports = function (sequelizeConnection) {
  var Language = sequelizeConnection.define('Language', {
    id: {
      type: _sequelize["default"].UUID,
      defaultValue: _sequelize["default"].UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    externalId: {
      field: 'external_id',
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    code: {
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    title: {
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    isRtl: {
      field: 'is_rtl',
      type: _sequelize["default"].BOOLEAN,
      allowNull: false,
      defaultValue: false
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
    tableName: 'languages',
    paranoid: true
  });
  Language.associate = function (models) {
    Language.belongsToMany(models.Activity, {
      through: models.LanguageActivity,
      as: 'activities',
      foreignKey: 'languageId',
      otherKey: 'activityId'
    });
    Language.hasOne(models.LanguageVariant, {
      as: 'languageVariant',
      foreignKey: 'languageId'
    });
  };
  return Language;
};
//# sourceMappingURL=Language.js.map