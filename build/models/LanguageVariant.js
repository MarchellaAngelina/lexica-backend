"use strict";

var _sequelize = _interopRequireDefault(require("sequelize"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
module.exports = function (sequelizeConnection) {
  var LanguageVariant = sequelizeConnection.define('LanguageVariant', {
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
    code: {
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    codePreview: {
      field: 'code_preview',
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
    tableName: 'language_variants',
    paranoid: true
  });
  LanguageVariant.associate = function (models) {
    LanguageVariant.belongsTo(models.Language, {
      as: 'language',
      foreignKey: 'languageId'
    });
    LanguageVariant.hasMany(models.ContributionScriptDetail, {
      as: 'contributionScriptDetails',
      foreignKey: 'languageVariantId'
    });
  };
  return LanguageVariant;
};
//# sourceMappingURL=LanguageVariant.js.map