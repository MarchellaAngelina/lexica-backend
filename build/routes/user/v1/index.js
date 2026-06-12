"use strict";

var _express = _interopRequireDefault(require("express"));
var _auth = _interopRequireDefault(require("./auth.route"));
var _contribution = _interopRequireDefault(require("./contribution.route"));
var _entity = _interopRequireDefault(require("./entity.route"));
var _language = _interopRequireDefault(require("./language.route"));
var _user = _interopRequireDefault(require("./user.route"));
var _activity = _interopRequireDefault(require("./activity.route"));
var _wikidata = _interopRequireDefault(require("./wikidata.route"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var router = _express["default"].Router();
router.use('/auth', _auth["default"]);
router.use('/contributions', _contribution["default"]);
router.use('/entities', _entity["default"]);
router.use('/languages', _language["default"]);
router.use('/users', _user["default"]);
router.use('/activities', _activity["default"]);
router.use('/wikidata', _wikidata["default"]);
module.exports = router;
//# sourceMappingURL=index.js.map