<template>
  <view class="container">
    <uni-search-bar @confirm="search" @input="input" placeholder="搜索活动..." bgColor="#fff"></uni-search-bar>

    <view class="tabs">
      <view :class="['tab-item', currentTab === 0 ? 'active' : '']" @click="currentTab = 0">今日</view>
      <view :class="['tab-item', currentTab === 1 ? 'active' : '']" @click="currentTab = 1">即将开始</view>
      <view :class="['tab-item', currentTab === 2 ? 'active' : '']" @click="currentTab = 2">全部</view>
    </view>

    <view class="event-list">
      <uni-card v-for="(item, index) in eventList" :key="index" :title="item.title" :extra="item.event_start"
        @click="selectEvent(item)">
        <view class="event-info" @click="selectEvent(item)">
          <view class="info-row">
            <uni-icons type="location" size="32rpx" color="#666"></uni-icons>
            <text class="info-text">{{ item.address }}</text>
          </view>
          <view class="info-row">
            <uni-icons type="staff" size="32rpx" color="#666"></uni-icons>
            <text class="info-text">报名人数: {{ item.enroll_count }}</text>
          </view>
          <view class="status-tag" :style="{backgroundColor: mapState(item.stage).color}">{{
            mapState(item.stage).text
            }}</view>
        </view>
      </uni-card>
    </view>
  </view>
</template>

<script>
import { getActivityListApi } from "../../../api/activity";
export default {
  data() {
    return {
      currentTab: 0,
      eventList: []

    };
  },
  onLoad() {
    this.getActivityList();
  },
  methods: {
    mapState(status) {
      const mapStat = {
        "50": { 'text': '进行中', color: '#1890ff' },
        "51": { 'text': '在售中', color: '#ff4d4f' },
        "52": { 'text': '即将开始', color: '#ffc107' },
        "53": { 'text': '已结束', color: '#d48806' },
      }
      return mapStat[status] || { text: '未知', color: '#999' };
    },
    search(res) {
      uni.showToast({ title: "搜索: " + res.value, icon: "none" });
    },
    input(res) {
      // Real-time search logic
    },
    selectEvent(item) {
      uni.navigateTo({
        url: `/pages/staff/workbench/workbench?id=${item.id}&title=${encodeURIComponent(item.title)}`,
      });
    },
    async getActivityList() {
      try {
        const res = await getActivityListApi({
          page: 1,
          pageSize: 10,
        });
        console.log(res.data.status)
        if (res.data.code === 0 && res.data.status === 200) {
          this.eventList = res.data.data.items;
        }
      } catch (error) {
        console.log(error);
      }
    }
  },
};
</script>

<style lang="scss">
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.tabs {
  display: flex;
  background: #fff;
  padding: 10px 0;
  margin-bottom: 10px;

  .tab-item {
    flex: 1;
    text-align: center;
    font-size: 14px;
    color: #666;
    padding-bottom: 5px;
    border-bottom: 2px solid transparent;

    &.active {
      color: #007aff;
      border-bottom-color: #007aff;
      font-weight: bold;
    }
  }
}

.event-info {
  display: flex;
  flex-direction: column;
  gap: 8px;

  .info-row {
    display: flex;
    align-items: center;
    gap: 5px;

    .info-text {
      font-size: 14px;
      color: #666;
    }
  }

  .status-tag {
    align-self: flex-start;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    margin-top: 5px;

    &.active {
      background-color: #e6f7ff;
      color: #1890ff;
    }

    &.upcoming {
      background-color: #f6ffed;
      color: #52c41a;
    }
  }
}
</style>
