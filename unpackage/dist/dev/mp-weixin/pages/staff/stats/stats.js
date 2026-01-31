"use strict";
const api_activity = require("../../../api/activity.js");
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = {
  computed: {
    // 核验进度
    progress() {
      if (!this.activityInfo || !this.activityInfo.total)
        return "0%";
      return 100 * this.activityInfo.used / this.activityInfo.total + "%";
    }
  },
  data() {
    return {
      activityId: null,
      activityInfo: null
    };
  },
  methods: {
    async getActivityStatistics() {
      try {
        const res = await api_activity.getActivityStatisticsApi({
          activityId: this.activityId
        });
        this.activityInfo = res.data.data;
      } catch (error) {
      }
    }
  },
  onLoad(options) {
    this.activityId = options.activityId;
    this.getActivityStatistics();
  }
};
if (!Array) {
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  (_easycom_uni_list_item2 + _easycom_uni_list2)();
}
const _easycom_uni_list_item = () => "../../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../../uni_modules/uni-list/components/uni-list/uni-list.js";
if (!Math) {
  (_easycom_uni_list_item + _easycom_uni_list)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  var _a, _b;
  return {
    a: common_vendor.t(((_a = $data.activityInfo) == null ? void 0 : _a.used) || 0),
    b: common_vendor.t(((_b = $data.activityInfo) == null ? void 0 : _b.total) || 0),
    c: $options.progress,
    d: common_vendor.p({
      title: "主入口",
      rightText: "85 人"
    }),
    e: common_vendor.p({
      title: "VIP 通道",
      rightText: "35 人"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/staff/stats/stats.js.map
