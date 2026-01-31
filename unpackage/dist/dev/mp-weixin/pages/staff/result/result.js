"use strict";
const common_vendor = require("../../../common/vendor.js");
const api_ticket = require("../../../api/ticket.js");
const _sfc_main = {
  data() {
    return {
      code: "",
      status: "success",
      // success, duplicate, invalid
      type: "qrcode",
      // 连续扫码
      qr_coninuous: true,
      timer: null,
      countdown: 0
    };
  },
  onLoad(options) {
    this.qr_coninuous = common_vendor.index.getStorageSync("qr_coninuous");
    this.code = options.code || "";
    this.status = options.status || "success";
    this.type = options.type || "qrcode";
    common_vendor.index.__f__("log", "at pages/staff/result/result.vue:59", "qr_coninuous", this.qr_coninuous);
    common_vendor.index.__f__("log", "at pages/staff/result/result.vue:60", "type", this.type);
    if (this.type === "qrcode" && this.qr_coninuous) {
      this.startCountdown();
    }
  },
  onUnload() {
    this.stopTimer();
  },
  computed: {
    statusMessage() {
      if (this.status === "success")
        return "核销成功";
      if (this.status === "duplicate")
        return "重复核销";
      return "无效票码";
    },
    statusDesc() {
      if (this.status === "success")
        return "用户验证通过";
      if (this.status === "duplicate")
        return "该票码此前已被核销";
      return "票码不存在或已过期";
    }
  },
  methods: {
    startCountdown() {
      this.countdown = 3;
      this.timer = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          this.stopTimer();
          this.scanNext();
        }
      }, 1e3);
    },
    stopTimer() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },
    scanNext() {
      this.stopTimer();
      common_vendor.index.scanCode({
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/staff/result/result.vue:102", "Scan successful", res);
          this.processCheckIn(res.result, "qrcode");
        },
        fail: (err) => {
          common_vendor.index.__f__("log", "at pages/staff/result/result.vue:111", "Scan failed", err);
        }
      });
    },
    async processCheckIn(code, type) {
      try {
        const res = await api_ticket.getTicketListApi({
          chain_code: code
        });
        if (res.data.code !== 0) {
          common_vendor.index.showToast({
            title: res.data.msg || "票码无效",
            icon: "error"
          });
          let resultType = "invalid";
          common_vendor.index.redirectTo({
            url: `/pages/staff/result/result?code=${code}&status=${resultType}&type=${type}`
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
          common_vendor.index.redirectTo({
            url: `/pages/staff/result/result?code=${code}&status=${resultType}&type=${type}`
          });
        } else {
          common_vendor.index.__f__("log", "at pages/staff/result/result.vue:150", "Ticket check in failed");
          common_vendor.index.redirectTo({
            url: `/pages/staff/result/result?code=${code}&status=invalid&type=${type}`
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/staff/result/result.vue:156", "Error fetching ticket list", error);
        common_vendor.index.showToast({
          title: "网络或系统异常",
          icon: "error"
        });
        common_vendor.index.redirectTo({
          url: `/pages/staff/result/result?code=${code}&status=invalid&type=${type}`
        });
      }
    },
    back() {
      common_vendor.index.navigateBack();
    }
  }
};
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.status === "success"
  }, $data.status === "success" ? {
    b: common_vendor.p({
      type: "checkbox-filled",
      size: "100",
      color: "#52c41a"
    })
  } : $data.status === "duplicate" ? {
    d: common_vendor.p({
      type: "info-filled",
      size: "100",
      color: "#faad14"
    })
  } : {
    e: common_vendor.p({
      type: "clear",
      size: "100",
      color: "#f5222d"
    })
  }, {
    c: $data.status === "duplicate",
    f: common_vendor.t($options.statusMessage),
    g: common_vendor.t($options.statusDesc),
    h: $data.status === "success" || $data.status === "duplicate"
  }, $data.status === "success" || $data.status === "duplicate" ? common_vendor.e({
    i: common_vendor.t($data.code),
    j: $data.status === "duplicate"
  }, $data.status === "duplicate" ? {} : {}) : {}, {
    k: common_vendor.t($data.countdown > 0 ? `(${$data.countdown}s)` : ""),
    l: common_vendor.o((...args) => $options.scanNext && $options.scanNext(...args)),
    m: common_vendor.o((...args) => $options.back && $options.back(...args)),
    n: common_vendor.n($data.status)
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/staff/result/result.js.map
