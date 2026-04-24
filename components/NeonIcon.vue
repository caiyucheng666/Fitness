<template>
  <view class="icon-shell" :class="[compact ? 'icon-shell--compact' : '']">
    <text class="icon-glyph">{{ glyph }}</text>
  </view>
</template>

<script>
const glyphMap = {
  training: '◧',
  pulse: '⌁',
  calories: '◉',
  chart: '◒',
  weight: '◎',
  diet: '◔',
  settings: '◌',
  arrow: '↗',
  streak: '↺',
  goal: '◍'
}

export default {
  props: {
    name: {
      type: String,
      default: 'goal'
    },
    compact: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    glyph() {
      return glyphMap[this.name] || glyphMap.goal
    }
  }
}
</script>

<style lang="scss" scoped>
.icon-shell {
  width: 72rpx;
  height: 72rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, rgba(163, 255, 60, 0.14), rgba(163, 255, 60, 0.06));
  border: 1rpx solid rgba(163, 255, 60, 0.18);
  box-shadow: inset 0 0 24rpx rgba(163, 255, 60, 0.08), 0 14rpx 40rpx rgba(0, 0, 0, 0.32);
}

.icon-shell--compact {
  width: 56rpx;
  height: 56rpx;
  border-radius: 18rpx;
}

.icon-glyph {
  color: #b9ff69;
  font-size: 28rpx;
  font-weight: 700;
}
</style>
