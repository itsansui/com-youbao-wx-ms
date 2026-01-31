"use strict";
require("../utils/request.js");
const common_vendor = require("../common/vendor.js");
const accountLoginApi = (data) => {
  return common_vendor.$http.post("/manage/account/login/login", data);
};
exports.accountLoginApi = accountLoginApi;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/login.js.map
