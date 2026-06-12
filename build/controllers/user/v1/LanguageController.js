"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createLanguage = createLanguage;
exports.getLanguages = getLanguages;
var _sequelize = require("sequelize");
var _constants = _interopRequireDefault(require("../../../utils/constants"));
var _status = _interopRequireDefault(require("../../../utils/status"));
var _output = require("../../../utils/output");
var _models = require("../../../models");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; } /* eslint-disable no-await-in-loop */ /* eslint-disable no-nested-ternary */ /* eslint-disable max-len */
/**
 * Get a list of languages with optional pagination and search
 * @param {Object} req - Express request object containing query parameters
 * @param {Object} res - Express response object
 * @returns {Object} JSON response with languages and pagination metadata
 */
function getLanguages(_x, _x2) {
  return _getLanguages.apply(this, arguments);
}
/**
 * Create a new language with associated activities and optional language variant
 * @param {Object} req - Express request object containing language data
 * @param {Object} res - Express response object
 * @returns {Object} JSON response with created language data
 */
function _getLanguages() {
  _getLanguages = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res) {
    var _req$query, limit, page, search, queryParams, offset, languages, response, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          // Extract query parameters
          _req$query = req.query, limit = _req$query.limit, page = _req$query.page;
          search = req.query.search; // Initialize base query parameters
          queryParams = {
            where: {},
            order: [['title', 'ASC']] // Sort languages alphabetically by title
          }; // Add pagination if both limit and page are provided
          if (limit && page) {
            limit = limit ? Number(limit) : _constants["default"].PAGINATION.LIMIT;
            page = page ? Number(page) : _constants["default"].PAGINATION.PAGE;
            offset = (page - 1) * limit;
            queryParams.limit = limit;
            queryParams.offset = offset;
          }

          // Add search conditions if search parameter is provided
          if (search) {
            queryParams.where[_sequelize.Op.or] = [{
              title: _defineProperty({}, _sequelize.Op.like, "%".concat(search.trim(), "%"))
            },
            // Search in language titles
            {
              code: _defineProperty({}, _sequelize.Op.like, "%".concat(search.trim(), "%"))
            } // Search in language codes
            ];
          }

          // Execute the query
          _context.n = 1;
          return _models.Language.findAndCountAll(queryParams);
        case 1:
          languages = _context.v;
          // Prepare response with languages and conditional pagination metadata
          response = {
            languages: languages.rows,
            metadata: {
              totalItems: languages.count,
              currentPage: limit && page ? page : 1,
              totalPages: limit && page ? Math.ceil(languages.count / limit) : 1
            }
          };
          return _context.a(2, (0, _output.responseSuccess)(res, response));
        case 2:
          _context.p = 2;
          _t = _context.v;
          return _context.a(2, (0, _output.responseError)(res, _t));
      }
    }, _callee, null, [[0, 2]]);
  }));
  return _getLanguages.apply(this, arguments);
}
function createLanguage(_x3, _x4) {
  return _createLanguage.apply(this, arguments);
}
function _createLanguage() {
  _createLanguage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var transaction, _req$body, externalId, code, title, _req$body$isRtl, isRtl, _req$body$activities, activities, _req$body$languageVar, languageVariant, language, isNewLanguage, activityRecords, existingLanguageActivities, existingActivityIds, newActivityRecords, languageActivities, scriptActivity, existingVariant, variantCode, codePreview, variantTitle, _languageVariant$isRt, variantIsRtl, createdLanguage, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context2.v;
          _context2.p = 2;
          _req$body = req.body, externalId = _req$body.externalId, code = _req$body.code, title = _req$body.title, _req$body$isRtl = _req$body.isRtl, isRtl = _req$body$isRtl === void 0 ? false : _req$body$isRtl, _req$body$activities = _req$body.activities, activities = _req$body$activities === void 0 ? [] : _req$body$activities, _req$body$languageVar = _req$body.languageVariant, languageVariant = _req$body$languageVar === void 0 ? null : _req$body$languageVar;
          _context2.n = 3;
          return _models.Language.findOne({
            where: _defineProperty({}, _sequelize.Op.or, [{
              externalId: externalId
            }, {
              code: code
            }]),
            transaction: transaction
          });
        case 3:
          language = _context2.v;
          isNewLanguage = false;
          if (language) {
            _context2.n = 5;
            break;
          }
          _context2.n = 4;
          return _models.Language.create({
            externalId: externalId,
            code: code,
            title: title,
            isRtl: isRtl
          }, {
            transaction: transaction
          });
        case 4:
          language = _context2.v;
          isNewLanguage = true;
        case 5:
          if (!(activities.length > 0)) {
            _context2.n = 12;
            break;
          }
          _context2.n = 6;
          return _models.Activity.findAll({
            where: {
              type: _defineProperty({}, _sequelize.Op["in"], activities)
            },
            attributes: ['id', 'type'],
            transaction: transaction
          });
        case 6:
          activityRecords = _context2.v;
          if (!(activityRecords.length !== activities.length)) {
            _context2.n = 7;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_ACTIVITY_NOT_FOUND;
        case 7:
          _context2.n = 8;
          return _models.LanguageActivity.findAll({
            where: {
              languageId: language.id,
              activityId: _defineProperty({}, _sequelize.Op["in"], activityRecords.map(function (a) {
                return a.id;
              }))
            },
            transaction: transaction
          });
        case 8:
          existingLanguageActivities = _context2.v;
          if (!(existingLanguageActivities.length > 0 && !isNewLanguage)) {
            _context2.n = 9;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_ACTIVITY_ALREADY_EXIST;
        case 9:
          // Get IDs of activities that don't exist yet
          existingActivityIds = existingLanguageActivities.map(function (la) {
            return la.activityId;
          });
          newActivityRecords = activityRecords.filter(function (a) {
            return !existingActivityIds.includes(a.id);
          });
          if (!(newActivityRecords.length > 0)) {
            _context2.n = 10;
            break;
          }
          languageActivities = newActivityRecords.map(function (activity) {
            return {
              languageId: language.id,
              activityId: activity.id
            };
          });
          _context2.n = 10;
          return _models.LanguageActivity.bulkCreate(languageActivities, {
            transaction: transaction
          });
        case 10:
          scriptActivity = activityRecords.find(function (activity) {
            return activity.type === 'script';
          });
          if (!(scriptActivity && languageVariant)) {
            _context2.n = 12;
            break;
          }
          _context2.n = 11;
          return _models.LanguageVariant.findOne({
            where: {
              languageId: language.id
            },
            transaction: transaction
          });
        case 11:
          existingVariant = _context2.v;
          if (existingVariant) {
            _context2.n = 12;
            break;
          }
          variantCode = languageVariant.code, codePreview = languageVariant.codePreview, variantTitle = languageVariant.title, _languageVariant$isRt = languageVariant.isRtl, variantIsRtl = _languageVariant$isRt === void 0 ? false : _languageVariant$isRt;
          _context2.n = 12;
          return _models.LanguageVariant.create({
            languageId: language.id,
            code: variantCode,
            codePreview: codePreview,
            title: variantTitle,
            isRtl: variantIsRtl
          }, {
            transaction: transaction
          });
        case 12:
          _context2.n = 13;
          return _models.Language.findByPk(language.id, {
            include: [{
              model: _models.Activity,
              as: 'activities',
              through: {
                attributes: []
              }
            }, {
              model: _models.LanguageVariant,
              as: 'languageVariant'
            }],
            transaction: transaction
          });
        case 13:
          createdLanguage = _context2.v;
          _context2.n = 14;
          return transaction.commit();
        case 14:
          return _context2.a(2, (0, _output.responseSuccess)(res, {
            language: createdLanguage
          }));
        case 15:
          _context2.p = 15;
          _t2 = _context2.v;
          _context2.n = 16;
          return transaction.rollback();
        case 16:
          return _context2.a(2, (0, _output.responseError)(res, _t2));
      }
    }, _callee2, null, [[2, 15]]);
  }));
  return _createLanguage.apply(this, arguments);
}
//# sourceMappingURL=LanguageController.js.map