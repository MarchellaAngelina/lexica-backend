"use strict";

var _sequelize = _interopRequireDefault(require("sequelize"));
var _fs = _interopRequireDefault(require("fs"));
var _path = _interopRequireDefault(require("path"));
var _env = _interopRequireDefault(require("../configs/env.config"));
var _mysql = _interopRequireDefault(require("mysql2"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
/* eslint-disable global-require */
/* eslint-disable import/no-dynamic-require */

var basename = _path["default"].basename(module.filename);
var db = {};
var sequelizeConnection = new _sequelize["default"](_env["default"].db.name, _env["default"].db.user, _env["default"].db.password, {
  host: _env["default"].db.host,
  dialect: _env["default"].db.dialect,
  dialectModule: _mysql["default"],
  operatorsAliases: '0',
  dialectOptions: {
    ssl: _env["default"].db.sslMode === 'true'
  },
  // Request Timeout here in milissecond
  pool: {
    max: 100,
    min: 0,
    acquire: 30000,
    idle: 20000
  },
  logging: Number(_env["default"].db.logging)
});
_fs["default"].readdirSync(__dirname).filter(function (file) {
  return file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js';
}).forEach(function (file) {
  var model = require(_path["default"].join(__dirname, file))(sequelizeConnection, _sequelize["default"].DataTypes);
  db[model.name] = model;
});
Object.keys(db).forEach(function (modelName) {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});
db.sequelize = sequelizeConnection;
db.Sequelize = _sequelize["default"];
module.exports = db;

// sequelizeConnection.sync({ force: false });
//# sourceMappingURL=index.js.map