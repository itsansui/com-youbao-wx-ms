"use strict";
const common_vendor = require("../../../common/vendor.js");
const utils_system = require("../../../utils/system.js");
const api_ticket = require("../../../api/ticket.js");
const { statusBarHeight } = utils_system.useNavBar();
const _sfc_main = {
  data() {
    return {
      eventId: "",
      eventTitle: "Event Name",
      inputCode: "",
      statusBarHeight
    };
  },
  onLoad(options) {
    common_vendor.index.__f__("log", "at pages/staff/workbench/workbench.vue:66", statusBarHeight);
    if (options.id) {
      this.eventId = options.id;
      this.eventTitle = decodeURIComponent(options.title || "");
    }
  },
  methods: {
    scanCode() {
      common_vendor.index.scanCode({
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/staff/workbench/workbench.vue:76", "Scan successful", res);
          this.processCheckIn(res.result, "qrcode");
        },
        fail: (err) => {
          common_vendor.index.__f__("log", "at pages/staff/workbench/workbench.vue:85", "Scan failed", err);
        }
      });
    },
    manualCheckIn() {
      if (!this.inputCode)
        return;
      this.processCheckIn(this.inputCode, "manual");
    },
    async processCheckIn(code, type) {
      try {
        const res = await api_ticket.getTicketListApi({
          chain_code: code
        });
        if (res.data.code === 0 && res.data.status === 250) {
          common_vendor.index.__f__("log", "at pages/staff/workbench/workbench.vue:99", "票有问题", res);
          common_vendor.index.showToast({
            title: res.data.msg || "票码无效",
            icon: "error"
          });
          return;
        }
        const order_id = res.data.data.items[0].order_id;
        const result = await api_ticket.checkTicketCodeApi({
          order_id
        });
        if (result.data.code === 0) {
          let resultType = null;
          if (result.data.status === 200) {
            resultType = "success";
          } else {
            resultType = "invalid";
          }
          if (type === "manual")
            this.inputCode = "";
          common_vendor.index.navigateTo({
            url: `/pages/staff/result/result?code=${code}&status=${resultType}&type=${type}`
          });
        } else {
          common_vendor.index.__f__("log", "at pages/staff/workbench/workbench.vue:126", "Ticket check in failed");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/staff/workbench/workbench.vue:129", "Error fetching ticket list", error);
      }
    },
    goToRecords() {
      common_vendor.index.navigateTo({ url: "/pages/staff/records/records" });
    },
    goToStats() {
      common_vendor.index.navigateTo({ url: `/pages/staff/stats/stats?activityId=${this.eventId}` });
    },
    goToException() {
      common_vendor.index.navigateTo({ url: "/pages/staff/exception/exception" });
    }
  }
};
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  (_easycom_uni_icons2 + _easycom_uni_easyinput2 + _easycom_uni_list_item2 + _easycom_uni_list2)();
}
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_easyinput = () => "../../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_list_item = () => "../../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../../uni_modules/uni-list/components/uni-list/uni-list.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_uni_easyinput + _easycom_uni_list_item + _easycom_uni_list)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.eventTitle),
    b: $data.statusBarHeight + "px",
    c: common_vendor.p({
      type: "scan",
      size: "60",
      color: "#fff"
    }),
    d: common_vendor.o(($event) => $options.scanCode("qrcode")),
    e: common_vendor.o(($event) => $options.manualCheckIn("manual")),
    f: common_vendor.o(($event) => $data.inputCode = $event),
    g: common_vendor.p({
      placeholder: "手动输入票码",
      suffixIcon: "search",
      modelValue: $data.inputCode
    }),
    h: common_vendor.o(($event) => $options.manualCheckIn("manual")),
    i: common_vendor.p({
      type: "list",
      size: "48rpx",
      color: "#007aff"
    }),
    j: common_vendor.o((...args) => $options.goToRecords && $options.goToRecords(...args)),
    k: common_vendor.p({
      type: "person",
      size: "48rpx",
      color: "#007aff"
    }),
    l: common_vendor.o((...args) => $options.goToStats && $options.goToStats(...args)),
    m: common_vendor.p({
      type: "info",
      size: "48rpx",
      color: "#007aff"
    }),
    n: common_vendor.o((...args) => $options.goToException && $options.goToException(...args)),
    o: common_vendor.p({
      title: "张三",
      note: "VIP 票",
      rightText: "10:45",
      thumb: "/static/c1.png",
      ["thumb-size"]: "sm"
    }),
    p: common_vendor.p({
      title: "李四",
      note: "普通票",
      rightText: "10:42",
      thumb: "/static/c2.png",
      ["thumb-size"]: "sm"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/staff/workbench/workbench.js.map
