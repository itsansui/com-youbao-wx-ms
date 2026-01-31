"use strict";
require("../utils/request.js");
const common_vendor = require("../common/vendor.js");
function getActivityListApi(params) {
  return common_vendor.$http.get("/front/activity/info/list", params);
}
function getActivityStatisticsApi(params) {
  return common_vendor.$http.get("/manage/activity/verification/stats", params);
}
exports.getActivityListApi = getActivityListApi;
exports.getActivityStatisticsApi = getActivityStatisticsApi;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/activity.js.map
