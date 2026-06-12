"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.endContribution = endContribution;
exports.getContributionConnectDetail = getContributionConnectDetail;
exports.getContributionHyphenationDetail = getContributionHyphenationDetail;
exports.getContributionScriptDetail = getContributionScriptDetail;
exports.startContribution = startContribution;
exports.updateContributionConnectDetail = updateContributionConnectDetail;
exports.updateContributionHyphenationDetail = updateContributionHyphenationDetail;
exports.updateContributionScriptDetail = updateContributionScriptDetail;
var _sequelize = require("sequelize");
var _status = _interopRequireDefault(require("../../../utils/status"));
var _constants = _interopRequireDefault(require("../../../utils/constants"));
var _output = require("../../../utils/output");
var _models = require("../../../models");
var _sparql = require("../../../utils/sparql");
var _wikidata = require("../../../utils/wikidata");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _regeneratorKeys(e) { var n = Object(e), r = []; for (var t in n) r.unshift(t); return function e() { for (; r.length;) if ((t = r.pop()) in n) return e.value = t, e.done = !1, e; return e.done = !0, e; }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; } /**
 * Contribution Controller
 * Handles user contributions for language lexemes including:
 * 1. Connect - Linking lexemes with Wikidata items
 * 2. Script - Adding script information to lexemes
 * 3. Hyphenation - Adding hyphenation rules to lexemes
 * 
 * The controller manages the complete lifecycle of contributions:
 * - Starting new contributions
 * - Retrieving contribution details
 * - Updating contribution details
 * - Ending contributions
 */ /* eslint-disable no-await-in-loop */ /* eslint-disable no-nested-ternary */ /* eslint-disable max-len */
/**
 * Starts or resumes a Connect contribution session
 * 
 * @param {Object} params - Parameters object containing:
 *   - transaction: Database transaction
 *   - ongoingContribution: Existing contribution if any
 *   - loggedInUser: Current authenticated user
 *   - languageCode: Target language code
 * @returns {Array} Array of contribution connect details
 * @throws {Error} If language not found or activity not available
 */
function startContributionConnect(_x) {
  return _startContributionConnect.apply(this, arguments);
}
/**
 * Starts or resumes a Script contribution session
 * Handles adding script information to lexemes
 * 
 * @param {Object} params - Parameters object containing:
 *   - transaction: Database transaction
 *   - ongoingContribution: Existing contribution if any
 *   - loggedInUser: Current authenticated user
 *   - languageCode: Target language code
 * @returns {Array} Array of contribution script details
 * @throws {Error} If language not found or activity not available
 */
function _startContributionConnect() {
  _startContributionConnect = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_ref) {
    var transaction, ongoingContribution, loggedInUser, languageCode, createdContributionConnectDetails, existingLexeme, existingLanguage, existingContributionConnectDetails, includeLexemeString, existingContributionConnectDetailsMapping, query, queryResponse, lexemes, _iterator, _step, _loop, _existingLanguage, languageActivity, createdContribution, ongoingLexemeContributions, excludeLexemeString, ongoingLexemeContributionsMapping, _query, orderNumber, _queryResponse, randomLexeme, _iterator2, _step2, lexemeData, existingLexemeContributionConnectDetail, contributionConnectDetailData, createContributionConnectDetail, _t, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          transaction = _ref.transaction, ongoingContribution = _ref.ongoingContribution, loggedInUser = _ref.loggedInUser, languageCode = _ref.languageCode;
          createdContributionConnectDetails = [];
          existingLexeme = true;
          if (!ongoingContribution) {
            _context2.n = 17;
            break;
          }
          if (!(ongoingContribution.activityType !== _constants["default"].ACTIVITY.CONNECT)) {
            _context2.n = 1;
            break;
          }
          throw _status["default"].ERROR.PENDING_ACTIVITY;
        case 1:
          _context2.n = 2;
          return _models.Language.findOne({
            where: {
              externalId: ongoingContribution.externalLanguageId
            },
            transaction: transaction
          });
        case 2:
          existingLanguage = _context2.v;
          if (existingLanguage) {
            _context2.n = 3;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_NOT_FOUND;
        case 3:
          _context2.n = 4;
          return _models.ContributionConnectDetail.findAll({
            where: {
              contributionId: ongoingContribution.id
            },
            order: [['order', 'ASC']],
            transaction: transaction
          });
        case 4:
          existingContributionConnectDetails = _context2.v;
          if (!(existingContributionConnectDetails.length < 1)) {
            _context2.n = 5;
            break;
          }
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 5:
          // Generate SPARQL query to fetch lexeme details
          includeLexemeString = '';
          existingContributionConnectDetailsMapping = existingContributionConnectDetails.map(function (includeData) {
            return "wd:".concat(includeData.externalLexemeSenseId);
          });
          includeLexemeString = existingContributionConnectDetailsMapping.join(", ");

          // Fetch lexeme details from Wikidata
          _context2.n = 6;
          return (0, _sparql.generateGetConnectLexemeSenseQuery)({
            languageCode: existingLanguage.code,
            languageId: existingLanguage.externalId,
            include: includeLexemeString,
            displayLanguage: loggedInUser.displayLanguageCode
          });
        case 6:
          query = _context2.v;
          _context2.n = 7;
          return (0, _sparql.simpleQuery)(query);
        case 7:
          queryResponse = _context2.v;
          if (!(queryResponse.results && queryResponse.results.bindings && queryResponse.results.bindings.length > 0)) {
            _context2.n = 15;
            break;
          }
          lexemes = queryResponse.results.bindings;
          _iterator = _createForOfIteratorHelper(existingContributionConnectDetails);
          _context2.p = 8;
          _loop = /*#__PURE__*/_regenerator().m(function _loop() {
            var existingContributionConnectDetail, currentLexeme;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  existingContributionConnectDetail = _step.value;
                  currentLexeme = lexemes.find(function (lexemeData) {
                    return lexemeData.senseLabel.value === existingContributionConnectDetail.externalLexemeSenseId;
                  }); // Map lexeme data to contribution details
                  if (currentLexeme) {
                    createdContributionConnectDetails.push({
                      id: existingContributionConnectDetail.id,
                      contributionId: ongoingContribution.id,
                      externalLexemeId: currentLexeme.lexemeLabel.value,
                      externalLexemeSenseId: currentLexeme.senseLabel.value,
                      externalLanguageId: existingContributionConnectDetail.languageId,
                      externalCategoryId: currentLexeme.categoryQID.value,
                      lemma: currentLexeme.lemma.value,
                      language: existingLanguage,
                      category: currentLexeme.categoryLabel.value,
                      gloss: currentLexeme.gloss ? currentLexeme.gloss.value : '',
                      status: existingContributionConnectDetail.status,
                      order: existingContributionConnectDetail.order,
                      image: currentLexeme.images.value ? currentLexeme.images.value.split(', ')[0] : ''
                    });
                  }
                case 1:
                  return _context.a(2);
              }
            }, _loop);
          });
          _iterator.s();
        case 9:
          if ((_step = _iterator.n()).done) {
            _context2.n = 11;
            break;
          }
          return _context2.d(_regeneratorValues(_loop()), 10);
        case 10:
          _context2.n = 9;
          break;
        case 11:
          _context2.n = 13;
          break;
        case 12:
          _context2.p = 12;
          _t = _context2.v;
          _iterator.e(_t);
        case 13:
          _context2.p = 13;
          _iterator.f();
          return _context2.f(13);
        case 14:
          _context2.n = 16;
          break;
        case 15:
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 16:
          _context2.n = 41;
          break;
        case 17:
          _context2.n = 18;
          return _models.Language.findOne({
            where: {
              code: languageCode
            },
            transaction: transaction
          });
        case 18:
          _existingLanguage = _context2.v;
          if (_existingLanguage) {
            _context2.n = 19;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_NOT_FOUND;
        case 19:
          _context2.n = 20;
          return _models.LanguageActivity.findOne({
            include: [{
              attributes: [],
              model: _models.Language,
              where: {
                id: _existingLanguage.id
              },
              as: 'language',
              required: true
            }, {
              attributes: [],
              model: _models.Activity,
              where: {
                type: _constants["default"].ACTIVITY.CONNECT
              },
              as: 'activity',
              required: true
            }],
            transaction: transaction
          });
        case 20:
          languageActivity = _context2.v;
          if (languageActivity) {
            _context2.n = 21;
            break;
          }
          throw _status["default"].ERROR.ACTIVITY_NOT_FOUND;
        case 21:
          _context2.n = 22;
          return _models.Contribution.create({
            userId: loggedInUser.id,
            externalUserId: loggedInUser.externalId,
            startTime: new Date(),
            externalLanguageId: _existingLanguage.externalId,
            status: _constants["default"].CONTRIBUTION_STATUS.PENDING,
            activityType: _constants["default"].ACTIVITY.CONNECT,
            languageActivityId: languageActivity.id
          }, {
            transaction: transaction
          });
        case 22:
          createdContribution = _context2.v;
          _context2.n = 23;
          return _models.ContributionConnectDetail.findAll({
            attributes: ['externalLexemeSenseId'],
            where: _defineProperty({
              externalLanguageId: _existingLanguage.externalId
            }, _sequelize.Op.or, [{
              status: _constants["default"].CONTRIBUTION_DETAIL_STATUS.PENDING
            }, {
              status: _constants["default"].CONTRIBUTION_DETAIL_STATUS.NO_ITEM,
              '$contribution.external_user_id$': loggedInUser.externalId
            }]),
            include: [{
              model: _models.Contribution,
              as: 'contribution',
              attributes: []
            }],
            lock: transaction.LOCK.UPDATE,
            transaction: transaction
          });
        case 23:
          ongoingLexemeContributions = _context2.v;
          // Generate SPARQL query to exclude already worked on lexemes
          excludeLexemeString = '';
          if (ongoingLexemeContributions.length > 0) {
            ongoingLexemeContributionsMapping = ongoingLexemeContributions.map(function (excludeData) {
              return "wd:".concat(excludeData.externalLexemeSenseId);
            });
            excludeLexemeString = ongoingLexemeContributionsMapping.join(", ");
          }

          // Fetch random lexemes for contribution
          _context2.n = 24;
          return (0, _sparql.generateRandomConnectLexemeSenseQuery)({
            languageCode: _existingLanguage.code,
            languageId: _existingLanguage.externalId,
            exclude: excludeLexemeString,
            displayLanguage: loggedInUser.displayLanguageCode
          });
        case 24:
          _query = _context2.v;
        case 25:
          if (!existingLexeme) {
            _context2.n = 39;
            break;
          }
          orderNumber = 1;
          _context2.n = 26;
          return (0, _sparql.simpleQuery)(_query);
        case 26:
          _queryResponse = _context2.v;
          if (!(_queryResponse.results && _queryResponse.results.bindings && _queryResponse.results.bindings.length > 0)) {
            _context2.n = 37;
            break;
          }
          randomLexeme = _queryResponse.results.bindings;
          _iterator2 = _createForOfIteratorHelper(randomLexeme);
          _context2.p = 27;
          _iterator2.s();
        case 28:
          if ((_step2 = _iterator2.n()).done) {
            _context2.n = 33;
            break;
          }
          lexemeData = _step2.value;
          _context2.n = 29;
          return _models.ContributionConnectDetail.findOne({
            where: _defineProperty({
              externalLexemeSenseId: lexemeData.senseLabel.value
            }, _sequelize.Op.or, [{
              status: _constants["default"].CONTRIBUTION_DETAIL_STATUS.PENDING
            }, {
              status: _constants["default"].CONTRIBUTION_DETAIL_STATUS.NO_ITEM,
              '$contribution.external_user_id$': loggedInUser.externalId
            }]),
            include: [{
              model: _models.Contribution,
              as: 'contribution',
              attributes: []
            }],
            attributes: ['externalLexemeSenseId'],
            lock: transaction.LOCK.UPDATE,
            transaction: transaction
          });
        case 29:
          existingLexemeContributionConnectDetail = _context2.v;
          if (!existingLexemeContributionConnectDetail) {
            _context2.n = 30;
            break;
          }
          existingLexeme = true;
          return _context2.a(3, 33);
        case 30:
          contributionConnectDetailData = {
            contributionId: createdContribution.id,
            externalLexemeId: lexemeData.lexemeLabel.value,
            externalLexemeSenseId: lexemeData.senseLabel.value,
            externalLanguageId: _existingLanguage.externalId,
            externalCategoryId: lexemeData.categoryQID.value,
            lemma: lexemeData.lemma.value,
            language: _existingLanguage,
            category: lexemeData.categoryLabel.value,
            gloss: lexemeData.gloss ? lexemeData.gloss.value : '',
            status: "pending",
            image: lexemeData.images.value ? lexemeData.images.value.split(', ')[0] : '',
            order: orderNumber
          };
          _context2.n = 31;
          return _models.ContributionConnectDetail.create(contributionConnectDetailData, {
            transaction: transaction
          });
        case 31:
          createContributionConnectDetail = _context2.v;
          // set lexeme detail
          contributionConnectDetailData.id = createContributionConnectDetail.id;
          createdContributionConnectDetails.push(contributionConnectDetailData);

          // increment order number;
          orderNumber++;
        case 32:
          _context2.n = 28;
          break;
        case 33:
          _context2.n = 35;
          break;
        case 34:
          _context2.p = 34;
          _t2 = _context2.v;
          _iterator2.e(_t2);
        case 35:
          _context2.p = 35;
          _iterator2.f();
          return _context2.f(35);
        case 36:
          existingLexeme = false;
          _context2.n = 38;
          break;
        case 37:
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 38:
          _context2.n = 25;
          break;
        case 39:
          if (!(createdContributionConnectDetails.length < 1)) {
            _context2.n = 40;
            break;
          }
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 40:
          _context2.n = 41;
          return _models.User.update({
            languageId: _existingLanguage.id,
            languageCode: languageCode,
            activityType: _constants["default"].ACTIVITY.CONNECT
          }, {
            where: {
              id: loggedInUser.id
            },
            transaction: transaction
          });
        case 41:
          return _context2.a(2, createdContributionConnectDetails);
      }
    }, _callee, null, [[27, 34, 35, 36], [8, 12, 13, 14]]);
  }));
  return _startContributionConnect.apply(this, arguments);
}
function startContributionScript(_x2) {
  return _startContributionScript.apply(this, arguments);
}
/**
 * Starts or resumes a Hyphenation contribution session
 * Handles adding hyphenation rules to lexemes
 * 
 * @param {Object} params - Parameters object containing:
 *   - transaction: Database transaction
 *   - ongoingContribution: Existing contribution if any
 *   - loggedInUser: Current authenticated user
 *   - languageCode: Target language code
 * @returns {Array} Array of contribution hyphenation details
 * @throws {Error} If language not found or activity not available
 */
