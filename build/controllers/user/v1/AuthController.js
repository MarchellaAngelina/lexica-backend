"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.login = login;
var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));
var _models = require("../../../models");
var _status = _interopRequireDefault(require("../../../utils/status"));
var _env = _interopRequireDefault(require("../../../configs/env.config"));
var _output = require("../../../utils/output");
var _axios = require("../../../utils/axios");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; } /**
 * Authentication Controller
 * Handles user authentication via Wikimedia OAuth2
 * 
 * This controller manages the OAuth2 authentication flow with Wikimedia:
 * 1. Receives authorization code from frontend
 * 2. Exchanges code for access token
 * 3. Fetches user profile from Wikimedia
 * 4. Creates/updates local user record
 * 5. Generates JWT token for session management
 */ /* eslint-disable no-await-in-loop */ /* eslint-disable no-nested-ternary */ /* eslint-disable max-len */
/**
 * Handles user login through Wikimedia OAuth2
 * 
 * @param {Object} req - Express request object containing:
 *   - code: Wikimedia OAuth2 authorization code
 *   - displayLanguageCode: User's preferred language code
 * @param {Object} res - Express response object
 * @returns {Object} Response containing:
 *   - User data (id, username)
 *   - JWT token for authentication
 * @throws {Error} If token exchange or profile fetch fails
 */
function login(_x, _x2) {
  return _login.apply(this, arguments);
}
function _login() {
  _login = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res) {
    var _req$body, code, displayLanguageCode, getAccessTokenUrl, getAccessTokenBody, getAccessTokenResponse, getProfileUrl, getProfileQueryParams, getProfileResponse, user, userObject, token, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          // Extract authorization code and preferred language from request
          _req$body = req.body, code = _req$body.code, displayLanguageCode = _req$body.displayLanguageCode; // Step 1: Exchange authorization code for access token
          // Construct URL and body for Wikimedia OAuth token endpoint
          getAccessTokenUrl = "".concat(_env["default"].wiki.wikidataUrl, "/w/rest.php/oauth2/access_token");
          getAccessTokenBody = new URLSearchParams({
            grant_type: 'authorization_code',
            code: code,
            client_id: _env["default"].wiki.clientId,
            client_secret: _env["default"].wiki.clientSecret
          }); // Make request to Wikimedia OAuth endpoint to get access token
          _context.n = 1;
          return (0, _axios.Post)({
            url: getAccessTokenUrl,
            data: getAccessTokenBody,
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
              'User-Agent': 'Lexica/1.0 (https://lexica-tool.toolforge.org)'
            }
          });
        case 1:
          getAccessTokenResponse = _context.v;
          if (!getAccessTokenResponse.error) {
            _context.n = 2;
            break;
          }
          throw _status["default"].ERROR.TOKEN_INVALID;
        case 2:
          // Step 2: Fetch user profile from Wikimedia using obtained access token
          getProfileUrl = "".concat(_env["default"].wiki.wikidataUrl, "/w/api.php");
          getProfileQueryParams = {
            action: 'query',
            meta: 'userinfo',
            format: 'json'
          }; // Request user profile from Wikimedia API
          _context.n = 3;
          return (0, _axios.Get)({
            url: getProfileUrl,
            params: getProfileQueryParams,
            headers: {
              'Authorization': "Bearer ".concat(getAccessTokenResponse.access_token),
              'User-Agent': 'Lexica/1.0 (https://lexica-tool.toolforge.org)'
            }
          });
        case 3:
          getProfileResponse = _context.v;
          if (!getProfileResponse.error) {
            _context.n = 4;
            break;
          }
          throw _status["default"].ERROR.TOKEN_INVALID;
        case 4:
          _context.n = 5;
          return _models.User.findOne({
            where: {
              externalId: getProfileResponse.query.userinfo.id
            }
          });
        case 5:
          user = _context.v;
          if (user) {
            _context.n = 7;
            break;
          }
          _context.n = 6;
          return _models.User.create({
            externalId: getProfileResponse.query.userinfo.id,
            username: getProfileResponse.query.userinfo.name,
            wikiAccessToken: getAccessTokenResponse.access_token,
            wikiRefreshToken: getAccessTokenResponse.refresh_token,
            displayLanguageCode: displayLanguageCode,
            languageId: null,
            language: null
          });
        case 6:
          user = _context.v;
          _context.n = 8;
          break;
        case 7:
          _context.n = 8;
          return user.update({
            displayLanguageCode: displayLanguageCode,
            username: getProfileResponse.query.userinfo.name,
            wikiAccessToken: getAccessTokenResponse.access_token,
            wikiRefreshToken: getAccessTokenResponse.refresh_token
          });
        case 8:
          // Step 4: Prepare user data for JWT token
          // Only include necessary user information in token
          userObject = {
            id: user.id,
            username: user.username,
            isAlternateFont: user.isAlternateFont,
            isBold: user.isBold,
            isUnderline: user.isUnderline,
            isReducedMotion: user.isReducedMotion
          }; // Step 5: Generate JWT token for session management
          token = _jsonwebtoken["default"].sign({
            user: {
              id: user.id,
              username: user.username
            }
          }, _env["default"].jwt.jwtSecret, {
            expiresIn: _env["default"].jwt.jwtExpirationInSeconds
          }); // Store JWT token in user record
          _context.n = 9;
          return user.update({
            token: token
          });
        case 9:
          return _context.a(2, (0, _output.responseSuccess)(res, _objectSpread(_objectSpread({}, userObject), {}, {
            token: token
          })));
        case 10:
          _context.p = 10;
          _t = _context.v;
          return _context.a(2, (0, _output.responseError)(res, _t));
      }
    }, _callee, null, [[0, 10]]);
  }));
  return _login.apply(this, arguments);
}
//# sourceMappingURL=AuthController.js.map