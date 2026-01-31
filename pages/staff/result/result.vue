<template>
  <view class="container" :class="status">
    <view class="result-card">
      <view class="icon-area">
        <uni-icons v-if="status === 'success'" type="checkbox-filled" size="100" color="#52c41a"></uni-icons>
        <uni-icons v-else-if="status === 'duplicate'" type="info-filled" size="100" color="#faad14"></uni-icons>
        <uni-icons v-else type="clear" size="100" color="#f5222d"></uni-icons>
      </view>

      <text class="status-text">{{ statusMessage }}</text>
      <text class="status-desc">{{ statusDesc }}</text>

      <view class="ticket-info" v-if="status === 'success' || status === 'duplicate'">
        <view class="info-item">
          <text class="label">姓名:</text>
          <text class="value">张三</text>
        </view>
        <view class="info-item">
          <text class="label">票种:</text>
          <text class="value">VIP 通行证</text>
        </view>
        <view class="info-item">
          <text class="label">票码:</text>
          <text class="value">{{ code }}</text>
        </view>
        <view class="info-item" v-if="status === 'duplicate'">
          <text class="label">首次扫描:</text>
          <text class="value">10:05 (1号门)</text>
        </view>
      </view>

      <view class="actions">
        <button class="btn-primary" @click="scanNext">继续扫描{{ countdown > 0 ? `(${countdown}s)` : '' }}</button>
        <button class="btn-secondary" @click="back">返回工作台</button>
      </view>
    </view>
  </view>
</template>

<script>
import { getTicketListApi, checkTicketCodeApi } from "@/api/ticket";
export default {
  data() {
    return {
      code: "",
      status: "success", // success, duplicate, invalid
      type: "qrcode",
      // 连续扫码
      qr_coninuous: true,
      timer: null,
      countdown: 0,
    };
  },
  onLoad(options) {
    this.qr_coninuous = uni.getStorageSync('qr_coninuous')
    this.code = options.code || "";
    this.status = options.status || "success";
    this.type = options.type || "qrcode";
    console.log('qr_coninuous', this.qr_coninuous)
    console.log("type", this.type);
    if (this.type === "qrcode" && this.qr_coninuous) {
      this.startCountdown();
    }
  },
  onUnload() {
    this.stopTimer();
  },

  computed: {
    statusMessage() {
      if (this.status === "success") return "核销成功";
      if (this.status === "duplicate") return "重复核销";
      return "无效票码";
    },
    statusDesc() {
      if (this.status === "success") return "用户验证通过";
      if (this.status === "duplicate") return "该票码此前已被核销";
      return "票码不存在或已过期";
    },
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
      }, 1000);
    },
    stopTimer() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },
    scanNext() {
      this.stopTimer(); // 防止手动点击后定时器继续触发
      uni.scanCode({
        success: (res) => {
          console.log("Scan successful", res);
          // uni.vibrateShort({
          //   success() {
          //     console.log('短震动成功');
          //   }
          // });
          this.processCheckIn(res.result,'qrcode');
        },
        fail: (err) => {
          console.log("Scan failed", err);
        },
      });
    },
    async processCheckIn(code, type) {
      try {
        const res = await getTicketListApi({
          chain_code: code,
        });
        if (res.data.code !== 0) {
          uni.showToast({
            title: res.data.msg || "票码无效",
            icon: "error",
          });
          let resultType = 'invalid'
          uni.redirectTo({
            url: `/pages/staff/result/result?code=${code}&status=${resultType}&type=${type}`,
          });
          return;
        }
        // 获取订单ID
        // const
        const order_id = res.data.data.items[0].order_id;
        // 通过订单ID核销
        const result = await checkTicketCodeApi({
          order_id: order_id,
        });
        if (result.data.code === 0) {
          let resultType = null
          if (result.data.status === 200) {
            resultType = 'success';
          }
          else {
            resultType = 'invalid';
          }
          uni.redirectTo({
            url: `/pages/staff/result/result?code=${code}&status=${resultType}&type=${type}`,
          });
        } else {
          console.log("Ticket check in failed");
          uni.redirectTo({
            url: `/pages/staff/result/result?code=${code}&status=invalid&type=${type}`,
          });
        }
      } catch (error) {
        console.error("Error fetching ticket list", error);
        uni.showToast({
            title: "网络或系统异常",
            icon: "error",
        });
        uni.redirectTo({
            url: `/pages/staff/result/result?code=${code}&status=invalid&type=${type}`,
        });
      }
    },
    back() {
      uni.navigateBack();
    },
  },
};
</script>

<style lang="scss">
.container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: #f5f5f5;

  &.success {
    background-color: #f6ffed;
  }

  &.duplicate {
    background-color: #fffbe6;
  }

  &.invalid {
    background-color: #fff1f0;
  }
}

.result-card {
  width: 100%;
  background: #fff;
  border-radius: 16px;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);

  .icon-area {
    margin-bottom: 20px;
  }

  .status-text {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 10px;
    color: #333;
  }

  .status-desc {
    font-size: 14px;
    color: #666;
    margin-bottom: 30px;
    text-align: center;
  }

  .ticket-info {
    width: 100%;
    background: #f9f9f9;
    padding: 15px;
    border-radius: 8px;
    margin-bottom: 30px;

    .info-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;

      &:last-child {
        margin-bottom: 0;
      }

      .label {
        color: #999;
        font-size: 14px;
      }

      .value {
        color: #333;
        font-weight: 500;
        font-size: 14px;
      }
    }
  }

  .actions {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 15px;

    button {
      width: 100%;
      border-radius: 50px;
    }

    .btn-primary {
      background-color: #007aff;
      color: #fff;
    }

    .btn-secondary {
      background-color: #fff;
      border: 1px solid #ddd;
      color: #666;
    }
  }
}
</style>