function _startContributionScript() {
  _startContributionScript = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(_ref2) {
    var transaction, ongoingContribution, loggedInUser, languageCode, createdContributionScriptDetails, existingLexeme, existingLanguage, existingContributionScriptDetails, includeLexemeString, existingContributionScriptDetailsMapping, query, queryResponse, lexemes, _iterator3, _step3, _loop2, _existingLanguage2, languageActivity, createdContribution, ongoingLexemeContributions, excludeLexemeString, ongoingLexemeContributionsMapping, _query2, orderNumber, _queryResponse2, randomLexeme, _iterator4, _step4, lexemeData, existingLexemeContributionScriptDetail, contributionScriptDetailData, createdContributionScriptDetail, _t3, _t4;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          transaction = _ref2.transaction, ongoingContribution = _ref2.ongoingContribution, loggedInUser = _ref2.loggedInUser, languageCode = _ref2.languageCode;
          createdContributionScriptDetails = [];
          existingLexeme = true;
          if (!ongoingContribution) {
            _context4.n = 17;
            break;
          }
          if (!(ongoingContribution.activityType !== _constants["default"].ACTIVITY.SCRIPT)) {
            _context4.n = 1;
            break;
          }
          throw _status["default"].ERROR.PENDING_ACTIVITY;
        case 1:
          _context4.n = 2;
          return _models.Language.findOne({
            attributes: ['id', 'code', 'externalId', 'title'],
            where: {
              externalId: ongoingContribution.externalLanguageId
            },
            include: {
              attributes: ['id', 'code', 'codePreview', 'title', 'isRtl'],
              model: _models.LanguageVariant,
              as: 'languageVariant',
              required: true
            },
            transaction: transaction
          });
        case 2:
          existingLanguage = _context4.v;
          if (existingLanguage) {
            _context4.n = 3;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_NOT_FOUND;
        case 3:
          _context4.n = 4;
          return _models.ContributionScriptDetail.findAll({
            where: {
              contributionId: ongoingContribution.id
            },
            order: [['order', 'ASC']],
            transaction: transaction
          });
        case 4:
          existingContributionScriptDetails = _context4.v;
          if (!(existingContributionScriptDetails.length < 1)) {
            _context4.n = 5;
            break;
          }
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 5:
          // Generate SPARQL query to fetch lexeme details
          includeLexemeString = '';
          existingContributionScriptDetailsMapping = existingContributionScriptDetails.map(function (includeData) {
            return "wd:".concat(includeData.externalLexemeId);
          });
          includeLexemeString = existingContributionScriptDetailsMapping.join(", ");

          // Fetch lexeme details from Wikidata
          _context4.n = 6;
          return (0, _sparql.generateGetScriptLexemeQuery)({
            languageId: existingLanguage.externalId,
            languageCode: existingLanguage.code,
            include: includeLexemeString,
            displayLanguage: loggedInUser.displayLanguageCode
          });
        case 6:
          query = _context4.v;
          _context4.n = 7;
          return (0, _sparql.simpleQuery)(query);
        case 7:
          queryResponse = _context4.v;
          if (!(queryResponse.results && queryResponse.results.bindings && queryResponse.results.bindings.length > 0)) {
            _context4.n = 15;
            break;
          }
          lexemes = queryResponse.results.bindings;
          _iterator3 = _createForOfIteratorHelper(existingContributionScriptDetails);
          _context4.p = 8;
          _loop2 = /*#__PURE__*/_regenerator().m(function _loop2() {
            var existingContributionScriptDetail, currentLexeme;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  existingContributionScriptDetail = _step3.value;
                  currentLexeme = lexemes.find(function (lexemeData) {
                    return lexemeData.lexemeLabel.value === existingContributionScriptDetail.externalLexemeId;
                  }); // Map lexeme data to contribution details
                  if (currentLexeme) {
                    createdContributionScriptDetails.push({
                      id: existingContributionScriptDetail.id,
                      contributionId: ongoingContribution.id,
                      languageVariantId: existingContributionScriptDetail.languageVariantId,
                      externalLexemeId: currentLexeme.lexemeLabel.value,
                      externalLanguageId: existingContributionScriptDetail.externalLanguageId,
                      externalCategoryId: currentLexeme.categoryQID.value,
                      languageVariantCode: existingContributionScriptDetail.languageVariantCode,
                      language: existingLanguage,
                      lemma: currentLexeme.lemma.value,
                      category: currentLexeme.categoryLabel.value,
                      gloss: currentLexeme.gloss ? currentLexeme.gloss.value : '',
                      status: existingContributionScriptDetail.status,
                      order: existingContributionScriptDetail.order,
                      image: currentLexeme.image.value ? currentLexeme.image.value.split(', ')[0] : ''
                    });
                  }
                case 1:
                  return _context3.a(2);
              }
            }, _loop2);
          });
          _iterator3.s();
        case 9:
          if ((_step3 = _iterator3.n()).done) {
            _context4.n = 11;
            break;
          }
          return _context4.d(_regeneratorValues(_loop2()), 10);
        case 10:
          _context4.n = 9;
          break;
        case 11:
          _context4.n = 13;
          break;
        case 12:
          _context4.p = 12;
          _t3 = _context4.v;
          _iterator3.e(_t3);
        case 13:
          _context4.p = 13;
          _iterator3.f();
          return _context4.f(13);
        case 14:
          _context4.n = 16;
          break;
        case 15:
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 16:
          _context4.n = 41;
          break;
        case 17:
          _context4.n = 18;
          return _models.Language.findOne({
            attributes: ['id', 'code', 'externalId', 'title'],
            where: {
              code: languageCode
            },
            include: {
              attributes: ['id', 'code', 'codePreview', 'title', 'isRtl'],
              model: _models.LanguageVariant,
              as: 'languageVariant',
              required: true
            },
            transaction: transaction
          });
        case 18:
          _existingLanguage2 = _context4.v;
          if (_existingLanguage2) {
            _context4.n = 19;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_NOT_FOUND;
        case 19:
          _context4.n = 20;
          return _models.LanguageActivity.findOne({
            include: [{
              attributes: [],
              model: _models.Language,
              where: {
                id: _existingLanguage2.id
              },
              as: 'language',
              required: true
            }, {
              attributes: [],
              model: _models.Activity,
              where: {
                type: _constants["default"].ACTIVITY.SCRIPT
              },
              as: 'activity',
              required: true
            }],
            transaction: transaction
          });
        case 20:
          languageActivity = _context4.v;
          if (languageActivity) {
            _context4.n = 21;
            break;
          }
          throw _status["default"].ERROR.ACTIVITY_NOT_FOUND;
        case 21:
          _context4.n = 22;
          return _models.Contribution.create({
            userId: loggedInUser.id,
            externalUserId: loggedInUser.externalId,
            startTime: new Date(),
            externalLanguageId: _existingLanguage2.externalId,
            status: _constants["default"].CONTRIBUTION_STATUS.PENDING,
            activityType: _constants["default"].ACTIVITY.SCRIPT,
            languageActivityId: languageActivity.id
          }, {
            transaction: transaction
          });
        case 22:
          createdContribution = _context4.v;
          _context4.n = 23;
          return _models.ContributionScriptDetail.findAll({
            attributes: ['externalLexemeId'],
            where: {
              externalLanguageId: _existingLanguage2.externalId
              // [Op.or]: [
              //   { status: Constant.CONTRIBUTION_DETAIL_STATUS.PENDING },
              //   { 
              //     status: Constant.CONTRIBUTION_DETAIL_STATUS.NO_ITEM,
              //     '$contribution.external_user_id$': loggedInUser.externalId,
              //   },
              // ],
            },
            // include: [
            //   {
            //     model: Contribution,
            //     as: 'contribution',
            //     attributes: [],
            //   }
            // ],
            lock: transaction.LOCK.UPDATE,
            transaction: transaction
          });
        case 23:
          ongoingLexemeContributions = _context4.v;
          // Generate SPARQL query to exclude already worked on lexemes
          excludeLexemeString = '';
          if (ongoingLexemeContributions.length > 0) {
            ongoingLexemeContributionsMapping = ongoingLexemeContributions.map(function (excludeData) {
              return "wd:".concat(excludeData.externalLexemeId);
            });
            excludeLexemeString = ongoingLexemeContributionsMapping.join(", ");
          }

          // Fetch random lexemes for contribution
          _context4.n = 24;
          return (0, _sparql.generateRandomScriptLexemeQuery)({
            variantCode: _existingLanguage2.languageVariant.code,
            languageCode: _existingLanguage2.code,
            languageId: _existingLanguage2.externalId,
            exclude: excludeLexemeString,
            displayLanguage: loggedInUser.displayLanguageCode
          });
        case 24:
          _query2 = _context4.v;
        case 25:
          if (!existingLexeme) {
            _context4.n = 39;
            break;
          }
          orderNumber = 1;
          _context4.n = 26;
          return (0, _sparql.simpleQuery)(_query2);
        case 26:
          _queryResponse2 = _context4.v;
          if (!(_queryResponse2.results && _queryResponse2.results.bindings && _queryResponse2.results.bindings.length > 0)) {
            _context4.n = 37;
            break;
          }
          randomLexeme = _queryResponse2.results.bindings;
          _iterator4 = _createForOfIteratorHelper(randomLexeme);
          _context4.p = 27;
          _iterator4.s();
        case 28:
          if ((_step4 = _iterator4.n()).done) {
            _context4.n = 33;
            break;
          }
          lexemeData = _step4.value;
          _context4.n = 29;
          return _models.ContributionScriptDetail.findOne({
            where: {
              externalLexemeId: lexemeData.lexemeLabel.value
              // [Op.or]: [
              //   { status: Constant.CONTRIBUTION_DETAIL_STATUS.PENDING },
              //   { 
              //     status: Constant.CONTRIBUTION_DETAIL_STATUS.NO_ITEM,
              //     '$contribution.external_user_id$': loggedInUser.externalId,
              //   },
              // ],
            },
            // include: [
            //   {
            //     model: Contribution,
            //     as: 'contribution',
            //     attributes: [],
            //   }
            // ],
            attributes: ['externalLexemeId'],
            lock: transaction.LOCK.UPDATE,
            transaction: transaction
          });
        case 29:
          existingLexemeContributionScriptDetail = _context4.v;
          if (!existingLexemeContributionScriptDetail) {
            _context4.n = 30;
            break;
          }
          existingLexeme = true;
          return _context4.a(3, 33);
        case 30:
          contributionScriptDetailData = {
            contributionId: createdContribution.id,
            languageVariantId: _existingLanguage2.languageVariant.id,
            externalLexemeId: lexemeData.lexemeLabel.value,
            externalLanguageId: _existingLanguage2.externalId,
            externalCategoryId: lexemeData.categoryQID.value,
            languageVariantCode: _existingLanguage2.languageVariant.codePreview,
            language: _existingLanguage2,
            lemma: lexemeData.lemma.value,
            category: lexemeData.categoryLabel.value,
            status: "pending",
            gloss: lexemeData.gloss ? lexemeData.gloss.value : '',
            order: orderNumber,
            image: lexemeData.image.value ? lexemeData.image.value.split(', ')[0] : ''
          };
          _context4.n = 31;
          return _models.ContributionScriptDetail.create(contributionScriptDetailData, {
            transaction: transaction
          });
        case 31:
          createdContributionScriptDetail = _context4.v;
          // set lexeme detail
          contributionScriptDetailData.id = createdContributionScriptDetail.id;
          createdContributionScriptDetails.push(contributionScriptDetailData);

          // increment order number;
          orderNumber++;
        case 32:
          _context4.n = 28;
          break;
        case 33:
          _context4.n = 35;
          break;
        case 34:
          _context4.p = 34;
          _t4 = _context4.v;
          _iterator4.e(_t4);
        case 35:
          _context4.p = 35;
          _iterator4.f();
          return _context4.f(35);
        case 36:
          existingLexeme = false;
          _context4.n = 38;
          break;
        case 37:
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 38:
          _context4.n = 25;
          break;
        case 39:
          if (!(createdContributionScriptDetails.length < 1)) {
            _context4.n = 40;
            break;
          }
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 40:
          _context4.n = 41;
          return _models.User.update({
            languageId: _existingLanguage2.id,
            languageCode: languageCode,
            activityType: _constants["default"].ACTIVITY.SCRIPT
          }, {
            where: {
              id: loggedInUser.id
            },
            transaction: transaction
          });
        case 41:
          return _context4.a(2, createdContributionScriptDetails);
      }
    }, _callee2, null, [[27, 34, 35, 36], [8, 12, 13, 14]]);
  }));
  return _startContributionScript.apply(this, arguments);
}
function startContributionHyphenation(_x3) {
  return _startContributionHyphenation.apply(this, arguments);
}
/**
 * Starts a new contribution session or resumes an existing one
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - body: Request body with:
 *     - languageCode: Target language code
 *     - activityType: Type of contribution (CONNECT/SCRIPT/HYPHENATION)
 * @param {Object} res - Express response object
 * @returns {Object} Response containing contribution details
 * @throws {Error} If contribution cannot be started
 */
function _startContributionHyphenation() {
  _startContributionHyphenation = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(_ref3) {
    var transaction, ongoingContribution, loggedInUser, languageCode, createdContributionHyphenationDetails, existingLexeme, existingLanguage, existingContributionHyphenationDetails, includeLexemeString, existingContributionHyphenationDetailsMapping, query, queryResponse, lexemes, _iterator5, _step5, _loop3, _existingLanguage3, languageActivity, createdContribution, ongoingLexemeContributions, excludeLexemeString, ongoingLexemeContributionsMapping, _query3, orderNumber, _queryResponse3, randomLexeme, _iterator6, _step6, lexemeData, existingLexemeContributionHyphenationDetail, contributionHyphenationDetailData, createdContributionHyphenationDetail, _t5, _t6;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          transaction = _ref3.transaction, ongoingContribution = _ref3.ongoingContribution, loggedInUser = _ref3.loggedInUser, languageCode = _ref3.languageCode;
          createdContributionHyphenationDetails = [];
          existingLexeme = true;
          if (!ongoingContribution) {
            _context6.n = 17;
            break;
          }
          if (!(ongoingContribution.activityType !== _constants["default"].ACTIVITY.HYPHENATION)) {
            _context6.n = 1;
            break;
          }
          throw _status["default"].ERROR.PENDING_ACTIVITY;
        case 1:
          _context6.n = 2;
          return _models.Language.findOne({
            attributes: ['id', 'code', 'externalId', 'title'],
            where: {
              externalId: ongoingContribution.externalLanguageId
            },
            transaction: transaction
          });
        case 2:
          existingLanguage = _context6.v;
          if (existingLanguage) {
            _context6.n = 3;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_NOT_FOUND;
        case 3:
          _context6.n = 4;
          return _models.ContributionHyphenationDetail.findAll({
            where: {
              contributionId: ongoingContribution.id
            },
            order: [['order', 'ASC']],
            transaction: transaction
          });
        case 4:
          existingContributionHyphenationDetails = _context6.v;
          if (!(existingContributionHyphenationDetails.length < 1)) {
            _context6.n = 5;
            break;
          }
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 5:
          // Generate SPARQL query to fetch lexeme details
          includeLexemeString = '';
          existingContributionHyphenationDetailsMapping = existingContributionHyphenationDetails.map(function (includeData) {
            return "wd:".concat(includeData.externalLexemeId);
          });
          includeLexemeString = existingContributionHyphenationDetailsMapping.join(", ");

          // Fetch lexeme details from Wikidata
          _context6.n = 6;
          return (0, _sparql.generateGetHyphenationLexemeQuery)({
            languageId: existingLanguage.externalId,
            languageCode: existingLanguage.code,
            include: includeLexemeString,
            displayLanguage: loggedInUser.displayLanguageCode
          });
        case 6:
          query = _context6.v;
          _context6.n = 7;
          return (0, _sparql.simpleQuery)(query);
        case 7:
          queryResponse = _context6.v;
          if (!(queryResponse.results && queryResponse.results.bindings && queryResponse.results.bindings.length > 0)) {
            _context6.n = 15;
            break;
          }
          lexemes = queryResponse.results.bindings;
          _iterator5 = _createForOfIteratorHelper(existingContributionHyphenationDetails);
          _context6.p = 8;
          _loop3 = /*#__PURE__*/_regenerator().m(function _loop3() {
            var existingContributionHyphenationDetail, currentLexeme;
            return _regenerator().w(function (_context5) {
              while (1) switch (_context5.n) {
                case 0:
                  existingContributionHyphenationDetail = _step5.value;
                  currentLexeme = lexemes.find(function (lexemeData) {
                    return lexemeData.lexemeLabel.value === existingContributionHyphenationDetail.externalLexemeId;
                  }); // Map lexeme data to contribution details
                  if (currentLexeme) {
                    createdContributionHyphenationDetails.push({
                      id: existingContributionHyphenationDetail.id,
                      contributionId: ongoingContribution.id,
                      externalLexemeId: currentLexeme.lexemeLabel.value,
                      externalLexemeFormId: currentLexeme.formLabel.value,
                      externalLanguageId: existingContributionHyphenationDetail.externalLanguageId,
                      externalCategoryId: currentLexeme.categoryQID.value,
                      language: existingLanguage,
                      lemma: currentLexeme.lemma.value,
                      category: currentLexeme.categoryLabel.value,
                      gloss: currentLexeme.gloss ? currentLexeme.gloss.value : '',
                      status: existingContributionHyphenationDetail.status,
                      order: existingContributionHyphenationDetail.order,
                      image: currentLexeme.images ? currentLexeme.images.value.split(', ')[0] : ''
                    });
                  }
                case 1:
                  return _context5.a(2);
              }
            }, _loop3);
          });
          _iterator5.s();
        case 9:
          if ((_step5 = _iterator5.n()).done) {
            _context6.n = 11;
            break;
          }
          return _context6.d(_regeneratorValues(_loop3()), 10);
        case 10:
          _context6.n = 9;
          break;
        case 11:
          _context6.n = 13;
          break;
        case 12:
          _context6.p = 12;
          _t5 = _context6.v;
          _iterator5.e(_t5);
        case 13:
          _context6.p = 13;
          _iterator5.f();
          return _context6.f(13);
        case 14:
          _context6.n = 16;
          break;
        case 15:
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 16:
          _context6.n = 41;
          break;
        case 17:
          _context6.n = 18;
          return _models.Language.findOne({
            attributes: ['id', 'code', 'externalId', 'title'],
            where: {
              code: languageCode
            },
            transaction: transaction
          });
        case 18:
          _existingLanguage3 = _context6.v;
          if (_existingLanguage3) {
            _context6.n = 19;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_NOT_FOUND;
        case 19:
          _context6.n = 20;
          return _models.LanguageActivity.findOne({
            include: [{
              attributes: [],
              model: _models.Language,
              where: {
                id: _existingLanguage3.id
              },
              as: 'language',
              required: true
            }, {
              attributes: [],
              model: _models.Activity,
              where: {
                type: _constants["default"].ACTIVITY.HYPHENATION
              },
              as: 'activity',
              required: true
            }],
            transaction: transaction
          });
        case 20:
          languageActivity = _context6.v;
          if (languageActivity) {
            _context6.n = 21;
            break;
          }
          throw _status["default"].ERROR.ACTIVITY_NOT_FOUND;
        case 21:
          _context6.n = 22;
          return _models.Contribution.create({
            userId: loggedInUser.id,
            externalUserId: loggedInUser.externalId,
            startTime: new Date(),
            externalLanguageId: _existingLanguage3.externalId,
            status: _constants["default"].CONTRIBUTION_STATUS.PENDING,
            activityType: _constants["default"].ACTIVITY.HYPHENATION,
            languageActivityId: languageActivity.id
          }, {
            transaction: transaction
          });
        case 22:
          createdContribution = _context6.v;
          _context6.n = 23;
          return _models.ContributionHyphenationDetail.findAll({
            attributes: ['externalLexemeId'],
            where: {
              externalLanguageId: _existingLanguage3.externalId
              // [Op.or]: [
              //   { status: Constant.CONTRIBUTION_DETAIL_STATUS.PENDING },
              //   { 
              //     status: Constant.CONTRIBUTION_DETAIL_STATUS.NO_ITEM,
              //     '$contribution.external_user_id$': loggedInUser.externalId,
              //   },
              // ],
            },
            // include: [
            //   {
            //     model: Contribution,
            //     as: 'contribution',
            //     attributes: [],
            //   }
            // ],
            lock: transaction.LOCK.UPDATE,
            transaction: transaction
          });
        case 23:
          ongoingLexemeContributions = _context6.v;
          // Generate SPARQL query to exclude already worked on lexemes
          excludeLexemeString = '';
          if (ongoingLexemeContributions.length > 0) {
            ongoingLexemeContributionsMapping = ongoingLexemeContributions.map(function (excludeData) {
              return "wd:".concat(excludeData.externalLexemeId);
            });
            excludeLexemeString = ongoingLexemeContributionsMapping.join(", ");
          }

          // Fetch random lexemes for contribution
          _context6.n = 24;
          return (0, _sparql.generateRandomHyphenationLexemeQuery)({
            languageCode: _existingLanguage3.code,
            languageId: _existingLanguage3.externalId,
            exclude: excludeLexemeString,
            displayLanguage: loggedInUser.displayLanguageCode
          });
        case 24:
          _query3 = _context6.v;
        case 25:
          if (!existingLexeme) {
            _context6.n = 39;
            break;
          }
          orderNumber = 1;
          _context6.n = 26;
          return (0, _sparql.simpleQuery)(_query3);
        case 26:
          _queryResponse3 = _context6.v;
          if (!(_queryResponse3.results && _queryResponse3.results.bindings && _queryResponse3.results.bindings.length > 0)) {
            _context6.n = 37;
            break;
          }
          randomLexeme = _queryResponse3.results.bindings;
          _iterator6 = _createForOfIteratorHelper(randomLexeme);
          _context6.p = 27;
          _iterator6.s();
        case 28:
          if ((_step6 = _iterator6.n()).done) {
            _context6.n = 33;
            break;
          }
          lexemeData = _step6.value;
          _context6.n = 29;
          return _models.ContributionHyphenationDetail.findOne({
            where: {
              externalLexemeId: lexemeData.lexemeLabel.value
              // [Op.or]: [
              //   { status: Constant.CONTRIBUTION_DETAIL_STATUS.PENDING },
              //   { 
              //     status: Constant.CONTRIBUTION_DETAIL_STATUS.NO_ITEM,
              //     '$contribution.external_user_id$': loggedInUser.externalId,
              //   },
              // ],
            },
            // include: [
            //   {
            //     model: Contribution,
            //     as: 'contribution',
            //     attributes: [],
            //   }
            // ],
            attributes: ['externalLexemeId'],
            lock: transaction.LOCK.UPDATE,
            transaction: transaction
          });
        case 29:
          existingLexemeContributionHyphenationDetail = _context6.v;
          if (!existingLexemeContributionHyphenationDetail) {
            _context6.n = 30;
            break;
          }
          existingLexeme = true;
          return _context6.a(3, 33);
        case 30:
          contributionHyphenationDetailData = {
            contributionId: createdContribution.id,
            externalLexemeId: lexemeData.lexemeLabel.value,
            externalLexemeFormId: lexemeData.formLabel.value,
            externalLanguageId: _existingLanguage3.externalId,
            externalCategoryId: lexemeData.categoryQID.value,
            language: _existingLanguage3,
            lemma: lexemeData.lemma.value,
            category: lexemeData.categoryLabel.value,
            status: "pending",
            gloss: lexemeData.gloss ? lexemeData.gloss.value : '',
            order: orderNumber,
            image: lexemeData.images ? lexemeData.images.value.split(', ')[0] : ''
          };
          _context6.n = 31;
          return _models.ContributionHyphenationDetail.create(contributionHyphenationDetailData, {
            transaction: transaction
          });
        case 31:
          createdContributionHyphenationDetail = _context6.v;
          // set lexeme detail
          contributionHyphenationDetailData.id = createdContributionHyphenationDetail.id;
          createdContributionHyphenationDetails.push(contributionHyphenationDetailData);

          // increment order number;
          orderNumber++;
        case 32:
          _context6.n = 28;
          break;
        case 33:
          _context6.n = 35;
          break;
        case 34:
          _context6.p = 34;
          _t6 = _context6.v;
          _iterator6.e(_t6);
        case 35:
          _context6.p = 35;
          _iterator6.f();
          return _context6.f(35);
        case 36:
          existingLexeme = false;
          _context6.n = 38;
          break;
        case 37:
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 38:
          _context6.n = 25;
          break;
        case 39:
          if (!(createdContributionHyphenationDetails.length < 1)) {
            _context6.n = 40;
            break;
          }
          throw _status["default"].ERROR.LEXEMES_NOT_FOUND;
        case 40:
          _context6.n = 41;
          return _models.User.update({
            languageId: _existingLanguage3.id,
            languageCode: languageCode,
            activityType: _constants["default"].ACTIVITY.HYPHENATION
          }, {
            where: {
              id: loggedInUser.id
            },
            transaction: transaction
          });
        case 41:
          return _context6.a(2, createdContributionHyphenationDetails);
      }
    }, _callee3, null, [[27, 34, 35, 36], [8, 12, 13, 14]]);
  }));
  return _startContributionHyphenation.apply(this, arguments);
}
function startContribution(_x4, _x5) {
  return _startContribution.apply(this, arguments);
}
/**
 * Retrieves detailed information for a Connect contribution
 * This function handles fetching and formatting detailed information about a lexeme's connect contribution,
 * including its senses, glosses, and related Wikidata items.
 * 
 * The function:
 * 1. Validates the contribution detail exists and belongs to the user
 * 2. Fetches lexeme details from Wikidata
 * 3. Extracts lemma information
 * 4. Builds a comprehensive response with:
 *    - Basic lexeme info (lemma, category, language)
 *    - Characteristics and usage examples
 *    - Combines lexemes information
 *    - Detailed sense information including:
 *      - Glosses in different languages
 *      - Images
 *      - Language style
 *      - Field of usage
 *      - Location of sense usage
 *      - Semantic gender
 *      - Antonyms and synonyms
 *      - Gloss quotes
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - params: URL parameters with:
 *     - id: Contribution detail ID
 *     - contributionId: Parent contribution ID
 * @param {Object} res - Express response object
 * @returns {Object} Response containing detailed lexeme information
 * @throws {Error} If contribution detail not found
 */
