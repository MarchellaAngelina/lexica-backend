"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateGetConnectLexemeSenseQuery = generateGetConnectLexemeSenseQuery;
exports.generateGetHyphenationLexemeQuery = generateGetHyphenationLexemeQuery;
exports.generateGetScriptLexemeQuery = generateGetScriptLexemeQuery;
exports.generateRandomConnectLexemeSenseQuery = generateRandomConnectLexemeSenseQuery;
exports.generateRandomHyphenationLexemeQuery = generateRandomHyphenationLexemeQuery;
exports.generateRandomScriptLexemeQuery = generateRandomScriptLexemeQuery;
exports.simpleQuery = simpleQuery;
var _uuid = require("uuid");
var _axios = require("./axios");
var _env = _interopRequireDefault(require("../configs/env.config"));
var _constants = _interopRequireDefault(require("./constants"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function generateRandomConnectLexemeSenseQuery(_x) {
  return _generateRandomConnectLexemeSenseQuery.apply(this, arguments);
}
function _generateRandomConnectLexemeSenseQuery() {
  _generateRandomConnectLexemeSenseQuery = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_ref) {
    var languageId, languageCode, _ref$exclude, exclude, _ref$displayLanguage, displayLanguage, generatedUUID, excludeQuery, query;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          languageId = _ref.languageId, languageCode = _ref.languageCode, _ref$exclude = _ref.exclude, exclude = _ref$exclude === void 0 ? '' : _ref$exclude, _ref$displayLanguage = _ref.displayLanguage, displayLanguage = _ref$displayLanguage === void 0 ? _constants["default"].DISPLAY_LANGUAGE.EN.ISO : _ref$displayLanguage;
          // generate uuid for query
          generatedUUID = (0, _uuid.v4)(); // generate exclude data query
          excludeQuery = exclude ? "FILTER(?sense NOT IN (".concat(exclude, "))") : ''; // generate get random lexeme query
          query = "\n  SELECT ?senseLabel ?lexemeLabel ?categoryLabel ?gloss ?categoryQID\n    (GROUP_CONCAT(DISTINCT ?lemmaString; SEPARATOR = \" / \") AS ?lemma) \n    (GROUP_CONCAT(DISTINCT ?uuidString; SEPARATOR = \" / \") AS ?uuid)\n    (GROUP_CONCAT(DISTINCT ?imageString; SEPARATOR = \", \") AS ?images)\n  WHERE {\n    ?lexeme dct:language wd:".concat(languageId, ";\n      wikibase:lexicalCategory wd:Q1084;\n      wikibase:lexicalCategory ?category;\n      wikibase:lemma ?lemmaString;\n      ontolex:sense ?sense.\n    OPTIONAL { ?sense skos:definition ?gloss. FILTER(LANG(?gloss) = \"").concat(languageCode, "\")}\n    OPTIONAL { ?sense wdt:P18 ?imageString. }\n    MINUS { ?sense wdt:P5137 ?senseItem. }\n    MINUS {\n      ?lexeme ontolex:sense ?senseWithItem.\n      ?senseWithItem wdt:P5137|wdt:P6271|wdt:P6593 [] \n    }\n    ").concat(excludeQuery, "\n    BIND(STRAFTER(STR(?category), \"http://www.wikidata.org/entity/\") AS ?categoryQID)\n    SERVICE wikibase:label { \n      bd:serviceParam wikibase:language \"").concat(displayLanguage, ", [AUTO_LANGUAGE]\".\n    }\n    BIND(UUID() AS ?uuidString)\n  }\n  GROUP BY ?senseLabel ?lexemeLabel ?categoryLabel ?gloss ?categoryQID\n  ORDER BY ?uuid\n  LIMIT ").concat(_env["default"].activity.totalConnectLexemeSense, "\n  #").concat(generatedUUID);
          return _context.a(2, query);
      }
    }, _callee);
  }));
  return _generateRandomConnectLexemeSenseQuery.apply(this, arguments);
}
function generateGetConnectLexemeSenseQuery(_x2) {
  return _generateGetConnectLexemeSenseQuery.apply(this, arguments);
}
function _generateGetConnectLexemeSenseQuery() {
  _generateGetConnectLexemeSenseQuery = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(_ref2) {
    var languageId, languageCode, _ref2$include, include, _ref2$displayLanguage, displayLanguage, includeQuery, query;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          languageId = _ref2.languageId, languageCode = _ref2.languageCode, _ref2$include = _ref2.include, include = _ref2$include === void 0 ? '' : _ref2$include, _ref2$displayLanguage = _ref2.displayLanguage, displayLanguage = _ref2$displayLanguage === void 0 ? _constants["default"].DISPLAY_LANGUAGE.EN.ISO : _ref2$displayLanguage;
          // generate include data query
          includeQuery = include ? "FILTER(?sense IN (".concat(include, "))") : ''; // generate get random lexeme query
          query = "\n  SELECT ?senseLabel ?lexemeLabel ?categoryLabel ?gloss ?categoryQID\n    (GROUP_CONCAT(DISTINCT ?lemmaString; SEPARATOR = \" / \") AS ?lemma) \n    (GROUP_CONCAT(DISTINCT ?uuidString; SEPARATOR = \" / \") AS ?uuid)\n    (GROUP_CONCAT(DISTINCT ?imageString; SEPARATOR = \", \") AS ?images)\n  WHERE {\n    ?lexeme dct:language wd:".concat(languageId, ";\n      wikibase:lexicalCategory wd:Q1084;\n      wikibase:lexicalCategory ?category;\n      wikibase:lemma ?lemmaString;\n      ontolex:sense ?sense.\n    OPTIONAL { ?sense skos:definition ?gloss. FILTER(LANG(?gloss) = \"").concat(languageCode, "\")}\n    OPTIONAL { ?sense wdt:P18 ?imageString. }\n    MINUS { ?sense wdt:P5137 ?senseItem. }\n    MINUS {\n      ?lexeme ontolex:sense ?senseWithItem.\n      ?senseWithItem wdt:P5137|wdt:P6271|wdt:P6593 [] \n    }\n    ").concat(includeQuery, "\n    BIND(STRAFTER(STR(?category), \"http://www.wikidata.org/entity/\") AS ?categoryQID)\n    SERVICE wikibase:label { \n      bd:serviceParam wikibase:language \"").concat(displayLanguage, ", [AUTO_LANGUAGE]\".\n    }\n    BIND(UUID() AS ?uuidString)\n  }\n  GROUP BY ?senseLabel ?lexemeLabel ?categoryLabel ?gloss ?categoryQID");
          return _context2.a(2, query);
      }
    }, _callee2);
  }));
  return _generateGetConnectLexemeSenseQuery.apply(this, arguments);
}
function generateRandomScriptLexemeQuery(_x3) {
  return _generateRandomScriptLexemeQuery.apply(this, arguments);
}
function _generateRandomScriptLexemeQuery() {
  _generateRandomScriptLexemeQuery = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(_ref3) {
    var languageId, variantCode, languageCode, _ref3$exclude, exclude, _ref3$displayLanguage, displayLanguage, generatedUUID, excludeQuery, query;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          languageId = _ref3.languageId, variantCode = _ref3.variantCode, languageCode = _ref3.languageCode, _ref3$exclude = _ref3.exclude, exclude = _ref3$exclude === void 0 ? '' : _ref3$exclude, _ref3$displayLanguage = _ref3.displayLanguage, displayLanguage = _ref3$displayLanguage === void 0 ? _constants["default"].DISPLAY_LANGUAGE.EN.ISO : _ref3$displayLanguage;
          // generate uuid for query
          generatedUUID = (0, _uuid.v4)(); // generate exclude data query
          excludeQuery = exclude ? "FILTER(?lexeme NOT IN (".concat(exclude, "))") : ''; // generate get random lexeme query
          query = "\n  SELECT ?lexemeLabel (GROUP_CONCAT(DISTINCT ?lemmaString; SEPARATOR = \" / \") AS ?lemma) ?categoryLabel ?categoryQID (GROUP_CONCAT(DISTINCT ?glossString; SEPARATOR = \" ; \") AS ?gloss) (GROUP_CONCAT(DISTINCT ?imageString; SEPARATOR = \", \") AS ?image) (GROUP_CONCAT(DISTINCT ?uuidString; SEPARATOR = \" / \") AS ?uuid) WHERE {\n    ?lexeme dct:language wd:".concat(languageId, ";\n      wikibase:lexicalCategory ?category;\n      wikibase:lemma ?lemmaString.\n    FILTER(NOT EXISTS {\n      ?lexeme wikibase:lemma ?variant.\n      FILTER(LANGMATCHES(LANG(?variant), \"").concat(variantCode, "\"))\n    })\n    OPTIONAL {\n      ?lexeme ontolex:sense ?sense.\n      OPTIONAL {\n        ?sense skos:definition ?glossString.\n        FILTER(LANGMATCHES(LANG(?glossString), \"").concat(languageCode, "\"))\n      }\n      OPTIONAL { ?sense wdt:P18 ?imageString. }\n    }\n    ").concat(excludeQuery, "\n    BIND(STRAFTER(STR(?category), \"http://www.wikidata.org/entity/\") AS ?categoryQID)\n    SERVICE SILENT wikibase:label { bd:serviceParam wikibase:language \"").concat(displayLanguage, ", [AUTO_LANGUAGE]\". }\n    BIND(UUID() AS ?uuidString)\n  }\n  GROUP BY ?lexemeLabel ?categoryLabel ?categoryQID\n  ORDER BY (?uuid)\n  LIMIT ").concat(_env["default"].activity.totalScriptLexeme, "\n  #").concat(generatedUUID);
          return _context3.a(2, query);
      }
    }, _callee3);
  }));
  return _generateRandomScriptLexemeQuery.apply(this, arguments);
}
function generateGetScriptLexemeQuery(_x4) {
  return _generateGetScriptLexemeQuery.apply(this, arguments);
}
function _generateGetScriptLexemeQuery() {
  _generateGetScriptLexemeQuery = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(_ref4) {
    var languageId, languageCode, _ref4$include, include, _ref4$displayLanguage, displayLanguage, includeQuery, query;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          languageId = _ref4.languageId, languageCode = _ref4.languageCode, _ref4$include = _ref4.include, include = _ref4$include === void 0 ? '' : _ref4$include, _ref4$displayLanguage = _ref4.displayLanguage, displayLanguage = _ref4$displayLanguage === void 0 ? _constants["default"].DISPLAY_LANGUAGE.EN.ISO : _ref4$displayLanguage;
          // generate include data query
          includeQuery = include ? "FILTER(?lexeme IN (".concat(include, "))") : ''; // generate get random lexeme query
          query = "\n  SELECT ?lexemeLabel (GROUP_CONCAT(DISTINCT ?lemmaString; SEPARATOR = \" / \") AS ?lemma) ?categoryLabel ?categoryQID (GROUP_CONCAT(DISTINCT ?glossString; SEPARATOR = \" ; \") AS ?gloss) (GROUP_CONCAT(DISTINCT ?imageString; SEPARATOR = \", \") AS ?image) (GROUP_CONCAT(DISTINCT ?uuidString; SEPARATOR = \" / \") AS ?uuid) WHERE {\n    ?lexeme dct:language wd:".concat(languageId, ";\n      wikibase:lexicalCategory ?category;\n      wikibase:lemma ?lemmaString.\n    OPTIONAL {\n      ?lexeme ontolex:sense ?sense.\n      OPTIONAL {\n        ?sense skos:definition ?glossString.\n        FILTER(LANGMATCHES(LANG(?glossString), \"").concat(languageCode, "\"))\n      }\n      OPTIONAL { ?sense wdt:P18 ?imageString. }\n    }\n    ").concat(includeQuery, "\n    BIND(STRAFTER(STR(?category), \"http://www.wikidata.org/entity/\") AS ?categoryQID)\n    SERVICE SILENT wikibase:label { bd:serviceParam wikibase:language \"").concat(displayLanguage, ", [AUTO_LANGUAGE]\". }\n    BIND(UUID() AS ?uuidString)\n  }\n  GROUP BY ?lexemeLabel ?categoryLabel ?categoryQID\n  ORDER BY (?uuid)");
          return _context4.a(2, query);
      }
    }, _callee4);
  }));
  return _generateGetScriptLexemeQuery.apply(this, arguments);
}
function generateRandomHyphenationLexemeQuery(_x5) {
  return _generateRandomHyphenationLexemeQuery.apply(this, arguments);
}
function _generateRandomHyphenationLexemeQuery() {
  _generateRandomHyphenationLexemeQuery = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(_ref5) {
    var languageId, languageCode, _ref5$exclude, exclude, _ref5$displayLanguage, displayLanguage, generatedUUID, excludeQuery, query;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          languageId = _ref5.languageId, languageCode = _ref5.languageCode, _ref5$exclude = _ref5.exclude, exclude = _ref5$exclude === void 0 ? '' : _ref5$exclude, _ref5$displayLanguage = _ref5.displayLanguage, displayLanguage = _ref5$displayLanguage === void 0 ? _constants["default"].DISPLAY_LANGUAGE.EN.ISO : _ref5$displayLanguage;
          // generate uuid for query
          generatedUUID = (0, _uuid.v4)(); // generate exclude data query
          excludeQuery = exclude ? "FILTER(?lexeme NOT IN (".concat(exclude, "))") : ''; // generate get random lexeme query
          query = "\n  SELECT ?lexemeLabel ?formLabel ?lemma ?categoryLabel ?categoryQID (GROUP_CONCAT(DISTINCT ?glossString; SEPARATOR = \" ; \") AS ?gloss) (GROUP_CONCAT(DISTINCT ?imageString; SEPARATOR = \", \") AS ?image) WHERE {\n    {\n      SELECT ?lexeme ?form ?lemma ?category (UUID() AS ?uuid) WHERE {\n        ?lexeme dct:language wd:".concat(languageId, ";\n          wikibase:lexicalCategory ?category;\n          wikibase:lemma ?lemma;\n          ontolex:lexicalForm ?form.\n        ?form ontolex:representation ?lemma.\n        FILTER(((STRLEN(?lemma)) >= 5 ) && (!(CONTAINS(?lemma, \" \"))))\n        FILTER(REGEX(?lemma, \"^[A-Za-z\xC0-\xFF]+$\", \"i\"))\n        FILTER(NOT EXISTS { ?form p:P5279 ?stmt. })\n        ").concat(excludeQuery, "\n      }\n      ORDER BY (?uuid)\n      LIMIT ").concat(_env["default"].activity.totalHyphenationLexeme, "\n    }\n    OPTIONAL {\n      ?lexeme ontolex:sense ?sense.\n      OPTIONAL {\n        ?sense skos:definition ?glossString.\n        FILTER(LANGMATCHES(LANG(?glossString), \"").concat(languageCode, "\"))\n      }\n      OPTIONAL { ?sense wdt:P18 ?imageString. }\n    }\n    SERVICE SILENT wikibase:label { bd:serviceParam wikibase:language \"").concat(displayLanguage, ", [AUTO_LANGUAGE]\". }\n    BIND(STRAFTER(STR(?category), \"http://www.wikidata.org/entity/\") AS ?categoryQID)\n  }\n  GROUP BY ?lexemeLabel ?formLabel ?lemma ?categoryLabel ?categoryQID\n  #").concat(generatedUUID);
          return _context5.a(2, query);
      }
    }, _callee5);
  }));
  return _generateRandomHyphenationLexemeQuery.apply(this, arguments);
}
function generateGetHyphenationLexemeQuery(_x6) {
  return _generateGetHyphenationLexemeQuery.apply(this, arguments);
}
function _generateGetHyphenationLexemeQuery() {
  _generateGetHyphenationLexemeQuery = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(_ref6) {
    var languageId, languageCode, _ref6$include, include, _ref6$displayLanguage, displayLanguage, generatedUUID, includeQuery, query;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          languageId = _ref6.languageId, languageCode = _ref6.languageCode, _ref6$include = _ref6.include, include = _ref6$include === void 0 ? '' : _ref6$include, _ref6$displayLanguage = _ref6.displayLanguage, displayLanguage = _ref6$displayLanguage === void 0 ? _constants["default"].DISPLAY_LANGUAGE.EN.ISO : _ref6$displayLanguage;
          // generate uuid for query
          generatedUUID = (0, _uuid.v4)(); // generate include data query
          includeQuery = include ? "FILTER(?lexeme IN (".concat(include, "))") : ''; // generate get random lexeme query
          query = "\n  SELECT ?lexemeLabel ?formLabel ?lemma ?categoryLabel ?categoryQID (GROUP_CONCAT(DISTINCT ?glossString; SEPARATOR = \" ; \") AS ?gloss) (GROUP_CONCAT(DISTINCT ?imageString; SEPARATOR = \", \") AS ?image) WHERE {\n    {\n      SELECT ?lexeme ?form ?lemma ?category (UUID() AS ?uuid) WHERE {\n        ?lexeme dct:language wd:".concat(languageId, ";\n          wikibase:lexicalCategory ?category;\n          wikibase:lemma ?lemma;\n          ontolex:lexicalForm ?form.\n        ?form ontolex:representation ?lemma.\n        FILTER(((STRLEN(?lemma)) >= 5 ) && (!(CONTAINS(?lemma, \" \"))))\n        FILTER(REGEX(?lemma, \"^[A-Za-z\xC0-\xFF]+$\", \"i\"))\n        FILTER(NOT EXISTS { ?form p:P5279 ?stmt. })\n        ").concat(includeQuery, "\n      }\n      ORDER BY (?uuid)\n    }\n    OPTIONAL {\n      ?lexeme ontolex:sense ?sense.\n      OPTIONAL {\n        ?sense skos:definition ?glossString.\n        FILTER(LANGMATCHES(LANG(?glossString), \"").concat(languageCode, "\"))\n      }\n      OPTIONAL { ?sense wdt:P18 ?imageString. }\n    }\n    SERVICE SILENT wikibase:label { bd:serviceParam wikibase:language \"").concat(displayLanguage, ", [AUTO_LANGUAGE]\". }\n    BIND(STRAFTER(STR(?category), \"http://www.wikidata.org/entity/\") AS ?categoryQID)\n  }\n  GROUP BY ?lexemeLabel ?formLabel ?lemma ?categoryLabel ?categoryQID");
          return _context6.a(2, query);
      }
    }, _callee6);
  }));
  return _generateGetHyphenationLexemeQuery.apply(this, arguments);
}
function simpleQuery(_x7) {
  return _simpleQuery.apply(this, arguments);
}
function _simpleQuery() {
  _simpleQuery = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(query) {
    var accessToken,
      fullUrl,
      headers,
      response,
      _args7 = arguments;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          accessToken = _args7.length > 1 && _args7[1] !== undefined ? _args7[1] : '';
          fullUrl = "".concat(_env["default"].wiki.sparqlQueryUrl, "?query=").concat(encodeURIComponent(query));
          headers = {
            'Accept': 'application/sparql-results+json',
            'Authorization': "Bearer ".concat(accessToken),
            'User-Agent': 'Lexica/1.0 (https://lexica-tool.toolforge.org)'
          };
          _context7.n = 1;
          return (0, _axios.Get)({
            url: fullUrl,
            headers: headers
          });
        case 1:
          response = _context7.v;
          return _context7.a(2, response);
      }
    }, _callee7);
  }));
  return _simpleQuery.apply(this, arguments);
}
//# sourceMappingURL=sparql.js.map