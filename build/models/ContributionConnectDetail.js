"use strict";

var _sequelize = _interopRequireDefault(require("sequelize"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
module.exports = function (sequelizeConnection) {
  var ContributionConnectDetail = sequelizeConnection.define('ContributionConnectDetail', {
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
    externalLexemeId: {
      field: 'external_lexeme_id',
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    externalLexemeSenseId: {
      field: 'external_lexeme_sense_id',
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
    externalItemId: {
      field: 'external_item_id',
      type: _sequelize["default"].STRING,
      allowNull: true
    },
    lemma: {
      field: 'lemma',
      type: _sequelize["default"].STRING,
      allowNull: true
    },
    category: {
      field: 'category',
      type: _sequelize["default"].STRING,
      allowNull: true
    },
    status: {
      type: _sequelize["default"].ENUM('pending', 'completed', 'noItem', 'skipped'),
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
    tableName: 'contribution_connect_details',
    paranoid: true
  });
  ContributionConnectDetail.associate = function (models) {
    ContributionConnectDetail.belongsTo(models.Contribution, {
      as: 'contribution',
      foreignKey: 'contributionId'
    });
  };
  return ContributionConnectDetail;
};
//# sourceMappingURL=ContributionConnectDetail.js.map