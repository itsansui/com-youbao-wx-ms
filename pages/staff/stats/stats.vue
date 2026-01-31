<template>
  <view class="container">
    <view class="stats-header">
      <view class="total-count">
        <text class="label">已核销</text>
        <text class="number">{{ activityInfo?.used || 0 }}</text>
        <text class="total">/ {{ activityInfo?.total || 0}} 总数</text>
      </view>
      <view class="progress-bar">
        <view class="progress" :style="{width: progress}"></view>
      </view>
    </view>

    <view class="grid-stats">
      <view class="stat-card">
        <text class="num">VIP</text>
        <text class="desc">45/150</text>
      </view>
      <view class="stat-card">
        <text class="num">普通票</text>
        <text class="desc">75/350</text>
      </view>
      <view class="stat-card">
        <text class="num">工作人员</text>
        <text class="desc">5/20</text>
      </view>
    </view>

    <view class="chart-section">
      <text class="section-title">核销趋势 (分时)</text>
      <view class="mock-chart">
        <view class="bar" style="height: 20%"></view>
        <view class="bar" style="height: 40%"></view>
        <view class="bar" style="height: 80%"></view>
        <view class="bar" style="height: 60%"></view>
        <view class="bar" style="height: 30%"></view>
      </view>
      <view class="chart-labels">
        <text>8点</text>
        <text>9点</text>
        <text>10点</text>
        <text>11点</text>
        <text>12点</text>
      </view>
    </view>

    <view class="chart-section">
      <text class="section-title">入口表现</text>
      <uni-list>
        <uni-list-item title="主入口" rightText="85 人"></uni-list-item>
        <uni-list-item title="VIP 通道" rightText="35 人"></uni-list-item>
      </uni-list>
    </view>
  </view>
</template>

<script>
import { getActivityStatisticsApi } from "@/api/activity";

export default {
  computed: {
    // 核验进度
    progress() {
      if (!this.activityInfo || !this.activityInfo.total) return '0%';
      return (100 * this.activityInfo.used / this.activityInfo.total) + '%';
    },
  },
  data() {
    return {
      activityId: null,
      activityInfo: null,
    };
  },
  methods: {
    async getActivityStatistics() {
      try {
        const res = await getActivityStatisticsApi({
          activityId: this.activityId,
        });
        this.activityInfo = res.data.data;

      } catch (error) {

      }
    },
  },
  onLoad(options) {
    this.activityId = options.activityId;
    this.getActivityStatistics();
  }
};
</script>

<style lang="scss">
.container {
  padding: 20px;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.stats-header {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  text-align: center;

  .total-count {
    margin-bottom: 15px;

    .label {
      font-size: 14px;
      color: #666;
      display: block;
    }

    .number {
      font-size: 48px;
      font-weight: bold;
      color: #007aff;
      line-height: 1.2;
    }

    .total {
      font-size: 14px;
      color: #999;
    }
  }

  .progress-bar {
    height: 10px;
    background: #f0f0f0;
    border-radius: 5px;
    overflow: hidden;

    .progress {
      height: 100%;
      background: #007aff;
    }
  }
}

.grid-stats {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;

  .stat-card {
    flex: 1;
    background: #fff;
    padding: 15px;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;

    .num {
      font-weight: bold;
      color: #333;
      margin-bottom: 5px;
    }

    .desc {
      font-size: 12px;
      color: #666;
    }
  }
}

.chart-section {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;

  .section-title {
    font-weight: bold;
    margin-bottom: 15px;
    display: block;
  }

  .mock-chart {
    height: 150px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding: 0 10px;
    border-bottom: 1px solid #eee;

    .bar {
      width: 30px;
      background-color: #007aff;
      border-top-left-radius: 4px;
      border-top-right-radius: 4px;
      opacity: 0.8;
    }
  }

  .chart-labels {
    display: flex;
    justify-content: space-between;
    padding: 5px 10px 0;

    text {
      font-size: 12px;
      color: #999;
      width: 30px;
      text-align: center;
    }
  }
}
</style>
