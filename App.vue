<template>
  <view>
    <slot />
  </view>
</template>

<script>
export default {
  onLaunch() {
    console.log('FIT CHECK launched')
  }
}
</script>

<style lang="scss">
@import './uni.scss';

page {
  min-height: 100%;
  background:
    radial-gradient(circle at top, rgba(163, 255, 60, 0.12) 0%, rgba(163, 255, 60, 0) 32%),
    linear-gradient(180deg, #040505 0%, #070a09 100%);
  color: #f5f7f2;
  font-family: 'Avenir Next', 'SF Pro Display', 'PingFang SC', sans-serif;
}

view,
text,
button,
input,
textarea {
  box-sizing: border-box;
}

button::after {
  border: 0;
}

.screen {
  min-height: 100vh;
  padding: 44rpx 28rpx 180rpx;
}

.hero-kicker {
  font-size: 20rpx;
  text-transform: uppercase;
  letter-spacing: 4rpx;
  color: rgba(163, 255, 60, 0.72);
}

.page-title {
  margin-top: 14rpx;
  font-size: 56rpx;
  line-height: 1.06;
  font-weight: 700;
  color: #f5f7f2;
}

.page-subtitle {
  margin-top: 14rpx;
  font-size: 24rpx;
  line-height: 1.7;
  color: rgba(245, 247, 242, 0.56);
}

.glass-card {
  position: relative;
  overflow: hidden;
  border-radius: 34rpx;
  padding: 30rpx;
  background:
    linear-gradient(180deg, rgba(17, 20, 20, 0.96), rgba(10, 12, 12, 0.98));
  border: 1rpx solid rgba(255, 255, 255, 0.06);
  box-shadow:
    0 22rpx 72rpx rgba(0, 0, 0, 0.48),
    inset 0 0 0 1rpx rgba(163, 255, 60, 0.04);
}

.glass-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg, rgba(163, 255, 60, 0.08), rgba(163, 255, 60, 0));
  pointer-events: none;
}

.card-kicker {
  position: relative;
  z-index: 1;
  font-size: 20rpx;
  letter-spacing: 3rpx;
  text-transform: uppercase;
  color: rgba(245, 247, 242, 0.42);
}

.card-title {
  position: relative;
  z-index: 1;
  margin-top: 12rpx;
  font-size: 34rpx;
  font-weight: 600;
  color: #f5f7f2;
}

.card-copy {
  position: relative;
  z-index: 1;
  margin-top: 12rpx;
  font-size: 24rpx;
  line-height: 1.7;
  color: rgba(245, 247, 242, 0.54);
}

.metric-value {
  position: relative;
  z-index: 1;
  margin-top: 20rpx;
  font-size: 52rpx;
  font-weight: 700;
  color: #f5f7f2;
}

.metric-caption {
  position: relative;
  z-index: 1;
  margin-top: 10rpx;
  font-size: 22rpx;
  color: rgba(245, 247, 242, 0.48);
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 10rpx;
  min-height: 52rpx;
  padding: 0 20rpx;
  border-radius: 999rpx;
  border: 1rpx solid rgba(163, 255, 60, 0.18);
  background: rgba(163, 255, 60, 0.08);
  color: #b9ff69;
  font-size: 22rpx;
}

.ghost-button,
.neon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 88rpx;
  padding: 0 28rpx;
  border-radius: 26rpx;
  font-size: 24rpx;
  font-weight: 600;
}

.neon-button {
  background: linear-gradient(135deg, #8aff52, #c7ff68);
  color: #081003;
  box-shadow: 0 16rpx 40rpx rgba(163, 255, 60, 0.24);
}

.ghost-button {
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  color: #f5f7f2;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18rpx;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #f5f7f2;
}

.section-meta {
  font-size: 22rpx;
  color: rgba(245, 247, 242, 0.5);
}
</style>