function _startContribution() {
  _startContribution = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(req, res) {
    var transaction, loggedInUser, _req$body, languageCode, activityType, contributionDetails, ongoingContribution, _t7;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          _context7.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context7.v;
          _context7.p = 2;
          loggedInUser = req.loggedInUser;
          _req$body = req.body, languageCode = _req$body.languageCode, activityType = _req$body.activityType;
          contributionDetails = []; // Check for any ongoing contribution
          _context7.n = 3;
          return _models.Contribution.findOne({
            where: {
              userId: loggedInUser.id,
              status: _constants["default"].CONTRIBUTION_STATUS.PENDING
            },
            transaction: transaction
          });
        case 3:
          ongoingContribution = _context7.v;
          if (!(activityType === _constants["default"].ACTIVITY.CONNECT)) {
            _context7.n = 5;
            break;
          }
          _context7.n = 4;
          return startContributionConnect({
            transaction: transaction,
            ongoingContribution: ongoingContribution,
            loggedInUser: loggedInUser,
            languageCode: languageCode
          });
        case 4:
          contributionDetails = _context7.v;
          _context7.n = 9;
          break;
        case 5:
          if (!(activityType === _constants["default"].ACTIVITY.SCRIPT)) {
            _context7.n = 7;
            break;
          }
          _context7.n = 6;
          return startContributionScript({
            transaction: transaction,
            ongoingContribution: ongoingContribution,
            loggedInUser: loggedInUser,
            languageCode: languageCode
          });
        case 6:
          contributionDetails = _context7.v;
          _context7.n = 9;
          break;
        case 7:
          if (!(activityType === _constants["default"].ACTIVITY.HYPHENATION)) {
            _context7.n = 9;
            break;
          }
          _context7.n = 8;
          return startContributionHyphenation({
            transaction: transaction,
            ongoingContribution: ongoingContribution,
            loggedInUser: loggedInUser,
            languageCode: languageCode
          });
        case 8:
          contributionDetails = _context7.v;
        case 9:
          _context7.n = 10;
          return transaction.commit();
        case 10:
          return _context7.a(2, (0, _output.responseSuccess)(res, contributionDetails));
        case 11:
          _context7.p = 11;
          _t7 = _context7.v;
          _context7.n = 12;
          return transaction.rollback();
        case 12:
          return _context7.a(2, (0, _output.responseError)(res, _t7));
      }
    }, _callee4, null, [[2, 11]]);
  }));
  return _startContribution.apply(this, arguments);
}
function getContributionConnectDetail(_x6, _x7) {
  return _getContributionConnectDetail.apply(this, arguments);
}
/**
 * Retrieves detailed information for a Script contribution
 * This function handles fetching and formatting detailed information about a lexeme's script contribution,
 * focusing on script variants and their associated information.
 * 
 * The function:
 * 1. Validates the contribution detail exists and belongs to the user
 * 2. Fetches language variant information
 * 3. Retrieves lexeme details from Wikidata
 * 4. Builds a comprehensive response with:
 *    - Basic lexeme info (lemma, category, language)
 *    - Language variant details
 *    - For each sense:
 *      - Glosses in different languages
 *      - Images
 *      - Item for this sense
 *      - Language style
 *      - Field of usage
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - params: URL parameters with:
 *     - id: Contribution detail ID
 *     - contributionId: Parent contribution ID
 * @param {Object} res - Express response object
 * @returns {Object} Response containing detailed lexeme information with script details
 * @throws {Error} If contribution detail not found
 */
