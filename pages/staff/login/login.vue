<template>
  <view class="container">
    <!-- 背景装饰圆 -->
    <view class="bg-circle circle-1"></view>
    <view class="bg-circle circle-2"></view>
    
    <view class="content-wrapper">
      <view class="header">
        <view class="logo-box">
          <image class="logo" src="/static/logo.png" mode="aspectFit"></image>
        </view>
        <view class="header-text">
          <text class="title">员工工作台</text>
          <text class="subtitle">活动核销系统</text>
        </view>
      </view>

      <view class="form-card">
        <view class="card-header">
          <text class="welcome">欢迎登录</text>
        </view>
        
        <uni-forms ref="form" :modelValue="formData" :rules="rules" class="login-form">
          <uni-forms-item name="username" class="form-item-no-label">
            <view class="input-wrapper">
              <uni-easyinput 
                v-model="formData.username" 
                placeholder="请输入用户名" 
                prefixIcon="person" 
                :inputBorder="false"
                :styles="easyInputStyles"
                placeholderStyle="color: #999; font-size: 14px;"
              />
            </view>
          </uni-forms-item>
          
          <uni-forms-item name="password" class="form-item-no-label">
            <view class="input-wrapper">
              <uni-easyinput 
                type="password" 
                v-model="formData.password" 
                placeholder="请输入密码" 
                prefixIcon="locked" 
                :inputBorder="false"
                :styles="easyInputStyles"
                placeholderStyle="color: #999; font-size: 14px;"
              />
            </view>
          </uni-forms-item>
          
          <uni-forms-item name="verifyCode" class="form-item-no-label">
            <view class="captcha-row">
              <view class="input-wrapper captcha-input">
                 <uni-easyinput 
                  v-model="formData.verifyCode" 
                  placeholder="验证码" 
                  prefixIcon="checkbox" 
                  :inputBorder="false"
                  :styles="easyInputStyles"
                  placeholderStyle="color: #999; font-size: 14px;"
                />
              </view>
               <image
                 class="captcha-img"
                 :src="captchaUrl"
                 mode="scaleToFill"
                 @click="getCaptcha"
                 @error="onCaptchaError"
               />
            </view>
          </uni-forms-item>
        </uni-forms>

        <button class="btn-login" hover-class="btn-hover" @click="submit">登 录</button>
        
        <!-- <view class="divider">
          <view class="line"></view>
          <text class="text">或</text>
          <view class="line"></view>
        </view>

        <button class="btn-scan" hover-class="btn-scan-hover" @click="scanLogin">
          <uni-icons type="scan" size="18" color="#666"></uni-icons> 
          <text>扫码登录</text>
        </button> -->
      </view>
      
      <view class="footer">
        <text>Technological Innovation</text>
      </view>
    </view>
  </view>
</template>

<script>
import { accountLoginApi } from "@/api/login";
export default {
  data() {
    return {
      formData: {
        username: "",
        password: "",
        verifyCode: "",
      },
      verifyKey: "",
      captchaUrl: "",
      rules: {
        username: {
          rules: [{ required: true, errorMessage: "请输入用户名" }],
        },
        password: {
          rules: [{ required: true, errorMessage: "请输入密码" }],
        },
        verifyCode: {
          rules: [{ required: true, errorMessage: "请输入验证码" }],
        },
      },
      // easyinput 样式配置
      easyInputStyles: {
        color: '#333',
        disableColor: '#F7F6F0',
        borderColor: 'transparent',
      }
    };
  },
  computed() {
    // 获取当前时间
    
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
        const baseUrl = uni.$http.baseUrl;
        this.captchaUrl = `${baseUrl}/front/sys/captcha/index?verify_key=${this.verifyKey}&timestamp=${new Date().getTime()}`;
    },
    // 验证码加载失败处理
    onCaptchaError(e) {
      console.error('验证码加载失败:', e);
      uni.showToast({
        title: '验证码加载失败，请检查网络或IP配置',
        icon: 'none',
        duration: 3000
      });
    },
    submit() {
      this.$refs.form
        .validate()
        .then((res) => {
          this.login();
        })
        .catch((err) => {
          console.log("err", err);
        });
    },
    async login() {
      try {
        uni.showLoading({ title: "登录中..." });
        const { username, password, verifyCode } = this.formData;
        const res = await accountLoginApi({
          username: username,
          password: password,
          user_account: username,
          verify_code: verifyCode,
          verify_key: this.verifyKey,
          encrypt: false,
        });
        // request.js 拦截器已返回 res.data，此处直接使用 res 即可
        if (res.data.code === 0 && res.data.status === 200) {
          uni.setStorageSync("token", res.data.data.token);
          uni.setStorageSync("is_staff", true);
          uni.switchTab({
            url: "/pages/staff/events/events",
          });
        } else {
          uni.showToast({
            title: res.msg || "登录失败",
            icon: "none"
          });
          // 登录失败刷新验证码
          this.getCaptcha();
        }
      } catch (error) {
        console.error("Login error:", error);
        uni.showToast({ title: "登录请求失败", icon: "none" });
        this.getCaptcha();
      } finally {
        uni.hideLoading();
      }
    },
  },
};
</script>

