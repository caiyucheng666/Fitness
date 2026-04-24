<template>
  <view class="dock-shell">
    <view
      v-for="item in items"
      :key="item.key"
      class="dock-item"
      :class="{ 'dock-item--active': item.key === current }"
      @tap="go(item)"
    >
      <text class="dock-icon">{{ item.icon }}</text>
      <text class="dock-label">{{ item.label }}</text>
    </view>
  </view>
</template>

<script>
import { NAV_ITEMS } from '../utils/constants'

export default {
  props: {
    current: {
      type: String,
      default: 'home'
    }
  },
  data() {
    return {
      items: NAV_ITEMS
    }
  },
  methods: {
    go(item) {
      if (item.key === this.current) {
        return
      }
      uni.reLaunch({
        url: item.url
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.dock-shell {
  position: fixed;
  left: 28rpx;
  right: 28rpx;
  bottom: 26rpx;
  display: flex;
  justify-content: space-between;
  padding: 18rpx 20rpx;
  border-radius: 34rpx;
  background: rgba(10, 12, 12, 0.88);
  border: 1rpx solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 24rpx 72rpx rgba(0, 0, 0, 0.5), inset 0 0 0 1rpx rgba(163, 255, 60, 0.06);
  backdrop-filter: blur(18rpx);
}

.dock-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
  padding: 10rpx 0;
  color: rgba(245, 247, 242, 0.44);
}

.dock-item--active {
  color: #b9ff69;
}

.dock-icon {
  font-size: 26rpx;
  font-weight: 700;
}

.dock-label {
  font-size: 20rpx;
  letter-spacing: 1rpx;
}
</style>