function _getContributionConnectDetail() {
  _getContributionConnectDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(req, res) {
    var transaction, params, loggedInUser, id, contributionId, contributionConnectDetail, lexemeDetail, lemma, lemmaValues, lexemeResponse, lexemeCategoryId, lexemeCategory, hasCharacteristics, _iterator7, _step7, hasCharacteristicsData, _hasCharacteristicsDe, _hasCharacteristicsDe2, _hasCharacteristicsDe3, hasCharacteristicsId, hasCharacteristicsDetail, usageExamples, _iterator8, _step8, usageExamplesData, combinesLexemes, _iterator9, _step9, combinesLexemesData, combinesLexemesId, combinesLexemesDetail, combineLexemeLemma, combineLexemeLemmaValues, senseNumber, _iterator0, _step0, lexemeSense, gloss, images, tempImages, _iterator1, _step1, imageDetail, _i, _Object$entries, _Object$entries$_i, key, value, languageStyle, _iterator10, _step10, languageStyleData, _languageStyleDetail$, _languageStyleDetail$2, _languageStyleDetail$3, languageStyleId, languageStyleDetail, fieldOfUsage, _iterator11, _step11, fieldOfUsageData, _fieldOfUsageDetail$e, _fieldOfUsageDetail$e2, _fieldOfUsageDetail$e3, fieldOfUsageId, fieldOfUsageDetail, locationOfSenseUsage, _iterator12, _step12, locationOfSenseUsageData, _locationOfSenseUsage, _locationOfSenseUsage2, _locationOfSenseUsage3, locationOfSenseUsageId, locationOfSenseUsageDetail, semanticGender, _iterator13, _step13, semanticGenderData, _semanticGenderDetail, _semanticGenderDetail2, _semanticGenderDetail3, semanticGenderId, semanticGenderDetail, antonym, _iterator14, _step14, antonymData, antonymId, antonymDetail, antonymLemma, antonymLemmaValues, synonym, _iterator15, _step15, synonymData, synonymId, synonymDetail, synonymLemma, synonymLemmaValues, glossQuotes, _iterator16, _step16, glossQuoteDetail, otherSense, glossKey, itemForThisSense, _iterator17, _step17, itemForThisSenseData, _itemForThisSenseDeta, _itemForThisSenseDeta2, _itemForThisSenseDeta3, _itemForThisSenseId, itemForThisSenseDetail, _t8, _t9, _t0, _t1, _t10, _t11, _t12, _t13, _t14, _t15, _t16, _t17, _t18;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.p = _context8.n) {
        case 0:
          _context8.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context8.v;
          _context8.p = 2;
          params = req.params, loggedInUser = req.loggedInUser;
          id = params.id, contributionId = params.contributionId; // Find contribution detail with validation
          _context8.n = 3;
          return _models.ContributionConnectDetail.findOne({
            where: {
              id: id
            },
            include: {
              model: _models.Contribution,
              as: 'contribution',
              required: true,
              where: {
                userId: loggedInUser.id,
                status: _constants["default"].CONTRIBUTION_STATUS.PENDING
              }
            },
            transaction: transaction
          });
        case 3:
          contributionConnectDetail = _context8.v;
          if (contributionConnectDetail) {
            _context8.n = 4;
            break;
          }
          throw _status["default"].ERROR.CONTRIBUTION_DETAIL_NOT_FOUND;
        case 4:
          _context8.n = 5;
          return (0, _wikidata.getEntityDetail)({
            entityId: contributionConnectDetail.externalLexemeId,
            language: loggedInUser.languageCode,
            uselang: loggedInUser.languageCode
          });
        case 5:
          lexemeDetail = _context8.v;
          // Extract lemma information
          lemma = '';
          if (lexemeDetail.entities[contributionConnectDetail.externalLexemeId].lemmas) {
            lemmaValues = Object.values(lexemeDetail.entities[contributionConnectDetail.externalLexemeId].lemmas).map(function (lemma) {
              return lemma.value;
            });
            lemma = lemmaValues.join(' / ');
          }

          // Prepare response object
          lexemeResponse = {
            id: id,
            contributionId: contributionId,
            externalLexemeId: contributionConnectDetail.externalLexemeId,
            externalLexemeSenseId: contributionConnectDetail.externalLexemeSenseId,
            lemma: lemma,
            externalCategoryId: lexemeDetail.entities[contributionConnectDetail.externalLexemeId].lexicalCategory,
            category: "",
            externalLanguageId: lexemeDetail.entities[contributionConnectDetail.externalLexemeId].language,
            hasCharacteristics: null,
            usageExamples: null,
            combinesLexemes: null,
            sense: null,
            otherSenses: []
          }; // Fetch category information
          lexemeCategoryId = lexemeDetail.entities[contributionConnectDetail.externalLexemeId].lexicalCategory;
          _context8.n = 6;
          return (0, _wikidata.getEntityDetail)({
            entityId: lexemeCategoryId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 6:
          lexemeCategory = _context8.v;
          lexemeResponse.category = lexemeCategory.entities[lexemeCategoryId].labels[loggedInUser.displayLanguageCode] ? lexemeCategory.entities[lexemeCategoryId].labels[loggedInUser.displayLanguageCode].value : '';

          // Fetch characteristics information
          if (!(lexemeDetail.entities[contributionConnectDetail.externalLexemeId].claims && lexemeDetail.entities[contributionConnectDetail.externalLexemeId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.HAS_CHARACTERISTICS])) {
            _context8.n = 15;
            break;
          }
          hasCharacteristics = [];
          _iterator7 = _createForOfIteratorHelper(lexemeDetail.entities[contributionConnectDetail.externalLexemeId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.HAS_CHARACTERISTICS]);
          _context8.p = 7;
          _iterator7.s();
        case 8:
          if ((_step7 = _iterator7.n()).done) {
            _context8.n = 11;
            break;
          }
          hasCharacteristicsData = _step7.value;
          if (!hasCharacteristicsData.mainsnak.datavalue.value.id) {
            _context8.n = 10;
            break;
          }
          hasCharacteristicsId = hasCharacteristicsData.mainsnak.datavalue.value.id;
          _context8.n = 9;
          return (0, _wikidata.getEntityDetail)({
            entityId: hasCharacteristicsId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 9:
          hasCharacteristicsDetail = _context8.v;
          hasCharacteristics.push({
            id: hasCharacteristicsData.mainsnak.datavalue.value.id,
            value: (hasCharacteristicsDetail === null || hasCharacteristicsDetail === void 0 || (_hasCharacteristicsDe = hasCharacteristicsDetail.entities) === null || _hasCharacteristicsDe === void 0 || (_hasCharacteristicsDe = _hasCharacteristicsDe[hasCharacteristicsId]) === null || _hasCharacteristicsDe === void 0 || (_hasCharacteristicsDe = _hasCharacteristicsDe.labels) === null || _hasCharacteristicsDe === void 0 || (_hasCharacteristicsDe = _hasCharacteristicsDe[loggedInUser.languageCode]) === null || _hasCharacteristicsDe === void 0 ? void 0 : _hasCharacteristicsDe.value) || (hasCharacteristicsDetail === null || hasCharacteristicsDetail === void 0 || (_hasCharacteristicsDe2 = hasCharacteristicsDetail.entities) === null || _hasCharacteristicsDe2 === void 0 || (_hasCharacteristicsDe2 = _hasCharacteristicsDe2[hasCharacteristicsId]) === null || _hasCharacteristicsDe2 === void 0 || (_hasCharacteristicsDe2 = _hasCharacteristicsDe2.labels) === null || _hasCharacteristicsDe2 === void 0 || (_hasCharacteristicsDe2 = _hasCharacteristicsDe2[loggedInUser.displayLanguageCode]) === null || _hasCharacteristicsDe2 === void 0 ? void 0 : _hasCharacteristicsDe2.value) || (hasCharacteristicsDetail === null || hasCharacteristicsDetail === void 0 || (_hasCharacteristicsDe3 = hasCharacteristicsDetail.entities) === null || _hasCharacteristicsDe3 === void 0 || (_hasCharacteristicsDe3 = _hasCharacteristicsDe3[hasCharacteristicsId]) === null || _hasCharacteristicsDe3 === void 0 || (_hasCharacteristicsDe3 = _hasCharacteristicsDe3.labels) === null || _hasCharacteristicsDe3 === void 0 || (_hasCharacteristicsDe3 = _hasCharacteristicsDe3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _hasCharacteristicsDe3 === void 0 ? void 0 : _hasCharacteristicsDe3.value) || ''
          });
        case 10:
          _context8.n = 8;
          break;
        case 11:
          _context8.n = 13;
          break;
        case 12:
          _context8.p = 12;
          _t8 = _context8.v;
          _iterator7.e(_t8);
        case 13:
          _context8.p = 13;
          _iterator7.f();
          return _context8.f(13);
        case 14:
          if (hasCharacteristics.length > 0) {
            lexemeResponse.hasCharacteristics = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.HAS_CHARACTERISTICS,
              data: hasCharacteristics
            };
          }
        case 15:
          // get usage example data
          if (lexemeDetail.entities[contributionConnectDetail.externalLexemeId].claims && lexemeDetail.entities[contributionConnectDetail.externalLexemeId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.USAGE_EXAMPLE]) {
            usageExamples = [];
            _iterator8 = _createForOfIteratorHelper(lexemeDetail.entities[contributionConnectDetail.externalLexemeId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.USAGE_EXAMPLE]);
            try {
              for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
                usageExamplesData = _step8.value;
                if (usageExamplesData.mainsnak.datavalue.value && usageExamplesData.qualifiers && usageExamplesData.qualifiers[_constants["default"].WIKIDATA_PROPERTY_CODE.SUBJECT_SENSE]) {
                  if (usageExamplesData.qualifiers[_constants["default"].WIKIDATA_PROPERTY_CODE.SUBJECT_SENSE].some(function (qualifier) {
                    var _qualifier$datavalue;
                    return ((_qualifier$datavalue = qualifier.datavalue) === null || _qualifier$datavalue === void 0 || (_qualifier$datavalue = _qualifier$datavalue.value) === null || _qualifier$datavalue === void 0 ? void 0 : _qualifier$datavalue.id) === contributionConnectDetail.externalLexemeSenseId;
                  })) {
                    usageExamples.push({
                      value: usageExamplesData.mainsnak.datavalue.value.text
                    });
                  }
                }
              }
            } catch (err) {
              _iterator8.e(err);
            } finally {
              _iterator8.f();
            }
            if (usageExamples.length > 0) {
              lexemeResponse.usageExamples = {
                property: _constants["default"].WIKIDATA_PROPERTY_CODE.USAGE_EXAMPLE,
                data: usageExamples
              };
            }
          }

          // get combines lexemes data
          if (!(lexemeDetail.entities[contributionConnectDetail.externalLexemeId].claims && lexemeDetail.entities[contributionConnectDetail.externalLexemeId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.COMBINES_LEXEMES])) {
            _context8.n = 24;
            break;
          }
          combinesLexemes = [];
          _iterator9 = _createForOfIteratorHelper(lexemeDetail.entities[contributionConnectDetail.externalLexemeId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.COMBINES_LEXEMES]);
          _context8.p = 16;
          _iterator9.s();
        case 17:
          if ((_step9 = _iterator9.n()).done) {
            _context8.n = 20;
            break;
          }
          combinesLexemesData = _step9.value;
          if (!combinesLexemesData.mainsnak.datavalue.value.id) {
            _context8.n = 19;
            break;
          }
          combinesLexemesId = combinesLexemesData.mainsnak.datavalue.value.id;
          _context8.n = 18;
          return (0, _wikidata.getEntityDetail)({
            entityId: combinesLexemesId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 18:
          combinesLexemesDetail = _context8.v;
          combineLexemeLemma = '';
          if (combinesLexemesDetail.entities[combinesLexemesId].lemmas) {
            combineLexemeLemmaValues = Object.values(combinesLexemesDetail.entities[combinesLexemesId].lemmas).map(function (lemma) {
              return lemma.value;
            });
            combineLexemeLemma = combineLexemeLemmaValues.join(' / ');
          }
          combinesLexemes.push({
            id: combinesLexemesData.mainsnak.datavalue.value.id,
            value: combineLexemeLemma
          });
        case 19:
          _context8.n = 17;
          break;
        case 20:
          _context8.n = 22;
          break;
        case 21:
          _context8.p = 21;
          _t9 = _context8.v;
          _iterator9.e(_t9);
        case 22:
          _context8.p = 22;
          _iterator9.f();
          return _context8.f(22);
        case 23:
          if (combinesLexemes.length > 0) {
            lexemeResponse.combinesLexemes = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.COMBINES_LEXEMES,
              data: combinesLexemes
            };
          }
        case 24:
          // set sense number
          senseNumber = 1;
          _iterator0 = _createForOfIteratorHelper(lexemeDetail.entities[contributionConnectDetail.externalLexemeId].senses);
          _context8.p = 25;
          _iterator0.s();
        case 26:
          if ((_step0 = _iterator0.n()).done) {
            _context8.n = 97;
            break;
          }
          lexemeSense = _step0.value;
          // get gloss in user contribution language
          gloss = lexemeSense.glosses && lexemeSense.glosses[loggedInUser.languageCode] ? lexemeSense.glosses[loggedInUser.languageCode].value : ''; // get images
          images = null;
          if (lexemeSense.claims && lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE]) {
            tempImages = [];
            _iterator1 = _createForOfIteratorHelper(lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE]);
            try {
              for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
                imageDetail = _step1.value;
                if (imageDetail.mainsnak.datavalue.value) {
                  tempImages.push({
                    value: imageDetail.mainsnak.datavalue.value,
                    url: "https://commons.wikimedia.org/wiki/Special:FilePath/".concat(imageDetail.mainsnak.datavalue.value)
                  });
                }
              }
            } catch (err) {
              _iterator1.e(err);
            } finally {
              _iterator1.f();
            }
            if (tempImages.length > 0) {
              images = {
                property: _constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE,
                data: tempImages
              };
            }
          }
          if (!(lexemeSense.id === contributionConnectDetail.externalLexemeSenseId)) {
            _context8.n = 81;
            break;
          }
          lexemeResponse.sense = {
            gloss: gloss,
            otherGlosses: [],
            images: images,
            languageStyle: null,
            fieldOfUsage: null,
            locationOfSenseUsage: null,
            semanticGender: null,
            antonym: null,
            synonym: null,
            glossQuotes: null
          };

          // get other gloss in different language than contribution language
          for (_i = 0, _Object$entries = Object.entries(lexemeSense.glosses); _i < _Object$entries.length; _i++) {
            _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2), key = _Object$entries$_i[0], value = _Object$entries$_i[1];
            if (key !== loggedInUser.languageCode) {
              lexemeResponse.sense.otherGlosses.push({
                language: value.language,
                value: value.value
              });
            }
          }

          // get language style
          if (!(lexemeSense.claims && lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.LANGUAGE_STYLE])) {
            _context8.n = 35;
            break;
          }
          languageStyle = [];
          _iterator10 = _createForOfIteratorHelper(lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.LANGUAGE_STYLE]);
          _context8.p = 27;
          _iterator10.s();
        case 28:
          if ((_step10 = _iterator10.n()).done) {
            _context8.n = 31;
            break;
          }
          languageStyleData = _step10.value;
          if (!languageStyleData.mainsnak.datavalue.value.id) {
            _context8.n = 30;
            break;
          }
          languageStyleId = languageStyleData.mainsnak.datavalue.value.id;
          _context8.n = 29;
          return (0, _wikidata.getEntityDetail)({
            entityId: languageStyleId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 29:
          languageStyleDetail = _context8.v;
          languageStyle.push({
            id: languageStyleData.mainsnak.datavalue.value.id,
            value: (languageStyleDetail === null || languageStyleDetail === void 0 || (_languageStyleDetail$ = languageStyleDetail.entities) === null || _languageStyleDetail$ === void 0 || (_languageStyleDetail$ = _languageStyleDetail$[languageStyleId]) === null || _languageStyleDetail$ === void 0 || (_languageStyleDetail$ = _languageStyleDetail$.labels) === null || _languageStyleDetail$ === void 0 || (_languageStyleDetail$ = _languageStyleDetail$[loggedInUser.languageCode]) === null || _languageStyleDetail$ === void 0 ? void 0 : _languageStyleDetail$.value) || (languageStyleDetail === null || languageStyleDetail === void 0 || (_languageStyleDetail$2 = languageStyleDetail.entities) === null || _languageStyleDetail$2 === void 0 || (_languageStyleDetail$2 = _languageStyleDetail$2[languageStyleId]) === null || _languageStyleDetail$2 === void 0 || (_languageStyleDetail$2 = _languageStyleDetail$2.labels) === null || _languageStyleDetail$2 === void 0 || (_languageStyleDetail$2 = _languageStyleDetail$2[loggedInUser.displayLanguageCode]) === null || _languageStyleDetail$2 === void 0 ? void 0 : _languageStyleDetail$2.value) || (languageStyleDetail === null || languageStyleDetail === void 0 || (_languageStyleDetail$3 = languageStyleDetail.entities) === null || _languageStyleDetail$3 === void 0 || (_languageStyleDetail$3 = _languageStyleDetail$3[languageStyleId]) === null || _languageStyleDetail$3 === void 0 || (_languageStyleDetail$3 = _languageStyleDetail$3.labels) === null || _languageStyleDetail$3 === void 0 || (_languageStyleDetail$3 = _languageStyleDetail$3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _languageStyleDetail$3 === void 0 ? void 0 : _languageStyleDetail$3.value) || ''
          });
        case 30:
          _context8.n = 28;
          break;
        case 31:
          _context8.n = 33;
          break;
        case 32:
          _context8.p = 32;
          _t0 = _context8.v;
          _iterator10.e(_t0);
        case 33:
          _context8.p = 33;
          _iterator10.f();
          return _context8.f(33);
        case 34:
          if (languageStyle.length > 0) {
            lexemeResponse.sense.languageStyle = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.LANGUAGE_STYLE,
              data: languageStyle
            };
          }
        case 35:
          if (!(lexemeSense.claims && lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.FIELD_OF_USAGE])) {
            _context8.n = 44;
            break;
          }
          fieldOfUsage = [];
          _iterator11 = _createForOfIteratorHelper(lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.FIELD_OF_USAGE]);
          _context8.p = 36;
          _iterator11.s();
        case 37:
          if ((_step11 = _iterator11.n()).done) {
            _context8.n = 40;
            break;
          }
          fieldOfUsageData = _step11.value;
          if (!fieldOfUsageData.mainsnak.datavalue.value.id) {
            _context8.n = 39;
            break;
          }
          fieldOfUsageId = fieldOfUsageData.mainsnak.datavalue.value.id;
          _context8.n = 38;
          return (0, _wikidata.getEntityDetail)({
            entityId: fieldOfUsageId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 38:
          fieldOfUsageDetail = _context8.v;
          fieldOfUsage.push({
            id: fieldOfUsageData.mainsnak.datavalue.value.id,
            value: (fieldOfUsageDetail === null || fieldOfUsageDetail === void 0 || (_fieldOfUsageDetail$e = fieldOfUsageDetail.entities) === null || _fieldOfUsageDetail$e === void 0 || (_fieldOfUsageDetail$e = _fieldOfUsageDetail$e[fieldOfUsageId]) === null || _fieldOfUsageDetail$e === void 0 || (_fieldOfUsageDetail$e = _fieldOfUsageDetail$e.labels) === null || _fieldOfUsageDetail$e === void 0 || (_fieldOfUsageDetail$e = _fieldOfUsageDetail$e[loggedInUser.languageCode]) === null || _fieldOfUsageDetail$e === void 0 ? void 0 : _fieldOfUsageDetail$e.value) || (fieldOfUsageDetail === null || fieldOfUsageDetail === void 0 || (_fieldOfUsageDetail$e2 = fieldOfUsageDetail.entities) === null || _fieldOfUsageDetail$e2 === void 0 || (_fieldOfUsageDetail$e2 = _fieldOfUsageDetail$e2[fieldOfUsageId]) === null || _fieldOfUsageDetail$e2 === void 0 || (_fieldOfUsageDetail$e2 = _fieldOfUsageDetail$e2.labels) === null || _fieldOfUsageDetail$e2 === void 0 || (_fieldOfUsageDetail$e2 = _fieldOfUsageDetail$e2[loggedInUser.displayLanguageCode]) === null || _fieldOfUsageDetail$e2 === void 0 ? void 0 : _fieldOfUsageDetail$e2.value) || (fieldOfUsageDetail === null || fieldOfUsageDetail === void 0 || (_fieldOfUsageDetail$e3 = fieldOfUsageDetail.entities) === null || _fieldOfUsageDetail$e3 === void 0 || (_fieldOfUsageDetail$e3 = _fieldOfUsageDetail$e3[fieldOfUsageId]) === null || _fieldOfUsageDetail$e3 === void 0 || (_fieldOfUsageDetail$e3 = _fieldOfUsageDetail$e3.labels) === null || _fieldOfUsageDetail$e3 === void 0 || (_fieldOfUsageDetail$e3 = _fieldOfUsageDetail$e3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _fieldOfUsageDetail$e3 === void 0 ? void 0 : _fieldOfUsageDetail$e3.value) || ''
          });
        case 39:
          _context8.n = 37;
          break;
        case 40:
          _context8.n = 42;
          break;
        case 41:
          _context8.p = 41;
          _t1 = _context8.v;
          _iterator11.e(_t1);
        case 42:
          _context8.p = 42;
          _iterator11.f();
          return _context8.f(42);
        case 43:
          if (fieldOfUsage.length > 0) {
            lexemeResponse.sense.fieldOfUsage = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.FIELD_OF_USAGE,
              data: fieldOfUsage
            };
          }
        case 44:
          if (!(lexemeSense.claims && lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.LOCATION_OF_SENSE_USAGE])) {
            _context8.n = 53;
            break;
          }
          locationOfSenseUsage = [];
          _iterator12 = _createForOfIteratorHelper(lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.LOCATION_OF_SENSE_USAGE]);
          _context8.p = 45;
          _iterator12.s();
        case 46:
          if ((_step12 = _iterator12.n()).done) {
            _context8.n = 49;
            break;
          }
          locationOfSenseUsageData = _step12.value;
          if (!locationOfSenseUsageData.mainsnak.datavalue.value.id) {
            _context8.n = 48;
            break;
          }
          locationOfSenseUsageId = locationOfSenseUsageData.mainsnak.datavalue.value.id;
          _context8.n = 47;
          return (0, _wikidata.getEntityDetail)({
            entityId: locationOfSenseUsageId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 47:
          locationOfSenseUsageDetail = _context8.v;
          locationOfSenseUsage.push({
            id: locationOfSenseUsageData.mainsnak.datavalue.value.id,
            value: (locationOfSenseUsageDetail === null || locationOfSenseUsageDetail === void 0 || (_locationOfSenseUsage = locationOfSenseUsageDetail.entities) === null || _locationOfSenseUsage === void 0 || (_locationOfSenseUsage = _locationOfSenseUsage[locationOfSenseUsageId]) === null || _locationOfSenseUsage === void 0 || (_locationOfSenseUsage = _locationOfSenseUsage.labels) === null || _locationOfSenseUsage === void 0 || (_locationOfSenseUsage = _locationOfSenseUsage[loggedInUser.languageCode]) === null || _locationOfSenseUsage === void 0 ? void 0 : _locationOfSenseUsage.value) || (locationOfSenseUsageDetail === null || locationOfSenseUsageDetail === void 0 || (_locationOfSenseUsage2 = locationOfSenseUsageDetail.entities) === null || _locationOfSenseUsage2 === void 0 || (_locationOfSenseUsage2 = _locationOfSenseUsage2[locationOfSenseUsageId]) === null || _locationOfSenseUsage2 === void 0 || (_locationOfSenseUsage2 = _locationOfSenseUsage2.labels) === null || _locationOfSenseUsage2 === void 0 || (_locationOfSenseUsage2 = _locationOfSenseUsage2[loggedInUser.displayLanguageCode]) === null || _locationOfSenseUsage2 === void 0 ? void 0 : _locationOfSenseUsage2.value) || (locationOfSenseUsageDetail === null || locationOfSenseUsageDetail === void 0 || (_locationOfSenseUsage3 = locationOfSenseUsageDetail.entities) === null || _locationOfSenseUsage3 === void 0 || (_locationOfSenseUsage3 = _locationOfSenseUsage3[locationOfSenseUsageId]) === null || _locationOfSenseUsage3 === void 0 || (_locationOfSenseUsage3 = _locationOfSenseUsage3.labels) === null || _locationOfSenseUsage3 === void 0 || (_locationOfSenseUsage3 = _locationOfSenseUsage3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _locationOfSenseUsage3 === void 0 ? void 0 : _locationOfSenseUsage3.value) || ''
          });
        case 48:
          _context8.n = 46;
          break;
        case 49:
          _context8.n = 51;
          break;
        case 50:
          _context8.p = 50;
          _t10 = _context8.v;
          _iterator12.e(_t10);
        case 51:
          _context8.p = 51;
          _iterator12.f();
          return _context8.f(51);
        case 52:
          if (locationOfSenseUsage.length > 0) {
            lexemeResponse.sense.locationOfSenseUsage = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.LOCATION_OF_SENSE_USAGE,
              data: locationOfSenseUsage
            };
          }
        case 53:
          if (!(lexemeSense.claims && lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.SEMANTIC_GENDER])) {
            _context8.n = 62;
            break;
          }
          semanticGender = [];
          _iterator13 = _createForOfIteratorHelper(lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.SEMANTIC_GENDER]);
          _context8.p = 54;
          _iterator13.s();
        case 55:
          if ((_step13 = _iterator13.n()).done) {
            _context8.n = 58;
            break;
          }
          semanticGenderData = _step13.value;
          if (!semanticGenderData.mainsnak.datavalue.value.id) {
            _context8.n = 57;
            break;
          }
          semanticGenderId = semanticGenderData.mainsnak.datavalue.value.id;
          _context8.n = 56;
          return (0, _wikidata.getEntityDetail)({
            entityId: semanticGenderId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 56:
          semanticGenderDetail = _context8.v;
          semanticGender.push({
            id: semanticGenderData.mainsnak.datavalue.value.id,
            value: (semanticGenderDetail === null || semanticGenderDetail === void 0 || (_semanticGenderDetail = semanticGenderDetail.entities) === null || _semanticGenderDetail === void 0 || (_semanticGenderDetail = _semanticGenderDetail[semanticGenderId]) === null || _semanticGenderDetail === void 0 || (_semanticGenderDetail = _semanticGenderDetail.labels) === null || _semanticGenderDetail === void 0 || (_semanticGenderDetail = _semanticGenderDetail[loggedInUser.languageCode]) === null || _semanticGenderDetail === void 0 ? void 0 : _semanticGenderDetail.value) || (semanticGenderDetail === null || semanticGenderDetail === void 0 || (_semanticGenderDetail2 = semanticGenderDetail.entities) === null || _semanticGenderDetail2 === void 0 || (_semanticGenderDetail2 = _semanticGenderDetail2[semanticGenderId]) === null || _semanticGenderDetail2 === void 0 || (_semanticGenderDetail2 = _semanticGenderDetail2.labels) === null || _semanticGenderDetail2 === void 0 || (_semanticGenderDetail2 = _semanticGenderDetail2[loggedInUser.displayLanguageCode]) === null || _semanticGenderDetail2 === void 0 ? void 0 : _semanticGenderDetail2.value) || (semanticGenderDetail === null || semanticGenderDetail === void 0 || (_semanticGenderDetail3 = semanticGenderDetail.entities) === null || _semanticGenderDetail3 === void 0 || (_semanticGenderDetail3 = _semanticGenderDetail3[semanticGenderId]) === null || _semanticGenderDetail3 === void 0 || (_semanticGenderDetail3 = _semanticGenderDetail3.labels) === null || _semanticGenderDetail3 === void 0 || (_semanticGenderDetail3 = _semanticGenderDetail3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _semanticGenderDetail3 === void 0 ? void 0 : _semanticGenderDetail3.value) || ''
          });
        case 57:
          _context8.n = 55;
          break;
        case 58:
          _context8.n = 60;
          break;
        case 59:
          _context8.p = 59;
          _t11 = _context8.v;
          _iterator13.e(_t11);
        case 60:
          _context8.p = 60;
          _iterator13.f();
          return _context8.f(60);
        case 61:
          if (semanticGender.length > 0) {
            lexemeResponse.sense.semanticGender = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.SEMANTIC_GENDER,
              data: semanticGender
            };
          }
        case 62:
          if (!(lexemeSense.claims && lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.ANTONYM])) {
            _context8.n = 71;
            break;
          }
          antonym = [];
          _iterator14 = _createForOfIteratorHelper(lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.ANTONYM]);
          _context8.p = 63;
          _iterator14.s();
        case 64:
          if ((_step14 = _iterator14.n()).done) {
            _context8.n = 67;
            break;
          }
          antonymData = _step14.value;
          if (!antonymData.mainsnak.datavalue.value.id) {
            _context8.n = 66;
            break;
          }
          antonymId = antonymData.mainsnak.datavalue.value.id.split('-')[0];
          _context8.n = 65;
          return (0, _wikidata.getEntityDetail)({
            entityId: antonymId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 65:
          antonymDetail = _context8.v;
          antonymLemma = '';
          if (antonymDetail.entities[antonymId].lemmas) {
            antonymLemmaValues = Object.values(antonymDetail.entities[antonymId].lemmas).map(function (lemma) {
              return lemma.value;
            });
            antonymLemma = antonymLemmaValues.join(' / ');
          }
          antonym.push({
            id: antonymData.mainsnak.datavalue.value.id,
            value: antonymLemma
          });
        case 66:
          _context8.n = 64;
          break;
        case 67:
          _context8.n = 69;
          break;
        case 68:
          _context8.p = 68;
          _t12 = _context8.v;
          _iterator14.e(_t12);
        case 69:
          _context8.p = 69;
          _iterator14.f();
          return _context8.f(69);
        case 70:
          if (antonym.length > 0) {
            lexemeResponse.sense.antonym = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.ANTONYM,
              data: antonym
            };
          }
        case 71:
          if (!(lexemeSense.claims && lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.SYNONYM])) {
            _context8.n = 80;
            break;
          }
          synonym = [];
          _iterator15 = _createForOfIteratorHelper(lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.SYNONYM]);
          _context8.p = 72;
          _iterator15.s();
        case 73:
          if ((_step15 = _iterator15.n()).done) {
            _context8.n = 76;
            break;
          }
          synonymData = _step15.value;
          if (!synonymData.mainsnak.datavalue.value.id) {
            _context8.n = 75;
            break;
          }
          synonymId = synonymData.mainsnak.datavalue.value.id.split('-')[0];
          _context8.n = 74;
          return (0, _wikidata.getEntityDetail)({
            entityId: synonymId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 74:
          synonymDetail = _context8.v;
          synonymLemma = '';
          if (synonymDetail.entities[synonymId].lemmas) {
            synonymLemmaValues = Object.values(synonymDetail.entities[synonymId].lemmas).map(function (lemma) {
              return lemma.value;
            });
            synonymLemma = synonymLemmaValues.join(' / ');
          }
          synonym.push({
            id: synonymData.mainsnak.datavalue.value.id,
            value: synonymLemma
          });
        case 75:
          _context8.n = 73;
          break;
        case 76:
          _context8.n = 78;
          break;
        case 77:
          _context8.p = 77;
          _t13 = _context8.v;
          _iterator15.e(_t13);
        case 78:
          _context8.p = 78;
          _iterator15.f();
          return _context8.f(78);
        case 79:
          if (synonym.length > 0) {
            lexemeResponse.sense.synonym = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.SYNONYM,
              data: synonym
            };
          }
        case 80:
          // get gloss quote
          if (lexemeSense.claims && lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.GLOSS_QUOTE]) {
            glossQuotes = [];
            _iterator16 = _createForOfIteratorHelper(lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.GLOSS_QUOTE]);
            try {
              for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
                glossQuoteDetail = _step16.value;
                if (glossQuoteDetail.mainsnak.datavalue.value) {
                  glossQuotes.push({
                    language: glossQuoteDetail.mainsnak.datavalue.value.language,
                    value: glossQuoteDetail.mainsnak.datavalue.value.text
                  });
                }
              }
            } catch (err) {
              _iterator16.e(err);
            } finally {
              _iterator16.f();
            }
            if (glossQuotes.length > 0) {
              lexemeResponse.sense.glossQuotes = {
                property: _constants["default"].WIKIDATA_PROPERTY_CODE.GLOSS_QUOTE,
                data: glossQuotes
              };
            }
          }
          _context8.n = 95;
          break;
        case 81:
          otherSense = {
            externalLexemeSenseId: lexemeSense.id,
            senseNumber: senseNumber,
            gloss: gloss,
            otherGlosses: [],
            images: images,
            itemForThisSense: null
          }; // get other glosses
          if (!lexemeSense.glosses) {
            _context8.n = 85;
            break;
          }
          _t14 = _regeneratorKeys(lexemeSense.glosses);
        case 82:
          if ((_t15 = _t14()).done) {
            _context8.n = 85;
            break;
          }
          glossKey = _t15.value;
          if (!(glossKey === _constants["default"].DISPLAY_LANGUAGE.EN.ISO && loggedInUser.languageCode !== _constants["default"].DISPLAY_LANGUAGE.EN.ISO)) {
            _context8.n = 83;
            break;
          }
          otherSense.otherGlosses.push({
            language: lexemeSense === null || lexemeSense === void 0 ? void 0 : lexemeSense.glosses[glossKey].language,
            value: lexemeSense === null || lexemeSense === void 0 ? void 0 : lexemeSense.glosses[glossKey].value
          });
          return _context8.a(3, 85);
        case 83:
          if (!(glossKey !== _constants["default"].DISPLAY_LANGUAGE.EN.ISO && glossKey !== loggedInUser.languageCode)) {
            _context8.n = 84;
            break;
          }
          otherSense.otherGlosses.push({
            language: lexemeSense === null || lexemeSense === void 0 ? void 0 : lexemeSense.glosses[glossKey].language,
            value: lexemeSense === null || lexemeSense === void 0 ? void 0 : lexemeSense.glosses[glossKey].value
          });
          return _context8.a(3, 85);
        case 84:
          _context8.n = 82;
          break;
        case 85:
          if (!(lexemeSense.claims && lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.ITEM_FOR_THIS_SENSE])) {
            _context8.n = 94;
            break;
          }
          itemForThisSense = [];
          _iterator17 = _createForOfIteratorHelper(lexemeSense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.ITEM_FOR_THIS_SENSE]);
          _context8.p = 86;
          _iterator17.s();
        case 87:
          if ((_step17 = _iterator17.n()).done) {
            _context8.n = 90;
            break;
          }
          itemForThisSenseData = _step17.value;
          if (!itemForThisSenseData.mainsnak.datavalue.value.id) {
            _context8.n = 89;
            break;
          }
          _itemForThisSenseId = itemForThisSenseData.mainsnak.datavalue.value.id;
          _context8.n = 88;
          return (0, _wikidata.getEntityDetail)({
            entityId: _itemForThisSenseId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 88:
          itemForThisSenseDetail = _context8.v;
          itemForThisSense.push({
            id: itemForThisSenseData.mainsnak.datavalue.value.id,
            value: (itemForThisSenseDetail === null || itemForThisSenseDetail === void 0 || (_itemForThisSenseDeta = itemForThisSenseDetail.entities) === null || _itemForThisSenseDeta === void 0 || (_itemForThisSenseDeta = _itemForThisSenseDeta[_itemForThisSenseId]) === null || _itemForThisSenseDeta === void 0 || (_itemForThisSenseDeta = _itemForThisSenseDeta.labels) === null || _itemForThisSenseDeta === void 0 || (_itemForThisSenseDeta = _itemForThisSenseDeta[loggedInUser.languageCode]) === null || _itemForThisSenseDeta === void 0 ? void 0 : _itemForThisSenseDeta.value) || (itemForThisSenseDetail === null || itemForThisSenseDetail === void 0 || (_itemForThisSenseDeta2 = itemForThisSenseDetail.entities) === null || _itemForThisSenseDeta2 === void 0 || (_itemForThisSenseDeta2 = _itemForThisSenseDeta2[_itemForThisSenseId]) === null || _itemForThisSenseDeta2 === void 0 || (_itemForThisSenseDeta2 = _itemForThisSenseDeta2.labels) === null || _itemForThisSenseDeta2 === void 0 || (_itemForThisSenseDeta2 = _itemForThisSenseDeta2[loggedInUser.displayLanguageCode]) === null || _itemForThisSenseDeta2 === void 0 ? void 0 : _itemForThisSenseDeta2.value) || (itemForThisSenseDetail === null || itemForThisSenseDetail === void 0 || (_itemForThisSenseDeta3 = itemForThisSenseDetail.entities) === null || _itemForThisSenseDeta3 === void 0 || (_itemForThisSenseDeta3 = _itemForThisSenseDeta3[_itemForThisSenseId]) === null || _itemForThisSenseDeta3 === void 0 || (_itemForThisSenseDeta3 = _itemForThisSenseDeta3.labels) === null || _itemForThisSenseDeta3 === void 0 || (_itemForThisSenseDeta3 = _itemForThisSenseDeta3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _itemForThisSenseDeta3 === void 0 ? void 0 : _itemForThisSenseDeta3.value) || ''
          });
        case 89:
          _context8.n = 87;
          break;
        case 90:
          _context8.n = 92;
          break;
        case 91:
          _context8.p = 91;
          _t16 = _context8.v;
          _iterator17.e(_t16);
        case 92:
          _context8.p = 92;
          _iterator17.f();
          return _context8.f(92);
        case 93:
          if (itemForThisSense.length > 0) {
            otherSense.itemForThisSense = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.ITEM_FOR_THIS_SENSE,
              data: itemForThisSense
            };
          }
        case 94:
          lexemeResponse.otherSenses.push(otherSense);
        case 95:
          senseNumber++;
        case 96:
          _context8.n = 26;
          break;
        case 97:
          _context8.n = 99;
          break;
        case 98:
          _context8.p = 98;
          _t17 = _context8.v;
          _iterator0.e(_t17);
        case 99:
          _context8.p = 99;
          _iterator0.f();
          return _context8.f(99);
        case 100:
          _context8.n = 101;
          return transaction.commit();
        case 101:
          return _context8.a(2, (0, _output.responseSuccess)(res, lexemeResponse));
        case 102:
          _context8.p = 102;
          _t18 = _context8.v;
          _context8.n = 103;
          return transaction.rollback();
        case 103:
          return _context8.a(2, (0, _output.responseError)(res, _t18));
      }
    }, _callee5, null, [[86, 91, 92, 93], [72, 77, 78, 79], [63, 68, 69, 70], [54, 59, 60, 61], [45, 50, 51, 52], [36, 41, 42, 43], [27, 32, 33, 34], [25, 98, 99, 100], [16, 21, 22, 23], [7, 12, 13, 14], [2, 102]]);
  }));
  return _getContributionConnectDetail.apply(this, arguments);
}
function getContributionScriptDetail(_x8, _x9) {
  return _getContributionScriptDetail.apply(this, arguments);
}
/**
 * Retrieves detailed information for a Hyphenation contribution
 * This function handles fetching and formatting detailed information about a lexeme's hyphenation contribution,
 * focusing on hyphenation rules and grammatical features.
 * 
 * The function:
 * 1. Validates the contribution detail exists and belongs to the user
 * 2. Fetches language variant information
 * 3. Retrieves lexeme details from Wikidata
 * 4. Builds a comprehensive response with:
 *    - Basic lexeme info (lemma, category, language)
 *    - Language variant details
 *    - Grammatical features for the specific form
 *    - For each sense:
 *      - Glosses in different languages
 *      - Images
 *      - Item for this sense
 *      - Language style
 *      - Field of usage
 * 
 * The key difference from other detail functions is the addition of:
 * - Grammatical features specific to the form being hyphenated
 * - Form-specific information rather than just lexeme-level data
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - params: URL parameters with:
 *     - id: Contribution detail ID
 *     - contributionId: Parent contribution ID
 * @param {Object} res - Express response object
 * @returns {Object} Response containing detailed lexeme information with hyphenation details
 * @throws {Error} If contribution detail not found
 */
