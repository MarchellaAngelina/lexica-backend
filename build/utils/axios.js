"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Delete = Delete;
exports.Get = Get;
exports.Patch = Patch;
exports.Post = Post;
exports.Put = Put;
var _https = _interopRequireDefault(require("https"));
var _axios = _interopRequireDefault(require("axios"));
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
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; } /* eslint-disable no-unused-vars */ /* eslint-disable no-restricted-syntax */
var queryParser = function queryParser(params) {
  var queryParams = '';
  for (var key in params) {
    if (!queryParams) {
      queryParams = queryParams.concat("?".concat(key, "=").concat(encodeURIComponent(params[key])));
    } else {
      queryParams = queryParams.concat("&".concat(key, "=").concat(encodeURIComponent(params[key])));
    }
  }
  return queryParams;
};
var agent = new _https["default"].Agent({
  rejectUnauthorized: false
});
function Get(_x) {
  return _Get.apply(this, arguments);
}
function _Get() {
  _Get = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(_ref) {
    var url, params, headers, req, target, transaction, role;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          url = _ref.url, params = _ref.params, headers = _ref.headers, req = _ref.req, target = _ref.target, transaction = _ref.transaction, role = _ref.role;
          return _context3.a(2, new Promise(function (resolve, reject) {
            _axios["default"].request({
              url: url + queryParser(params),
              method: 'GET',
              headers: _objectSpread(_objectSpread({}, headers), {}, {
                'User-Agent': 'Lexica/1.0 (https://lexica-tool.toolforge.org)'
              }),
              httpsAgent: agent
            }).then(/*#__PURE__*/function () {
              var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(response) {
                return _regenerator().w(function (_context) {
                  while (1) switch (_context.n) {
                    case 0:
                      resolve(response.data);
                    case 1:
                      return _context.a(2);
                  }
                }, _callee);
              }));
              return function (_x6) {
                return _ref6.apply(this, arguments);
              };
            }())["catch"](/*#__PURE__*/function () {
              var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(error) {
                return _regenerator().w(function (_context2) {
                  while (1) switch (_context2.n) {
                    case 0:
                      console.log('error', error);
                      resolve({
                        error: error
                      });
                      // reject(error);
                    case 1:
                      return _context2.a(2);
                  }
                }, _callee2);
              }));
              return function (_x7) {
                return _ref7.apply(this, arguments);
              };
            }());
          }));
      }
    }, _callee3);
  }));
  return _Get.apply(this, arguments);
}
function Post(_x2) {
  return _Post.apply(this, arguments);
}
function _Post() {
  _Post = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(_ref2) {
    var url, data, headers, req, target, transaction, role, requestPayload;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          url = _ref2.url, data = _ref2.data, headers = _ref2.headers, req = _ref2.req, target = _ref2.target, transaction = _ref2.transaction, role = _ref2.role, requestPayload = _ref2.requestPayload;
          return _context6.a(2, new Promise(function (resolve, reject) {
            _axios["default"].request({
              url: url,
              method: 'POST',
              headers: _objectSpread(_objectSpread({}, headers), {}, {
                'User-Agent': 'Lexica/1.0 (https://lexica-tool.toolforge.org)'
              }),
              data: data
              // httpsAgent: agent,
            }).then(/*#__PURE__*/function () {
              var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(response) {
                return _regenerator().w(function (_context4) {
                  while (1) switch (_context4.n) {
                    case 0:
                      resolve(response.data);
                    case 1:
                      return _context4.a(2);
                  }
                }, _callee4);
              }));
              return function (_x8) {
                return _ref8.apply(this, arguments);
              };
            }())["catch"](/*#__PURE__*/function () {
              var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(error) {
                return _regenerator().w(function (_context5) {
                  while (1) switch (_context5.n) {
                    case 0:
                      resolve({
                        error: error
                      });
                      // resolve('done!');
                      // reject(error);
                    case 1:
                      return _context5.a(2);
                  }
                }, _callee5);
              }));
              return function (_x9) {
                return _ref9.apply(this, arguments);
              };
            }());
          }));
      }
    }, _callee6);
  }));
  return _Post.apply(this, arguments);
}
function Put(_x3) {
  return _Put.apply(this, arguments);
}
function _Put() {
  _Put = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(_ref3) {
    var url, params, data, headers, req, target, transaction, role, requestPayload;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          url = _ref3.url, params = _ref3.params, data = _ref3.data, headers = _ref3.headers, req = _ref3.req, target = _ref3.target, transaction = _ref3.transaction, role = _ref3.role, requestPayload = _ref3.requestPayload;
          return _context9.a(2, new Promise(function (resolve, reject) {
            _axios["default"].request({
              url: url + queryParser(params),
              method: 'PUT',
              headers: _objectSpread(_objectSpread({}, headers), {}, {
                'User-Agent': 'Lexica/1.0 (https://lexica-tool.toolforge.org)'
              }),
              data: data
            }).then(/*#__PURE__*/function () {
              var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(response) {
                return _regenerator().w(function (_context7) {
                  while (1) switch (_context7.n) {
                    case 0:
                      resolve(response.data);
                    case 1:
                      return _context7.a(2);
                  }
                }, _callee7);
              }));
              return function (_x0) {
                return _ref0.apply(this, arguments);
              };
            }())["catch"](/*#__PURE__*/function () {
              var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(error) {
                return _regenerator().w(function (_context8) {
                  while (1) switch (_context8.n) {
                    case 0:
                      console.log('error: ', error);
                      resolve({
                        error: error
                      });
                    case 1:
                      return _context8.a(2);
                  }
                }, _callee8);
              }));
              return function (_x1) {
                return _ref1.apply(this, arguments);
              };
            }());
          }));
      }
    }, _callee9);
  }));
  return _Put.apply(this, arguments);
}
function Delete(_x4) {
  return _Delete.apply(this, arguments);
}
function _Delete() {
  _Delete = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(_ref4) {
    var url, params, headers, req, target, transaction, role;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          url = _ref4.url, params = _ref4.params, headers = _ref4.headers, req = _ref4.req, target = _ref4.target, transaction = _ref4.transaction, role = _ref4.role;
          return _context10.a(2, new Promise(function (resolve, reject) {
            _axios["default"].request({
              url: url + queryParser(params),
              method: 'DELETE',
              headers: _objectSpread(_objectSpread({}, headers), {}, {
                'User-Agent': 'Lexica/1.0 (https://lexica-tool.toolforge.org)'
              })
            }).then(/*#__PURE__*/function () {
              var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(response) {
                return _regenerator().w(function (_context0) {
                  while (1) switch (_context0.n) {
                    case 0:
                      resolve(response);
                    case 1:
                      return _context0.a(2);
                  }
                }, _callee0);
              }));
              return function (_x10) {
                return _ref10.apply(this, arguments);
              };
            }())["catch"](/*#__PURE__*/function () {
              var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(error) {
                return _regenerator().w(function (_context1) {
                  while (1) switch (_context1.n) {
                    case 0:
                      reject(error);
                    case 1:
                      return _context1.a(2);
                  }
                }, _callee1);
              }));
              return function (_x11) {
                return _ref11.apply(this, arguments);
              };
            }());
          }));
      }
    }, _callee10);
  }));
  return _Delete.apply(this, arguments);
}
function Patch(_x5) {
  return _Patch.apply(this, arguments);
}
function _Patch() {
  _Patch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(_ref5) {
    var url, params, data, headers, req, target, transaction, role, requestPayload;
    return _regenerator().w(function (_context13) {
      while (1) switch (_context13.n) {
        case 0:
          url = _ref5.url, params = _ref5.params, data = _ref5.data, headers = _ref5.headers, req = _ref5.req, target = _ref5.target, transaction = _ref5.transaction, role = _ref5.role, requestPayload = _ref5.requestPayload;
          return _context13.a(2, new Promise(function (resolve, reject) {
            _axios["default"].request({
              url: url + queryParser(params),
              method: 'PATCH',
              headers: headers,
              data: data
            }).then(/*#__PURE__*/function () {
              var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(response) {
                return _regenerator().w(function (_context11) {
                  while (1) switch (_context11.n) {
                    case 0:
                      resolve(response.data);
                    case 1:
                      return _context11.a(2);
                  }
                }, _callee11);
              }));
              return function (_x12) {
                return _ref12.apply(this, arguments);
              };
            }())["catch"](/*#__PURE__*/function () {
              var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(error) {
                return _regenerator().w(function (_context12) {
                  while (1) switch (_context12.n) {
                    case 0:
                      console.log('error: ', error);
                      resolve({
                        error: error
                      });
                    case 1:
                      return _context12.a(2);
                  }
                }, _callee12);
              }));
              return function (_x13) {
                return _ref13.apply(this, arguments);
              };
            }());
          }));
      }
    }, _callee13);
  }));
  return _Patch.apply(this, arguments);
}
//# sourceMappingURL=axios.js.map