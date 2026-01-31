import { $http } from "@escook/request-miniprogram";

// 配置请求根路径
// $http.baseUrl = 'http://localhost:65530'
$http.baseUrl = "http://192.168.31.145:65530";
// $http.baseUrl = 'http://172.20.10.7:65530'
// 请求拦截器
$http.beforeRequest = function (options) {
  // 携带 token（如果有）
  const token = uni.getStorageSync("token");
  if (token) {
    options.header = {
      ...options.header,
      Authorization: `${token}`,
      "Content-Type": "application/x-www-form-urlencoded",
    };
    // 'Authorization': `Bearer ${token}`
  }
  options.header = {
    ...options.header,
    "Content-Type": "application/x-www-form-urlencoded",
  };
  // console.log(options.header)
};

// 响应拦截器
$http.afterRequest = function (res) {
  // console.log('响应拦截器', res.data)
  // 处理 token 过期
  if (res.data.code === 401) {
    const token = uni.getStorageSync("token");
    if (token) {
      uni.showToast({
        title: "登录过期，请重新登录",
        icon: "none",
      });
      uni.removeStorageSync("token");
    }
    uni.showToast({
      title: "请先登录",
      icon: "none",
    });
    uni.reLaunch({
      url: "/pages/login/login",
    });
  }
  return res.data;
};

// 挂载到全局（可选）
uni.$http = $http;

export default $http;
