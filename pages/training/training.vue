<template>
  <view class="screen">
    <view class="hero-kicker">Training Lab</view>
    <view class="page-title">{{ scheduleTitle }}</view>
    <view class="page-subtitle">{{ currentDate }} · {{ weekdayLabel }} · {{ scheduleSubtitle }}</view>

    <view class="glass-card top-card">
      <view class="top-card__head">
        <view>
          <view class="card-kicker">Today calendar</view>
          <view class="card-title">{{ scheduleBadge }}</view>
        </view>
        <text class="chip">{{ schedule.isRestDay ? 'REST DAY' : completed ? '已打卡' : '待打卡' }}</text>
      </view>

      <scroll-view scroll-x class="calendar-strip" show-scrollbar="false">
        <view class="calendar-list">
          <view
            v-for="item in calendar"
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

      <view class="top-card__body" v-if="!schedule.isRestDay">
        <ProgressRing
          canvas-id="training-progress-ring"
          :progress="progressValue"
          label="SESSION"
          :size="220"
        />
        <view class="top-card__stats">
          <view class="summary-line">
            <text>完成动作</text>
            <text>{{ checkedCount }}/{{ exerciseCards.length }}</text>
          </view>
          <view class="summary-line">
            <text>预计消耗</text>
            <text>{{ estimatedCalories }} kcal</text>
          </view>
          <view class="summary-line">
            <text>排期规则</text>
            <text>没打卡就顺延，完成后进入下一天</text>
          </view>
        </view>
      </view>

      <view v-else class="rest-panel">
        <view class="rest-panel__value">RECOVER</view>
        <view class="rest-panel__copy">
          练三休一已自动进入恢复日。今天不需要训练打卡，建议拉伸、步行、补充蛋白并保证睡眠。
        </view>
      </view>
    </view>

    <view class="glass-card section-card" v-if="template">
      <view class="section-head">
        <view class="section-title">今日训练模块</view>
        <NeonIcon name="training" compact />
      </view>
      <view class="card-copy">{{ template.subtitle }}</view>
      <view class="tag-list">
        <text v-for="item in template.warmups" :key="item" class="tag-item">{{ item }}</text>
      </view>
    </view>

    <view class="glass-card section-card" v-if="template">
      <view class="section-head">
        <view class="section-title">动作卡片</view>
        <text class="section-meta">Tap to check</text>
      </view>
      <view
        v-for="item in exerciseCards"
        :key="item.id"
        class="exercise-card"
        :class="{ 'exercise-card--checked': item.checked }"
        @tap="toggleExercise(item.id)"
      >
        <view class="exercise-check">{{ item.checked ? '✓' : '' }}</view>
        <view class="exercise-body">
          <view class="exercise-top">
            <text class="exercise-name">{{ item.name }}</text>
            <text class="exercise-chip">{{ item.intensity }}</text>
          </view>
          <view class="exercise-meta">{{ item.setsText }} · {{ item.target }}</view>
          <view class="exercise-note">{{ item.note }}</view>
        </view>
      </view>
    </view>

    <view class="glass-card section-card" v-if="template">
      <view class="section-head">
        <view class="section-title">恢复建议</view>
        <NeonIcon name="goal" compact />
      </view>
      <view class="card-copy">{{ template.cardioGuide }}</view>
      <view class="tag-list tip-list">
        <text v-for="item in template.attentionNotes" :key="item" class="tag-item">{{ item }}</text>
      </view>
    </view>

    <view class="glass-card section-card" v-if="!schedule.isRestDay">
      <view class="section-head">
        <view class="section-title">训练备注</view>
        <NeonIcon name="pulse" compact />
      </view>
      <textarea
        v-model="note"
        class="note-box"
        maxlength="200"
        placeholder="记录今天的状态、负重反馈或动作调整"
        placeholder-style="color: rgba(245,247,242,0.28);"
        @blur="handleNoteBlur"
      />
      <view class="action-row">
        <view class="neon-button block-button" @tap="completeWorkout">
          {{ completed ? '取消今日打卡' : '完成今日打卡' }}
        </view>
      </view>
    </view>

    <view class="glass-card section-card">
      <view class="section-head">
        <view class="section-title">最近记录</view>
        <text class="section-meta">最近 5 次</text>
      </view>
      <view v-if="history.length">
        <view v-for="item in history" :key="item.date" class="history-row">
          <view>
            <view class="history-date">{{ item.date }}</view>
            <view class="history-meta">{{ item.label }} · {{ item.completedExerciseIds.length }} 个动作</view>
          </view>
          <text class="chip">{{ item.completed ? '完成' : '未完成' }}</text>
        </view>
      </view>
      <view v-else class="metric-caption">还没有训练记录，从今天开始建立你的训练节奏。</view>
    </view>

    <view v-if="motivationVisible" class="quote-overlay" @tap="closeQuote">
      <view class="quote-card glass-card" @tap.stop="">
        <view class="card-kicker">Check-in complete</view>
        <view class="quote-card__title">今日训练已打卡</view>
        <view class="quote-card__body">“{{ motivationQuote.quote }}”</view>
        <view class="quote-card__author">{{ motivationQuote.author }}</view>
        <view class="neon-button quote-button" @tap="closeQuote">继续前进</view>
      </view>
    </view>

    <BottomDock current="training" />
  </view>
