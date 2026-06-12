"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var controller = _interopRequireWildcard(require("../../../controllers/user/v1/ContributionController"));
var middleware = _interopRequireWildcard(require("../../../middlewares/user/v1/contributionMiddleware"));
var _commonMiddleware = require("../../../middlewares/user/v1/commonMiddleware");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var router = _express["default"].Router();
router.post('/start', _commonMiddleware.validateToken, _commonMiddleware.validateUser, middleware.validateStartContribution, controller.startContribution);
router.post('/end', _commonMiddleware.validateToken, _commonMiddleware.validateUser, controller.endContribution);
router.get('/:contributionId/connect/:id', _commonMiddleware.validateToken, _commonMiddleware.validateUser, middleware.validateGetContributionConnectDetail, controller.getContributionConnectDetail);
router.get('/:contributionId/script/:id', _commonMiddleware.validateToken, _commonMiddleware.validateUser, middleware.validateGetContributionScriptDetail, controller.getContributionScriptDetail);
router.get('/:contributionId/hyphenation/:id', _commonMiddleware.validateToken, _commonMiddleware.validateUser, middleware.validateGetContributionHyphenationDetail, controller.getContributionHyphenationDetail);
router.put('/:contributionId/connect/:id', _commonMiddleware.validateToken, _commonMiddleware.validateUser, middleware.validateUpdateContributionConnectDetail, controller.updateContributionConnectDetail);
router.put('/:contributionId/script/:id', _commonMiddleware.validateToken, _commonMiddleware.validateUser, middleware.validateUpdateContributionScriptDetail, controller.updateContributionScriptDetail);
router.put('/:contributionId/hyphenation/:id', _commonMiddleware.validateToken, _commonMiddleware.validateUser, middleware.validateUpdateContributionHyphenationDetail, controller.updateContributionHyphenationDetail);
var _default = exports["default"] = router;
//# sourceMappingURL=contribution.route.js.map