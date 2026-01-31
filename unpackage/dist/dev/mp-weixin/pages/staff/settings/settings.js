"use strict";
const common_vendor = require("../../../common/vendor.js");
const common_assets = require("../../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      qr_coninuous: common_vendor.index.getStorageSync("qr_coninuous")
    };
  },
  methods: {
    logout() {
      common_vendor.index.showModal({
        title: "退出登录",
        content: "确定要退出吗?",
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.reLaunch({ url: "/pages/staff/login/login" });
          }
        }
      });
    },
    vibrateFeedback(e) {
      common_vendor.index.showToast({
        title: "功能开发中",
        icon: "none"
      });
    },
    voiceFeedback(e) {
      common_vendor.index.__f__("log", "at pages/staff/settings/settings.vue:72", e.value);
    },
    qrConinuous(e) {
      common_vendor.index.__f__("log", "at pages/staff/settings/settings.vue:76", e.value);
      common_vendor.index.setStorageSync("qr_coninuous", e.value);
    }
  }
};
if (!Array) {
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  const _easycom_uni_section2 = common_vendor.resolveComponent("uni-section");
  (_easycom_uni_list_item2 + _easycom_uni_list2 + _easycom_uni_section2)();
}
const _easycom_uni_list_item = () => "../../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../../uni_modules/uni-list/components/uni-list/uni-list.js";
const _easycom_uni_section = () => "../../../uni_modules/uni-section/components/uni-section/uni-section.js";
if (!Math) {
  (_easycom_uni_list_item + _easycom_uni_list + _easycom_uni_section)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: common_vendor.o($options.vibrateFeedback),
    c: common_vendor.p({
      title: "震动反馈",
      showSwitch: true,
      switchChecked: true
    }),
    d: common_vendor.o($options.voiceFeedback),
    e: common_vendor.p({
      title: "声音反馈",
      showSwitch: true,
      switchChecked: true
    }),
    f: common_vendor.o($options.qrConinuous),
    g: common_vendor.p({
      title: "连续扫码模式",
      showSwitch: true,
      switchChecked: $data.qr_coninuous
    }),
    h: common_vendor.p({
      title: "扫码设置",
      type: "line"
    }),
    i: common_vendor.p({
      title: "帮助指南",
      showArrow: true,
      clickable: true
    }),
    j: common_vendor.p({
      title: "问题反馈",
      showArrow: true,
      clickable: true
    }),
    k: common_vendor.p({
      title: "关于我们",
      rightText: "v1.0.0"
    }),
    l: common_vendor.p({
      title: "应用信息",
      type: "line"
    }),
    m: common_vendor.o((...args) => $options.logout && $options.logout(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/staff/settings/settings.js.map
