"use strict";

var _sequelize = _interopRequireDefault(require("sequelize"));
var _env = _interopRequireDefault(require("../configs/env.config"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
module.exports = function (sequelizeConnection) {
  var Activity = sequelizeConnection.define('Activity', {
    id: {
      type: _sequelize["default"].UUID,
      defaultValue: _sequelize["default"].UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    title: {
      type: _sequelize["default"].STRING,
      allowNull: false
    },
    description: {
      type: _sequelize["default"].TEXT,
      allowNull: false
    },
    type: {
      type: _sequelize["default"].ENUM('connect', 'script', 'match', 'hyphenation'),
      allowNull: false,
      unique: true
    },
    imageUrl: {
      field: 'image_url',
      type: _sequelize["default"].TEXT,
      allowNull: false,
      get: function get() {
        return this.getDataValue('imageUrl') ? "".concat(_env["default"].app.baseImageUrl, "/").concat(this.getDataValue('imageUrl')) : this.getDataValue('imageUrl');
      }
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
    tableName: 'activities',
    paranoid: true
  });
  Activity.associate = function (models) {
    Activity.belongsToMany(models.Language, {
      through: models.LanguageActivity,
      as: 'languages',
      // Alias for User
      foreignKey: 'activityId',
      // Custom foreign key in the through table
      otherKey: 'languageId' // Custom other key in the through table
    });
  };
  return Activity;
};
//# sourceMappingURL=Activity.js.map