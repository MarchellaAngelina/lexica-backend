"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getEntities = getEntities;
exports.getEntity = getEntity;
exports.getRecommendations = getRecommendations;
var _constants = _interopRequireDefault(require("../../../utils/constants"));
var _output = require("../../../utils/output");
var _wikidata = require("../../../utils/wikidata");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; } /**
 * Entity Controller
 * Handles interaction with Wikidata entities including:
 * 1. Searching for entities
 * 2. Retrieving entity details
 * 3. Getting entity recommendations
 */ /* eslint-disable no-await-in-loop */ /* eslint-disable no-nested-ternary */ /* eslint-disable max-len */
/**
 * Searches for Wikidata entities based on query parameters
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - query: Query parameters:
 *     - limit: Number of results per page
 *     - page: Page number
 *     - search: Search term
 * @param {Object} res - Express response object
 * @returns {Object} Response containing:
 *   - entities: Array of matching entities
 *   - metadata: Pagination information
 */
function getEntities(_x, _x2) {
  return _getEntities.apply(this, arguments);
}
/**
 * Retrieves detailed information for a specific Wikidata entity
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - params: URL parameters with entityId
 * @param {Object} res - Express response object
 * @returns {Object} Response containing detailed entity information including:
 *   - Basic info (id, label, description, aliases)
 *   - Statements (instanceOf, subclass, partOf, images, etc.)
 */
function _getEntities() {
  _getEntities = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res) {
    var _req$query, limit, page, search, displayLanguageCode, languageCode, offset, entityResponse, entities, entityIds, entityDetails, _iterator, _step, entity, temporaryEntity, response, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          _req$query = req.query, limit = _req$query.limit, page = _req$query.page, search = _req$query.search, displayLanguageCode = _req$query.displayLanguageCode, languageCode = _req$query.languageCode;
          displayLanguageCode = displayLanguageCode || _constants["default"].DISPLAY_LANGUAGE.EN.ISO, languageCode = languageCode || _constants["default"].DISPLAY_LANGUAGE.EN.ISO;

          // Set pagination parameters
          limit = limit ? Number(limit) : _constants["default"].PAGINATION.LIMIT;
          page = page ? Number(page) : _constants["default"].PAGINATION.PAGE;
          offset = (page - 1) * limit; // Search for entities in Wikidata
          entityResponse = [];
          _context.n = 1;
          return (0, _wikidata.searchEntities)({
            search: search,
            limit: limit,
            offset: offset,
            language: displayLanguageCode,
            uselang: languageCode
          });
        case 1:
          entities = _context.v;
          if (!(entities.search && entities.search.length > 0)) {
            _context.n = 3;
            break;
          }
          // Fetch detailed information for found entities
          entityIds = entities.search.map(function (entity) {
            return entity.id;
          }).join('|');
          _context.n = 2;
          return (0, _wikidata.getEntityDetail)({
            entityId: entityIds,
            props: 'claims',
            language: displayLanguageCode,
            uselang: languageCode
          });
        case 2:
          entityDetails = _context.v;
          // Map entity data to response format
          _iterator = _createForOfIteratorHelper(entities.search);
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              entity = _step.value;
              temporaryEntity = {
                id: entity.id,
                label: entity.display.label.value,
                description: entity.display.description ? entity.display.description.value : '',
                image: entityDetails.entities[entity.id].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE] ? "https://commons.wikimedia.org/wiki/Special:FilePath/".concat(entityDetails.entities[entity.id].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE][0].mainsnak.datavalue.value) : '',
                language: languageCode
              };
              entityResponse.push(temporaryEntity);
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
        case 3:
          response = {
            entities: entityResponse,
            metadata: {
              limit: limit,
              currentPage: page
            }
          };
          return _context.a(2, (0, _output.responseSuccess)(res, response));
        case 4:
          _context.p = 4;
          _t = _context.v;
          console.log(_t);
          return _context.a(2, (0, _output.responseError)(res, _t));
      }
    }, _callee, null, [[0, 4]]);
  }));
  return _getEntities.apply(this, arguments);
}
function getEntity(_x3, _x4) {
  return _getEntity.apply(this, arguments);
}
/**
 * Gets entity recommendations based on search term
 * 
 * @param {Object} req - Express request object containing:
 *   - loggedInUser: Current authenticated user
 *   - query: Query parameters with search term
 * @param {Object} res - Express response object
 * @returns {Object} Response containing recommended entities
 */