function _getContributionScriptDetail() {
  _getContributionScriptDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(req, res) {
    var transaction, params, loggedInUser, id, contributionId, contributionScriptDetail, language, lexemeDetail, lemma, lemmaValues, gloss, lexemeResponse, lexemeCategoryId, lexemeCategory, senseNumber, _iterator18, _step18, sense, statements, images, _iterator19, _step19, imageDetail, itemForThisSense, _iterator20, _step20, itemForThisSenseData, _itemForThisSenseDeta4, _itemForThisSenseDeta5, _itemForThisSenseDeta6, _itemForThisSenseId2, itemForThisSenseDetail, languageStyle, _iterator21, _step21, languageStyleData, _languageStyleDetail$4, _languageStyleDetail$5, _languageStyleDetail$6, languageStyleId, languageStyleDetail, fieldOfUsage, _iterator22, _step22, fieldOfUsageData, _fieldOfUsageDetail$e4, _fieldOfUsageDetail$e5, _fieldOfUsageDetail$e6, fieldOfUsageId, fieldOfUsageDetail, _t19, _t20, _t21, _t22, _t23;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.p = _context9.n) {
        case 0:
          _context9.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context9.v;
          _context9.p = 2;
          params = req.params, loggedInUser = req.loggedInUser;
          id = params.id, contributionId = params.contributionId;
          _context9.n = 3;
          return _models.ContributionScriptDetail.findOne({
            where: {
              id: id
            },
            include: {
              model: _models.Contribution,
              as: 'contribution',
              required: true,
              where: {
                userId: loggedInUser.id,
                status: _constants["default"].CONTRIBUTION_STATUS.PENDING
              }
            },
            transaction: transaction
          });
        case 3:
          contributionScriptDetail = _context9.v;
          if (contributionScriptDetail) {
            _context9.n = 4;
            break;
          }
          throw _status["default"].ERROR.CONTRIBUTION_DETAIL_NOT_FOUND;
        case 4:
          _context9.n = 5;
          return _models.Language.findOne({
            attributes: ['id', 'code', 'externalId', 'title'],
            where: {
              id: loggedInUser.languageId
            },
            include: {
              attributes: ['id', 'code', 'codePreview', 'title'],
              model: _models.LanguageVariant,
              as: 'languageVariant'
            }
          });
        case 5:
          language = _context9.v;
          if (language) {
            _context9.n = 6;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_NOT_FOUND;
        case 6:
          _context9.n = 7;
          return (0, _wikidata.getEntityDetail)({
            entityId: contributionScriptDetail.externalLexemeId,
            language: loggedInUser.languageCode,
            uselang: loggedInUser.languageCode
          });
        case 7:
          lexemeDetail = _context9.v;
          // const lexemeSense = lexemeDetail['entities'][lexemeId]['senses'].find(senseData => senseData['id'] === senseId);
          lemma = '';
          if (lexemeDetail.entities[contributionScriptDetail.externalLexemeId].lemmas) {
            // Extract the values from the object
            lemmaValues = Object.values(lexemeDetail.entities[contributionScriptDetail.externalLexemeId].lemmas).map(function (lemma) {
              return lemma.value;
            }); // Join the values with " / " separator
            lemma = lemmaValues.join(' / ');
          }
          gloss = [];
          lexemeResponse = {
            id: id,
            contributionId: contributionId,
            externalLexemeId: contributionScriptDetail.externalLexemeId,
            externalLanguageId: lexemeDetail.entities[contributionScriptDetail.externalLexemeId].language,
            lemma: lemma,
            externalCategoryId: lexemeDetail.entities[contributionScriptDetail.externalLexemeId].lexicalCategory,
            language: language,
            category: '',
            gloss: '',
            senses: []
          }; // get category value
          lexemeCategoryId = lexemeDetail.entities[contributionScriptDetail.externalLexemeId].lexicalCategory;
          _context9.n = 8;
          return (0, _wikidata.getEntityDetail)({
            entityId: lexemeCategoryId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 8:
          lexemeCategory = _context9.v;
          lexemeResponse.category = lexemeCategory.entities[lexemeCategoryId].labels[loggedInUser.displayLanguageCode] ? lexemeCategory.entities[lexemeCategoryId].labels[loggedInUser.displayLanguageCode].value : '';

          // set sense number
          senseNumber = 1;
          _iterator18 = _createForOfIteratorHelper(lexemeDetail.entities[contributionScriptDetail.externalLexemeId].senses);
          _context9.p = 9;
          _iterator18.s();
        case 10:
          if ((_step18 = _iterator18.n()).done) {
            _context9.n = 39;
            break;
          }
          sense = _step18.value;
          statements = {
            externalLexemeSenseId: sense.id,
            senseNumber: senseNumber,
            gloss: sense.glosses[loggedInUser.languageCode] ? sense.glosses[loggedInUser.languageCode].value : '',
            images: null,
            itemForThisSense: null,
            languageStyle: null,
            fieldOfUsage: null,
            otherGlosses: []
          };
          if (sense.glosses[loggedInUser.languageCode]) {
            gloss.push(sense.glosses[loggedInUser.languageCode].value);
          }
          if (sense.glosses[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) {
            statements.otherGlosses.push({
              language: sense.glosses[_constants["default"].DISPLAY_LANGUAGE.EN.ISO].language,
              value: sense.glosses[_constants["default"].DISPLAY_LANGUAGE.EN.ISO].value
            });
          }
          if (sense.glosses[_constants["default"].DISPLAY_LANGUAGE.ID.ISO]) {
            statements.otherGlosses.push({
              language: sense.glosses[_constants["default"].DISPLAY_LANGUAGE.ID.ISO].language,
              value: sense.glosses[_constants["default"].DISPLAY_LANGUAGE.ID.ISO].value
            });
          }

          // get images
          if (sense.claims && sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE]) {
            images = [];
            _iterator19 = _createForOfIteratorHelper(sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE]);
            try {
              for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
                imageDetail = _step19.value;
                if (imageDetail.mainsnak.datavalue.value) {
                  images.push({
                    value: imageDetail.mainsnak.datavalue.value,
                    url: "https://commons.wikimedia.org/wiki/Special:FilePath/".concat(imageDetail.mainsnak.datavalue.value)
                  });
                }
              }
            } catch (err) {
              _iterator19.e(err);
            } finally {
              _iterator19.f();
            }
            if (images.length > 0) {
              statements.images = {
                property: _constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE,
                data: images
              };
            }
          }

          // get item for this sense
          if (!(sense.claims && sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.ITEM_FOR_THIS_SENSE])) {
            _context9.n = 19;
            break;
          }
          itemForThisSense = [];
          _iterator20 = _createForOfIteratorHelper(sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.ITEM_FOR_THIS_SENSE]);
          _context9.p = 11;
          _iterator20.s();
        case 12:
          if ((_step20 = _iterator20.n()).done) {
            _context9.n = 15;
            break;
          }
          itemForThisSenseData = _step20.value;
          if (!itemForThisSenseData.mainsnak.datavalue.value.id) {
            _context9.n = 14;
            break;
          }
          _itemForThisSenseId2 = itemForThisSenseData.mainsnak.datavalue.value.id;
          _context9.n = 13;
          return (0, _wikidata.getEntityDetail)({
            entityId: _itemForThisSenseId2,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 13:
          itemForThisSenseDetail = _context9.v;
          itemForThisSense.push({
            id: itemForThisSenseData.mainsnak.datavalue.value.id,
            value: (itemForThisSenseDetail === null || itemForThisSenseDetail === void 0 || (_itemForThisSenseDeta4 = itemForThisSenseDetail.entities) === null || _itemForThisSenseDeta4 === void 0 || (_itemForThisSenseDeta4 = _itemForThisSenseDeta4[_itemForThisSenseId2]) === null || _itemForThisSenseDeta4 === void 0 || (_itemForThisSenseDeta4 = _itemForThisSenseDeta4.labels) === null || _itemForThisSenseDeta4 === void 0 || (_itemForThisSenseDeta4 = _itemForThisSenseDeta4[loggedInUser.languageCode]) === null || _itemForThisSenseDeta4 === void 0 ? void 0 : _itemForThisSenseDeta4.value) || (itemForThisSenseDetail === null || itemForThisSenseDetail === void 0 || (_itemForThisSenseDeta5 = itemForThisSenseDetail.entities) === null || _itemForThisSenseDeta5 === void 0 || (_itemForThisSenseDeta5 = _itemForThisSenseDeta5[_itemForThisSenseId2]) === null || _itemForThisSenseDeta5 === void 0 || (_itemForThisSenseDeta5 = _itemForThisSenseDeta5.labels) === null || _itemForThisSenseDeta5 === void 0 || (_itemForThisSenseDeta5 = _itemForThisSenseDeta5[loggedInUser.displayLanguageCode]) === null || _itemForThisSenseDeta5 === void 0 ? void 0 : _itemForThisSenseDeta5.value) || (itemForThisSenseDetail === null || itemForThisSenseDetail === void 0 || (_itemForThisSenseDeta6 = itemForThisSenseDetail.entities) === null || _itemForThisSenseDeta6 === void 0 || (_itemForThisSenseDeta6 = _itemForThisSenseDeta6[_itemForThisSenseId2]) === null || _itemForThisSenseDeta6 === void 0 || (_itemForThisSenseDeta6 = _itemForThisSenseDeta6.labels) === null || _itemForThisSenseDeta6 === void 0 || (_itemForThisSenseDeta6 = _itemForThisSenseDeta6[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _itemForThisSenseDeta6 === void 0 ? void 0 : _itemForThisSenseDeta6.value) || ''
          });
        case 14:
          _context9.n = 12;
          break;
        case 15:
          _context9.n = 17;
          break;
        case 16:
          _context9.p = 16;
          _t19 = _context9.v;
          _iterator20.e(_t19);
        case 17:
          _context9.p = 17;
          _iterator20.f();
          return _context9.f(17);
        case 18:
          if (itemForThisSense.length > 0) {
            statements.itemForThisSense = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.ITEM_FOR_THIS_SENSE,
              data: itemForThisSense
            };
          }
        case 19:
          if (!(sense.claims && sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.LANGUAGE_STYLE])) {
            _context9.n = 28;
            break;
          }
          languageStyle = [];
          _iterator21 = _createForOfIteratorHelper(sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.LANGUAGE_STYLE]);
          _context9.p = 20;
          _iterator21.s();
        case 21:
          if ((_step21 = _iterator21.n()).done) {
            _context9.n = 24;
            break;
          }
          languageStyleData = _step21.value;
          if (!languageStyleData.mainsnak.datavalue.value.id) {
            _context9.n = 23;
            break;
          }
          languageStyleId = languageStyleData.mainsnak.datavalue.value.id;
          _context9.n = 22;
          return (0, _wikidata.getEntityDetail)({
            entityId: languageStyleId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 22:
          languageStyleDetail = _context9.v;
          languageStyle.push({
            id: languageStyleData.mainsnak.datavalue.value.id,
            value: (languageStyleDetail === null || languageStyleDetail === void 0 || (_languageStyleDetail$4 = languageStyleDetail.entities) === null || _languageStyleDetail$4 === void 0 || (_languageStyleDetail$4 = _languageStyleDetail$4[languageStyleId]) === null || _languageStyleDetail$4 === void 0 || (_languageStyleDetail$4 = _languageStyleDetail$4.labels) === null || _languageStyleDetail$4 === void 0 || (_languageStyleDetail$4 = _languageStyleDetail$4[loggedInUser.languageCode]) === null || _languageStyleDetail$4 === void 0 ? void 0 : _languageStyleDetail$4.value) || (languageStyleDetail === null || languageStyleDetail === void 0 || (_languageStyleDetail$5 = languageStyleDetail.entities) === null || _languageStyleDetail$5 === void 0 || (_languageStyleDetail$5 = _languageStyleDetail$5[languageStyleId]) === null || _languageStyleDetail$5 === void 0 || (_languageStyleDetail$5 = _languageStyleDetail$5.labels) === null || _languageStyleDetail$5 === void 0 || (_languageStyleDetail$5 = _languageStyleDetail$5[loggedInUser.displayLanguageCode]) === null || _languageStyleDetail$5 === void 0 ? void 0 : _languageStyleDetail$5.value) || (languageStyleDetail === null || languageStyleDetail === void 0 || (_languageStyleDetail$6 = languageStyleDetail.entities) === null || _languageStyleDetail$6 === void 0 || (_languageStyleDetail$6 = _languageStyleDetail$6[languageStyleId]) === null || _languageStyleDetail$6 === void 0 || (_languageStyleDetail$6 = _languageStyleDetail$6.labels) === null || _languageStyleDetail$6 === void 0 || (_languageStyleDetail$6 = _languageStyleDetail$6[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _languageStyleDetail$6 === void 0 ? void 0 : _languageStyleDetail$6.value) || ''
          });
        case 23:
          _context9.n = 21;
          break;
        case 24:
          _context9.n = 26;
          break;
        case 25:
          _context9.p = 25;
          _t20 = _context9.v;
          _iterator21.e(_t20);
        case 26:
          _context9.p = 26;
          _iterator21.f();
          return _context9.f(26);
        case 27:
          if (languageStyle.length > 0) {
            statements.languageStyle = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.LANGUAGE_STYLE,
              data: languageStyle
            };
          }
        case 28:
          if (!(sense.claims && sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.FIELD_OF_USAGE])) {
            _context9.n = 37;
            break;
          }
          fieldOfUsage = [];
          _iterator22 = _createForOfIteratorHelper(sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.FIELD_OF_USAGE]);
          _context9.p = 29;
          _iterator22.s();
        case 30:
          if ((_step22 = _iterator22.n()).done) {
            _context9.n = 33;
            break;
          }
          fieldOfUsageData = _step22.value;
          if (!fieldOfUsageData.mainsnak.datavalue.value.id) {
            _context9.n = 32;
            break;
          }
          fieldOfUsageId = fieldOfUsageData.mainsnak.datavalue.value.id;
          _context9.n = 31;
          return (0, _wikidata.getEntityDetail)({
            entityId: fieldOfUsageId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 31:
          fieldOfUsageDetail = _context9.v;
          fieldOfUsage.push({
            id: fieldOfUsageData.mainsnak.datavalue.value.id,
            value: (fieldOfUsageDetail === null || fieldOfUsageDetail === void 0 || (_fieldOfUsageDetail$e4 = fieldOfUsageDetail.entities) === null || _fieldOfUsageDetail$e4 === void 0 || (_fieldOfUsageDetail$e4 = _fieldOfUsageDetail$e4[fieldOfUsageId]) === null || _fieldOfUsageDetail$e4 === void 0 || (_fieldOfUsageDetail$e4 = _fieldOfUsageDetail$e4.labels) === null || _fieldOfUsageDetail$e4 === void 0 || (_fieldOfUsageDetail$e4 = _fieldOfUsageDetail$e4[loggedInUser.languageCode]) === null || _fieldOfUsageDetail$e4 === void 0 ? void 0 : _fieldOfUsageDetail$e4.value) || (fieldOfUsageDetail === null || fieldOfUsageDetail === void 0 || (_fieldOfUsageDetail$e5 = fieldOfUsageDetail.entities) === null || _fieldOfUsageDetail$e5 === void 0 || (_fieldOfUsageDetail$e5 = _fieldOfUsageDetail$e5[fieldOfUsageId]) === null || _fieldOfUsageDetail$e5 === void 0 || (_fieldOfUsageDetail$e5 = _fieldOfUsageDetail$e5.labels) === null || _fieldOfUsageDetail$e5 === void 0 || (_fieldOfUsageDetail$e5 = _fieldOfUsageDetail$e5[loggedInUser.displayLanguageCode]) === null || _fieldOfUsageDetail$e5 === void 0 ? void 0 : _fieldOfUsageDetail$e5.value) || (fieldOfUsageDetail === null || fieldOfUsageDetail === void 0 || (_fieldOfUsageDetail$e6 = fieldOfUsageDetail.entities) === null || _fieldOfUsageDetail$e6 === void 0 || (_fieldOfUsageDetail$e6 = _fieldOfUsageDetail$e6[itemForThisSenseId]) === null || _fieldOfUsageDetail$e6 === void 0 || (_fieldOfUsageDetail$e6 = _fieldOfUsageDetail$e6.labels) === null || _fieldOfUsageDetail$e6 === void 0 || (_fieldOfUsageDetail$e6 = _fieldOfUsageDetail$e6[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _fieldOfUsageDetail$e6 === void 0 ? void 0 : _fieldOfUsageDetail$e6.value) || ''
          });
        case 32:
          _context9.n = 30;
          break;
        case 33:
          _context9.n = 35;
          break;
        case 34:
          _context9.p = 34;
          _t21 = _context9.v;
          _iterator22.e(_t21);
        case 35:
          _context9.p = 35;
          _iterator22.f();
          return _context9.f(35);
        case 36:
          if (fieldOfUsage.length > 0) {
            statements.fieldOfUsage = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.FIELD_OF_USAGE,
              data: fieldOfUsage
            };
          }
        case 37:
          lexemeResponse.senses.push(statements);
          senseNumber++;
        case 38:
          _context9.n = 10;
          break;
        case 39:
          _context9.n = 41;
          break;
        case 40:
          _context9.p = 40;
          _t22 = _context9.v;
          _iterator18.e(_t22);
        case 41:
          _context9.p = 41;
          _iterator18.f();
          return _context9.f(41);
        case 42:
          // Join array of gloss to string
          lexemeResponse.gloss = gloss.flat().join('; ');
          _context9.n = 43;
          return transaction.commit();
        case 43:
          return _context9.a(2, (0, _output.responseSuccess)(res, lexemeResponse));
        case 44:
          _context9.p = 44;
          _t23 = _context9.v;
          _context9.n = 45;
          return transaction.rollback();
        case 45:
          return _context9.a(2, (0, _output.responseError)(res, _t23));
      }
    }, _callee6, null, [[29, 34, 35, 36], [20, 25, 26, 27], [11, 16, 17, 18], [9, 40, 41, 42], [2, 44]]);
  }));
  return _getContributionScriptDetail.apply(this, arguments);
}
function getContributionHyphenationDetail(_x0, _x1) {
  return _getContributionHyphenationDetail.apply(this, arguments);
}
/**
 * Updates a Connect contribution detail with new item information
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - params: URL parameters with id
 *   - body: Request body with:
 *     - action: Action to perform (ADD/NO_ITEM/SKIP)
 *     - itemId: Wikidata item ID to link (for ADD action)
 * @param {Object} res - Express response object
 * @returns {Object} Updated contribution detail
 * @throws {Error} If contribution detail not found or update fails
 */
