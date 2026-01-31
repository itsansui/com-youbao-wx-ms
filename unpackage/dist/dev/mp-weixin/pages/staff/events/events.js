"use strict";
const common_vendor = require("../../../common/vendor.js");
const api_activity = require("../../../api/activity.js");
const _sfc_main = {
  data() {
    return {
      currentTab: 0,
      eventList: []
    };
  },
  onLoad() {
    this.getActivityList();
  },
  methods: {
    mapState(status) {
      const mapStat = {
        "50": { "text": "进行中", color: "#1890ff" },
        "51": { "text": "在售中", color: "#ff4d4f" },
        "52": { "text": "即将开始", color: "#ffc107" },
        "53": { "text": "已结束", color: "#d48806" }
      };
      return mapStat[status] || { text: "未知", color: "#999" };
    },
    search(res) {
      common_vendor.index.showToast({ title: "搜索: " + res.value, icon: "none" });
    },
    input(res) {
    },
    selectEvent(item) {
      common_vendor.index.navigateTo({
        url: `/pages/staff/workbench/workbench?id=${item.id}&title=${encodeURIComponent(item.title)}`
      });
    },
    async getActivityList() {
      try {
        const res = await api_activity.getActivityListApi({
          page: 1,
          pageSize: 10
        });
        common_vendor.index.__f__("log", "at pages/staff/events/events.vue:72", res.data.status);
        if (res.data.code === 0 && res.data.status === 200) {
          this.eventList = res.data.data.items;
        }
      } catch (error) {
        common_vendor.index.__f__("log", "at pages/staff/events/events.vue:77", error);
      }
    }
  }
};
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_card2 = common_vendor.resolveComponent("uni-card");
  (_easycom_uni_search_bar2 + _easycom_uni_icons2 + _easycom_uni_card2)();
}
const _easycom_uni_search_bar = () => "../../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_card = () => "../../../uni_modules/uni-card/components/uni-card/uni-card.js";
if (!Math) {
  (_easycom_uni_search_bar + _easycom_uni_icons + _easycom_uni_card)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o($options.search),
    b: common_vendor.o($options.input),
    c: common_vendor.p({
      placeholder: "搜索活动...",
      bgColor: "#fff"
    }),
    d: common_vendor.n($data.currentTab === 0 ? "active" : ""),
    e: common_vendor.o(($event) => $data.currentTab = 0),
    f: common_vendor.n($data.currentTab === 1 ? "active" : ""),
    g: common_vendor.o(($event) => $data.currentTab = 1),
    h: common_vendor.n($data.currentTab === 2 ? "active" : ""),
    i: common_vendor.o(($event) => $data.currentTab = 2),
    j: common_vendor.f($data.eventList, (item, index, i0) => {
      return {
        a: "70538636-2-" + i0 + "," + ("70538636-1-" + i0),
        b: common_vendor.t(item.address),
        c: "70538636-3-" + i0 + "," + ("70538636-1-" + i0),
        d: common_vendor.t(item.enroll_count),
        e: common_vendor.t($options.mapState(item.stage).text),
        f: $options.mapState(item.stage).color,
        g: common_vendor.o(($event) => $options.selectEvent(item), index),
        h: index,
        i: common_vendor.o(($event) => $options.selectEvent(item), index),
        j: "70538636-1-" + i0,
        k: common_vendor.p({
          title: item.title,
          extra: item.event_start
        })
      };
    }),
    k: common_vendor.p({
      type: "location",
      size: "32rpx",
      color: "#666"
    }),
    l: common_vendor.p({
      type: "staff",
      size: "32rpx",
      color: "#666"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/staff/events/events.js.map
