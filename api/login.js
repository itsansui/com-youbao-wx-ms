import request from '@/utils/request.js'
// 微信一键登录
export const loginByCodeApi = (params) => {
  return request.get("/front/account/wechat/jsCode2Session", params);
};
// 账号密码登录
export const accountLoginApi = (data) => {
  // 账号密码登录
  return request.post("/manage/account/login/login", data);
};
// 验证码登录
export const phoneLoginByCodeApi = (data) => {
  return request.post("/front/account/login/doSmsLogin", data);
};
// 手机号密码登录
export const phoneLoginApi = (data) => {
  return request.post("/front/account/login/login", data);
};

// 发送短信验证码
export const sentSmsApi = (params) => {
   return request.get("/front/sys/captcha/mobile", params);
};

// 找回密码
export const findPasswordApi = (data) => {
  return request.post("/front/account/login/setNewPassword", data);
};