function _getContributionHyphenationDetail() {
  _getContributionHyphenationDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(req, res) {
    var transaction, params, loggedInUser, id, contributionId, contributionHyphenationDetail, language, lexemeDetail, lemma, lemmaValues, gloss, lexemeResponse, lexemeCategoryId, lexemeCategory, senseNumber, _iterator23, _step23, sense, statements, _i2, _Object$entries2, _Object$entries2$_i, key, value, images, _iterator25, _step25, imageDetail, itemForThisSense, _iterator26, _step26, itemForThisSenseData, _itemForThisSenseDeta7, _itemForThisSenseDeta8, _itemForThisSenseDeta9, _itemForThisSenseId3, itemForThisSenseDetail, languageStyle, _iterator27, _step27, languageStyleData, _languageStyleDetail$7, _languageStyleDetail$8, _languageStyleDetail$9, languageStyleId, languageStyleDetail, fieldOfUsage, _iterator28, _step28, fieldOfUsageData, _fieldOfUsageDetail$e7, _fieldOfUsageDetail$e8, _fieldOfUsageDetail$e9, fieldOfUsageId, fieldOfUsageDetail, form, grammaticalFeatures, _iterator24, _step24, _grammaticalFeature$e, _grammaticalFeature$e2, _grammaticalFeature$e3, gramaticalFeatureId, grammaticalFeature, _t24, _t25, _t26, _t27, _t28, _t29;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          _context0.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context0.v;
          _context0.p = 2;
          params = req.params, loggedInUser = req.loggedInUser;
          id = params.id, contributionId = params.contributionId;
          _context0.n = 3;
          return _models.ContributionHyphenationDetail.findOne({
            where: {
              id: id
            },
            include: {
              model: _models.Contribution,
              as: 'contribution',
              required: true,
              where: {
                userId: loggedInUser.id,
                status: _constants["default"].CONTRIBUTION_STATUS.PENDING
              }
            },
            transaction: transaction
          });
        case 3:
          contributionHyphenationDetail = _context0.v;
          if (contributionHyphenationDetail) {
            _context0.n = 4;
            break;
          }
          throw _status["default"].ERROR.CONTRIBUTION_DETAIL_NOT_FOUND;
        case 4:
          _context0.n = 5;
          return _models.Language.findOne({
            attributes: ['id', 'code', 'externalId', 'title'],
            where: {
              id: loggedInUser.languageId
            },
            include: {
              attributes: ['id', 'code', 'codePreview', 'title'],
              model: _models.LanguageVariant,
              as: 'languageVariant'
            }
          });
        case 5:
          language = _context0.v;
          if (language) {
            _context0.n = 6;
            break;
          }
          throw _status["default"].ERROR.LANGUAGE_NOT_FOUND;
        case 6:
          _context0.n = 7;
          return (0, _wikidata.getEntityDetail)({
            entityId: contributionHyphenationDetail.externalLexemeId,
            language: loggedInUser.languageCode,
            uselang: loggedInUser.languageCode
          });
        case 7:
          lexemeDetail = _context0.v;
          // const lexemeSense = lexemeDetail['entities'][lexemeId]['senses'].find(senseData => senseData['id'] === senseId);
          lemma = '';
          if (lexemeDetail.entities[contributionHyphenationDetail.externalLexemeId].lemmas) {
            // Extract the values from the object
            lemmaValues = Object.values(lexemeDetail.entities[contributionHyphenationDetail.externalLexemeId].lemmas).map(function (lemma) {
              return lemma.value;
            }); // Join the values with " / " separator
            lemma = lemmaValues.join(' / ');
          }
          gloss = [];
          lexemeResponse = {
            id: id,
            contributionId: contributionId,
            externalLexemeId: contributionHyphenationDetail.externalLexemeId,
            externalLanguageId: lexemeDetail.entities[contributionHyphenationDetail.externalLexemeId].language,
            lemma: lemma,
            externalCategoryId: lexemeDetail.entities[contributionHyphenationDetail.externalLexemeId].lexicalCategory,
            language: language,
            category: '',
            gloss: '',
            grammaticalFeatures: '',
            senses: []
          }; // get category value
          lexemeCategoryId = lexemeDetail.entities[contributionHyphenationDetail.externalLexemeId].lexicalCategory;
          _context0.n = 8;
          return (0, _wikidata.getEntityDetail)({
            entityId: lexemeCategoryId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 8:
          lexemeCategory = _context0.v;
          lexemeResponse.category = lexemeCategory.entities[lexemeCategoryId].labels[loggedInUser.displayLanguageCode] ? lexemeCategory.entities[lexemeCategoryId].labels[loggedInUser.displayLanguageCode].value : '';

          // set sense number
          senseNumber = 1;
          _iterator23 = _createForOfIteratorHelper(lexemeDetail.entities[contributionHyphenationDetail.externalLexemeId].senses);
          _context0.p = 9;
          _iterator23.s();
        case 10:
          if ((_step23 = _iterator23.n()).done) {
            _context0.n = 39;
            break;
          }
          sense = _step23.value;
          statements = {
            externalLexemeSenseId: sense.id,
            senseNumber: senseNumber,
            gloss: sense.glosses[loggedInUser.languageCode] ? sense.glosses[loggedInUser.languageCode].value : '',
            images: null,
            itemForThisSense: null,
            languageStyle: null,
            fieldOfUsage: null,
            otherGlosses: []
          };
          if (sense.glosses[loggedInUser.languageCode]) {
            gloss.push(sense.glosses[loggedInUser.languageCode].value);
          }

          // Get all other glosses except the user's language
          if (sense.glosses) {
            for (_i2 = 0, _Object$entries2 = Object.entries(sense.glosses); _i2 < _Object$entries2.length; _i2++) {
              _Object$entries2$_i = _slicedToArray(_Object$entries2[_i2], 2), key = _Object$entries2$_i[0], value = _Object$entries2$_i[1];
              if (key !== loggedInUser.languageCode) {
                statements.otherGlosses.push({
                  language: value.language,
                  value: value.value
                });
              }
            }
          }

          // get images
          if (sense.claims && sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE]) {
            images = [];
            _iterator25 = _createForOfIteratorHelper(sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE]);
            try {
              for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
                imageDetail = _step25.value;
                if (imageDetail.mainsnak.datavalue.value) {
                  images.push({
                    value: imageDetail.mainsnak.datavalue.value,
                    url: "https://commons.wikimedia.org/wiki/Special:FilePath/".concat(imageDetail.mainsnak.datavalue.value)
                  });
                }
              }
            } catch (err) {
              _iterator25.e(err);
            } finally {
              _iterator25.f();
            }
            if (images.length > 0) {
              statements.images = {
                property: _constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE,
                data: images
              };
            }
          }

          // get item for this sense
          if (!(sense.claims && sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.ITEM_FOR_THIS_SENSE])) {
            _context0.n = 19;
            break;
          }
          itemForThisSense = [];
          _iterator26 = _createForOfIteratorHelper(sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.ITEM_FOR_THIS_SENSE]);
          _context0.p = 11;
          _iterator26.s();
        case 12:
          if ((_step26 = _iterator26.n()).done) {
            _context0.n = 15;
            break;
          }
          itemForThisSenseData = _step26.value;
          if (!itemForThisSenseData.mainsnak.datavalue.value.id) {
            _context0.n = 14;
            break;
          }
          _itemForThisSenseId3 = itemForThisSenseData.mainsnak.datavalue.value.id;
          _context0.n = 13;
          return (0, _wikidata.getEntityDetail)({
            entityId: _itemForThisSenseId3,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 13:
          itemForThisSenseDetail = _context0.v;
          itemForThisSense.push({
            id: itemForThisSenseData.mainsnak.datavalue.value.id,
            value: (itemForThisSenseDetail === null || itemForThisSenseDetail === void 0 || (_itemForThisSenseDeta7 = itemForThisSenseDetail.entities) === null || _itemForThisSenseDeta7 === void 0 || (_itemForThisSenseDeta7 = _itemForThisSenseDeta7[_itemForThisSenseId3]) === null || _itemForThisSenseDeta7 === void 0 || (_itemForThisSenseDeta7 = _itemForThisSenseDeta7.labels) === null || _itemForThisSenseDeta7 === void 0 || (_itemForThisSenseDeta7 = _itemForThisSenseDeta7[loggedInUser.languageCode]) === null || _itemForThisSenseDeta7 === void 0 ? void 0 : _itemForThisSenseDeta7.value) || (itemForThisSenseDetail === null || itemForThisSenseDetail === void 0 || (_itemForThisSenseDeta8 = itemForThisSenseDetail.entities) === null || _itemForThisSenseDeta8 === void 0 || (_itemForThisSenseDeta8 = _itemForThisSenseDeta8[_itemForThisSenseId3]) === null || _itemForThisSenseDeta8 === void 0 || (_itemForThisSenseDeta8 = _itemForThisSenseDeta8.labels) === null || _itemForThisSenseDeta8 === void 0 || (_itemForThisSenseDeta8 = _itemForThisSenseDeta8[loggedInUser.displayLanguageCode]) === null || _itemForThisSenseDeta8 === void 0 ? void 0 : _itemForThisSenseDeta8.value) || (itemForThisSenseDetail === null || itemForThisSenseDetail === void 0 || (_itemForThisSenseDeta9 = itemForThisSenseDetail.entities) === null || _itemForThisSenseDeta9 === void 0 || (_itemForThisSenseDeta9 = _itemForThisSenseDeta9[_itemForThisSenseId3]) === null || _itemForThisSenseDeta9 === void 0 || (_itemForThisSenseDeta9 = _itemForThisSenseDeta9.labels) === null || _itemForThisSenseDeta9 === void 0 || (_itemForThisSenseDeta9 = _itemForThisSenseDeta9[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _itemForThisSenseDeta9 === void 0 ? void 0 : _itemForThisSenseDeta9.value) || ''
          });
        case 14:
          _context0.n = 12;
          break;
        case 15:
          _context0.n = 17;
          break;
        case 16:
          _context0.p = 16;
          _t24 = _context0.v;
          _iterator26.e(_t24);
        case 17:
          _context0.p = 17;
          _iterator26.f();
          return _context0.f(17);
        case 18:
          if (itemForThisSense.length > 0) {
            statements.itemForThisSense = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.ITEM_FOR_THIS_SENSE,
              data: itemForThisSense
            };
          }
        case 19:
          if (!(sense.claims && sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.LANGUAGE_STYLE])) {
            _context0.n = 28;
            break;
          }
          languageStyle = [];
          _iterator27 = _createForOfIteratorHelper(sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.LANGUAGE_STYLE]);
          _context0.p = 20;
          _iterator27.s();
        case 21:
          if ((_step27 = _iterator27.n()).done) {
            _context0.n = 24;
            break;
          }
          languageStyleData = _step27.value;
          if (!languageStyleData.mainsnak.datavalue.value.id) {
            _context0.n = 23;
            break;
          }
          languageStyleId = languageStyleData.mainsnak.datavalue.value.id;
          _context0.n = 22;
          return (0, _wikidata.getEntityDetail)({
            entityId: languageStyleId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 22:
          languageStyleDetail = _context0.v;
          languageStyle.push({
            id: languageStyleData.mainsnak.datavalue.value.id,
            value: (languageStyleDetail === null || languageStyleDetail === void 0 || (_languageStyleDetail$7 = languageStyleDetail.entities) === null || _languageStyleDetail$7 === void 0 || (_languageStyleDetail$7 = _languageStyleDetail$7[languageStyleId]) === null || _languageStyleDetail$7 === void 0 || (_languageStyleDetail$7 = _languageStyleDetail$7.labels) === null || _languageStyleDetail$7 === void 0 || (_languageStyleDetail$7 = _languageStyleDetail$7[loggedInUser.languageCode]) === null || _languageStyleDetail$7 === void 0 ? void 0 : _languageStyleDetail$7.value) || (languageStyleDetail === null || languageStyleDetail === void 0 || (_languageStyleDetail$8 = languageStyleDetail.entities) === null || _languageStyleDetail$8 === void 0 || (_languageStyleDetail$8 = _languageStyleDetail$8[languageStyleId]) === null || _languageStyleDetail$8 === void 0 || (_languageStyleDetail$8 = _languageStyleDetail$8.labels) === null || _languageStyleDetail$8 === void 0 || (_languageStyleDetail$8 = _languageStyleDetail$8[loggedInUser.displayLanguageCode]) === null || _languageStyleDetail$8 === void 0 ? void 0 : _languageStyleDetail$8.value) || (languageStyleDetail === null || languageStyleDetail === void 0 || (_languageStyleDetail$9 = languageStyleDetail.entities) === null || _languageStyleDetail$9 === void 0 || (_languageStyleDetail$9 = _languageStyleDetail$9[languageStyleId]) === null || _languageStyleDetail$9 === void 0 || (_languageStyleDetail$9 = _languageStyleDetail$9.labels) === null || _languageStyleDetail$9 === void 0 || (_languageStyleDetail$9 = _languageStyleDetail$9[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _languageStyleDetail$9 === void 0 ? void 0 : _languageStyleDetail$9.value) || ''
          });
        case 23:
          _context0.n = 21;
          break;
        case 24:
          _context0.n = 26;
          break;
        case 25:
          _context0.p = 25;
          _t25 = _context0.v;
          _iterator27.e(_t25);
        case 26:
          _context0.p = 26;
          _iterator27.f();
          return _context0.f(26);
        case 27:
          if (languageStyle.length > 0) {
            statements.languageStyle = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.LANGUAGE_STYLE,
              data: languageStyle
            };
          }
        case 28:
          if (!(sense.claims && sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.FIELD_OF_USAGE])) {
            _context0.n = 37;
            break;
          }
          fieldOfUsage = [];
          _iterator28 = _createForOfIteratorHelper(sense.claims[_constants["default"].WIKIDATA_PROPERTY_CODE.FIELD_OF_USAGE]);
          _context0.p = 29;
          _iterator28.s();
        case 30:
          if ((_step28 = _iterator28.n()).done) {
            _context0.n = 33;
            break;
          }
          fieldOfUsageData = _step28.value;
          if (!fieldOfUsageData.mainsnak.datavalue.value.id) {
            _context0.n = 32;
            break;
          }
          fieldOfUsageId = fieldOfUsageData.mainsnak.datavalue.value.id;
          _context0.n = 31;
          return (0, _wikidata.getEntityDetail)({
            entityId: fieldOfUsageId,
            language: loggedInUser.displayLanguageCode,
            uselang: loggedInUser.languageCode
          });
        case 31:
          fieldOfUsageDetail = _context0.v;
          fieldOfUsage.push({
            id: fieldOfUsageData.mainsnak.datavalue.value.id,
            value: (fieldOfUsageDetail === null || fieldOfUsageDetail === void 0 || (_fieldOfUsageDetail$e7 = fieldOfUsageDetail.entities) === null || _fieldOfUsageDetail$e7 === void 0 || (_fieldOfUsageDetail$e7 = _fieldOfUsageDetail$e7[fieldOfUsageId]) === null || _fieldOfUsageDetail$e7 === void 0 || (_fieldOfUsageDetail$e7 = _fieldOfUsageDetail$e7.labels) === null || _fieldOfUsageDetail$e7 === void 0 || (_fieldOfUsageDetail$e7 = _fieldOfUsageDetail$e7[loggedInUser.languageCode]) === null || _fieldOfUsageDetail$e7 === void 0 ? void 0 : _fieldOfUsageDetail$e7.value) || (fieldOfUsageDetail === null || fieldOfUsageDetail === void 0 || (_fieldOfUsageDetail$e8 = fieldOfUsageDetail.entities) === null || _fieldOfUsageDetail$e8 === void 0 || (_fieldOfUsageDetail$e8 = _fieldOfUsageDetail$e8[fieldOfUsageId]) === null || _fieldOfUsageDetail$e8 === void 0 || (_fieldOfUsageDetail$e8 = _fieldOfUsageDetail$e8.labels) === null || _fieldOfUsageDetail$e8 === void 0 || (_fieldOfUsageDetail$e8 = _fieldOfUsageDetail$e8[loggedInUser.displayLanguageCode]) === null || _fieldOfUsageDetail$e8 === void 0 ? void 0 : _fieldOfUsageDetail$e8.value) || (fieldOfUsageDetail === null || fieldOfUsageDetail === void 0 || (_fieldOfUsageDetail$e9 = fieldOfUsageDetail.entities) === null || _fieldOfUsageDetail$e9 === void 0 || (_fieldOfUsageDetail$e9 = _fieldOfUsageDetail$e9[itemForThisSenseId]) === null || _fieldOfUsageDetail$e9 === void 0 || (_fieldOfUsageDetail$e9 = _fieldOfUsageDetail$e9.labels) === null || _fieldOfUsageDetail$e9 === void 0 || (_fieldOfUsageDetail$e9 = _fieldOfUsageDetail$e9[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _fieldOfUsageDetail$e9 === void 0 ? void 0 : _fieldOfUsageDetail$e9.value) || ''
          });
        case 32:
          _context0.n = 30;
          break;
        case 33:
          _context0.n = 35;
          break;
        case 34:
          _context0.p = 34;
          _t26 = _context0.v;
          _iterator28.e(_t26);
        case 35:
          _context0.p = 35;
          _iterator28.f();
          return _context0.f(35);
        case 36:
          if (fieldOfUsage.length > 0) {
            statements.fieldOfUsage = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.FIELD_OF_USAGE,
              data: fieldOfUsage
            };
          }
        case 37:
          lexemeResponse.senses.push(statements);
          senseNumber++;
        case 38:
          _context0.n = 10;
          break;
        case 39:
          _context0.n = 41;
          break;
        case 40:
          _context0.p = 40;
          _t27 = _context0.v;
          _iterator23.e(_t27);
        case 41:
          _context0.p = 41;
          _iterator23.f();
          return _context0.f(41);
        case 42:
          // get gramatical forms
          form = lexemeDetail.entities[contributionHyphenationDetail.externalLexemeId].forms.find(function (form) {
            return form.id === contributionHyphenationDetail.externalLexemeFormId;
          });
          if (!(form && form.grammaticalFeatures)) {
            _context0.n = 51;
            break;
          }
          grammaticalFeatures = [];
          _iterator24 = _createForOfIteratorHelper(form.grammaticalFeatures);
          _context0.p = 43;
          _iterator24.s();
        case 44:
          if ((_step24 = _iterator24.n()).done) {
            _context0.n = 47;
            break;
          }
          gramaticalFeatureId = _step24.value;
          _context0.n = 45;
          return (0, _wikidata.getEntityDetail)({
            entityId: gramaticalFeatureId,
            language: '',
            uselang: ''
          });
        case 45:
          grammaticalFeature = _context0.v;
          grammaticalFeatures.push((grammaticalFeature === null || grammaticalFeature === void 0 || (_grammaticalFeature$e = grammaticalFeature.entities) === null || _grammaticalFeature$e === void 0 || (_grammaticalFeature$e = _grammaticalFeature$e[gramaticalFeatureId]) === null || _grammaticalFeature$e === void 0 || (_grammaticalFeature$e = _grammaticalFeature$e.labels) === null || _grammaticalFeature$e === void 0 || (_grammaticalFeature$e = _grammaticalFeature$e[loggedInUser.languageCode]) === null || _grammaticalFeature$e === void 0 ? void 0 : _grammaticalFeature$e.value) || (grammaticalFeature === null || grammaticalFeature === void 0 || (_grammaticalFeature$e2 = grammaticalFeature.entities) === null || _grammaticalFeature$e2 === void 0 || (_grammaticalFeature$e2 = _grammaticalFeature$e2[gramaticalFeatureId]) === null || _grammaticalFeature$e2 === void 0 || (_grammaticalFeature$e2 = _grammaticalFeature$e2.labels) === null || _grammaticalFeature$e2 === void 0 || (_grammaticalFeature$e2 = _grammaticalFeature$e2[loggedInUser.displayLanguageCode]) === null || _grammaticalFeature$e2 === void 0 ? void 0 : _grammaticalFeature$e2.value) || (grammaticalFeature === null || grammaticalFeature === void 0 || (_grammaticalFeature$e3 = grammaticalFeature.entities) === null || _grammaticalFeature$e3 === void 0 || (_grammaticalFeature$e3 = _grammaticalFeature$e3[gramaticalFeatureId]) === null || _grammaticalFeature$e3 === void 0 || (_grammaticalFeature$e3 = _grammaticalFeature$e3.labels) === null || _grammaticalFeature$e3 === void 0 || (_grammaticalFeature$e3 = _grammaticalFeature$e3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _grammaticalFeature$e3 === void 0 ? void 0 : _grammaticalFeature$e3.value) || '');
        case 46:
          _context0.n = 44;
          break;
        case 47:
          _context0.n = 49;
          break;
        case 48:
          _context0.p = 48;
          _t28 = _context0.v;
          _iterator24.e(_t28);
        case 49:
          _context0.p = 49;
          _iterator24.f();
          return _context0.f(49);
        case 50:
          lexemeResponse.grammaticalFeatures = grammaticalFeatures.flat().join(', ');
        case 51:
          // Join array of gloss to string
          lexemeResponse.gloss = gloss.flat().join('; ');
          _context0.n = 52;
          return transaction.commit();
        case 52:
          return _context0.a(2, (0, _output.responseSuccess)(res, lexemeResponse));
        case 53:
          _context0.p = 53;
          _t29 = _context0.v;
          _context0.n = 54;
          return transaction.rollback();
        case 54:
          return _context0.a(2, (0, _output.responseError)(res, _t29));
      }
    }, _callee7, null, [[43, 48, 49, 50], [29, 34, 35, 36], [20, 25, 26, 27], [11, 16, 17, 18], [9, 40, 41, 42], [2, 53]]);
  }));
  return _getContributionHyphenationDetail.apply(this, arguments);
}
function updateContributionConnectDetail(_x10, _x11) {
  return _updateContributionConnectDetail.apply(this, arguments);
}
/**
 * Updates a Script contribution detail with new lemma information
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - params: URL parameters with id
 *   - body: Request body with:
 *     - action: Action to perform (ADD/SKIP)
 *     - lemma: New lemma text (for ADD action)
 * @param {Object} res - Express response object
 * @returns {Object} Updated contribution detail
 * @throws {Error} If contribution detail not found or update fails
 */
