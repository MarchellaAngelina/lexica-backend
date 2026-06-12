"use strict";

require("babel-polyfill");
var _express = _interopRequireDefault(require("express"));
var _path = _interopRequireDefault(require("path"));
var _fs = _interopRequireDefault(require("fs"));
var _cookieParser = _interopRequireDefault(require("cookie-parser"));
var _bodyParser = _interopRequireDefault(require("body-parser"));
var _cors = _interopRequireDefault(require("cors"));
var _methodOverride = _interopRequireDefault(require("method-override"));
var _morgan = _interopRequireDefault(require("morgan"));
var _env = _interopRequireDefault(require("./configs/env.config"));
var _v = _interopRequireDefault(require("./routes/user/v1"));
var _swaggerUiExpress = _interopRequireDefault(require("swagger-ui-express"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var app = (0, _express["default"])();
app.use(_bodyParser["default"].json({
  limit: '10mb',
  extended: false
}));
app.use(_bodyParser["default"].urlencoded({
  limit: '10mb',
  extended: true
}));
app.use(_express["default"].json());
// app.use(BodyParser.json());
// app.use(BodyParser.urlencoded({ extended: false }));
app.use((0, _cookieParser["default"])());
app.use(_express["default"]["static"](_path["default"].resolve(__dirname, '../public')));
app.use((0, _cors["default"])());
app.use((0, _methodOverride["default"])('X-HTTP-Method-Override'));
app.use((0, _morgan["default"])('dev'));
app.use('/api/v1', _v["default"]);

// Load and parse swagger config JSON file
var swaggerConfig = JSON.parse(_fs["default"].readFileSync(_path["default"].join(__dirname, 'docs', 'swagger.json'), 'utf-8'));

// Update swagger config JSON file with env values
swaggerConfig.servers[0].url = "".concat(_env["default"].app.host, "/api/v1");

// Server swagger API docs
app.use("/api/docs", _swaggerUiExpress["default"].serve, _swaggerUiExpress["default"].setup(swaggerConfig, {
  customCss: '.swagger-ui .topbar { display: none }'
}));

// Serve the static files from the Vue app
app.use(_express["default"]["static"](_path["default"].join(__dirname, 'dist')));

// Handle React routing, return all requests to the Vue app
app.get('*', function (req, res) {
  res.sendFile(_path["default"].join(__dirname, 'dist', 'index.html'));
});

// catch 404 and forward to error handler
app.use(function (req, res) {
  res.status(404).json({
    message: 'Not Found',
    requested_url: req.Path
  });
});

// error handler
app.use(function (err, req, res) {
  res.status(err.status).json({
    message: 'Something Went Terribly Wrong on Our Side :(',
    requested_url: req.Path
  });
});
app.use(function (req, res) {
  // res.header('Access-Control-Allow-Origin',
  //   `${Config.nginx.host}:${Config.nginx.port}`);
  res.header("Access-Control-Allow-Origin", "*");
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Secret, token');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  res.header('Access-Control-Allow-Credentials', true);
  res.header('Content-Type', 'application/json');
});
module.exports = app;
//# sourceMappingURL=app.js.map