function _getEntity() {
  _getEntity = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var _entity$entities, _entity$entities2, _entity$entities3, _entity$entities4, _entity$entities5, _entity$entities6, _entity$entities7, _entity$entities8, entityId, _req$query2, displayLanguageCode, languageCode, entity, entityResponse, images, _iterator2, _step2, imageDetail, instanceOf, _iterator3, _step3, instanceOfData, _instanceOfDetail$ent, _instanceOfDetail$ent2, _instanceOfDetail$ent3, instanceOfId, instanceOfDetail, subclass, _iterator4, _step4, subclassData, _subclassDetail$entit, _subclassDetail$entit2, _subclassDetail$entit3, subclassId, subclassDetail, partOf, _iterator5, _step5, partOfData, _partOfDetail$entitie, _partOfDetail$entitie2, _partOfDetail$entitie3, partOfId, partOfDetail, taxonName, _iterator6, _step6, taxonNameData, _taxonNameDetail$enti, _taxonNameDetail$enti2, _taxonNameDetail$enti3, taxonNameId, taxonNameDetail, hasParts, _iterator7, _step7, hasPartData, _hasPartDetail$entiti, _hasPartDetail$entiti2, _hasPartDetail$entiti3, hasPartId, hasPartDetail, _t2, _t3, _t4, _t5, _t6, _t7;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          entityId = req.params.entityId;
          _req$query2 = req.query, displayLanguageCode = _req$query2.displayLanguageCode, languageCode = _req$query2.languageCode;
          displayLanguageCode = displayLanguageCode || _constants["default"].DISPLAY_LANGUAGE.EN.ISO, languageCode = languageCode || _constants["default"].DISPLAY_LANGUAGE.EN.ISO;

          // Fetch entity details from Wikidata
          _context2.n = 1;
          return (0, _wikidata.getEntityDetail)({
            entityId: entityId,
            props: 'labels|claims|descriptions|aliases',
            language: displayLanguageCode,
            uselang: languageCode
          });
        case 1:
          entity = _context2.v;
          // Prepare base response object
          entityResponse = {
            id: entityId,
            label: (entity === null || entity === void 0 || (_entity$entities = entity.entities) === null || _entity$entities === void 0 || (_entity$entities = _entity$entities[entityId]) === null || _entity$entities === void 0 || (_entity$entities = _entity$entities.labels) === null || _entity$entities === void 0 || (_entity$entities = _entity$entities[languageCode]) === null || _entity$entities === void 0 ? void 0 : _entity$entities.value) || (entity === null || entity === void 0 || (_entity$entities2 = entity.entities) === null || _entity$entities2 === void 0 || (_entity$entities2 = _entity$entities2[entityId]) === null || _entity$entities2 === void 0 || (_entity$entities2 = _entity$entities2.labels) === null || _entity$entities2 === void 0 || (_entity$entities2 = _entity$entities2[displayLanguageCode]) === null || _entity$entities2 === void 0 ? void 0 : _entity$entities2.value) || (entity === null || entity === void 0 || (_entity$entities3 = entity.entities) === null || _entity$entities3 === void 0 || (_entity$entities3 = _entity$entities3[entityId]) === null || _entity$entities3 === void 0 || (_entity$entities3 = _entity$entities3.labels) === null || _entity$entities3 === void 0 || (_entity$entities3 = _entity$entities3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _entity$entities3 === void 0 ? void 0 : _entity$entities3.value) || '',
            description: (entity === null || entity === void 0 || (_entity$entities4 = entity.entities) === null || _entity$entities4 === void 0 || (_entity$entities4 = _entity$entities4[entityId]) === null || _entity$entities4 === void 0 || (_entity$entities4 = _entity$entities4.descriptions) === null || _entity$entities4 === void 0 || (_entity$entities4 = _entity$entities4[languageCode]) === null || _entity$entities4 === void 0 ? void 0 : _entity$entities4.value) || (entity === null || entity === void 0 || (_entity$entities5 = entity.entities) === null || _entity$entities5 === void 0 || (_entity$entities5 = _entity$entities5[entityId]) === null || _entity$entities5 === void 0 || (_entity$entities5 = _entity$entities5.descriptions) === null || _entity$entities5 === void 0 || (_entity$entities5 = _entity$entities5[displayLanguageCode]) === null || _entity$entities5 === void 0 ? void 0 : _entity$entities5.value) || (entity === null || entity === void 0 || (_entity$entities6 = entity.entities) === null || _entity$entities6 === void 0 || (_entity$entities6 = _entity$entities6[entityId]) === null || _entity$entities6 === void 0 || (_entity$entities6 = _entity$entities6.descriptions) === null || _entity$entities6 === void 0 || (_entity$entities6 = _entity$entities6[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _entity$entities6 === void 0 ? void 0 : _entity$entities6.value) || '',
            aliases: entity !== null && entity !== void 0 && (_entity$entities7 = entity.entities) !== null && _entity$entities7 !== void 0 && (_entity$entities7 = _entity$entities7[entityId]) !== null && _entity$entities7 !== void 0 && (_entity$entities7 = _entity$entities7.aliases) !== null && _entity$entities7 !== void 0 && _entity$entities7[languageCode] ? entity.entities[entityId].aliases[languageCode].map(function (item) {
              return item.value;
            }).join(', ') : entity !== null && entity !== void 0 && (_entity$entities8 = entity.entities) !== null && _entity$entities8 !== void 0 && (_entity$entities8 = _entity$entities8[entityId]) !== null && _entity$entities8 !== void 0 && (_entity$entities8 = _entity$entities8.aliases) !== null && _entity$entities8 !== void 0 && _entity$entities8[_constants["default"].DISPLAY_LANGUAGE.EN.ISO] ? entity.entities[entityId].aliases[_constants["default"].DISPLAY_LANGUAGE.EN.ISO].map(function (item) {
              return item.value;
            }).join(', ') : "",
            statements: {
              instanceOf: null,
              subclass: null,
              partOf: null,
              images: null,
              taxonName: null,
              hasParts: null
            }
          }; // Process entity images
          if (entity.entities[entityId].claims && entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE]) {
            images = [];
            _iterator2 = _createForOfIteratorHelper(entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE]);
            try {
              for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                imageDetail = _step2.value;
                if (imageDetail.mainsnak.datavalue.value) {
                  images.push({
                    value: imageDetail.mainsnak.datavalue.value,
                    url: "https://commons.wikimedia.org/wiki/Special:FilePath/".concat(imageDetail.mainsnak.datavalue.value)
                  });
                }
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }
            if (images.length > 0) {
              entityResponse.statements.images = {
                property: _constants["default"].WIKIDATA_PROPERTY_CODE.IMAGE,
                data: images
              };
            }
          }

          // Process instance of statements
          if (!(entity.entities[entityId].claims && entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.INSTANCE_OF])) {
            _context2.n = 10;
            break;
          }
          instanceOf = [];
          _iterator3 = _createForOfIteratorHelper(entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.INSTANCE_OF]);
          _context2.p = 2;
          _iterator3.s();
        case 3:
          if ((_step3 = _iterator3.n()).done) {
            _context2.n = 6;
            break;
          }
          instanceOfData = _step3.value;
          if (!instanceOfData.mainsnak.datavalue.value.id) {
            _context2.n = 5;
            break;
          }
          instanceOfId = instanceOfData.mainsnak.datavalue.value.id;
          _context2.n = 4;
          return (0, _wikidata.getEntityDetail)({
            entityId: instanceOfId,
            props: 'labels',
            language: displayLanguageCode,
            uselang: languageCode
          });
        case 4:
          instanceOfDetail = _context2.v;
          instanceOf.push({
            id: instanceOfId,
            value: (instanceOfDetail === null || instanceOfDetail === void 0 || (_instanceOfDetail$ent = instanceOfDetail.entities) === null || _instanceOfDetail$ent === void 0 || (_instanceOfDetail$ent = _instanceOfDetail$ent[instanceOfId]) === null || _instanceOfDetail$ent === void 0 || (_instanceOfDetail$ent = _instanceOfDetail$ent.labels) === null || _instanceOfDetail$ent === void 0 || (_instanceOfDetail$ent = _instanceOfDetail$ent[languageCode]) === null || _instanceOfDetail$ent === void 0 ? void 0 : _instanceOfDetail$ent.value) || (instanceOfDetail === null || instanceOfDetail === void 0 || (_instanceOfDetail$ent2 = instanceOfDetail.entities) === null || _instanceOfDetail$ent2 === void 0 || (_instanceOfDetail$ent2 = _instanceOfDetail$ent2[instanceOfId]) === null || _instanceOfDetail$ent2 === void 0 || (_instanceOfDetail$ent2 = _instanceOfDetail$ent2.labels) === null || _instanceOfDetail$ent2 === void 0 || (_instanceOfDetail$ent2 = _instanceOfDetail$ent2[displayLanguageCode]) === null || _instanceOfDetail$ent2 === void 0 ? void 0 : _instanceOfDetail$ent2.value) || (instanceOfDetail === null || instanceOfDetail === void 0 || (_instanceOfDetail$ent3 = instanceOfDetail.entities) === null || _instanceOfDetail$ent3 === void 0 || (_instanceOfDetail$ent3 = _instanceOfDetail$ent3[instanceOfId]) === null || _instanceOfDetail$ent3 === void 0 || (_instanceOfDetail$ent3 = _instanceOfDetail$ent3.labels) === null || _instanceOfDetail$ent3 === void 0 || (_instanceOfDetail$ent3 = _instanceOfDetail$ent3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _instanceOfDetail$ent3 === void 0 ? void 0 : _instanceOfDetail$ent3.value) || ''
          });
        case 5:
          _context2.n = 3;
          break;
        case 6:
          _context2.n = 8;
          break;
        case 7:
          _context2.p = 7;
          _t2 = _context2.v;
          _iterator3.e(_t2);
        case 8:
          _context2.p = 8;
          _iterator3.f();
          return _context2.f(8);
        case 9:
          if (instanceOf.length > 0) {
            entityResponse.statements.instanceOf = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.INSTANCE_OF,
              data: instanceOf
            };
          }
        case 10:
          if (!(entity.entities[entityId].claims && entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.SUBCLASS])) {
            _context2.n = 19;
            break;
          }
          subclass = [];
          _iterator4 = _createForOfIteratorHelper(entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.SUBCLASS]);
          _context2.p = 11;
          _iterator4.s();
        case 12:
          if ((_step4 = _iterator4.n()).done) {
            _context2.n = 15;
            break;
          }
          subclassData = _step4.value;
          if (!subclassData.mainsnak.datavalue.value.id) {
            _context2.n = 14;
            break;
          }
          subclassId = subclassData.mainsnak.datavalue.value.id;
          _context2.n = 13;
          return (0, _wikidata.getEntityDetail)({
            entityId: subclassId,
            props: 'labels',
            language: displayLanguageCode,
            uselang: languageCode
          });
        case 13:
          subclassDetail = _context2.v;
          subclass.push({
            id: subclassId,
            value: (subclassDetail === null || subclassDetail === void 0 || (_subclassDetail$entit = subclassDetail.entities) === null || _subclassDetail$entit === void 0 || (_subclassDetail$entit = _subclassDetail$entit[subclassId]) === null || _subclassDetail$entit === void 0 || (_subclassDetail$entit = _subclassDetail$entit.labels) === null || _subclassDetail$entit === void 0 || (_subclassDetail$entit = _subclassDetail$entit[languageCode]) === null || _subclassDetail$entit === void 0 ? void 0 : _subclassDetail$entit.value) || (subclassDetail === null || subclassDetail === void 0 || (_subclassDetail$entit2 = subclassDetail.entities) === null || _subclassDetail$entit2 === void 0 || (_subclassDetail$entit2 = _subclassDetail$entit2[subclassId]) === null || _subclassDetail$entit2 === void 0 || (_subclassDetail$entit2 = _subclassDetail$entit2.labels) === null || _subclassDetail$entit2 === void 0 || (_subclassDetail$entit2 = _subclassDetail$entit2[displayLanguageCode]) === null || _subclassDetail$entit2 === void 0 ? void 0 : _subclassDetail$entit2.value) || (subclassDetail === null || subclassDetail === void 0 || (_subclassDetail$entit3 = subclassDetail.entities) === null || _subclassDetail$entit3 === void 0 || (_subclassDetail$entit3 = _subclassDetail$entit3[subclassId]) === null || _subclassDetail$entit3 === void 0 || (_subclassDetail$entit3 = _subclassDetail$entit3.labels) === null || _subclassDetail$entit3 === void 0 || (_subclassDetail$entit3 = _subclassDetail$entit3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _subclassDetail$entit3 === void 0 ? void 0 : _subclassDetail$entit3.value) || ''
          });
        case 14:
          _context2.n = 12;
          break;
        case 15:
          _context2.n = 17;
          break;
        case 16:
          _context2.p = 16;
          _t3 = _context2.v;
          _iterator4.e(_t3);
        case 17:
          _context2.p = 17;
          _iterator4.f();
          return _context2.f(17);
        case 18:
          if (subclass.length > 0) {
            entityResponse.statements.subclass = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.SUBCLASS,
              data: subclass
            };
          }
        case 19:
          if (!(entity.entities[entityId].claims && entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.PART_OF])) {
            _context2.n = 28;
            break;
          }
          partOf = [];
          _iterator5 = _createForOfIteratorHelper(entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.PART_OF]);
          _context2.p = 20;
          _iterator5.s();
        case 21:
          if ((_step5 = _iterator5.n()).done) {
            _context2.n = 24;
            break;
          }
          partOfData = _step5.value;
          if (!partOfData.mainsnak.datavalue.value.id) {
            _context2.n = 23;
            break;
          }
          partOfId = partOfData.mainsnak.datavalue.value.id;
          _context2.n = 22;
          return (0, _wikidata.getEntityDetail)({
            entityId: partOfId,
            props: 'labels',
            language: displayLanguageCode,
            uselang: languageCode
          });
        case 22:
          partOfDetail = _context2.v;
          partOf.push({
            id: partOfId,
            value: (partOfDetail === null || partOfDetail === void 0 || (_partOfDetail$entitie = partOfDetail.entities) === null || _partOfDetail$entitie === void 0 || (_partOfDetail$entitie = _partOfDetail$entitie[partOfId]) === null || _partOfDetail$entitie === void 0 || (_partOfDetail$entitie = _partOfDetail$entitie.labels) === null || _partOfDetail$entitie === void 0 || (_partOfDetail$entitie = _partOfDetail$entitie[languageCode]) === null || _partOfDetail$entitie === void 0 ? void 0 : _partOfDetail$entitie.value) || (partOfDetail === null || partOfDetail === void 0 || (_partOfDetail$entitie2 = partOfDetail.entities) === null || _partOfDetail$entitie2 === void 0 || (_partOfDetail$entitie2 = _partOfDetail$entitie2[partOfId]) === null || _partOfDetail$entitie2 === void 0 || (_partOfDetail$entitie2 = _partOfDetail$entitie2.labels) === null || _partOfDetail$entitie2 === void 0 || (_partOfDetail$entitie2 = _partOfDetail$entitie2[displayLanguageCode]) === null || _partOfDetail$entitie2 === void 0 ? void 0 : _partOfDetail$entitie2.value) || (partOfDetail === null || partOfDetail === void 0 || (_partOfDetail$entitie3 = partOfDetail.entities) === null || _partOfDetail$entitie3 === void 0 || (_partOfDetail$entitie3 = _partOfDetail$entitie3[partOfId]) === null || _partOfDetail$entitie3 === void 0 || (_partOfDetail$entitie3 = _partOfDetail$entitie3.labels) === null || _partOfDetail$entitie3 === void 0 || (_partOfDetail$entitie3 = _partOfDetail$entitie3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _partOfDetail$entitie3 === void 0 ? void 0 : _partOfDetail$entitie3.value) || ''
          });
        case 23:
          _context2.n = 21;
          break;
        case 24:
          _context2.n = 26;
          break;
        case 25:
          _context2.p = 25;
          _t4 = _context2.v;
          _iterator5.e(_t4);
        case 26:
          _context2.p = 26;
          _iterator5.f();
          return _context2.f(26);
        case 27:
          if (partOf.length > 0) {
            entityResponse.statements.partOf = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.PART_OF,
              data: partOf
            };
          }
        case 28:
          if (!(entity.entities[entityId].claims && entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.TAXON_NAME])) {
            _context2.n = 37;
            break;
          }
          taxonName = [];
          _iterator6 = _createForOfIteratorHelper(entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.TAXON_NAME]);
          _context2.p = 29;
          _iterator6.s();
        case 30:
          if ((_step6 = _iterator6.n()).done) {
            _context2.n = 33;
            break;
          }
          taxonNameData = _step6.value;
          if (!taxonNameData.mainsnak.datavalue.value.id) {
            _context2.n = 32;
            break;
          }
          taxonNameId = taxonNameData.mainsnak.datavalue.value.id;
          _context2.n = 31;
          return (0, _wikidata.getEntityDetail)({
            entityId: taxonNameId,
            props: 'labels',
            language: displayLanguageCode,
            uselang: languageCode
          });
        case 31:
          taxonNameDetail = _context2.v;
          taxonName.push({
            id: taxonNameId,
            value: (taxonNameDetail === null || taxonNameDetail === void 0 || (_taxonNameDetail$enti = taxonNameDetail.entities) === null || _taxonNameDetail$enti === void 0 || (_taxonNameDetail$enti = _taxonNameDetail$enti[taxonNameId]) === null || _taxonNameDetail$enti === void 0 || (_taxonNameDetail$enti = _taxonNameDetail$enti.labels) === null || _taxonNameDetail$enti === void 0 || (_taxonNameDetail$enti = _taxonNameDetail$enti[languageCode]) === null || _taxonNameDetail$enti === void 0 ? void 0 : _taxonNameDetail$enti.value) || (taxonNameDetail === null || taxonNameDetail === void 0 || (_taxonNameDetail$enti2 = taxonNameDetail.entities) === null || _taxonNameDetail$enti2 === void 0 || (_taxonNameDetail$enti2 = _taxonNameDetail$enti2[taxonNameId]) === null || _taxonNameDetail$enti2 === void 0 || (_taxonNameDetail$enti2 = _taxonNameDetail$enti2.labels) === null || _taxonNameDetail$enti2 === void 0 || (_taxonNameDetail$enti2 = _taxonNameDetail$enti2[displayLanguageCode]) === null || _taxonNameDetail$enti2 === void 0 ? void 0 : _taxonNameDetail$enti2.value) || (taxonNameDetail === null || taxonNameDetail === void 0 || (_taxonNameDetail$enti3 = taxonNameDetail.entities) === null || _taxonNameDetail$enti3 === void 0 || (_taxonNameDetail$enti3 = _taxonNameDetail$enti3[taxonNameId]) === null || _taxonNameDetail$enti3 === void 0 || (_taxonNameDetail$enti3 = _taxonNameDetail$enti3.labels) === null || _taxonNameDetail$enti3 === void 0 || (_taxonNameDetail$enti3 = _taxonNameDetail$enti3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _taxonNameDetail$enti3 === void 0 ? void 0 : _taxonNameDetail$enti3.value) || ''
          });
        case 32:
          _context2.n = 30;
          break;
        case 33:
          _context2.n = 35;
          break;
        case 34:
          _context2.p = 34;
          _t5 = _context2.v;
          _iterator6.e(_t5);
        case 35:
          _context2.p = 35;
          _iterator6.f();
          return _context2.f(35);
        case 36:
          if (taxonName.length > 0) {
            entityResponse.statements.taxonName = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.TAXON_NAME,
              data: taxonName
            };
          }
        case 37:
          if (!(entity.entities[entityId].claims && entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.HAS_PARTS])) {
            _context2.n = 46;
            break;
          }
          hasParts = [];
          _iterator7 = _createForOfIteratorHelper(entity.entities[entityId].claims[_constants["default"].WIKIDATA_PROPERTY_CODE.HAS_PARTS]);
          _context2.p = 38;
          _iterator7.s();
        case 39:
          if ((_step7 = _iterator7.n()).done) {
            _context2.n = 42;
            break;
          }
          hasPartData = _step7.value;
          if (!hasPartData.mainsnak.datavalue.value.id) {
            _context2.n = 41;
            break;
          }
          hasPartId = hasPartData.mainsnak.datavalue.value.id;
          _context2.n = 40;
          return (0, _wikidata.getEntityDetail)({
            entityId: hasPartId,
            props: 'labels',
            language: displayLanguageCode,
            uselang: languageCode
          });
        case 40:
          hasPartDetail = _context2.v;
          hasParts.push({
            id: hasPartId,
            value: (hasPartDetail === null || hasPartDetail === void 0 || (_hasPartDetail$entiti = hasPartDetail.entities) === null || _hasPartDetail$entiti === void 0 || (_hasPartDetail$entiti = _hasPartDetail$entiti[hasPartId]) === null || _hasPartDetail$entiti === void 0 || (_hasPartDetail$entiti = _hasPartDetail$entiti.labels) === null || _hasPartDetail$entiti === void 0 || (_hasPartDetail$entiti = _hasPartDetail$entiti[languageCode]) === null || _hasPartDetail$entiti === void 0 ? void 0 : _hasPartDetail$entiti.value) || (hasPartDetail === null || hasPartDetail === void 0 || (_hasPartDetail$entiti2 = hasPartDetail.entities) === null || _hasPartDetail$entiti2 === void 0 || (_hasPartDetail$entiti2 = _hasPartDetail$entiti2[hasPartId]) === null || _hasPartDetail$entiti2 === void 0 || (_hasPartDetail$entiti2 = _hasPartDetail$entiti2.labels) === null || _hasPartDetail$entiti2 === void 0 || (_hasPartDetail$entiti2 = _hasPartDetail$entiti2[displayLanguageCode]) === null || _hasPartDetail$entiti2 === void 0 ? void 0 : _hasPartDetail$entiti2.value) || (hasPartDetail === null || hasPartDetail === void 0 || (_hasPartDetail$entiti3 = hasPartDetail.entities) === null || _hasPartDetail$entiti3 === void 0 || (_hasPartDetail$entiti3 = _hasPartDetail$entiti3[hasPartId]) === null || _hasPartDetail$entiti3 === void 0 || (_hasPartDetail$entiti3 = _hasPartDetail$entiti3.labels) === null || _hasPartDetail$entiti3 === void 0 || (_hasPartDetail$entiti3 = _hasPartDetail$entiti3[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _hasPartDetail$entiti3 === void 0 ? void 0 : _hasPartDetail$entiti3.value) || ''
          });
        case 41:
          _context2.n = 39;
          break;
        case 42:
          _context2.n = 44;
          break;
        case 43:
          _context2.p = 43;
          _t6 = _context2.v;
          _iterator7.e(_t6);
        case 44:
          _context2.p = 44;
          _iterator7.f();
          return _context2.f(44);
        case 45:
          if (hasParts.length > 0) {
            entityResponse.statements.hasParts = {
              property: _constants["default"].WIKIDATA_PROPERTY_CODE.HAS_PARTS,
              data: hasParts
            };
          }
        case 46:
          return _context2.a(2, (0, _output.responseSuccess)(res, entityResponse));
        case 47:
          _context2.p = 47;
          _t7 = _context2.v;
          console.log(_t7);
          return _context2.a(2, (0, _output.responseError)(res, _t7));
      }
    }, _callee2, null, [[38, 43, 44, 45], [29, 34, 35, 36], [20, 25, 26, 27], [11, 16, 17, 18], [2, 7, 8, 9], [0, 47]]);
  }));
  return _getEntity.apply(this, arguments);
}
function getRecommendations(_x5, _x6) {
  return _getRecommendations.apply(this, arguments);
}
function _getRecommendations() {
  _getRecommendations = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(req, res) {
    var _req$query3, search, displayLanguageCode, languageCode, _req$query4, limit, page, offset, recommendations, recommendationResponse, _iterator8, _step8, _recommendation$entit, _recommendation$cirru, _recommendation$cirru2, _recommendation$entit2, _recommendation$cirru3, _recommendation$cirru4, _recommendation$image, recommendation, response, _t8;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          _context3.p = 0;
          _req$query3 = req.query, search = _req$query3.search, displayLanguageCode = _req$query3.displayLanguageCode, languageCode = _req$query3.languageCode;
          _req$query4 = req.query, limit = _req$query4.limit, page = _req$query4.page; // Set pagination parameters
          limit = limit ? Number(limit) : _constants["default"].PAGINATION.LIMIT;
          page = page ? Number(page) : _constants["default"].PAGINATION.PAGE;
          offset = (page - 1) * limit; // Get recommendations from Wikidata
          _context3.n = 1;
          return (0, _wikidata.searchRecommendationEntities)({
            search: search,
            limit: limit,
            offset: offset,
            language: languageCode || _constants["default"].DISPLAY_LANGUAGE.EN.ISO,
            uselang: displayLanguageCode || _constants["default"].DISPLAY_LANGUAGE.EN.ISO
          });
        case 1:
          recommendations = _context3.v;
          // Format recommendations for response
          recommendationResponse = [];
          if (recommendations.query.pages && recommendations.query.pages.length > 0) {
            _iterator8 = _createForOfIteratorHelper(recommendations.query.pages);
            try {
              for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
                recommendation = _step8.value;
                recommendationResponse.push({
                  id: recommendation.title,
                  label: (recommendation === null || recommendation === void 0 || (_recommendation$entit = recommendation.entityterms) === null || _recommendation$entit === void 0 || (_recommendation$entit = _recommendation$entit.label) === null || _recommendation$entit === void 0 ? void 0 : _recommendation$entit[0]) || (recommendation === null || recommendation === void 0 || (_recommendation$cirru = recommendation.cirrusdoc) === null || _recommendation$cirru === void 0 || (_recommendation$cirru = _recommendation$cirru[0]) === null || _recommendation$cirru === void 0 || (_recommendation$cirru = _recommendation$cirru.source) === null || _recommendation$cirru === void 0 || (_recommendation$cirru = _recommendation$cirru.descriptions) === null || _recommendation$cirru === void 0 || (_recommendation$cirru = _recommendation$cirru[displayLanguageCode]) === null || _recommendation$cirru === void 0 ? void 0 : _recommendation$cirru[0]) || (recommendation === null || recommendation === void 0 || (_recommendation$cirru2 = recommendation.cirrusdoc) === null || _recommendation$cirru2 === void 0 || (_recommendation$cirru2 = _recommendation$cirru2[0]) === null || _recommendation$cirru2 === void 0 || (_recommendation$cirru2 = _recommendation$cirru2.source) === null || _recommendation$cirru2 === void 0 || (_recommendation$cirru2 = _recommendation$cirru2.descriptions) === null || _recommendation$cirru2 === void 0 || (_recommendation$cirru2 = _recommendation$cirru2[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _recommendation$cirru2 === void 0 ? void 0 : _recommendation$cirru2[0]) || '',
                  description: (recommendation === null || recommendation === void 0 || (_recommendation$entit2 = recommendation.entityterms) === null || _recommendation$entit2 === void 0 || (_recommendation$entit2 = _recommendation$entit2.description) === null || _recommendation$entit2 === void 0 ? void 0 : _recommendation$entit2[0]) || (recommendation === null || recommendation === void 0 || (_recommendation$cirru3 = recommendation.cirrusdoc) === null || _recommendation$cirru3 === void 0 || (_recommendation$cirru3 = _recommendation$cirru3[0]) === null || _recommendation$cirru3 === void 0 || (_recommendation$cirru3 = _recommendation$cirru3.source) === null || _recommendation$cirru3 === void 0 || (_recommendation$cirru3 = _recommendation$cirru3.labels) === null || _recommendation$cirru3 === void 0 || (_recommendation$cirru3 = _recommendation$cirru3[displayLanguageCode]) === null || _recommendation$cirru3 === void 0 ? void 0 : _recommendation$cirru3[0]) || (recommendation === null || recommendation === void 0 || (_recommendation$cirru4 = recommendation.cirrusdoc) === null || _recommendation$cirru4 === void 0 || (_recommendation$cirru4 = _recommendation$cirru4[0]) === null || _recommendation$cirru4 === void 0 || (_recommendation$cirru4 = _recommendation$cirru4.source) === null || _recommendation$cirru4 === void 0 || (_recommendation$cirru4 = _recommendation$cirru4.labels) === null || _recommendation$cirru4 === void 0 || (_recommendation$cirru4 = _recommendation$cirru4[_constants["default"].DISPLAY_LANGUAGE.EN.ISO]) === null || _recommendation$cirru4 === void 0 ? void 0 : _recommendation$cirru4[0]) || '',
                  image: recommendation !== null && recommendation !== void 0 && (_recommendation$image = recommendation.images) !== null && _recommendation$image !== void 0 && (_recommendation$image = _recommendation$image[0]) !== null && _recommendation$image !== void 0 && _recommendation$image.title ? "https://commons.wikimedia.org/wiki/Special:FilePath/".concat(recommendation.images[0].title) : '',
                  language: languageCode
                });
              }
            } catch (err) {
              _iterator8.e(err);
            } finally {
              _iterator8.f();
            }
          }
          response = {
            entities: recommendationResponse,
            metadata: {
              limit: limit,
              currentPage: page
            }
          };
          return _context3.a(2, (0, _output.responseSuccess)(res, response));
        case 2:
          _context3.p = 2;
          _t8 = _context3.v;
          return _context3.a(2, (0, _output.responseError)(res, _t8));
      }
    }, _callee3, null, [[0, 2]]);
  }));
  return _getRecommendations.apply(this, arguments);
}
//# sourceMappingURL=EntityController.js.map