<style lang="scss">
// 变量定义
$primary-color: #4e8dff;
$secondary-color: #3c72e6;
$bg-gradient-start: #e0eafc;
$bg-gradient-end: #cfdef3;

page {
  background-color: #f5f7fa;
}

.container {
  position: relative;
  height: 100vh;
  overflow: hidden;
  background: linear-gradient(135deg, $bg-gradient-start 0%, $bg-gradient-end 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 20px;
}

// 背景装饰
.bg-circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  z-index: 1;
}

.circle-1 {
  width: 200px;
  height: 200px;
  background: rgba(78, 141, 255, 0.2);
  top: -50px;
  left: -50px;
}

.circle-2 {
  width: 300px;
  height: 300px;
  background: rgba(60, 114, 230, 0.15);
  bottom: -100px;
  right: -100px;
}

.content-wrapper {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 20rpx;
}

.header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
  
  .logo-box {
    background: rgba(255, 255, 255, 0.9);
    padding: 15px;
    border-radius: 20px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
    margin-bottom: 15px;
    
    .logo {
      width: 60px;
      height: 60px;
    }
  }

  .header-text {
    text-align: center;
    
    .title {
      display: block;
      font-size: 24px;
      font-weight: bold;
      color: #333;
      margin-bottom: 5px;
      letter-spacing: 1px;
    }
    
    .subtitle {
      font-size: 14px;
      color: #666;
      letter-spacing: 2px;
    }
  }
}

.form-card {
  // width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 30px 25px;
  border-radius: 24px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  
  .card-header {
    margin-bottom: 15px;
    .welcome {
      font-size: 20px;
      font-weight: 600;
      color: #333;
    }
  }
}

.form-item-no-label {
  margin-bottom: 20px;
  
  ::v-deep .uni-forms-item__content {
    min-height: auto;
  }
  
  ::v-deep .uni-forms-item__label {
    display: none; // 隐藏默认label
  }
}

.input-wrapper {
  background: #f5f7fa;
  border-radius: 12px;
  padding: 2px 10px;
  transition: all 0.3s;
  border: 1px solid transparent;
  
  &:focus-within {
    background: #fff;
    border-color: $primary-color;
    box-shadow: 0 0 0 3px rgba(78, 141, 255, 0.1);
  }
}

.captcha-row {
  display: flex;
  align-items: center;
  gap: 15px;
  
  .captcha-input {
    flex: 1;
  }
  
  .captcha-img {
    width: 100px;
    height: 44px;
    border-radius: 8px;
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  }
}

.btn-login {
  margin-top: 10px;
  background: linear-gradient(90deg, $primary-color, $secondary-color);
  border: none;
  border-radius: 12px;
  height: 48px;
  line-height: 48px;
  font-size: 16px;
  font-weight: 500;
  box-shadow: 0 4px 15px rgba(78, 141, 255, 0.3);
  
  &::after {
    border: none;
  }
}

.btn-hover {
  opacity: 0.9;
  transform: translateY(1px);
}

.divider {
  display: flex;
  align-items: center;
  // margin: 25px 0;
  
  .line {
    flex: 1;
    height: 1px;
    background: #eee;
  }
  
  .text {
    padding: 0 15px;
    color: #999;
    font-size: 12px;
  }
}

.btn-scan {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 12px;
  height: 44px;
  line-height: 44px;
  font-size: 14px;
  color: #666;
  
  &::after {
    border: none;
  }
}

.btn-scan-hover {
  background: #f9f9f9;
}

.footer {
  margin-top: 30px;
  text-align: center;
  
  text {
    font-size: 12px;
    color: #aab8cc;
  }
}
</style>