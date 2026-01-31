<template>
  <view class="container">
    <view class="user-profile">
      <image src="/static/c9.png" class="avatar"></image>
      <text class="username">工作人员</text>
      <text class="role">核销员</text>
    </view>

    <uni-section title="扫码设置" type="line">
      <uni-list>
        <uni-list-item
          title="震动反馈"
          showSwitch
          switchChecked
          @switchChange="vibrateFeedback"
        ></uni-list-item>
        <uni-list-item
          title="声音反馈"
          showSwitch
          switchChecked
          @switchChange="voiceFeedback"
        ></uni-list-item>
        <uni-list-item 
        title="连续扫码模式" 
        showSwitch
        :switchChecked="qr_coninuous"
        @switchChange="qrConinuous"
        ></uni-list-item>
      </uni-list>
    </uni-section>

    <uni-section title="应用信息" type="line">
      <uni-list>
        <uni-list-item title="帮助指南" showArrow clickable></uni-list-item>
        <uni-list-item title="问题反馈" showArrow clickable></uni-list-item>
        <uni-list-item title="关于我们" rightText="v1.0.0"></uni-list-item>
      </uni-list>
    </uni-section>

    <view class="logout-area">
      <button type="warn" @click="logout">退出登录</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      qr_coninuous: uni.getStorageSync('qr_coninuous')
    };
  },
  methods: {
    logout() {
      uni.showModal({
        title: "退出登录",
        content: "确定要退出吗?",
        success: (res) => {
          if (res.confirm) {
            uni.reLaunch({ url: "/pages/staff/login/login" });
          }
        },
      });
    },
    vibrateFeedback(e) {
      uni.showToast({
        title: "功能开发中",
        icon: "none",
      });
    },
    voiceFeedback(e) {
      console.log(e.value);
      
    },
    qrConinuous(e) {
      console.log(e.value);
      uni.setStorageSync('qr_coninuous', e.value);
    }
  },
};
</script>

<style lang="scss">
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.user-profile {
  background: #fff;
  padding: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 10px;

  .avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    margin-bottom: 10px;
    background-color: #eee;
  }

  .username {
    font-size: 18px;
    font-weight: bold;
  }

  .role {
    font-size: 14px;
    color: #666;
  }
}

.logout-area {
  padding: 20px;
  margin-top: 20px;
}
</style>
