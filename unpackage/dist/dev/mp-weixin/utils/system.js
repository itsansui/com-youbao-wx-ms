"use strict";
const common_vendor = require("../common/vendor.js");
const SYSTEM_INFO = common_vendor.ref(common_vendor.index.getSystemInfoSync());
let statusBarHeight = SYSTEM_INFO.value.statusBarHeight || 0;
let navBarHeight = 44;
try {
  const mb = typeof common_vendor.index.getMenuButtonBoundingClientRect === "function" ? common_vendor.index.getMenuButtonBoundingClientRect() : null;
  if (mb && mb.height && mb.top && statusBarHeight >= 0) {
    navBarHeight = mb.height + (mb.top - statusBarHeight) * 2;
  }
} catch (e) {
}
const fillHeight = common_vendor.computed(() => statusBarHeight + navBarHeight);
const showBack = common_vendor.computed(() => {
  const pages = getCurrentPages();
  return pages && pages.length > 1;
});
const useNavBar = () => {
  return { statusBarHeight, navBarHeight, fillHeight, showBack };
};
exports.useNavBar = useNavBar;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/system.js.map
