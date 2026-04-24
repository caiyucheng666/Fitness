<template>
  <view class="screen home-screen">
    <view class="hero-kicker">Performance Dashboard</view>
    <view class="page-title">Train with precision.</view>
    <view class="page-subtitle">
      {{ currentDate }} · {{ weekdayLabel }} · {{ summary.todayPlan.isRestDay ? '主动恢复日' : `今天是${summary.todayPlan.title}` }}
    </view>

    <view class="glass-card hero-card">
      <view class="hero-head">
        <view>
          <view class="card-kicker">Today module</view>
          <view class="card-title">{{ heroTitle }}</view>
        </view>
        <NeonIcon :name="summary.todayPlan.isRestDay ? 'pulse' : 'training'" />
      </view>
      <view class="hero-copy">{{ heroCopy }}</view>
      <view class="hero-metrics">
        <view class="hero-metric">
          <text class="hero-metric__value">{{ progressLabel }}</text>
          <text class="hero-metric__label">{{ summary.todayPlan.isRestDay ? '恢复状态' : '动作完成' }}</text>
        </view>
        <view class="hero-metric">
          <text class="hero-metric__value">{{ summary.workout.calories }}</text>
          <text class="hero-metric__label">kcal 已消耗</text>
        </view>
        <view class="hero-metric">
          <text class="hero-metric__value">{{ summary.weeklyCompleted }}</text>
          <text class="hero-metric__label">本周完成次数</text>
        </view>
      </view>
      <view class="hero-actions">
        <view class="neon-button hero-button" @tap="goTraining">
          {{ summary.todayPlan.isRestDay ? '查看恢复安排' : '进入今日训练' }}
        </view>
        <view class="ghost-button hero-button" @tap="goSettings">偏好设置</view>
      </view>
    </view>

    <view class="grid-row">
      <view class="glass-card grid-card schedule-card">
        <view class="section-head">
          <view class="section-title">训练日历</view>
          <text class="chip">练三休一</text>
        </view>
        <scroll-view scroll-x class="calendar-strip" show-scrollbar="false">
          <view class="calendar-list">
            <view
              v-for="item in summary.calendar"
              :key="item.date"
              class="calendar-item"
              :class="{
                'calendar-item--today': item.isToday,
                'calendar-item--done': item.completed,
                'calendar-item--rest': item.isRestDay
              }"
            >
              <text class="calendar-item__week">{{ item.weekdayLabel }}</text>
              <text class="calendar-item__date">{{ item.monthDayLabel }}</text>
              <text class="calendar-item__type">{{ item.shortLabel }}</text>
              <text class="calendar-item__state">
                {{ item.isRestDay ? '恢复' : item.completed ? '已打卡' : item.isToday ? '今天' : item.isFuture ? '待训练' : '顺延中' }}
              </text>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>

    <view class="grid-row">
      <view class="glass-card grid-card progress-card">
        <view class="section-head">
          <view class="section-title">训练进度环</view>
          <text class="section-meta">{{ ringMeta }}</text>
        </view>
        <ProgressRing
          canvas-id="home-progress-ring"
          :progress="ringProgress"
          :label="summary.todayPlan.isRestDay ? 'REST' : 'TODAY'"
          :size="250"
        />
        <view class="metric-caption ring-caption">
          {{ summary.todayPlan.isRestDay ? '恢复日无需打卡，重点放在睡眠与拉伸。' : `${summary.workout.total - summary.workout.completedCount} 个动作待完成` }}
        </view>
      </view>

      <view class="glass-card grid-card">
        <view class="section-head">
          <view class="section-title">卡路里统计</view>
          <NeonIcon name="calories" compact />
        </view>
        <view class="metric-value">{{ summary.workout.calories }}</view>
        <view class="metric-caption">
          今日目标 {{ summary.settings.calorieGoal }} kcal · 还差 {{ remainingCalories }} kcal
        </view>
        <view class="energy-strip">
          <view class="energy-fill" :style="{ width: calorieFillWidth }" />
        </view>
        <view class="mini-stats">
          <view class="mini-stat">
            <text class="mini-stat__value">{{ summary.dietCompletion }}/4</text>
            <text class="mini-stat__label">饮食完成</text>
          </view>
          <view class="mini-stat">
            <text class="mini-stat__value">{{ weightText }}</text>
            <text class="mini-stat__label">今日体重</text>
          </view>
        </view>
      </view>
    </view>

    <view class="grid-row">
      <view class="glass-card grid-card">
        <view class="section-head">
          <view class="section-title">每周训练折线图</view>
          <text class="chip">{{ summary.weeklyTotal }} kcal</text>
        </view>
        <LineChart
          canvas-id="home-training-chart"
          :points="weeklyChartPoints"
          unit="kcal"
          :width-rpx="640"
          :height-rpx="310"
        />
        <view class="metric-caption">最近 7 天训练输出曲线</view>
      </view>
    </view>

    <view class="grid-row">
      <view class="glass-card grid-card compact-card">
        <view class="section-head">
          <view class="section-title">今日摘要</view>
          <NeonIcon name="pulse" compact />
        </view>
        <view class="metric-value">{{ primaryHighlightValue }}</view>
        <view class="metric-caption">{{ primaryHighlightLabel }}</view>
        <view class="summary-line">
          <text>今日安排</text>
          <text>{{ summary.todayPlan.isRestDay ? '恢复休息' : summary.todayPlan.title }}</text>
        </view>
        <view class="summary-line">
          <text>饮食状态</text>
          <text>{{ dietStatus }}</text>
        </view>
        <view class="summary-line">
          <text>训练节奏</text>
          <text>{{ summary.todayPlan.isRestDay ? '恢复日' : '训练日' }}</text>
        </view>
      </view>

      <view class="glass-card grid-card compact-card">
        <view class="section-head">
          <view class="section-title">设计语言</view>
          <NeonIcon name="goal" compact />
        </view>
        <view class="card-copy">
          深色背景、黑与荧光绿、卡片式布局、大量留白、柔和阴影和轻科技图形，整体方向贴近高端移动健身产品界面。
        </view>
      </view>
    </view>

    <BottomDock current="home" />
  </view>
