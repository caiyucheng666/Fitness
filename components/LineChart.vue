<template>
  <view class="chart-shell">
    <canvas
      class="chart-canvas"
      :canvas-id="canvasId"
      :id="canvasId"
      :style="{ width: widthRpx + 'rpx', height: heightRpx + 'rpx' }"
    />
  </view>
</template>

<script>
export default {
  props: {
    points: {
      type: Array,
      default() {
        return []
      }
    },
    canvasId: {
      type: String,
      default: 'line-chart'
    },
    unit: {
      type: String,
      default: ''
    },
    widthRpx: {
      type: Number,
      default: 630
    },
    heightRpx: {
      type: Number,
      default: 300
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.draw()
    })
  },
  watch: {
    points: {
      deep: true,
      handler() {
        this.$nextTick(() => {
          this.draw()
        })
      }
    }
  },
  methods: {
    draw() {
      const width = 620
      const height = 280
      const padding = { top: 22, right: 20, bottom: 42, left: 18 }
      const ctx = uni.createCanvasContext(this.canvasId, this)

      ctx.clearRect(0, 0, width, height)
      ctx.setFillStyle('rgba(0,0,0,0)')
      ctx.fillRect(0, 0, width, height)

      if (!this.points.length) {
        ctx.setFillStyle('rgba(245,247,242,0.48)')
        ctx.setFontSize(12)
        ctx.fillText('暂无数据', width / 2 - 24, height / 2)
        ctx.draw()
        return
      }

      const values = this.points.map((item) => item.value)
      const max = Math.max(...values, 1)
      const min = Math.min(...values, 0)
      const spread = Math.max(max - min, 1)
      const chartWidth = width - padding.left - padding.right
      const chartHeight = height - padding.top - padding.bottom
      const stepX = this.points.length > 1 ? chartWidth / (this.points.length - 1) : 0

      for (let i = 0; i < 4; i += 1) {
        const y = padding.top + (chartHeight / 3) * i
        ctx.setStrokeStyle('rgba(255,255,255,0.06)')
        ctx.setLineWidth(1)
        ctx.beginPath()
        ctx.moveTo(padding.left, y)
        ctx.lineTo(width - padding.right, y)
        ctx.stroke()
      }

      const points = this.points.map((item, index) => {
        const ratio = (item.value - min) / spread
        return {
          x: this.points.length === 1 ? width / 2 : padding.left + stepX * index,
          y: height - padding.bottom - ratio * chartHeight,
          label: item.label,
          value: item.value
        }
      })

      const area = ctx.createLinearGradient(0, padding.top, 0, height)
      area.addColorStop(0, 'rgba(163,255,60,0.28)')
      area.addColorStop(1, 'rgba(163,255,60,0)')
      ctx.setFillStyle(area)
      ctx.beginPath()
      ctx.moveTo(points[0].x, height - padding.bottom)
      points.forEach((point) => {
        ctx.lineTo(point.x, point.y)
      })
      ctx.lineTo(points[points.length - 1].x, height - padding.bottom)
      ctx.closePath()
      ctx.fill()

      const lineGradient = ctx.createLinearGradient(0, 0, width, 0)
      lineGradient.addColorStop(0, '#5cff98')
      lineGradient.addColorStop(1, '#c7ff68')
      ctx.setStrokeStyle(lineGradient)
      ctx.setLineWidth(3)
      ctx.beginPath()
      points.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y)
        } else {
          ctx.lineTo(point.x, point.y)
        }
      })
      ctx.stroke()

      points.forEach((point, index) => {
        ctx.setFillStyle('#c7ff68')
        ctx.beginPath()
        ctx.arc(point.x, point.y, 3, 0, Math.PI * 2)
        ctx.fill()

        if (index === this.points.length - 1) {
          ctx.setFillStyle('#f5f7f2')
          ctx.setFontSize(11)
          ctx.fillText(`${point.value}${this.unit}`, point.x - 18, point.y - 10)
        }

        ctx.setFillStyle('rgba(245,247,242,0.48)')
        ctx.setFontSize(10)
        ctx.fillText(point.label, point.x - 14, height - 12)
      })

      ctx.draw()
    }
  }
}
</script>

<style scoped>
.chart-shell,
.chart-canvas {
  width: 100%;
  height: 100%;
}
</style>
