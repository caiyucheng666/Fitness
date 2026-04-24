<template>
  <view class="ring-shell" :style="{ width: size + 'rpx', height: size + 'rpx' }">
    <canvas
      class="ring-canvas"
      :canvas-id="canvasId"
      :id="canvasId"
      :style="{ width: size + 'rpx', height: size + 'rpx' }"
    />
    <view class="ring-overlay">
      <text class="ring-value">{{ Math.round(progress * 100) }}%</text>
      <text class="ring-label">{{ label }}</text>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    progress: {
      type: Number,
      default: 0
    },
    label: {
      type: String,
      default: '完成度'
    },
    canvasId: {
      type: String,
      default: 'progress-ring'
    },
    size: {
      type: Number,
      default: 240
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.draw()
    })
  },
  watch: {
    progress() {
      this.$nextTick(() => {
        this.draw()
      })
    }
  },
  methods: {
    draw() {
      const dimension = 220
      const center = dimension / 2
      const radius = 82
      const start = -Math.PI / 2
      const end = start + Math.PI * 2 * Math.max(0, Math.min(this.progress, 1))
      const ctx = uni.createCanvasContext(this.canvasId, this)

      ctx.clearRect(0, 0, dimension, dimension)
      ctx.setLineCap('round')

      ctx.setLineWidth(14)
      ctx.setStrokeStyle('rgba(255,255,255,0.08)')
      ctx.beginPath()
      ctx.arc(center, center, radius, 0, Math.PI * 2)
      ctx.stroke()

      const gradient = ctx.createLinearGradient(20, 20, dimension, dimension)
      gradient.addColorStop(0, '#5cff98')
      gradient.addColorStop(1, '#c7ff68')
      ctx.setStrokeStyle(gradient)
      ctx.setShadow(0, 0, 18, 'rgba(163,255,60,0.42)')
      ctx.beginPath()
      ctx.arc(center, center, radius, start, end, false)
      ctx.stroke()

      ctx.setShadow(0, 0, 0, 'transparent')
      ctx.setLineWidth(2)
      ctx.setStrokeStyle('rgba(163,255,60,0.26)')
      ctx.beginPath()
      ctx.arc(center, center, radius - 18, 0, Math.PI * 2)
      ctx.stroke()

      ctx.draw()
    }
  }
}
</script>

<style lang="scss" scoped>
.ring-shell {
  position: relative;
}

.ring-canvas {
  width: 100%;
  height: 100%;
}

.ring-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.ring-value {
  font-size: 44rpx;
  font-weight: 700;
  color: #f5f7f2;
}

.ring-label {
  margin-top: 8rpx;
  font-size: 20rpx;
  color: rgba(245, 247, 242, 0.54);
  letter-spacing: 2rpx;
}
</style>
