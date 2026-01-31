<template>
  <view class="container">
    <view class="event-header" :style="{ paddingTop: statusBarHeight + 'px' }">
      <text class="event-title">{{ eventTitle }}</text>
      <view class="event-stats">
        <text>已核: 120</text>
        <text>|</text>
        <text>总数: 500</text>
      </view>
    </view>

    <view class="scan-area">
      <view class="scan-circle" @click="scanCode('qrcode')">
        <uni-icons type="scan" size="60" color="#fff"></uni-icons>
        <text class="scan-text">点击扫码</text>
      </view>
    </view>

    <view class="manual-input">
      <uni-easyinput v-model="inputCode" placeholder="手动输入票码" suffixIcon="search"
        @iconClick="manualCheckIn('manual')"></uni-easyinput>
      <button size="mini" type="primary" class="btn-manual" @click="manualCheckIn('manual')">
        核销
      </button>
    </view>

    <view class="quick-actions">
      <view class="action-item" @click="goToRecords">
        <uni-icons type="list" size="48rpx" color="#007aff"></uni-icons>
        <text>记录</text>
      </view>
      <view class="action-item" @click="goToStats">
        <uni-icons type="person" size="48rpx" color="#007aff"></uni-icons>
        <text>统计</text>
      </view>
      <view class="action-item" @click="goToException">
        <uni-icons type="info" size="48rpx" color="#007aff"></uni-icons>
        <text>异常</text>
      </view>
    </view>

    <view class="recent-activity">
      <text class="section-title">最近核销</text>
      <uni-list>
        <uni-list-item title="张三" note="VIP 票" rightText="10:45" thumb="/static/c1.png" thumb-size="sm"></uni-list-item>
        <uni-list-item title="李四" note="普通票" rightText="10:42" thumb="/static/c2.png" thumb-size="sm"></uni-list-item>
      </uni-list>
    </view>
  </view>
</template>

<script>
import { useNavBar } from "../../../utils/system";
const { statusBarHeight } = useNavBar();
import { getTicketListApi, checkTicketCodeApi } from "@/api/ticket";
export default {
  data() {
    return {
      eventId: "",
      eventTitle: "Event Name",
      inputCode: "",
      statusBarHeight: statusBarHeight,
    };
  },
  onLoad(options) {
    console.log(statusBarHeight)
    if (options.id) {
      this.eventId = options.id;
      this.eventTitle = decodeURIComponent(options.title || "");
    }
  },
  methods: {
    scanCode() {
      uni.scanCode({
        success: (res) => {
          console.log("Scan successful", res);
          // uni.vibrateShort({
          //   success() {
          //     console.log('短震动成功');
          //   }
          // });
          this.processCheckIn(res.result, 'qrcode');
        },
        fail: (err) => {
          console.log("Scan failed", err);
        },
      });
    },
    manualCheckIn() {
      if (!this.inputCode) return;
      this.processCheckIn(this.inputCode, 'manual');
    },
    async processCheckIn(code, type) {
      try {
        const res = await getTicketListApi({
          chain_code: code,
        });
        if (res.data.code === 0 && res.data.status === 250) {
          console.log("票有问题", res);
          uni.showToast({
            title: res.data.msg || "票码无效",
            icon: "error",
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
          if (type === 'manual') this.inputCode = '';
          uni.navigateTo({
            url: `/pages/staff/result/result?code=${code}&status=${resultType}&type=${type}`,
          });
        } else {
          console.log("Ticket check in failed");
        }
      } catch (error) {
        console.error("Error fetching ticket list", error);
      }


    },
    goToRecords() {
      uni.navigateTo({ url: "/pages/staff/records/records" });
    },
    goToStats() {
      uni.navigateTo({ url: `/pages/staff/stats/stats?activityId=${this.eventId}`});
    },
    goToException() {
      uni.navigateTo({ url: "/pages/staff/exception/exception" });
    },
  },
};
</script>

<style lang="scss">
.container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f5f5;
}

.event-header {
  background-color: #007aff;
  color: #fff;
  padding: 20px;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;

  .event-title {
    font-size: 18px;
    font-weight: bold;
    display: block;
    margin-bottom: 5px;
  }

  .event-stats {
    font-size: 12px;
    opacity: 0.8;
    display: flex;
    gap: 10px;
  }
}

.scan-area {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 20px 0;

  .scan-circle {
    width: 200px;
    height: 200px;
    background: linear-gradient(135deg, #007aff, #00c6ff);
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-shadow: 0 10px 30px rgba(0, 122, 255, 0.3);

    .scan-text {
      color: #fff;
      margin-top: 10px;
      font-size: 16px;
      font-weight: bold;
    }

    &:active {
      transform: scale(0.95);
    }
  }
}

.manual-input {
  padding: 0 20px;
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 20px;

  .btn-manual {
    height: 35px;
    line-height: 35px;
    font-size: 12px;
  }
}

.quick-actions {
  display: flex;
  justify-content: space-around;
  padding: 10px 20px;
  background: #fff;
  margin-bottom: 10px;

  .action-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;

    text {
      font-size: 12px;
      color: #333;
    }
  }
}

.recent-activity {
  background: #fff;
  padding: 10px 0;
  flex: 1;
  overflow-y: auto;

  .section-title {
    padding: 0 15px;
    font-size: 14px;
    font-weight: bold;
    color: #333;
    margin-bottom: 10px;
    display: block;
  }
}
</style>