</template>

<script>
import BottomDock from '../../components/BottomDock.vue'
import LineChart from '../../components/LineChart.vue'
import NeonIcon from '../../components/NeonIcon.vue'
import ProgressRing from '../../components/ProgressRing.vue'
import { getWeekdayLabel } from '../../utils/date'
import { getDashboardSummary } from '../../utils/storage'

export default {
  components: {
    BottomDock,
    LineChart,
    NeonIcon,
    ProgressRing
  },
  data() {
    return {
      summary: getDashboardSummary(),
      currentDate: '',
      weekdayLabel: ''
    }
  },
  onShow() {
    this.refresh()
  },
  computed: {
    heroTitle() {
      if (this.summary.todayPlan.isRestDay) {
        return '今天进入恢复日'
      }
      return `今天是${this.summary.todayPlan.title}`
    },
    heroCopy() {
      if (this.summary.todayPlan.isRestDay) {
        return '连续完成三次训练后自动进入休息日。今天不需要打卡，建议做拉伸、轻有氧和睡眠修复。'
      }
      return `当前按完成记录推进训练节奏。如果今天没有打卡，明天会继续保持${this.summary.todayPlan.title}，不会自动跳到下一个训练日。`
    },
    progressLabel() {
      if (this.summary.todayPlan.isRestDay) {
        return 'REST'
      }
      return `${this.summary.workout.completedCount}/${this.summary.workout.total || 0}`
    },
    ringMeta() {
      if (this.summary.todayPlan.isRestDay) {
        return '恢复优先'
      }
      return `${Math.round(this.summary.workout.progress * 100)}%`
    },
    ringProgress() {
      return this.summary.todayPlan.isRestDay ? 1 : this.summary.workout.progress
    },
    remainingCalories() {
      return Math.max(this.summary.settings.calorieGoal - this.summary.workout.calories, 0)
    },
    calorieFillWidth() {
      const ratio = Math.min(this.summary.workout.calories / this.summary.settings.calorieGoal, 1)
      return `${Math.max(ratio * 100, 8)}%`
    },
    weeklyChartPoints() {
      return this.summary.weeklySeries.map((item) => ({
        label: item.label,
        value: item.value
      }))
    },
    weightText() {
      return this.summary.weightValue ? `${this.summary.weightValue} kg` : '未记录'
    },
    dietStatus() {
      return this.summary.dietCompletion === 4 ? '全部完成' : `已完成 ${this.summary.dietCompletion}/4`
    },
    primaryHighlightValue() {
      if (this.summary.settings.homePrimaryCard === 'diet') {
        return `${this.summary.dietCompletion}/4`
      }
      if (this.summary.settings.homePrimaryCard === 'weight') {
        return this.weightText
      }
      return this.summary.todayPlan.isRestDay ? 'REST' : `${this.summary.workout.completedCount}/${this.summary.workout.total || 0}`
    },
    primaryHighlightLabel() {
      if (this.summary.settings.homePrimaryCard === 'diet') {
        return '首页主卡片当前聚焦饮食完成度'
      }
      if (this.summary.settings.homePrimaryCard === 'weight') {
        return '首页主卡片当前聚焦体重记录'
      }
      return this.summary.todayPlan.isRestDay ? '首页主卡片当前聚焦恢复安排' : '首页主卡片当前聚焦训练进度'
    }
  },
  methods: {
    refresh() {
      const summary = getDashboardSummary()
      this.summary = summary
      this.currentDate = summary.date
      this.weekdayLabel = getWeekdayLabel(summary.date)
    },
    goTraining() {
      uni.reLaunch({
        url: '/pages/training/training'
      })
    },
    goSettings() {
      uni.reLaunch({
        url: '/pages/settings/settings'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.hero-card {
  margin-top: 36rpx;
}

.hero-head,
.hero-actions,
.hero-metrics,
.grid-row {
  position: relative;
  z-index: 1;
}

.hero-head {
  display: flex;
  justify-content: space-between;
  gap: 20rpx;
}

.hero-copy {
  position: relative;
  z-index: 1;
  margin-top: 18rpx;
  font-size: 24rpx;
  line-height: 1.9;
  color: rgba(245, 247, 242, 0.6);
}

.hero-metrics {
  display: flex;
  margin-top: 34rpx;
  padding: 24rpx 0;
  border-top: 1rpx solid rgba(255, 255, 255, 0.06);
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}

.hero-metric {
  flex: 1;
}

.hero-metric__value {
  display: block;
  font-size: 40rpx;
  font-weight: 700;
  color: #f5f7f2;
}

.hero-metric__label {
  display: block;
  margin-top: 8rpx;
  font-size: 20rpx;
  color: rgba(245, 247, 242, 0.44);
}

.hero-actions {
  display: flex;
  gap: 18rpx;
  margin-top: 28rpx;
}

.hero-button {
  flex: 1;
}

.grid-row {
  display: flex;
  flex-wrap: wrap;
  gap: 22rpx;
  margin-top: 22rpx;
}

.grid-card {
  flex: 1 1 0;
  width: 100%;
  min-width: 0;
}

.schedule-card {
  padding-bottom: 26rpx;
}

.calendar-strip {
  position: relative;
  z-index: 1;
  width: 100%;
  white-space: nowrap;
}

.calendar-list {
  display: inline-flex;
  gap: 18rpx;
  padding-bottom: 6rpx;
}

.calendar-item {
  width: 152rpx;
  padding: 22rpx 18rpx;
  border-radius: 28rpx;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.06);
}

.calendar-item--today {
  background: linear-gradient(180deg, rgba(163, 255, 60, 0.16), rgba(163, 255, 60, 0.08));
  border-color: rgba(163, 255, 60, 0.22);
  box-shadow: 0 18rpx 40rpx rgba(0, 0, 0, 0.26);
}

.calendar-item--done {
  box-shadow: inset 0 0 0 1rpx rgba(163, 255, 60, 0.14);
}

.calendar-item--rest {
  background: rgba(255, 255, 255, 0.02);
}

.calendar-item__week,
.calendar-item__date,
.calendar-item__type,
.calendar-item__state {
  display: block;
}

.calendar-item__week {
  font-size: 20rpx;
  color: rgba(245, 247, 242, 0.44);
}

.calendar-item__date {
  margin-top: 10rpx;
  font-size: 30rpx;
  font-weight: 600;
}

.calendar-item__type {
  margin-top: 20rpx;
  font-size: 40rpx;
  font-weight: 700;
  color: #b9ff69;
}

.calendar-item__state {
  margin-top: 18rpx;
  font-size: 18rpx;
  color: rgba(245, 247, 242, 0.5);
}

.ring-caption {
  margin-top: 18rpx;
  text-align: center;
}

.energy-strip {
  position: relative;
  z-index: 1;
  height: 14rpx;
  margin-top: 26rpx;
  border-radius: 999rpx;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.energy-fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #77ff57, #c7ff68);
  box-shadow: 0 0 20rpx rgba(163, 255, 60, 0.35);
}

.mini-stats {
  position: relative;
  z-index: 1;
  display: flex;
  margin-top: 28rpx;
}

.mini-stat {
  flex: 1;
}

.mini-stat__value {
  display: block;
  font-size: 32rpx;
  font-weight: 700;
}

.mini-stat__label {
  display: block;
  margin-top: 8rpx;
  font-size: 20rpx;
  color: rgba(245, 247, 242, 0.42);
}

.summary-line {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 16rpx;
  padding: 16rpx 0;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.05);
  font-size: 24rpx;
  color: rgba(245, 247, 242, 0.62);
}

.summary-line:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}
</style>