</template>

<script>
import BottomDock from '../../components/BottomDock.vue'
import NeonIcon from '../../components/NeonIcon.vue'
import ProgressRing from '../../components/ProgressRing.vue'
import { DAY_TYPE_LABEL } from '../../utils/constants'
import { getWeekdayLabel, today } from '../../utils/date'
import {
  buildBlankWorkoutRecord,
  getRandomMotivationQuote,
  getTrainingCalendar,
  getTrainingScheduleEntry,
  getTrainingTemplate,
  getWorkoutRecord,
  getWorkoutRecords,
  saveWorkoutRecord
} from '../../utils/storage'

export default {
  components: {
    BottomDock,
    NeonIcon,
    ProgressRing
  },
  data() {
    return {
      currentDate: today(),
      weekdayLabel: getWeekdayLabel(today()),
      schedule: getTrainingScheduleEntry(today()),
      calendar: [],
      template: null,
      exerciseCards: [],
      note: '',
      completed: false,
      history: [],
      motivationVisible: false,
      motivationQuote: {
        author: '',
        quote: ''
      }
    }
  },
  onShow() {
    this.loadPage()
  },
  computed: {
    checkedCount() {
      return this.exerciseCards.filter((item) => item.checked).length
    },
    progressValue() {
      return this.exerciseCards.length ? this.checkedCount / this.exerciseCards.length : 0
    },
    estimatedCalories() {
      return this.exerciseCards
        .filter((item) => item.checked)
        .reduce((sum, item) => sum + (item.estimatedCalories || 0), 0)
    },
    scheduleTitle() {
      return this.schedule.isRestDay ? '今天是恢复日' : `今天是${this.schedule.title}`
    },
    scheduleSubtitle() {
      if (this.schedule.isRestDay) {
        return '系统按练三休一自动安排恢复，不需要训练打卡。'
      }
      return `${this.schedule.description}，如果今天不打卡，明天会继续保持${this.schedule.title}。`
    },
    scheduleBadge() {
      return this.schedule.isRestDay ? 'REST / 恢复休息' : `${DAY_TYPE_LABEL[this.schedule.dayType]} / ${this.schedule.title}`
    }
  },
  methods: {
    loadPage() {
      const currentDate = today()
      const schedule = getTrainingScheduleEntry(currentDate)
      const template = schedule.isRestDay ? null : getTrainingTemplate(schedule.dayType)
      const record =
        schedule.isRestDay
          ? null
          : getWorkoutRecord(currentDate) || buildBlankWorkoutRecord(currentDate, schedule.dayType)
      const effectiveRecord =
        schedule.isRestDay || !record || record.dayType === schedule.dayType
          ? record
          : buildBlankWorkoutRecord(currentDate, schedule.dayType)
      const exerciseCards = template
        ? template.exercises.map((item) => ({
            ...item,
            checked: effectiveRecord.completedExerciseIds.includes(item.id)
          }))
        : []
      const history = getWorkoutRecords()
        .slice(0, 5)
        .map((item) => ({
          ...item,
          label: DAY_TYPE_LABEL[item.dayType]
        }))

      this.currentDate = currentDate
      this.weekdayLabel = getWeekdayLabel(currentDate)
      this.schedule = schedule
      this.calendar = getTrainingCalendar(currentDate, 3, 7)
      this.template = template
      this.exerciseCards = exerciseCards
      this.note = effectiveRecord ? effectiveRecord.note : ''
      this.completed = Boolean(effectiveRecord && effectiveRecord.completed)
      this.history = history
    },
    persistRecord(override = {}) {
      if (this.schedule.isRestDay) {
        return
      }
      saveWorkoutRecord({
        date: this.currentDate,
        dayType: this.schedule.dayType,
        completedExerciseIds: this.exerciseCards.filter((item) => item.checked).map((item) => item.id),
        completed: this.completed,
        note: this.note,
        ...override
      })
      this.loadPage()
    },
    toggleExercise(exerciseId) {
      if (this.schedule.isRestDay || this.completed) {
        return
      }
      this.exerciseCards = this.exerciseCards.map((item) =>
        item.id === exerciseId ? { ...item, checked: !item.checked } : item
      )
      this.persistRecord()
    },
    handleNoteBlur(event) {
      if (this.schedule.isRestDay) {
        return
      }
      this.note = event.detail.value
      this.persistRecord()
    },
    completeWorkout() {
      if (this.schedule.isRestDay) {
        return
      }

      if (this.completed) {
        uni.showModal({
          title: '取消今日打卡',
          content: '取消后，训练节奏会回退，明天也不会进入下一个训练日。是否继续？',
          success: (res) => {
            if (!res.confirm) {
              return
            }
            this.completed = false
            this.persistRecord({ completed: false })
          }
        })
        return
      }

      this.completed = true
      this.persistRecord({ completed: true })
      this.motivationQuote = getRandomMotivationQuote()
      this.motivationVisible = true
    },
    closeQuote() {
      this.motivationVisible = false
    }
  }
}
</script>

