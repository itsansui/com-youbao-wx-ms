"use strict";
require("../utils/request.js");
const common_vendor = require("../common/vendor.js");
function getTicketListApi(params) {
  return common_vendor.$http.get("/manage/trade/chainCode/list", params);
}
function checkTicketCodeApi(data) {
  return common_vendor.$http.post("/manage/trade/orderBase/verification", data);
}
exports.checkTicketCodeApi = checkTicketCodeApi;
exports.getTicketListApi = getTicketListApi;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/ticket.js.map
