"use strict";
const common_vendor = require("../../../common/vendor.js");
const api_login = require("../../../api/login.js");
const common_assets = require("../../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      formData: {
        username: "",
        password: "",
        verifyCode: ""
      },
      verifyKey: "",
      captchaUrl: "",
      rules: {
        username: {
          rules: [{ required: true, errorMessage: "请输入用户名" }]
        },
        password: {
          rules: [{ required: true, errorMessage: "请输入密码" }]
        },
        verifyCode: {
          rules: [{ required: true, errorMessage: "请输入验证码" }]
        }
      },
      // easyinput 样式配置
      easyInputStyles: {
        color: "#333",
        disableColor: "#F7F6F0",
        borderColor: "transparent"
      }
    };
  },
  computed() {
  },
  onLoad() {
    this.getCaptcha();
  },
  methods: {
    // 生成随机字符串
    getUUID() {
      return Math.random().toString(36).slice(2);
    },
    getCaptcha() {
      this.verifyKey = this.getUUID();
      const baseUrl = common_vendor.index.$http.baseUrl;
      this.captchaUrl = `${baseUrl}/front/sys/captcha/index?verify_key=${this.verifyKey}&timestamp=${(/* @__PURE__ */ new Date()).getTime()}`;
    },
    // 验证码加载失败处理
    onCaptchaError(e) {
      common_vendor.index.__f__("error", "at pages/staff/login/login.vue:145", "验证码加载失败:", e);
      common_vendor.index.showToast({
        title: "验证码加载失败，请检查网络或IP配置",
        icon: "none",
        duration: 3e3
      });
    },
    submit() {
      this.$refs.form.validate().then((res) => {
        this.login();
      }).catch((err) => {
        common_vendor.index.__f__("log", "at pages/staff/login/login.vue:159", "err", err);
      });
    },
    async login() {
      try {
        common_vendor.index.showLoading({ title: "登录中..." });
        const { username, password, verifyCode } = this.formData;
        const res = await api_login.accountLoginApi({
          username,
          password,
          user_account: username,
          verify_code: verifyCode,
          verify_key: this.verifyKey,
          encrypt: false
        });
        if (res.data.code === 0 && res.data.status === 200) {
          common_vendor.index.setStorageSync("token", res.data.data.token);
          common_vendor.index.setStorageSync("is_staff", true);
          common_vendor.index.switchTab({
            url: "/pages/staff/events/events"
          });
        } else {
          common_vendor.index.showToast({
            title: res.msg || "登录失败",
            icon: "none"
          });
          this.getCaptcha();
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/staff/login/login.vue:190", "Login error:", error);
        common_vendor.index.showToast({ title: "登录请求失败", icon: "none" });
        this.getCaptcha();
      } finally {
        common_vendor.index.hideLoading();
      }
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_forms2)();
}
const _easycom_uni_easyinput = () => "../../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_forms = () => "../../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_forms)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.o(($event) => $data.formData.username = $event),
    c: common_vendor.p({
      placeholder: "请输入用户名",
      prefixIcon: "person",
      inputBorder: false,
      styles: $data.easyInputStyles,
      placeholderStyle: "color: #999; font-size: 14px;",
      modelValue: $data.formData.username
    }),
    d: common_vendor.p({
      name: "username"
    }),
    e: common_vendor.o(($event) => $data.formData.password = $event),
    f: common_vendor.p({
      type: "password",
      placeholder: "请输入密码",
      prefixIcon: "locked",
      inputBorder: false,
      styles: $data.easyInputStyles,
      placeholderStyle: "color: #999; font-size: 14px;",
      modelValue: $data.formData.password
    }),
    g: common_vendor.p({
      name: "password"
    }),
    h: common_vendor.o(($event) => $data.formData.verifyCode = $event),
    i: common_vendor.p({
      placeholder: "验证码",
      prefixIcon: "checkbox",
      inputBorder: false,
      styles: $data.easyInputStyles,
      placeholderStyle: "color: #999; font-size: 14px;",
      modelValue: $data.formData.verifyCode
    }),
    j: $data.captchaUrl,
    k: common_vendor.o((...args) => $options.getCaptcha && $options.getCaptcha(...args)),
    l: common_vendor.o((...args) => $options.onCaptchaError && $options.onCaptchaError(...args)),
    m: common_vendor.p({
      name: "verifyCode"
    }),
    n: common_vendor.sr("form", "102efb2c-0"),
    o: common_vendor.p({
      modelValue: $data.formData,
      rules: $data.rules
    }),
    p: common_vendor.o((...args) => $options.submit && $options.submit(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/staff/login/login.js.map
