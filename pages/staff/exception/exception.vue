<template>
  <view class="container">
    <uni-section title="手动查询" type="line">
      <view class="form-box">
        <uni-forms>
          <uni-forms-item label="票码">
            <uni-easyinput placeholder="输入票码"></uni-easyinput>
          </uni-forms-item>
          <uni-forms-item label="姓名">
            <uni-easyinput placeholder="搜索姓名"></uni-easyinput>
          </uni-forms-item>
          <button type="primary" size="mini">搜索</button>
        </uni-forms>
      </view>
    </uni-section>

    <uni-section title="异常处理" type="line">
      <view class="form-box">
        <uni-forms>
          <uni-forms-item label="原因">
            <uni-data-select
              v-model="reason"
              :localdata="range"
            ></uni-data-select>
          </uni-forms-item>
          <uni-forms-item label="备注">
            <uni-easyinput
              type="textarea"
              placeholder="添加备注信息"
            ></uni-easyinput>
          </uni-forms-item>
          <button type="warn" @click="submitException">强制核销</button>
        </uni-forms>
      </view>
    </uni-section>

    <uni-section title="联系支持" type="line">
      <uni-list>
        <uni-list-item
          title="联系主办方"
          note="+1 234 567 890"
          showArrow
          clickable
        ></uni-list-item>
        <uni-list-item
          title="技术支持"
          note="support@eventapp.com"
          showArrow
          clickable
        ></uni-list-item>
      </uni-list>
    </uni-section>
  </view>
</template>

<script>
export default {
  data() {
    return {
      reason: 0,
      range: [
        { value: 0, text: "二维码损坏" },
        { value: 1, text: "仅身份验证" },
        { value: 2, text: "系统故障" },
        { value: 3, text: "其他" },
      ],
    };
  },
  methods: {
    submitException() {
      uni.showModal({
        title: "确认",
        content: "确定要强制核销吗?",
        success: function (res) {
          if (res.confirm) {
            uni.showToast({ title: "已记录", icon: "success" });
          }
        },
      });
    },
  },
};
</script>

<style lang="scss">
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.form-box {
  background: #fff;
  padding: 15px;
}
</style>
