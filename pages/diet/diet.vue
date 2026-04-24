<template>
  <view class="screen">
    <view class="hero-kicker">Nutrition Deck</view>
    <view class="page-title">饮食打卡</view>
    <view class="page-subtitle">{{ currentDate }} · {{ weekdayLabel }} · 完成度 {{ completionText }}</view>

    <view class="glass-card top-card">
      <view class="date-strip">
        <view class="ghost-button date-button" @tap="goPrevDate">前一天</view>
        <picker mode="date" :value="currentDate" @change="handleDateChange">
          <view class="date-center">{{ currentDate }}</view>
        </picker>
        <view class="ghost-button date-button" @tap="goNextDate">后一天</view>
      </view>
      <view class="metric-value">{{ completionText }}</view>
      <view class="metric-caption">完成三餐与训练相关加餐，保持日内营养节奏稳定。</view>
    </view>

    <view
      v-for="item in meals"
      :key="item.mealType"
      class="glass-card section-card"
    >
      <view class="section-head">
        <view class="section-title">{{ item.title }}</view>
        <view class="chip" @tap="toggleMeal(item.mealType)">{{ item.done ? '已完成' : '待完成' }}</view>
      </view>
      <view class="meta-row">
        <text>{{ item.proteinTarget }}</text>
        <text>{{ item.calorieRange }}</text>
      </view>
      <view class="card-copy">{{ item.guideText }}</view>
      <textarea
        v-model="item.note"
        class="note-box"
        maxlength="120"
        placeholder="记录食材、份量、外卖选择或执行难点"
        placeholder-style="color: rgba(245,247,242,0.28);"
        @blur="handleMealNoteBlur(item.mealType, $event)"
      />
    </view>

    <view class="glass-card section-card">
      <view class="section-head">
        <view class="section-title">最近记录</view>
        <text class="section-meta">最近 7 天</text>
      </view>
      <view v-if="history.length">
        <view v-for="item in history" :key="item.date" class="history-row">
          <view class="history-date">{{ item.date }}</view>
          <view class="history-meta">{{ item.completionText }}</view>
        </view>
      </view>
      <view v-else class="metric-caption">还没有饮食记录，先完成今天第一餐。</view>
    </view>

    <BottomDock current="diet" />
  </view>
</template>

<script>
import BottomDock from '../../components/BottomDock.vue'
import { getWeekdayLabel, offsetDate, today } from '../../utils/date'
import {
  getDietCompletion,
  getDietRecord,
  getDietRecords,
  getDietTemplates,
  saveDietRecord
} from '../../utils/storage'

function buildMealsForView(templates, record) {
  return templates.map((template) => ({
    ...template,
    done: record.meals[template.mealType].done,
    note: record.meals[template.mealType].note
  }))
}

export default {
  components: {
    BottomDock
  },
  data() {
    return {
      currentDate: today(),
      weekdayLabel: getWeekdayLabel(today()),
      meals: [],
      completionText: '0 / 4',
      history: []
    }
  },
  onShow() {
    this.loadForDate(today())
  },
  methods: {
    loadForDate(date) {
      const templates = getDietTemplates()
      const record = getDietRecord(date)
      this.currentDate = date
      this.weekdayLabel = getWeekdayLabel(date)
      this.meals = buildMealsForView(templates, record)
      this.completionText = `${getDietCompletion(record)} / 4`
      this.loadRecentHistory()
    },
    loadRecentHistory() {
      this.history = getDietRecords()
        .slice(0, 7)
        .map((record) => ({
          date: record.date,
          completionText: `${getDietCompletion(record)} / 4`
        }))
    },
    updateRecord(nextMeals) {
      const meals = {}
      nextMeals.forEach((item) => {
        meals[item.mealType] = {
          done: item.done,
          note: item.note
        }
      })
      const record = {
        date: this.currentDate,
        meals
      }
      saveDietRecord(record)
      this.meals = nextMeals
      this.completionText = `${getDietCompletion(record)} / 4`
      this.loadRecentHistory()
    },
    toggleMeal(mealType) {
      const nextMeals = this.meals.map((item) =>
        item.mealType === mealType ? { ...item, done: !item.done } : item
      )
      this.updateRecord(nextMeals)
    },
    handleMealNoteBlur(mealType, event) {
      const nextMeals = this.meals.map((item) =>
        item.mealType === mealType ? { ...item, note: event.detail.value } : item
      )
      this.updateRecord(nextMeals)
    },
    goPrevDate() {
      this.loadForDate(offsetDate(this.currentDate, -1))
    },
    goNextDate() {
      this.loadForDate(offsetDate(this.currentDate, 1))
    },
    handleDateChange(event) {
      this.loadForDate(event.detail.value)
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
  color: #f5f7f2;
  font-size: 24rpx;
}

.meta-row {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 16rpx;
  margin-top: 4rpx;
  font-size: 20rpx;
  color: rgba(245, 247, 242, 0.44);
}

.note-box {
  position: relative;
  z-index: 1;
  width: 100%;
  min-height: 160rpx;
  margin-top: 20rpx;
  padding: 22rpx;
  border-radius: 24rpx;
  background: rgba(255, 255, 255, 0.03);
  color: #f5f7f2;
  font-size: 24rpx;
  line-height: 1.7;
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

.history-date {
  font-size: 24rpx;
}

.history-meta {
  font-size: 24rpx;
  color: rgba(245, 247, 242, 0.5);
}
</style>
