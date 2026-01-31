"use strict";
const common_vendor = require("../../../common/vendor.js");
const api_activity = require("../../../api/activity.js");
const _sfc_main = {
  data() {
    return {};
  },
  methods: {
    async getActivityStatistics() {
      try {
        const res = await api_activity.getActivityStatisticsApi({
          activityId: 1
        });
        common_vendor.index.__f__("log", "at pages/staff/statistics/statistics.vue:17", res);
      } catch (error) {
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {};
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/staff/statistics/statistics.js.map