function _updateContributionConnectDetail() {
  _updateContributionConnectDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(req, res) {
    var transaction, loggedInUser, id, _req$body2, action, itemId, contributionConnectDetail, status, externalItemId, csrfToken, _t30;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          _context1.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context1.v;
          _context1.p = 2;
          loggedInUser = req.loggedInUser;
          id = req.params.id;
          _req$body2 = req.body, action = _req$body2.action, itemId = _req$body2.itemId; // Find and validate contribution detail
          _context1.n = 3;
          return _models.ContributionConnectDetail.findOne({
            where: {
              id: id,
              status: _constants["default"].CONTRIBUTION_DETAIL_STATUS.PENDING
            },
            include: {
              model: _models.Contribution,
              as: 'contribution',
              required: true,
              where: {
                externalUserId: loggedInUser.externalId,
                status: _constants["default"].CONTRIBUTION_STATUS.PENDING
              }
            },
            transaction: transaction
          });
        case 3:
          contributionConnectDetail = _context1.v;
          if (contributionConnectDetail) {
            _context1.n = 4;
            break;
          }
          throw _status["default"].ERROR.CONTRIBUTION_DETAIL_NOT_FOUND;
        case 4:
          // Process based on action type
          status = '';
          externalItemId = null;
          if (!(action === _constants["default"].CONTRIBUTION_DETAIL_ACTION.ADD)) {
            _context1.n = 7;
            break;
          }
          _context1.n = 5;
          return (0, _wikidata.getCsrfToken)({
            accessToken: loggedInUser.wikiAccessToken
          });
        case 5:
          csrfToken = _context1.v;
          _context1.n = 6;
          return (0, _wikidata.addItemToLexemeSense)({
            csrfToken: csrfToken,
            accessToken: loggedInUser.wikiAccessToken,
            itemId: itemId,
            senseId: contributionConnectDetail.externalLexemeSenseId
          });
        case 6:
          externalItemId = itemId;
          status = _constants["default"].CONTRIBUTION_DETAIL_STATUS.COMPLETED;
          _context1.n = 8;
          break;
        case 7:
          if (action === _constants["default"].CONTRIBUTION_DETAIL_ACTION.NO_ITEM) {
            status = _constants["default"].CONTRIBUTION_DETAIL_STATUS.NO_ITEM;
          } else {
            status = _constants["default"].CONTRIBUTION_DETAIL_STATUS.SKIPPED;
          }
        case 8:
          _context1.n = 9;
          return contributionConnectDetail.update({
            status: status,
            externalItemId: externalItemId
          }, {
            transaction: transaction
          });
        case 9:
          _context1.n = 10;
          return transaction.commit();
        case 10:
          return _context1.a(2, (0, _output.responseSuccess)(res, contributionConnectDetail));
        case 11:
          _context1.p = 11;
          _t30 = _context1.v;
          _context1.n = 12;
          return transaction.rollback();
        case 12:
          return _context1.a(2, (0, _output.responseError)(res, _t30));
      }
    }, _callee8, null, [[2, 11]]);
  }));
  return _updateContributionConnectDetail.apply(this, arguments);
}
function updateContributionScriptDetail(_x12, _x13) {
  return _updateContributionScriptDetail.apply(this, arguments);
}
function _updateContributionScriptDetail() {
  _updateContributionScriptDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(req, res) {
    var transaction, loggedInUser, id, _req$body3, action, lemma, contributionScriptDetail, status, csrfToken, _t31;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.p = _context10.n) {
        case 0:
          _context10.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context10.v;
          _context10.p = 2;
          loggedInUser = req.loggedInUser;
          id = req.params.id;
          _req$body3 = req.body, action = _req$body3.action, lemma = _req$body3.lemma; // Find and validate contribution detail
          _context10.n = 3;
          return _models.ContributionScriptDetail.findOne({
            where: {
              id: id,
              status: _constants["default"].CONTRIBUTION_DETAIL_STATUS.PENDING
            },
            include: {
              model: _models.Contribution,
              as: 'contribution',
              required: true,
              where: {
                userId: loggedInUser.id,
                status: _constants["default"].CONTRIBUTION_STATUS.PENDING
              }
            },
            transaction: transaction
          });
        case 3:
          contributionScriptDetail = _context10.v;
          if (contributionScriptDetail) {
            _context10.n = 4;
            break;
          }
          throw _status["default"].ERROR.CONTRIBUTION_DETAIL_NOT_FOUND;
        case 4:
          status = '';
          if (!(action === _constants["default"].CONTRIBUTION_DETAIL_ACTION.ADD)) {
            _context10.n = 7;
            break;
          }
          _context10.n = 5;
          return (0, _wikidata.getCsrfToken)({
            accessToken: loggedInUser.wikiAccessToken
          });
        case 5:
          csrfToken = _context10.v;
          _context10.n = 6;
          return (0, _wikidata.addLemmaToLexeme)({
            csrfToken: csrfToken,
            accessToken: loggedInUser.wikiAccessToken,
            lexemeId: contributionScriptDetail.externalLexemeId,
            variantCode: contributionScriptDetail.languageVariantCode,
            lemma: lemma
          });
        case 6:
          status = _constants["default"].CONTRIBUTION_DETAIL_STATUS.COMPLETED;
          _context10.n = 8;
          break;
        case 7:
          status = _constants["default"].CONTRIBUTION_DETAIL_STATUS.SKIPPED;
          lemma = null;
        case 8:
          _context10.n = 9;
          return contributionScriptDetail.update({
            status: status,
            lemmaVariant: lemma
          }, {
            transaction: transaction
          });
        case 9:
          _context10.n = 10;
          return transaction.commit();
        case 10:
          return _context10.a(2, (0, _output.responseSuccess)(res, contributionScriptDetail));
        case 11:
          _context10.p = 11;
          _t31 = _context10.v;
          _context10.n = 12;
          return transaction.rollback();
        case 12:
          return _context10.a(2, (0, _output.responseError)(res, _t31));
      }
    }, _callee9, null, [[2, 11]]);
  }));
  return _updateContributionScriptDetail.apply(this, arguments);
}
function updateContributionHyphenationDetail(_x14, _x15) {
  return _updateContributionHyphenationDetail.apply(this, arguments);
}
/**
 * Ends the current contribution session and cleans up related data
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 * @param {Object} res - Express response object
 * @returns {Object} Success response
 * @throws {Error} If no ongoing contribution found
 */
