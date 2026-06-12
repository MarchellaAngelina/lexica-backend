"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateGetContributionConnectDetail = validateGetContributionConnectDetail;
exports.validateGetContributionHyphenationDetail = validateGetContributionHyphenationDetail;
exports.validateGetContributionScriptDetail = validateGetContributionScriptDetail;
exports.validateStartContribution = validateStartContribution;
exports.validateUpdateContributionConnectDetail = validateUpdateContributionConnectDetail;
exports.validateUpdateContributionHyphenationDetail = validateUpdateContributionHyphenationDetail;
exports.validateUpdateContributionScriptDetail = validateUpdateContributionScriptDetail;
var _joi = _interopRequireDefault(require("joi"));
var _constants = _interopRequireDefault(require("../../../utils/constants"));
var _function = require("../../../utils/function");
var _output = require("../../../utils/output");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; } /* eslint-disable import/prefer-default-export */
/**
 * Middleware to validate start contribution request
 * Validates language code and activity type for starting a new contribution
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function validateStartContribution(_x, _x2, _x3) {
  return _validateStartContribution.apply(this, arguments);
}
/**
 * Middleware to validate get contribution connect detail request
 * Validates contribution ID and item ID from request parameters
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function _validateStartContribution() {
  _validateStartContribution = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res, next) {
    var schema, payloadObject, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          // Define validation schema for start contribution
          schema = {
            languageCode: _joi["default"].string().required(),
            // Language code is required
            activityType: _joi["default"].string().valid(
            // Activity type must be one of the valid types
            _constants["default"].ACTIVITY.CONNECT, _constants["default"].ACTIVITY.SCRIPT, _constants["default"].ACTIVITY.HYPHENATION)
          };
          payloadObject = (0, _function.joiFormErrors)({
            joiSchema: schema,
            parameters: req.body
          });
          if (!payloadObject) {
            _context.n = 1;
            break;
          }
          return _context.a(2, (0, _output.responseError)(res, payloadObject, 'validateStartContribution'));
        case 1:
          return _context.a(2, next());
        case 2:
          _context.p = 2;
          _t = _context.v;
          return _context.a(2, (0, _output.responseError)(res, 'joi error', 'validateStartContribution'));
      }
    }, _callee, null, [[0, 2]]);
  }));
  return _validateStartContribution.apply(this, arguments);
}
function validateGetContributionConnectDetail(_x4, _x5, _x6) {
  return _validateGetContributionConnectDetail.apply(this, arguments);
}
/**
 * Middleware to validate get contribution script detail request
 * Validates contribution ID and item ID from request parameters
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function _validateGetContributionConnectDetail() {
  _validateGetContributionConnectDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res, next) {
    var schema, payloadObject, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          schema = {
            contributionId: _joi["default"].string().required(),
            // Contribution ID is required
            id: _joi["default"].string().required() // Item ID is required
          };
          payloadObject = (0, _function.joiFormErrors)({
            joiSchema: schema,
            parameters: req.params
          });
          if (!payloadObject) {
            _context2.n = 1;
            break;
          }
          return _context2.a(2, (0, _output.responseError)(res, payloadObject, 'validateGetContributionConnectDetail'));
        case 1:
          return _context2.a(2, next());
        case 2:
          _context2.p = 2;
          _t2 = _context2.v;
          return _context2.a(2, (0, _output.responseError)(res, 'joi error', 'validateGetContributionConnectDetail'));
      }
    }, _callee2, null, [[0, 2]]);
  }));
  return _validateGetContributionConnectDetail.apply(this, arguments);
}
function validateGetContributionScriptDetail(_x7, _x8, _x9) {
  return _validateGetContributionScriptDetail.apply(this, arguments);
}
/**
 * Middleware to validate get contribution hyphenation detail request
 * Validates contribution ID and item ID from request parameters
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function _validateGetContributionScriptDetail() {
  _validateGetContributionScriptDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(req, res, next) {
    var schema, payloadObject, _t3;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          _context3.p = 0;
          schema = {
            contributionId: _joi["default"].string().required(),
            // Contribution ID is required
            id: _joi["default"].string().required() // Item ID is required
          };
          payloadObject = (0, _function.joiFormErrors)({
            joiSchema: schema,
            parameters: req.params
          });
          if (!payloadObject) {
            _context3.n = 1;
            break;
          }
          return _context3.a(2, (0, _output.responseError)(res, payloadObject, 'validateGetContributionScriptDetail'));
        case 1:
          return _context3.a(2, next());
        case 2:
          _context3.p = 2;
          _t3 = _context3.v;
          return _context3.a(2, (0, _output.responseError)(res, 'joi error', 'validateGetContributionScriptDetail'));
      }
    }, _callee3, null, [[0, 2]]);
  }));
  return _validateGetContributionScriptDetail.apply(this, arguments);
}
function validateGetContributionHyphenationDetail(_x0, _x1, _x10) {
  return _validateGetContributionHyphenationDetail.apply(this, arguments);
}
/**
 * Middleware to validate update contribution connect detail request
 * Validates contribution ID, item ID, action type, and item ID based on action
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function _validateGetContributionHyphenationDetail() {
  _validateGetContributionHyphenationDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(req, res, next) {
    var schema, payloadObject, _t4;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          _context4.p = 0;
          schema = {
            contributionId: _joi["default"].string().required(),
            // Contribution ID is required
            id: _joi["default"].string().required() // Item ID is required
          };
          payloadObject = (0, _function.joiFormErrors)({
            joiSchema: schema,
            parameters: req.params
          });
          if (!payloadObject) {
            _context4.n = 1;
            break;
          }
          return _context4.a(2, (0, _output.responseError)(res, payloadObject, 'validateGetContributionHyphenationDetail'));
        case 1:
          return _context4.a(2, next());
        case 2:
          _context4.p = 2;
          _t4 = _context4.v;
          return _context4.a(2, (0, _output.responseError)(res, 'joi error', 'validateGetContributionHyphenationDetail'));
      }
    }, _callee4, null, [[0, 2]]);
  }));
  return _validateGetContributionHyphenationDetail.apply(this, arguments);
}
function validateUpdateContributionConnectDetail(_x11, _x12, _x13) {
  return _validateUpdateContributionConnectDetail.apply(this, arguments);
}
/**
 * Middleware to validate update contribution script detail request
 * Validates contribution ID, item ID, action type, and lemma based on action
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function _validateUpdateContributionConnectDetail() {
  _validateUpdateContributionConnectDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(req, res, next) {
    var schema, payloadObject, _t5;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          _context5.p = 0;
          schema = {
            contributionId: _joi["default"].string().required(),
            // Contribution ID is required
            id: _joi["default"].string().required(),
            // Item ID is required
            action: _joi["default"].string().valid(
            // Action must be one of the valid actions
            _constants["default"].CONTRIBUTION_DETAIL_ACTION.ADD, _constants["default"].CONTRIBUTION_DETAIL_ACTION.NO_ITEM, _constants["default"].CONTRIBUTION_DETAIL_ACTION.SKIP),
            itemId: _joi["default"].string().when('action', {
              // Item ID is required only for ADD action
              is: _constants["default"].CONTRIBUTION_DETAIL_ACTION.ADD,
              then: _joi["default"].required(),
              otherwise: _joi["default"].string().allow(null, '')
            })
          };
          payloadObject = (0, _function.joiFormErrors)({
            joiSchema: schema,
            parameters: _objectSpread(_objectSpread({}, req.params), req.body)
          });
          if (!payloadObject) {
            _context5.n = 1;
            break;
          }
          return _context5.a(2, (0, _output.responseError)(res, payloadObject, 'validateUpdateContributionConnectDetail'));
        case 1:
          return _context5.a(2, next());
        case 2:
          _context5.p = 2;
          _t5 = _context5.v;
          return _context5.a(2, (0, _output.responseError)(res, 'joi error', 'validateUpdateContributionConnectDetail'));
      }
    }, _callee5, null, [[0, 2]]);
  }));
  return _validateUpdateContributionConnectDetail.apply(this, arguments);
}
function validateUpdateContributionScriptDetail(_x14, _x15, _x16) {
  return _validateUpdateContributionScriptDetail.apply(this, arguments);
}
/**
 * Middleware to validate update contribution hyphenation detail request
 * Validates contribution ID, item ID, action type, and hyphenation array based on action
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function _validateUpdateContributionScriptDetail() {
  _validateUpdateContributionScriptDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(req, res, next) {
    var schema, payloadObject, _t6;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          _context6.p = 0;
          schema = {
            contributionId: _joi["default"].string().required(),
            // Contribution ID is required
            id: _joi["default"].string().required(),
            // Item ID is required
            action: _joi["default"].string().valid(
            // Action must be one of the valid actions
            _constants["default"].CONTRIBUTION_DETAIL_ACTION.ADD, _constants["default"].CONTRIBUTION_DETAIL_ACTION.SKIP),
            lemma: _joi["default"].string().when('action', {
              // Lemma is required only for ADD action
              is: _constants["default"].CONTRIBUTION_DETAIL_ACTION.ADD,
              then: _joi["default"].required(),
              otherwise: _joi["default"].string().allow(null, '')
            })
          };
          payloadObject = (0, _function.joiFormErrors)({
            joiSchema: schema,
            parameters: _objectSpread(_objectSpread({}, req.params), req.body)
          });
          if (!payloadObject) {
            _context6.n = 1;
            break;
          }
          return _context6.a(2, (0, _output.responseError)(res, payloadObject, 'validateUpdateContributionScriptDetail'));
        case 1:
          return _context6.a(2, next());
        case 2:
          _context6.p = 2;
          _t6 = _context6.v;
          return _context6.a(2, (0, _output.responseError)(res, 'joi error', 'validateUpdateContributionScriptDetail'));
      }
    }, _callee6, null, [[0, 2]]);
  }));
  return _validateUpdateContributionScriptDetail.apply(this, arguments);
}
function validateUpdateContributionHyphenationDetail(_x17, _x18, _x19) {
  return _validateUpdateContributionHyphenationDetail.apply(this, arguments);
}
function _validateUpdateContributionHyphenationDetail() {
  _validateUpdateContributionHyphenationDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(req, res, next) {
    var schema, payloadObject, _t7;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          _context7.p = 0;
          schema = {
            contributionId: _joi["default"].string().required(),
            // Contribution ID is required
            id: _joi["default"].string().required(),
            // Item ID is required
            action: _joi["default"].string().valid(
            // Action must be one of the valid actions
            _constants["default"].CONTRIBUTION_DETAIL_ACTION.ADD, _constants["default"].CONTRIBUTION_DETAIL_ACTION.SKIP),
            hyphenation: _joi["default"].when('action', {
              // Hyphenation array is required only for ADD action
              is: _constants["default"].CONTRIBUTION_DETAIL_ACTION.ADD,
              then: _joi["default"].array().items(_joi["default"].string()).min(1).required(),
              otherwise: _joi["default"].alternatives([_joi["default"].array().items(_joi["default"].string())["default"]([]),
              // Allow empty array
              _joi["default"].valid(null) // Allow null
              ])
            })
          };
          payloadObject = (0, _function.joiFormErrors)({
            joiSchema: schema,
            parameters: _objectSpread(_objectSpread({}, req.params), req.body)
          });
          if (!payloadObject) {
            _context7.n = 1;
            break;
          }
          return _context7.a(2, (0, _output.responseError)(res, payloadObject, 'validateUpdateContributionHyphenationDetail'));
        case 1:
          return _context7.a(2, next());
        case 2:
          _context7.p = 2;
          _t7 = _context7.v;
          console.log(_t7);
          return _context7.a(2, (0, _output.responseError)(res, 'joi error', 'validateUpdateContributionHyphenationDetail'));
      }
    }, _callee7, null, [[0, 2]]);
  }));
  return _validateUpdateContributionHyphenationDetail.apply(this, arguments);
}
//# sourceMappingURL=contributionMiddleware.js.map