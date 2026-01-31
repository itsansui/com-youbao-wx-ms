<template>
  <view class="container">
    <view class="logo-box">
      <image class="logo" src="/static/logo.png" mode="aspectFit"></image>
      <text class="app-name">活动核销助手</text>
      <view class="loading-spinner">
        <uni-icons type="spinner-cycle" size="24" color="#999"></uni-icons>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  onLoad() {
    uni.setStorageSync('token', 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ7XCJ1c2VySWRcIjoxMDAwMSxcInVzZXJTYWx0XCI6XCIzZjdiMmM4YzllMmI0YzRhYjZkN2U2ZjNhMWQwYjljOFwiLFwicm9sZUlkXCI6OSxcInNpdGVJZFwiOjAsXCJzdG9yZUlkXCI6MCxcImNoYWluSWRcIjowLFwiY2xpZW50SWRcIjoxfSIsImV4cCI6MTc2OTg0Mjk3MSwiaWF0IjoxNzY5NzU2NTcxfQ.gEPSezGKGxqmdMrxz-55Hml38XRTIHmBK8B_EZcymjU')
    this.checkLoginStatus();
  },
  methods: {
    checkLoginStatus() {
      // Simulate checking local storage or token validation
      // In a real app, you might validate the token with the backend here
      setTimeout(() => {
        const isStaff = uni.getStorageSync("is_staff");
// isStaff
        if (true) {
          // User is already logged in, redirect to Events page
          uni.switchTab({
            url: "/pages/staff/events/events",
          });
        } else {
          // User not logged in, redirect to Login page
          uni.reLaunch({
            url: "/pages/staff/login/login",
          });
        }
      }, 1500); // Small delay for splash screen effect
    },
  },
};
</script>

<style lang="scss">
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #fff;
}

.logo-box {
  display: flex;
  flex-direction: column;
  align-items: center;

  .logo {
    width: 100px;
    height: 100px;
    margin-bottom: 20px;
  }

  .app-name {
    font-size: 24px;
    font-weight: bold;
    color: #333;
    margin-bottom: 40px;
  }

  .loading-spinner {
    animation: spin 1s linear infinite;
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
