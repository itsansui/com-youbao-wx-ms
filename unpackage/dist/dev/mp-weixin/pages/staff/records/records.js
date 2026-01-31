"use strict";
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      searchVal: "",
      list: [
        {
          name: "张三",
          code: "TICK-001",
          time: "10:45",
          avatar: "/static/c1.png"
        },
        {
          name: "李四",
          code: "TICK-002",
          time: "10:42",
          avatar: "/static/c2.png"
        },
        {
          name: "王五",
          code: "TICK-003",
          time: "10:30",
          avatar: "/static/c3.png"
        },
        {
          name: "赵六",
          code: "TICK-004",
          time: "10:15",
          avatar: "/static/c4.png"
        },
        {
          name: "孙七",
          code: "TICK-005",
          time: "10:10",
          avatar: "/static/c5.png"
        }
      ]
    };
  },
  computed: {
    filteredList() {
      if (!this.searchVal)
        return this.list;
      const lower = this.searchVal.toLowerCase();
      return this.list.filter(
        (item) => item.name.toLowerCase().includes(lower) || item.code.toLowerCase().includes(lower)
      );
    }
  },
  methods: {
    onSearch(res) {
      this.searchVal = res;
    }
  }
};
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  (_easycom_uni_search_bar2 + _easycom_uni_icons2 + _easycom_uni_list_item2 + _easycom_uni_list2)();
}
const _easycom_uni_search_bar = () => "../../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_list_item = () => "../../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../../uni_modules/uni-list/components/uni-list/uni-list.js";
if (!Math) {
  (_easycom_uni_search_bar + _easycom_uni_icons + _easycom_uni_list_item + _easycom_uni_list)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o($options.onSearch),
    b: common_vendor.p({
      placeholder: "搜索姓名或票码"
    }),
    c: common_vendor.p({
      type: "arrowdown",
      size: "12"
    }),
    d: common_vendor.p({
      type: "arrowdown",
      size: "12"
    }),
    e: common_vendor.f($options.filteredList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.time),
        b: index,
        c: "f32a3fc8-4-" + i0 + ",f32a3fc8-3",
        d: common_vendor.p({
          title: item.name,
          note: item.code,
          rightText: item.time,
          thumb: item.avatar,
          ["thumb-size"]: "base",
          clickable: true
        })
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/staff/records/records.js.map