function _updateContributionHyphenationDetail() {
  _updateContributionHyphenationDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(req, res) {
    var transaction, loggedInUser, id, _req$body4, action, hyphenation, contributionHyphenationDetail, status, csrfToken, _t32;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.p = _context11.n) {
        case 0:
          _context11.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context11.v;
          _context11.p = 2;
          loggedInUser = req.loggedInUser;
          id = req.params.id;
          _req$body4 = req.body, action = _req$body4.action, hyphenation = _req$body4.hyphenation;
          _context11.n = 3;
          return _models.ContributionHyphenationDetail.findOne({
            where: {
              id: id,
              status: _constants["default"].CONTRIBUTION_DETAIL_STATUS.PENDING
            },
            include: {
              model: _models.Contribution,
              as: 'contribution',
              required: true,
              where: {
                userId: loggedInUser.id,
                status: _constants["default"].CONTRIBUTION_STATUS.PENDING
              }
            },
            transaction: transaction
          });
        case 3:
          contributionHyphenationDetail = _context11.v;
          if (contributionHyphenationDetail) {
            _context11.n = 4;
            break;
          }
          throw _status["default"].ERROR.CONTRIBUTION_DETAIL_NOT_FOUND;
        case 4:
          status = '';
          if (!(action === _constants["default"].CONTRIBUTION_DETAIL_ACTION.ADD)) {
            _context11.n = 7;
            break;
          }
          hyphenation = hyphenation.flat().join('‧');
          _context11.n = 5;
          return (0, _wikidata.getCsrfToken)({
            accessToken: loggedInUser.wikiAccessToken
          });
        case 5:
          csrfToken = _context11.v;
          _context11.n = 6;
          return (0, _wikidata.addHyphenationToLexemeForm)({
            csrfToken: csrfToken,
            accessToken: loggedInUser.wikiAccessToken,
            formId: contributionHyphenationDetail.externalLexemeFormId,
            hyphenation: hyphenation
          });
        case 6:
          status = _constants["default"].CONTRIBUTION_DETAIL_STATUS.COMPLETED;
          _context11.n = 8;
          break;
        case 7:
          status = _constants["default"].CONTRIBUTION_DETAIL_STATUS.SKIPPED;
          hyphenation = null;
        case 8:
          _context11.n = 9;
          return contributionHyphenationDetail.update({
            status: status,
            hyphenation: hyphenation
          }, {
            transaction: transaction
          });
        case 9:
          _context11.n = 10;
          return transaction.commit();
        case 10:
          return _context11.a(2, (0, _output.responseSuccess)(res, contributionHyphenationDetail));
        case 11:
          _context11.p = 11;
          _t32 = _context11.v;
          _context11.n = 12;
          return transaction.rollback();
        case 12:
          return _context11.a(2, (0, _output.responseError)(res, _t32));
      }
    }, _callee0, null, [[2, 11]]);
  }));
  return _updateContributionHyphenationDetail.apply(this, arguments);
}
function endContribution(_x16, _x17) {
  return _endContribution.apply(this, arguments);
}
function _endContribution() {
  _endContribution = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(req, res) {
    var transaction, loggedInUser, ongoingContribution, _t33;
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.p = _context12.n) {
        case 0:
          _context12.n = 1;
          return _models.sequelize.transaction();
        case 1:
          transaction = _context12.v;
          _context12.p = 2;
          loggedInUser = req.loggedInUser; // Find ongoing contribution
          _context12.n = 3;
          return _models.Contribution.findOne({
            where: {
              userId: loggedInUser.id,
              status: _constants["default"].CONTRIBUTION_STATUS.PENDING
            },
            transaction: transaction
          });
        case 3:
          ongoingContribution = _context12.v;
          if (ongoingContribution) {
            _context12.n = 4;
            break;
          }
          throw _status["default"].ERROR.ON_GOING_CONTRIBUTION_NOT_FOUND;
        case 4:
          if (!(ongoingContribution.activityType === _constants["default"].ACTIVITY.CONNECT)) {
            _context12.n = 6;
            break;
          }
          _context12.n = 5;
          return _models.ContributionConnectDetail.destroy({
            where: {
              contributionId: ongoingContribution.id,
              status: [_constants["default"].CONTRIBUTION_DETAIL_STATUS.PENDING, _constants["default"].CONTRIBUTION_DETAIL_STATUS.SKIPPED, _constants["default"].CONTRIBUTION_DETAIL_STATUS.COMPLETED]
            },
            transaction: transaction
          });
        case 5:
          _context12.n = 9;
          break;
        case 6:
          if (!(ongoingContribution.activityType === _constants["default"].ACTIVITY.SCRIPT)) {
            _context12.n = 8;
            break;
          }
          _context12.n = 7;
          return _models.ContributionScriptDetail.destroy({
            where: {
              contributionId: ongoingContribution.id,
              status: [_constants["default"].CONTRIBUTION_DETAIL_STATUS.PENDING, _constants["default"].CONTRIBUTION_DETAIL_STATUS.SKIPPED, _constants["default"].CONTRIBUTION_DETAIL_STATUS.COMPLETED]
            },
            transaction: transaction
          });
        case 7:
          _context12.n = 9;
          break;
        case 8:
          if (!(ongoingContribution.activityType === _constants["default"].ACTIVITY.HYPHENATION)) {
            _context12.n = 9;
            break;
          }
          _context12.n = 9;
          return _models.ContributionHyphenationDetail.destroy({
            where: {
              contributionId: ongoingContribution.id,
              status: [_constants["default"].CONTRIBUTION_DETAIL_STATUS.PENDING, _constants["default"].CONTRIBUTION_DETAIL_STATUS.SKIPPED, _constants["default"].CONTRIBUTION_DETAIL_STATUS.COMPLETED]
            },
            transaction: transaction
          });
        case 9:
          _context12.n = 10;
          return ongoingContribution.destroy({
            transaction: transaction
          });
        case 10:
          _context12.n = 11;
          return _models.User.update({
            activityType: null
          }, {
            where: {
              id: loggedInUser.id
            },
            transaction: transaction
          });
        case 11:
          _context12.n = 12;
          return transaction.commit();
        case 12:
          return _context12.a(2, (0, _output.responseSuccess)(res, {
            message: 'Contribution ended successfully'
          }));
        case 13:
          _context12.p = 13;
          _t33 = _context12.v;
          _context12.n = 14;
          return transaction.rollback();
        case 14:
          return _context12.a(2, (0, _output.responseError)(res, _t33));
      }
    }, _callee1, null, [[2, 13]]);
  }));
  return _endContribution.apply(this, arguments);
}
//# sourceMappingURL=ContributionController.js.map