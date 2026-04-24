<template>
  <view class="screen">
    <view class="hero-kicker">Weight Studio</view>
    <view class="page-title">体重趋势</view>
    <view class="page-subtitle">{{ currentDate }} · {{ weekdayLabel }} · {{ rangeSummary }}</view>

    <view class="glass-card top-card">
      <view class="date-strip">
        <view class="ghost-button date-button" @tap="goPrevDate">前一天</view>
        <picker mode="date" :value="currentDate" @change="handleDateChange">
          <view class="date-center">{{ currentDate }}</view>
        </picker>
        <view class="ghost-button date-button" @tap="goNextDate">后一天</view>
      </view>
      <view class="input-shell">
        <input
          v-model="weightInput"
          type="digit"
          class="weight-input"
          placeholder="输入今日体重"
          placeholder-style="color: rgba(245,247,242,0.28);"
        />
        <view class="neon-button save-button" @tap="saveWeight">保存</view>
      </view>
    </view>

    <view class="glass-card section-card">
      <view class="section-head">
        <view class="section-title">范围选择</view>
        <NeonIcon name="chart" compact />
      </view>
      <view class="range-tabs">
        <view
          v-for="item in [7, 14, 30]"
          :key="item"
          class="range-tab"
          :class="{ 'range-tab--active': rangeDays === item }"
          @tap="changeRange(item)"
        >
          {{ item }} 天
        </view>
      </view>
      <LineChart
        canvas-id="weight-line-chart"
        :points="chartPoints"
        unit="kg"
        :width-rpx="640"
        :height-rpx="310"
      />
    </view>

    <view class="glass-card section-card">
      <view class="section-head">
        <view class="section-title">历史记录</view>
        <text class="section-meta">{{ history.length }} 条</text>
      </view>
      <view v-if="history.length">
        <view v-for="item in history" :key="item.date" class="history-row">
          <view class="history-date">{{ item.date }}</view>
          <view class="history-value">{{ item.weightKg }} kg</view>
        </view>
      </view>
      <view v-else class="metric-caption">还没有体重记录，先录入第一条晨重。</view>
    </view>

    <BottomDock current="weight" />
  </view>
</template>

<script>
import BottomDock from '../../components/BottomDock.vue'
import LineChart from '../../components/LineChart.vue'
import NeonIcon from '../../components/NeonIcon.vue'
import { getWeekdayLabel, offsetDate, today } from '../../utils/date'
import {
  getWeightDelta,
  getWeightRecord,
  getWeightRecords,
  getWeightTrendSeries,
  saveWeightRecord
} from '../../utils/storage'

export default {
  components: {
    BottomDock,
    LineChart,
    NeonIcon
  },
  data() {
    return {
      currentDate: today(),
      weekdayLabel: getWeekdayLabel(today()),
      weightInput: '',
      rangeDays: 7,
      history: []
    }
  },
  onShow() {
    this.loadPage(today())
  },
  computed: {
    chartPoints() {
      return getWeightTrendSeries(this.rangeDays, this.currentDate)
    },
    rangeSummary() {
      const delta = getWeightDelta(this.rangeDays, this.currentDate)
      if (delta === null) {
        return `最近 ${this.rangeDays} 天数据不足`
      }
      return `最近 ${this.rangeDays} 天${delta > 0 ? '上升' : '下降'} ${Math.abs(delta)} kg`
    }
  },
  methods: {
    loadPage(date) {
      const currentRecord = getWeightRecord(date)
      this.currentDate = date
      this.weekdayLabel = getWeekdayLabel(date)
      this.weightInput = currentRecord ? String(currentRecord.weightKg) : ''
      this.history = getWeightRecords()
    },
    saveWeight() {
      const weight = Number(this.weightInput)
      if (!weight || weight <= 0) {
        uni.showToast({
          title: '请输入有效体重',
          icon: 'none'
        })
        return
      }
      saveWeightRecord({
        date: this.currentDate,
        weightKg: Number(weight.toFixed(1))
      })
      uni.showToast({
        title: '体重已保存',
        icon: 'none'
      })
      this.loadPage(this.currentDate)
    },
    changeRange(range) {
      this.rangeDays = range
    },
    goPrevDate() {
      this.loadPage(offsetDate(this.currentDate, -1))
    },
    goNextDate() {
      this.loadPage(offsetDate(this.currentDate, 1))
    },
    handleDateChange(event) {
      this.loadPage(event.detail.value)
    }
  }
}
</script>

<style lang="scss" scoped>
.top-card,
.section-card {
  margin-top: 28rpx;
}

.date-strip {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.date-button {
  min-width: 144rpx;
}

.date-center {
  min-width: 250rpx;
  min-height: 88rpx;
  padding: 0 24rpx;
  border-radius: 26rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.06);
  font-size: 24rpx;
}

.input-shell {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 16rpx;
  margin-top: 24rpx;
}

.weight-input {
  flex: 1;
  min-height: 90rpx;
  padding: 0 24rpx;
  border-radius: 26rpx;
  background: rgba(255, 255, 255, 0.03);
  color: #f5f7f2;
  font-size: 28rpx;
}

.save-button {
  min-width: 180rpx;
}

.range-tabs {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 14rpx;
  margin-bottom: 26rpx;
}

.range-tab {
  flex: 1;
  min-height: 72rpx;
  border-radius: 22rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.06);
  color: rgba(245, 247, 242, 0.52);
  font-size: 22rpx;
}

.range-tab--active {
  background: linear-gradient(135deg, #8aff52, #c7ff68);
  color: #081003;
}

.history-row {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  padding: 18rpx 0;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}

.history-row:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.history-date,
.history-value {
  font-size: 24rpx;
}
</style>
