"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.addHyphenationToLexemeForm = addHyphenationToLexemeForm;
exports.addItemToLexemeSense = addItemToLexemeSense;
exports.addLemmaToLexeme = addLemmaToLexeme;
exports.getCsrfToken = getCsrfToken;
exports.getEntityDetail = getEntityDetail;
exports.getLanguageList = getLanguageList;
exports.searchEntities = searchEntities;
exports.searchRecommendationEntities = searchRecommendationEntities;
var _qs = _interopRequireDefault(require("qs"));
var _uuid = require("uuid");
var _axios = require("./axios");
var _env = _interopRequireDefault(require("../configs/env.config"));
var _status = _interopRequireDefault(require("./status"));
var _constants = _interopRequireDefault(require("./constants"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function searchEntities(_x) {
  return _searchEntities.apply(this, arguments);
}
function _searchEntities() {
  _searchEntities = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_ref) {
    var _ref$search, search, _ref$language, language, _ref$uselang, uselang, limit, _ref$offset, offset, params, response;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _ref$search = _ref.search, search = _ref$search === void 0 ? '' : _ref$search, _ref$language = _ref.language, language = _ref$language === void 0 ? _constants["default"].DISPLAY_LANGUAGE.ID.ISO : _ref$language, _ref$uselang = _ref.uselang, uselang = _ref$uselang === void 0 ? _constants["default"].DISPLAY_LANGUAGE.ID.ISO : _ref$uselang, limit = _ref.limit, _ref$offset = _ref.offset, offset = _ref$offset === void 0 ? 0 : _ref$offset;
          params = {
            action: 'wbsearchentities',
            search: search,
            format: 'json',
            errorformat: 'plaintext',
            language: language,
            uselang: uselang,
            type: 'item',
            limit: limit,
            "continue": offset
          };
          _context.n = 1;
          return (0, _axios.Get)({
            url: "".concat(_env["default"].wiki.wikidataUrl, "/w/api.php"),
            params: params
          });
        case 1:
          response = _context.v;
          return _context.a(2, response);
      }
    }, _callee);
  }));
  return _searchEntities.apply(this, arguments);
}
;
function searchRecommendationEntities(_x2) {
  return _searchRecommendationEntities.apply(this, arguments);
}
function _searchRecommendationEntities() {
  _searchRecommendationEntities = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(_ref2) {
    var _ref2$search, search, _ref2$language, language, _ref2$uselang, uselang, limit, _ref2$offset, offset, params, response;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _ref2$search = _ref2.search, search = _ref2$search === void 0 ? '' : _ref2$search, _ref2$language = _ref2.language, language = _ref2$language === void 0 ? _constants["default"].DISPLAY_LANGUAGE.ID.ISO : _ref2$language, _ref2$uselang = _ref2.uselang, uselang = _ref2$uselang === void 0 ? _constants["default"].DISPLAY_LANGUAGE.ID.ISO : _ref2$uselang, limit = _ref2.limit, _ref2$offset = _ref2.offset, offset = _ref2$offset === void 0 ? 0 : _ref2$offset;
          params = {
            action: 'query',
            format: 'json',
            generator: 'search',
            converttitles: 1,
            formatversion: 2,
            errorformat: 'plaintext',
            prop: 'entityterms|images|cirrusdoc',
            wbetterms: 'alias|label|description',
            wbetlanguage: language,
            cdincludes: "descriptions.".concat(_constants["default"].DISPLAY_LANGUAGE.EN.ISO, "|labels.").concat(_constants["default"].DISPLAY_LANGUAGE.EN.ISO, "|descriptions.").concat(uselang, "|labels.").concat(uselang),
            // uselang: language,
            gsrsearch: "".concat(search, " -haswbstatement:P31=Q5|P31=Q5633421|P31=Q737498|P31=Q16024164|P31=Q13442814|P31=Q4167410"),
            gsrlimit: limit,
            gsroffset: offset,
            gsrqiprofile: 'classic',
            gsrinfo: 'totalhits'
          };
          _context2.n = 1;
          return (0, _axios.Get)({
            url: "".concat(_env["default"].wiki.wikidataUrl, "/w/api.php"),
            params: params
          });
        case 1:
          response = _context2.v;
          return _context2.a(2, response);
      }
    }, _callee2);
  }));
  return _searchRecommendationEntities.apply(this, arguments);
}
;
function getEntityDetail(_x3) {
  return _getEntityDetail.apply(this, arguments);
}
function _getEntityDetail() {
  _getEntityDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(_ref3) {
    var entityId, _ref3$language, language, _ref3$uselang, uselang, _ref3$props, props, _ref3$format, format, params, response;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          entityId = _ref3.entityId, _ref3$language = _ref3.language, language = _ref3$language === void 0 ? _constants["default"].DISPLAY_LANGUAGE.ID.ISO : _ref3$language, _ref3$uselang = _ref3.uselang, uselang = _ref3$uselang === void 0 ? _constants["default"].DISPLAY_LANGUAGE.ID.ISO : _ref3$uselang, _ref3$props = _ref3.props, props = _ref3$props === void 0 ? 'labels|claims' : _ref3$props, _ref3$format = _ref3.format, format = _ref3$format === void 0 ? 'json' : _ref3$format;
          params = {
            action: 'wbgetentities',
            ids: entityId,
            format: format,
            props: props,
            language: language,
            uselang: uselang
          };
          _context3.n = 1;
          return (0, _axios.Get)({
            url: "".concat(_env["default"].wiki.wikidataUrl, "/w/api.php"),
            params: params
          });
        case 1:
          response = _context3.v;
          if (!(!response || response.error)) {
            _context3.n = 2;
            break;
          }
          throw _status["default"].ERROR.ENTITY_NOT_FOUND(entityId);
        case 2:
          return _context3.a(2, response);
      }
    }, _callee3);
  }));
  return _getEntityDetail.apply(this, arguments);
}
;
function getCsrfToken(_x4) {
  return _getCsrfToken.apply(this, arguments);
}
function _getCsrfToken() {
  _getCsrfToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(_ref4) {
    var accessToken, params, headers, response;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          accessToken = _ref4.accessToken;
          params = {
            action: 'query',
            meta: 'tokens',
            type: 'csrf',
            format: 'json'
          };
          headers = {
            Authorization: "Bearer ".concat(accessToken)
          };
          _context4.n = 1;
          return (0, _axios.Get)({
            url: "".concat(_env["default"].wiki.wikidataUrl, "/w/api.php"),
            params: params,
            headers: headers
          });
        case 1:
          response = _context4.v;
          if (!(!response || response.error)) {
            _context4.n = 2;
            break;
          }
          throw _status["default"].ERROR.FAILED_GET_CSRF_TOKEN;
        case 2:
          return _context4.a(2, response.query.tokens.csrftoken);
      }
    }, _callee4);
  }));
  return _getCsrfToken.apply(this, arguments);
}
function getLanguageList() {
  return _getLanguageList.apply(this, arguments);
}
function _getLanguageList() {
  _getLanguageList = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    var params, response;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          params = {
            action: 'query',
            meta: 'wbcontentlanguages',
            wbclcontext: 'monolingualtext',
            wbclprop: 'code|autonym|name',
            format: 'json'
          };
          _context5.n = 1;
          return (0, _axios.Get)({
            url: "".concat(_env["default"].wiki.wikidataUrl, "/w/api.php"),
            params: params
          });
        case 1:
          response = _context5.v;
          if (!(!response || response.error)) {
            _context5.n = 2;
            break;
          }
          throw _status["default"].ERROR.WIKIDATA_LANGUAGE_NOT_FOUND;
        case 2:
          return _context5.a(2, response.query.wbcontentlanguages);
      }
    }, _callee5);
  }));
  return _getLanguageList.apply(this, arguments);
}
function addItemToLexemeSense(_x5) {
  return _addItemToLexemeSense.apply(this, arguments);
}
function _addItemToLexemeSense() {
  _addItemToLexemeSense = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(_ref5) {
    var accessToken, senseId, itemId, csrfToken, _ref5$ignoreDuplicate, ignoreDuplicate, generatedUUID, claim, body, headers, response;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          accessToken = _ref5.accessToken, senseId = _ref5.senseId, itemId = _ref5.itemId, csrfToken = _ref5.csrfToken, _ref5$ignoreDuplicate = _ref5.ignoreDuplicate, ignoreDuplicate = _ref5$ignoreDuplicate === void 0 ? true : _ref5$ignoreDuplicate;
          generatedUUID = (0, _uuid.v4)();
          claim = {
            type: "statement",
            mainsnak: {
              snaktype: "value",
              property: "P5137",
              datavalue: {
                type: "wikibase-entityid",
                value: {
                  id: itemId
                }
              }
            },
            id: "".concat(senseId, "$").concat(generatedUUID)
          };
          body = {
            action: 'wbsetclaim',
            format: 'json',
            token: csrfToken,
            claim: JSON.stringify(claim),
            errorformat: 'plaintext',
            ignoreduplicatemainsnak: ignoreDuplicate
          };
          headers = {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: "Bearer ".concat(accessToken)
          };
          _context6.n = 1;
          return (0, _axios.Post)({
            url: "".concat(_env["default"].wiki.wikidataUrl, "/w/api.php"),
            data: _qs["default"].stringify(body),
            headers: headers
          });
        case 1:
          response = _context6.v;
          if (!(!response || response.errors)) {
            _context6.n = 2;
            break;
          }
          throw _status["default"].ERROR.FAILED_UPDATE_SENSE_IN_WIKI;
        case 2:
          return _context6.a(2, response);
      }
    }, _callee6);
  }));
  return _addItemToLexemeSense.apply(this, arguments);
}
function addLemmaToLexeme(_x6) {
  return _addLemmaToLexeme.apply(this, arguments);
}
function _addLemmaToLexeme() {
  _addLemmaToLexeme = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(_ref6) {
    var accessToken, lexemeId, variantCode, csrfToken, lemma, entity, body, headers, response;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          accessToken = _ref6.accessToken, lexemeId = _ref6.lexemeId, variantCode = _ref6.variantCode, csrfToken = _ref6.csrfToken, lemma = _ref6.lemma;
          entity = {
            lemmas: _defineProperty({}, variantCode, {
              value: lemma,
              language: variantCode
            })
          };
          body = {
            id: lexemeId,
            action: 'wbeditentity',
            format: 'json',
            token: csrfToken,
            data: JSON.stringify(entity),
            errorformat: 'plaintext'
          };
          headers = {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: "Bearer ".concat(accessToken)
          };
          _context7.n = 1;
          return (0, _axios.Post)({
            url: "".concat(_env["default"].wiki.wikidataUrl, "/w/api.php"),
            data: _qs["default"].stringify(body),
            headers: headers
          });
        case 1:
          response = _context7.v;
          if (!response.errors) {
            _context7.n = 2;
            break;
          }
          throw _status["default"].ERROR.FAILED_UPDATE_SENSE_IN_WIKI;
        case 2:
          return _context7.a(2, response);
      }
    }, _callee7);
  }));
  return _addLemmaToLexeme.apply(this, arguments);
}
function addHyphenationToLexemeForm(_x7) {
  return _addHyphenationToLexemeForm.apply(this, arguments);
}
function _addHyphenationToLexemeForm() {
  _addHyphenationToLexemeForm = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(_ref7) {
    var accessToken, formId, hyphenation, csrfToken, _ref7$ignoreDuplicate, ignoreDuplicate, generatedUUID, claim, body, headers, response;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          accessToken = _ref7.accessToken, formId = _ref7.formId, hyphenation = _ref7.hyphenation, csrfToken = _ref7.csrfToken, _ref7$ignoreDuplicate = _ref7.ignoreDuplicate, ignoreDuplicate = _ref7$ignoreDuplicate === void 0 ? true : _ref7$ignoreDuplicate;
          generatedUUID = (0, _uuid.v4)();
          claim = {
            type: "statement",
            mainsnak: {
              snaktype: "value",
              property: "P5279",
              datavalue: {
                type: "string",
                value: hyphenation
              }
            },
            id: "".concat(formId, "$").concat(generatedUUID)
          };
          body = {
            action: 'wbsetclaim',
            format: 'json',
            token: csrfToken,
            claim: JSON.stringify(claim),
            errorformat: 'plaintext',
            ignoreduplicatemainsnak: ignoreDuplicate
          };
          headers = {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: "Bearer ".concat(accessToken)
          };
          _context8.n = 1;
          return (0, _axios.Post)({
            url: "".concat(_env["default"].wiki.wikidataUrl, "/w/api.php"),
            data: _qs["default"].stringify(body),
            headers: headers
          });
        case 1:
          response = _context8.v;
          if (!(!response || response.errors)) {
            _context8.n = 2;
            break;
          }
          throw _status["default"].ERROR.FAILED_UPDATE_SENSE_IN_WIKI;
        case 2:
          return _context8.a(2, response);
      }
    }, _callee8);
  }));
  return _addHyphenationToLexemeForm.apply(this, arguments);
}
//# sourceMappingURL=wikidata.js.map