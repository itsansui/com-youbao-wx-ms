import { ref, computed } from 'vue';

// 适配各平台的状态栏与导航栏高度
const SYSTEM_INFO = ref(uni.getSystemInfoSync());
let statusBarHeight = SYSTEM_INFO.value.statusBarHeight || 0;
let navBarHeight = 44;
try {
    const mb = typeof uni.getMenuButtonBoundingClientRect === 'function'
        ? uni.getMenuButtonBoundingClientRect()
        : null;
    if (mb && mb.height && mb.top && statusBarHeight >= 0) {
        navBarHeight = mb.height + (mb.top - statusBarHeight) * 2;
    }
} catch (e) { }
const fillHeight = computed(() => statusBarHeight + navBarHeight)
const showBack = computed(() => {
    const pages = getCurrentPages()
    return pages && pages.length > 1
})
export const useNavBar = () => {
    return { statusBarHeight, navBarHeight, fillHeight, showBack }
}