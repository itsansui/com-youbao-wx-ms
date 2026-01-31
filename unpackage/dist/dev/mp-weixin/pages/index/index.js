"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  onLoad() {
    common_vendor.index.setStorageSync("token", "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ7XCJ1c2VySWRcIjoxMDAwMSxcInVzZXJTYWx0XCI6XCIzZjdiMmM4YzllMmI0YzRhYjZkN2U2ZjNhMWQwYjljOFwiLFwicm9sZUlkXCI6OSxcInNpdGVJZFwiOjAsXCJzdG9yZUlkXCI6MCxcImNoYWluSWRcIjowLFwiY2xpZW50SWRcIjoxfSIsImV4cCI6MTc2OTg0Mjk3MSwiaWF0IjoxNzY5NzU2NTcxfQ.gEPSezGKGxqmdMrxz-55Hml38XRTIHmBK8B_EZcymjU");
    this.checkLoginStatus();
  },
  methods: {
    checkLoginStatus() {
      setTimeout(() => {
        common_vendor.index.getStorageSync("is_staff");
        {
          common_vendor.index.switchTab({
            url: "/pages/staff/events/events"
          });
        }
      }, 1500);
    }
  }
};
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.p({
      type: "spinner-cycle",
      size: "24",
      color: "#999"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
