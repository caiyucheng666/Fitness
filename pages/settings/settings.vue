<template>
  <view class="screen">
    <view class="hero-kicker">System Preferences</view>
    <view class="page-title">设置中心</view>
    <view class="page-subtitle">管理首页展示策略、本地模板和数据重置。</view>

    <view class="glass-card top-card">
      <view class="section-head">
        <view class="section-title">首页主卡片</view>
        <NeonIcon name="settings" compact />
      </view>
      <view class="option-list">
        <view
          v-for="item in homePrimaryOptions"
          :key="item.value"
          class="option-item"
          :class="{ 'option-item--active': homePrimaryCard === item.value }"
          @tap="changeHomePrimary(item.value)"
        >
          <text>{{ item.label }}</text>
          <text>{{ homePrimaryCard === item.value ? '已启用' : '点击切换' }}</text>
        </view>
      </view>
    </view>

    <view class="glass-card section-card">
      <view class="section-head">
        <view class="section-title">模板维护</view>
        <NeonIcon name="goal" compact />
      </view>
      <view class="card-copy">
        恢复内置训练模板和饮食模板，不会清空你的历史记录。
      </view>
      <view class="ghost-button block-button" @tap="reinitializePlans">恢复内置模板</view>
    </view>

    <view class="glass-card section-card">
      <view class="section-head">
        <view class="section-title">本地数据</view>
        <NeonIcon name="streak" compact />
      </view>
      <view class="card-copy">
        清空训练、饮食、体重和设置数据，并重新初始化默认模板。这个操作不可撤销。
      </view>
      <view class="danger-button block-button" @tap="resetAllData">重置本地数据</view>
    </view>

    <view class="glass-card section-card">
      <view class="section-head">
        <view class="section-title">设计方向</view>
        <NeonIcon name="training" compact />
      </view>
      <view class="card-copy">
        当前界面已切换为深色背景、黑色与荧光绿色配色、极简图标系统、卡片式布局和高端移动应用视觉语言，适合 HBuilderX 直接运行到微信小程序。
      </view>
    </view>

    <BottomDock current="settings" />
  </view>
</template>

<script>
import BottomDock from '../../components/BottomDock.vue'
import NeonIcon from '../../components/NeonIcon.vue'
import { HOME_PRIMARY_OPTIONS } from '../../utils/constants'
import {
  getSettings,
  reinitializeBuiltInPlans,
  resetAllLocalData,
  saveSettings
} from '../../utils/storage'

export default {
  components: {
    BottomDock,
    NeonIcon
  },
  data() {
    return {
      homePrimaryOptions: HOME_PRIMARY_OPTIONS,
      homePrimaryCard: 'training'
    }
  },
  onShow() {
    const settings = getSettings()
    this.homePrimaryCard = settings.homePrimaryCard || 'training'
  },
  methods: {
    changeHomePrimary(homePrimaryCard) {
      this.homePrimaryCard = homePrimaryCard
      saveSettings({ homePrimaryCard })
      uni.showToast({
        title: '首页主卡片已更新',
        icon: 'none'
      })
    },
    reinitializePlans() {
      uni.showModal({
        title: '恢复内置模板',
        content: '这会恢复训练和饮食模板，但不会删除历史记录，是否继续？',
        success: (res) => {
          if (!res.confirm) {
            return
          }
          reinitializeBuiltInPlans()
          uni.showToast({
            title: '模板已恢复',
            icon: 'none'
          })
        }
      })
    },
    resetAllData() {
      uni.showModal({
        title: '重置本地数据',
        content: '这会清空全部本地记录并重新初始化模板，是否继续？',
        success: (res) => {
          if (!res.confirm) {
            return
          }
          resetAllLocalData()
          this.onShow()
          uni.showToast({
            title: '本地数据已重置',
            icon: 'none'
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.top-card,
.section-card {
  margin-top: 28rpx;
}

.option-list {
  position: relative;
  z-index: 1;
}

.option-item {
  display: flex;
  justify-content: space-between;
  gap: 18rpx;
  padding: 24rpx 0;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
  color: rgba(245, 247, 242, 0.58);
  font-size: 24rpx;
}

.option-item:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.option-item--active {
  color: #b9ff69;
}

.block-button {
  position: relative;
  z-index: 1;
  width: 100%;
  margin-top: 24rpx;
}

.danger-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 88rpx;
  border-radius: 26rpx;
  background: rgba(255, 122, 69, 0.12);
  border: 1rpx solid rgba(255, 122, 69, 0.18);
  color: #ff9b73;
  font-size: 24rpx;
  font-weight: 600;
}
</style>
