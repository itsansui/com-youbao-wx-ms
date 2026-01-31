<template>
  <view class="container">
    <uni-search-bar
      placeholder="搜索姓名或票码"
      @input="onSearch"
    ></uni-search-bar>

    <view class="filter-bar">
      <view class="filter-item"
        >全部时间 <uni-icons type="arrowdown" size="12"></uni-icons
      ></view>
      <view class="filter-item"
        >全部入口 <uni-icons type="arrowdown" size="12"></uni-icons
      ></view>
    </view>

    <uni-list>
      <uni-list-item
        v-for="(item, index) in filteredList"
        :key="index"
        :title="item.name"
        :note="item.code"
        :rightText="item.time"
        :thumb="item.avatar"
        thumb-size="base"
        clickable
      >
        <template v-slot:footer>
          <view class="list-footer">
            <text class="time">{{ item.time }}</text>
            <text class="status success">已核销</text>
          </view>
        </template>
      </uni-list-item>
    </uni-list>
  </view>
</template>

<script>
export default {
  data() {
    return {
      searchVal: "",
      list: [
        {
          name: "张三",
          code: "TICK-001",
          time: "10:45",
          avatar: "/static/c1.png",
        },
        {
          name: "李四",
          code: "TICK-002",
          time: "10:42",
          avatar: "/static/c2.png",
        },
        {
          name: "王五",
          code: "TICK-003",
          time: "10:30",
          avatar: "/static/c3.png",
        },
        {
          name: "赵六",
          code: "TICK-004",
          time: "10:15",
          avatar: "/static/c4.png",
        },
        {
          name: "孙七",
          code: "TICK-005",
          time: "10:10",
          avatar: "/static/c5.png",
        },
      ],
    };
  },
  computed: {
    filteredList() {
      if (!this.searchVal) return this.list;
      const lower = this.searchVal.toLowerCase();
      return this.list.filter(
        (item) =>
          item.name.toLowerCase().includes(lower) ||
          item.code.toLowerCase().includes(lower),
      );
    },
  },
  methods: {
    onSearch(res) {
      this.searchVal = res;
    },
  },
};
</script>

<style lang="scss">
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.filter-bar {
  display: flex;
  background: #fff;
  padding: 10px 15px;
  border-bottom: 1px solid #eee;

  .filter-item {
    margin-right: 20px;
    font-size: 14px;
    color: #666;
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

.list-footer {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;

  .time {
    font-size: 12px;
    color: #999;
  }

  .status {
    font-size: 12px;

    &.success {
      color: #52c41a;
    }
  }
}
</style>
