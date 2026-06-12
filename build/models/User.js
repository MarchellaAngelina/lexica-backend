"use strict";

var _sequelize = _interopRequireDefault(require("sequelize"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
module.exports = function (sequelizeConnection) {
  var User = sequelizeConnection.define('User', {
    id: {
      type: _sequelize["default"].UUID,
      defaultValue: _sequelize["default"].UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    languageId: {
      field: 'language_id',
      type: _sequelize["default"].UUID,
      allowNull: true,
      references: {
        model: 'languages',
        // name of Target model
        key: 'id' // key in Target model that we're referencing
      }
    },
    languageCode: {
      field: 'language_code',
      type: _sequelize["default"].STRING,
      allowNull: true
    },
    displayLanguageCode: {
      field: 'display_language_code',
      type: _sequelize["default"].STRING,
      allowNull: true
    },
    displayTheme: {
      field: 'display_theme',
      type: _sequelize["default"].ENUM('dark', 'light'),
      allowNull: false,
      defaultValue: 'light'
    },
    isAlternateFont: {
      field: 'is_alternate_font',
      type: _sequelize["default"].BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    isBold: {
      field: 'is_bold',
      type: _sequelize["default"].BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    isUnderline: {
      field: 'is_underline',
      type: _sequelize["default"].BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    isReducedMotion: {
      field: 'is_reduced_motion',
      type: _sequelize["default"].BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    activityType: {
      field: 'activity_type',
      type: _sequelize["default"].ENUM('connect', 'script', 'match', 'hyphenation'),
      allowNull: true
    },
    externalId: {
      field: 'external_id',
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    username: {
      type: _sequelize["default"].STRING,
      allowNull: true
    },
    token: {
      type: _sequelize["default"].TEXT,
      allowNull: true
    },
    wikiAccessToken: {
      field: 'wiki_access_token',
      type: _sequelize["default"].TEXT,
      allowNull: true
    },
    wikiRefreshToken: {
      field: 'wiki_refresh_token',
      type: _sequelize["default"].TEXT,
      allowNull: true
    },
    createdAt: {
      field: 'created_at',
      type: _sequelize["default"].DATE,
      allowNull: true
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
    tableName: 'users',
    paranoid: true
  });
  return User;
};
//# sourceMappingURL=User.js.map