<style lang="scss" scoped>
.top-card,
.section-card {
  margin-top: 28rpx;
}

.top-card__head {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 16rpx;
}

.calendar-strip {
  position: relative;
  z-index: 1;
  width: 100%;
  margin-top: 24rpx;
  white-space: nowrap;
}

.calendar-list {
  display: inline-flex;
  gap: 18rpx;
  padding-bottom: 6rpx;
}

.calendar-item {
  width: 148rpx;
  padding: 22rpx 18rpx;
  border-radius: 28rpx;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.06);
}

.calendar-item--today {
  background: linear-gradient(180deg, rgba(163, 255, 60, 0.16), rgba(163, 255, 60, 0.08));
  border-color: rgba(163, 255, 60, 0.22);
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
  margin-top: 18rpx;
  font-size: 40rpx;
  font-weight: 700;
  color: #b9ff69;
}

.calendar-item__state {
  margin-top: 16rpx;
  font-size: 18rpx;
  color: rgba(245, 247, 242, 0.5);
}

.top-card__body {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 26rpx;
  margin-top: 28rpx;
}

.top-card__stats {
  flex: 1;
}

.rest-panel {
  position: relative;
  z-index: 1;
  margin-top: 26rpx;
  padding: 28rpx;
  border-radius: 28rpx;
  background: rgba(255, 255, 255, 0.03);
}

.rest-panel__value {
  font-size: 44rpx;
  font-weight: 700;
  color: #b9ff69;
}

.rest-panel__copy {
  margin-top: 16rpx;
  font-size: 24rpx;
  line-height: 1.8;
  color: rgba(245, 247, 242, 0.58);
}

.tag-list {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 14rpx;
  margin-top: 18rpx;
}

.tag-item {
  padding: 12rpx 18rpx;
  border-radius: 18rpx;
  background: rgba(255, 255, 255, 0.04);
  border: 1rpx solid rgba(255, 255, 255, 0.06);
  font-size: 22rpx;
  color: rgba(245, 247, 242, 0.62);
}

.exercise-card {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 20rpx;
  padding: 24rpx 0;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}

.exercise-card:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.exercise-card--checked .exercise-check {
  background: linear-gradient(135deg, #8aff52, #c7ff68);
  color: #081003;
}

.exercise-check {
  width: 44rpx;
  height: 44rpx;
  margin-top: 4rpx;
  border-radius: 14rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1rpx solid rgba(163, 255, 60, 0.2);
  background: rgba(163, 255, 60, 0.08);
  color: transparent;
  font-size: 24rpx;
  font-weight: 700;
}

.exercise-body {
  flex: 1;
}

.exercise-top {
  display: flex;
  justify-content: space-between;
  gap: 16rpx;
}

.exercise-name {
  font-size: 28rpx;
  font-weight: 600;
}

.exercise-chip {
  min-width: 98rpx;
  text-align: center;
  padding: 6rpx 14rpx;
  border-radius: 999rpx;
  background: rgba(163, 255, 60, 0.1);
  color: #b9ff69;
  font-size: 18rpx;
}

.exercise-meta,
.exercise-note {
  margin-top: 10rpx;
  font-size: 22rpx;
  color: rgba(245, 247, 242, 0.5);
  line-height: 1.7;
}

.tip-list {
  margin-top: 18rpx;
}

.note-box {
  position: relative;
  z-index: 1;
  width: 100%;
  min-height: 200rpx;
  margin-top: 4rpx;
  padding: 24rpx;
  border-radius: 24rpx;
  background: rgba(255, 255, 255, 0.03);
  color: #f5f7f2;
  font-size: 24rpx;
  line-height: 1.7;
}

.action-row {
  position: relative;
  z-index: 1;
}

.block-button {
  width: 100%;
  margin-top: 24rpx;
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

.history-row {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 18rpx;
  padding: 18rpx 0;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}

.history-row:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.history-date {
  font-size: 24rpx;
  color: #f5f7f2;
}

.history-meta {
  margin-top: 8rpx;
  font-size: 20rpx;
  color: rgba(245, 247, 242, 0.48);
}

.quote-overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 36rpx;
  background: rgba(2, 4, 3, 0.72);
  backdrop-filter: blur(12rpx);
}

.quote-card {
  width: 100%;
}

.quote-card__title {
  position: relative;
  z-index: 1;
  margin-top: 14rpx;
  font-size: 42rpx;
  font-weight: 700;
}

.quote-card__body {
  position: relative;
  z-index: 1;
  margin-top: 22rpx;
  font-size: 28rpx;
  line-height: 1.8;
  color: rgba(245, 247, 242, 0.82);
}

.quote-card__author {
  position: relative;
  z-index: 1;
  margin-top: 18rpx;
  font-size: 22rpx;
  color: #b9ff69;
  letter-spacing: 1rpx;
}

.quote-button {
  position: relative;
  z-index: 1;
  width: 100%;
  margin-top: 28rpx;
}
</style>
