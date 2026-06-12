"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getUserProfile = getUserProfile;
exports.updateUserPreference = updateUserPreference;
var _models = require("../../../models");
var _status = _interopRequireDefault(require("../../../utils/status"));
var _constants = _interopRequireDefault(require("../../../utils/constants"));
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
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; } /**
 * User Controller
 * Handles user profile management and preferences
 * 
 * This controller provides endpoints for:
 * 1. Retrieving user profile information
 * 2. Updating user preferences (language, theme, font settings)
 */ /* eslint-disable no-await-in-loop */ /* eslint-disable no-nested-ternary */ /* eslint-disable max-len */
/**
 * Retrieves the complete user profile including preferences and ongoing contributions
 * 
 * @param {Object} req - Express request object containing loggedInUser
 * @param {Object} res - Express response object
 * @returns {Object} Response containing:
 *   - User basic info (id, username)
 *   - Language preferences
 *   - Display preferences (theme, font settings)
 *   - Ongoing contribution status
 *   - Associated language details
 */
function getUserProfile(_x, _x2) {
  return _getUserProfile.apply(this, arguments);
}
/**
 * Updates user preferences including language, theme, and font settings
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - body: Update parameters (displayLanguageCode, displayTheme, isAlternateFont, isBold, isUnderline)
 * @param {Object} res - Express response object
 * @returns {Object} Response containing updated user preferences
 * @throws {Error} If database update fails
 */
function _getUserProfile() {
  _getUserProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res) {
    var loggedInUser, ongoingContributionData, language, ongoingContribution, response, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          loggedInUser = req.loggedInUser; // Check for any ongoing contributions by the user
          _context.n = 1;
          return _models.Contribution.findOne({
            where: {
              userId: loggedInUser.id,
              status: _constants["default"].CONTRIBUTION_STATUS.PENDING
            }
          });
        case 1:
          ongoingContributionData = _context.v;
          _context.n = 2;
          return _models.Language.findOne({
            attributes: ['id', 'externalId', 'title', 'code'],
            where: {
              id: loggedInUser.languageId
            }
          });
        case 2:
          language = _context.v;
          // Convert contribution data to boolean flag
          ongoingContribution = ongoingContributionData ? true : false; // Compile complete user profile response
          response = {
            id: loggedInUser.id,
            username: loggedInUser.username,
            languageId: loggedInUser.languageId,
            languageCode: loggedInUser.languageCode,
            displayLanguageCode: loggedInUser.displayLanguageCode,
            displayTheme: loggedInUser.displayTheme,
            activityType: loggedInUser.activityType,
            isAlternateFont: loggedInUser.isAlternateFont,
            isBold: loggedInUser.isBold,
            isUnderline: loggedInUser.isUnderline,
            isReducedMotion: loggedInUser.isReducedMotion,
            ongoingContribution: ongoingContribution,
            language: language
          };
          return _context.a(2, (0, _output.responseSuccess)(res, response));
        case 3:
          _context.p = 3;
          _t = _context.v;
          return _context.a(2, (0, _output.responseError)(res, _t));
      }
    }, _callee, null, [[0, 3]]);
  }));
  return _getUserProfile.apply(this, arguments);
}
function updateUserPreference(_x3, _x4) {
  return _updateUserPreference.apply(this, arguments);
}
function _updateUserPreference() {
  _updateUserPreference = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var transaction, loggedInUser, _req$body, displayLanguageCode, displayTheme, isAlternateFont, isBold, isUnderline, isReducedMotion, _updateUserPreference2, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context2.v;
          _context2.p = 2;
          loggedInUser = req.loggedInUser;
          _req$body = req.body, displayLanguageCode = _req$body.displayLanguageCode, displayTheme = _req$body.displayTheme, isAlternateFont = _req$body.isAlternateFont, isBold = _req$body.isBold, isUnderline = _req$body.isUnderline, isReducedMotion = _req$body.isReducedMotion; // Initialize update object
          _updateUserPreference2 = {}; // Add each preference to update object if provided
          if (displayLanguageCode) {
            _updateUserPreference2.displayLanguageCode = displayLanguageCode;
          }
          if (displayTheme) {
            _updateUserPreference2.displayTheme = displayTheme;
          }
          if (isAlternateFont !== undefined) {
            _updateUserPreference2.isAlternateFont = isAlternateFont;
          }
          if (isBold !== undefined) {
            _updateUserPreference2.isBold = isBold;
          }
          if (isUnderline !== undefined) {
            _updateUserPreference2.isUnderline = isUnderline;
          }
          if (isReducedMotion !== undefined) {
            _updateUserPreference2.isReducedMotion = isReducedMotion;
          }

          // Update user preferences in database
          _context2.n = 3;
          return _models.User.update(_updateUserPreference2, {
            where: {
              id: loggedInUser.id
            },
            transaction: transaction
          });
        case 3:
          _context2.n = 4;
          return transaction.commit();
        case 4:
          return _context2.a(2, (0, _output.responseSuccess)(res, _objectSpread({
            id: loggedInUser.id
          }, _updateUserPreference2)));
        case 5:
          _context2.p = 5;
          _t2 = _context2.v;
          _context2.n = 6;
          return transaction.rollback();
        case 6:
          return _context2.a(2, (0, _output.responseError)(res, _t2));
      }
    }, _callee2, null, [[2, 5]]);
  }));
  return _updateUserPreference.apply(this, arguments);
}
//# sourceMappingURL=UserController.js.map