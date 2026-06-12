"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateCreateLanguage = validateCreateLanguage;
var _joi = _interopRequireDefault(require("joi"));
var _constants = _interopRequireDefault(require("../../../utils/constants"));
var _function = require("../../../utils/function");
var _output = require("../../../utils/output");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; } /* eslint-disable import/prefer-default-export */
/**
 * Middleware to validate create language request
 * Validates language data, activities, and optional language variant
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 * @returns {Object|void} Returns error response if validation fails, otherwise calls next()
 */
function validateCreateLanguage(_x, _x2, _x3) {
  return _validateCreateLanguage.apply(this, arguments);
}
function _validateCreateLanguage() {
  _validateCreateLanguage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res, next) {
    var schema, payloadObject, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          // Define validation schema for language creation
          schema = {
            externalId: _joi["default"].string().regex(/^Q\d+$/).required(),
            // Language QID must match Q\d+ format (e.g., Q188)
            code: _joi["default"].string().regex(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]+)*$/).required(),
            // ISO-style format (2-3 letters, optional hyphens)
            title: _joi["default"].string().min(1).max(100).required(),
            // Title length 1-100 characters
            isRtl: _joi["default"]["boolean"]()["default"](false),
            // Right-to-left flag, defaults to false
            activities: _joi["default"].array().items(_joi["default"].string().valid(_constants["default"].ACTIVITY.CONNECT, _constants["default"].ACTIVITY.SCRIPT, _constants["default"].ACTIVITY.HYPHENATION)).min(1).required(),
            // Array of activity types (connect, script, hyphenation) - required with at least one item
            languageVariant: _joi["default"].when('activities', {
              is: _joi["default"].array().has(_joi["default"].string().valid(_constants["default"].ACTIVITY.SCRIPT)),
              then: _joi["default"].object({
                code: _joi["default"].string().min(1).max(35).required(),
                codePreview: _joi["default"].string().min(1).max(35).required(),
                title: _joi["default"].string().min(1).max(100).required(),
                isRtl: _joi["default"]["boolean"]()["default"](false)
              }).required(),
              // Language variant is required when script activity is present
              otherwise: _joi["default"].object({
                code: _joi["default"].string().required(),
                codePreview: _joi["default"].string().min(1).max(100).required(),
                title: _joi["default"].string().min(1).max(100).required(),
                isRtl: _joi["default"]["boolean"]()["default"](false)
              }).optional() // Language variant is optional when script activity is not present
            }) // Language variant requirement depends on activities
          }; // Validate request body against schema
          payloadObject = (0, _function.joiFormErrors)({
            joiSchema: schema,
            parameters: req.body
          }); // If validation fails, return error response
          if (!payloadObject) {
            _context.n = 1;
            break;
          }
          return _context.a(2, (0, _output.responseError)(res, payloadObject, 'validateCreateLanguage'));
        case 1:
          return _context.a(2, next());
        case 2:
          _context.p = 2;
          _t = _context.v;
          return _context.a(2, (0, _output.responseError)(res, 'joi error', 'validateCreateLanguage'));
      }
    }, _callee, null, [[0, 2]]);
  }));
  return _validateCreateLanguage.apply(this, arguments);
}
//# sourceMappingURL=languageMiddleware.js.map