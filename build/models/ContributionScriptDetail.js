"use strict";

var _sequelize = _interopRequireDefault(require("sequelize"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
module.exports = function (sequelizeConnection) {
  var ContributionScriptDetail = sequelizeConnection.define('ContributionScriptDetail', {
    id: {
      type: _sequelize["default"].UUID,
      defaultValue: _sequelize["default"].UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    contributionId: {
      field: 'contribution_id',
      type: _sequelize["default"].UUID,
      allowNull: false,
      references: {
        model: 'contributions',
        // name of Target model
        key: 'id' // key in Target model that we're referencing
      }
    },
    languageVariantId: {
      field: 'language_variant_id',
      type: _sequelize["default"].UUID,
      allowNull: false,
      references: {
        model: 'language_variants',
        // name of Target model
        key: 'id' // key in Target model that we're referencing
      }
    },
    externalLexemeId: {
      field: 'external_lexeme_id',
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    externalLanguageId: {
      field: 'external_language_id',
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    externalCategoryId: {
      field: 'external_category_id',
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    languageVariantCode: {
      field: 'language_variant_code',
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    lemma: {
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    category: {
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    lemmaVariant: {
      field: 'lemma_variant',
      type: _sequelize["default"].STRING,
      allowNull: true
    },
    status: {
      type: _sequelize["default"].ENUM('pending', 'skipped', 'completed'),
      allowNull: false
    },
    order: {
      type: _sequelize["default"].INTEGER,
      allowNull: false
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
    tableName: 'contribution_script_details',
    paranoid: true
  });
  ContributionScriptDetail.associate = function (models) {
    ContributionScriptDetail.belongsTo(models.Contribution, {
      as: 'contribution',
      foreignKey: 'contributionId'
    });
    ContributionScriptDetail.belongsTo(models.LanguageVariant, {
      as: 'languageVariant',
      foreignKey: 'languageVariantId'
    });
  };
  return ContributionScriptDetail;
};
//# sourceMappingURL=ContributionScriptDetail.js.map