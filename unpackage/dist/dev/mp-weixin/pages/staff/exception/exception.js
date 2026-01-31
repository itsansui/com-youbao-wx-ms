"use strict";
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      reason: 0,
      range: [
        { value: 0, text: "二维码损坏" },
        { value: 1, text: "仅身份验证" },
        { value: 2, text: "系统故障" },
        { value: 3, text: "其他" }
      ]
    };
  },
  methods: {
    submitException() {
      common_vendor.index.showModal({
        title: "确认",
        content: "确定要强制核销吗?",
        success: function(res) {
          if (res.confirm) {
            common_vendor.index.showToast({ title: "已记录", icon: "success" });
          }
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  const _easycom_uni_section2 = common_vendor.resolveComponent("uni-section");
  const _easycom_uni_data_select2 = common_vendor.resolveComponent("uni-data-select");
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  (_easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_forms2 + _easycom_uni_section2 + _easycom_uni_data_select2 + _easycom_uni_list_item2 + _easycom_uni_list2)();
}
const _easycom_uni_easyinput = () => "../../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_forms = () => "../../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
const _easycom_uni_section = () => "../../../uni_modules/uni-section/components/uni-section/uni-section.js";
const _easycom_uni_data_select = () => "../../../uni_modules/uni-data-select/components/uni-data-select/uni-data-select.js";
const _easycom_uni_list_item = () => "../../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../../uni_modules/uni-list/components/uni-list/uni-list.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_forms + _easycom_uni_section + _easycom_uni_data_select + _easycom_uni_list_item + _easycom_uni_list)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      placeholder: "输入票码"
    }),
    b: common_vendor.p({
      label: "票码"
    }),
    c: common_vendor.p({
      placeholder: "搜索姓名"
    }),
    d: common_vendor.p({
      label: "姓名"
    }),
    e: common_vendor.p({
      title: "手动查询",
      type: "line"
    }),
    f: common_vendor.o(($event) => $data.reason = $event),
    g: common_vendor.p({
      localdata: $data.range,
      modelValue: $data.reason
    }),
    h: common_vendor.p({
      label: "原因"
    }),
    i: common_vendor.p({
      type: "textarea",
      placeholder: "添加备注信息"
    }),
    j: common_vendor.p({
      label: "备注"
    }),
    k: common_vendor.o((...args) => $options.submitException && $options.submitException(...args)),
    l: common_vendor.p({
      title: "异常处理",
      type: "line"
    }),
    m: common_vendor.p({
      title: "联系主办方",
      note: "+1 234 567 890",
      showArrow: true,
      clickable: true
    }),
    n: common_vendor.p({
      title: "技术支持",
      note: "support@eventapp.com",
      showArrow: true,
      clickable: true
    }),
    o: common_vendor.p({
      title: "联系支持",
      type: "line"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/staff/exception/exception.js.map
