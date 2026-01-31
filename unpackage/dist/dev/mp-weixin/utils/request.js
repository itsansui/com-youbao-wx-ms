"use strict";
const common_vendor = require("../common/vendor.js");
common_vendor.$http.baseUrl = "http://192.168.31.145:65530";
common_vendor.$http.beforeRequest = function(options) {
  const token = common_vendor.index.getStorageSync("token");
  if (token) {
    options.header = {
      ...options.header,
      Authorization: `${token}`,
      "Content-Type": "application/x-www-form-urlencoded"
    };
  }
  options.header = {
    ...options.header,
    "Content-Type": "application/x-www-form-urlencoded"
  };
};
common_vendor.$http.afterRequest = function(res) {
  if (res.data.code === 401) {
    const token = common_vendor.index.getStorageSync("token");
    if (token) {
      common_vendor.index.showToast({
        title: "登录过期，请重新登录",
        icon: "none"
      });
      common_vendor.index.removeStorageSync("token");
    }
    common_vendor.index.showToast({
      title: "请先登录",
      icon: "none"
    });
    common_vendor.index.reLaunch({
      url: "/pages/login/login"
    });
  }
  return res.data;
};
common_vendor.index.$http = common_vendor.$http;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/request.js.map
