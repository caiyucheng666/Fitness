import {
  STORAGE_KEYS,
  DAY_TYPE_ORDER,
  DAY_TYPE_LABEL,
  DAY_TYPE_SHORT,
  DAY_TYPE_TITLE,
  DAY_TYPE_DESCRIPTION,
  MEAL_TYPE_ORDER,
  REST_DAY_KEY
} from './constants'
import { trainingTemplates, dietTemplates, defaultSettings, motivationQuotes } from './defaults'
import {
  today,
  offsetDate,
  compareDateAsc,
  compareDateDesc,
  getDateRange,
  getMonthDayLabel,
  getWeekdayLabel
} from './date'

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function getStorage(key, fallback) {
  const value = uni.getStorageSync(key)
  if (value === '' || value === undefined || value === null) {
    return clone(fallback)
  }
  return value
}

function setStorage(key, value) {
  uni.setStorageSync(key, clone(value))
}

export function ensureInitialized() {
  if (!uni.getStorageSync(STORAGE_KEYS.TRAINING_TEMPLATES)) {
    setStorage(STORAGE_KEYS.TRAINING_TEMPLATES, trainingTemplates)
  }
  if (!uni.getStorageSync(STORAGE_KEYS.DIET_TEMPLATES)) {
    setStorage(STORAGE_KEYS.DIET_TEMPLATES, dietTemplates)
  }
  if (!uni.getStorageSync(STORAGE_KEYS.SETTINGS)) {
    setStorage(STORAGE_KEYS.SETTINGS, defaultSettings)
  }
  if (!uni.getStorageSync(STORAGE_KEYS.WORKOUT_RECORDS)) {
    setStorage(STORAGE_KEYS.WORKOUT_RECORDS, [])
  }
  if (!uni.getStorageSync(STORAGE_KEYS.DIET_RECORDS)) {
    setStorage(STORAGE_KEYS.DIET_RECORDS, [])
  }
  if (!uni.getStorageSync(STORAGE_KEYS.WEIGHT_RECORDS)) {
    setStorage(STORAGE_KEYS.WEIGHT_RECORDS, [])
  }
}

function sortByDateDesc(records) {
  return clone(records).sort((a, b) => compareDateDesc(a.date, b.date))
}

function sortByDateAsc(records) {
  return clone(records).sort((a, b) => compareDateAsc(a.date, b.date))
}

export function getTrainingTemplates() {
  ensureInitialized()
  return getStorage(STORAGE_KEYS.TRAINING_TEMPLATES, trainingTemplates)
}

export function getTrainingTemplate(dayType) {
  return getTrainingTemplates().find((item) => item.dayType === dayType)
}

export function getDietTemplates() {
  ensureInitialized()
  return getStorage(STORAGE_KEYS.DIET_TEMPLATES, dietTemplates)
}

export function getSettings() {
  ensureInitialized()
  return getStorage(STORAGE_KEYS.SETTINGS, defaultSettings)
}

export function saveSettings(settings) {
  setStorage(STORAGE_KEYS.SETTINGS, { ...getSettings(), ...settings })
}

export function buildBlankWorkoutRecord(date, dayType) {
  return {
    date,
    dayType,
    completedExerciseIds: [],
    completed: false,
    note: ''
  }
}

export function getWorkoutRecords() {
  ensureInitialized()
  return sortByDateDesc(getStorage(STORAGE_KEYS.WORKOUT_RECORDS, []))
}

export function getWorkoutRecord(date) {
  return getWorkoutRecords().find((item) => item.date === date) || null
}

export function saveWorkoutRecord(record) {
  const records = getWorkoutRecords().filter((item) => item.date !== record.date)
  records.push({
    date: record.date,
    dayType: record.dayType,
    completedExerciseIds: record.completedExerciseIds || [],
    completed: Boolean(record.completed),
    note: record.note || ''
  })
  setStorage(STORAGE_KEYS.WORKOUT_RECORDS, sortByDateDesc(records))
}

function getCompletedWorkoutRecords(endDate) {
  const records = getWorkoutRecords().filter((item) => item.completed)
  const filtered = endDate ? records.filter((item) => item.date <= endDate) : records
  return sortByDateAsc(filtered)
}

function getCompletedWorkoutRecordsBefore(date) {
  return sortByDateAsc(
    getWorkoutRecords().filter((item) => item.completed && item.date < date)
  )
}

function buildEmptyDietRecord(date) {
  const meals = {}
  getDietTemplates().forEach((template) => {
    meals[template.mealType] = {
      done: false,
      note: ''
    }
  })
  return {
    date,
    meals
  }
}

export function getDietRecords() {
  ensureInitialized()
  return sortByDateDesc(getStorage(STORAGE_KEYS.DIET_RECORDS, []))
}

export function getDietRecord(date) {
  const existing = getDietRecords().find((item) => item.date === date)
  if (existing) {
    return existing
  }
  return buildEmptyDietRecord(date)
}

export function saveDietRecord(record) {
  const records = getDietRecords().filter((item) => item.date !== record.date)
  const normalizedMeals = {}
  MEAL_TYPE_ORDER.forEach((mealType) => {
    normalizedMeals[mealType] = {
      done: Boolean(record.meals[mealType] && record.meals[mealType].done),
      note: (record.meals[mealType] && record.meals[mealType].note) || ''
    }
  })
  records.push({
    date: record.date,
    meals: normalizedMeals
  })
  setStorage(STORAGE_KEYS.DIET_RECORDS, sortByDateDesc(records))
}

export function getWeightRecords() {
  ensureInitialized()
  return sortByDateDesc(getStorage(STORAGE_KEYS.WEIGHT_RECORDS, []))
}

export function getWeightRecord(date) {
  return getWeightRecords().find((item) => item.date === date) || null
}

export function saveWeightRecord(record) {
  const records = getWeightRecords().filter((item) => item.date !== record.date)
  records.push({
    date: record.date,
    weightKg: Number(record.weightKg)
  })
  setStorage(STORAGE_KEYS.WEIGHT_RECORDS, sortByDateDesc(records))
}

function buildScheduleMeta(dayType) {
  if (dayType === REST_DAY_KEY) {
    return {
      dayType,
      shortLabel: DAY_TYPE_SHORT.rest,
      badgeLabel: DAY_TYPE_LABEL.rest,
      title: DAY_TYPE_TITLE.rest,
      description: DAY_TYPE_DESCRIPTION.rest
    }
  }

  return {
    dayType,
    shortLabel: DAY_TYPE_SHORT[dayType],
    badgeLabel: DAY_TYPE_LABEL[dayType],
    title: DAY_TYPE_TITLE[dayType],
    description: DAY_TYPE_DESCRIPTION[dayType]
  }
}

export function getTrainingScheduleEntry(date = today()) {
  ensureInitialized()
  const completedBefore = getCompletedWorkoutRecordsBefore(date)
  const record = getWorkoutRecord(date)
  const lastCompletedBefore = completedBefore.length ? completedBefore[completedBefore.length - 1] : null
  const isRestDay =
    Boolean(lastCompletedBefore) &&
    completedBefore.length % DAY_TYPE_ORDER.length === 0 &&
    offsetDate(lastCompletedBefore.date, 1) === date

  if (isRestDay) {
    return {
      date,
      ...buildScheduleMeta(REST_DAY_KEY),
      isRestDay: true,
      completed: false,
      isToday: date === today(),
      weekdayLabel: getWeekdayLabel(date),
      monthDayLabel: getMonthDayLabel(date),
      template: null,
      record
    }
  }

  const plannedDayType = DAY_TYPE_ORDER[completedBefore.length % DAY_TYPE_ORDER.length]
  return {
    date,
    ...buildScheduleMeta(plannedDayType),
    isRestDay: false,
    completed: Boolean(record && record.completed),
    isToday: date === today(),
    weekdayLabel: getWeekdayLabel(date),
    monthDayLabel: getMonthDayLabel(date),
    template: getTrainingTemplate(plannedDayType),
    record
  }
}

export function getTrainingCalendar(centerDate = today(), daysBefore = 3, daysAfter = 6) {
  const dates = []
  for (let offset = -daysBefore; offset <= daysAfter; offset += 1) {
    dates.push(offsetDate(centerDate, offset))
  }
  return dates.map((date) => {
    const entry = getTrainingScheduleEntry(date)
    return {
      ...entry,
      isPast: date < centerDate,
      isFuture: date > centerDate
    }
  })
}

export function getSuggestedTrainingDay(date = today()) {
  return getTrainingScheduleEntry(date).dayType
}

export function getDietCompletion(record) {
  const meals = record.meals || {}
  return MEAL_TYPE_ORDER.filter((mealType) => meals[mealType] && meals[mealType].done).length
}

export function getRecentWeightRecords(rangeDays, endDate = today()) {
  const dateRange = getDateRange(endDate, rangeDays)
  const rangeSet = {}
  dateRange.forEach((date) => {
    rangeSet[date] = true
  })
  return getWeightRecords()
    .filter((item) => rangeSet[item.date])
    .sort((a, b) => compareDateAsc(a.date, b.date))
}

export function getWeightDelta(rangeDays, endDate = today()) {
  const records = getRecentWeightRecords(rangeDays, endDate)
  if (records.length < 2) {
    return null
  }
  const first = records[0].weightKg
  const last = records[records.length - 1].weightKg
  return Number((last - first).toFixed(1))
}

function estimateWorkoutCalories(record, template) {
  if (!record || !template) {
    return 0
  }
  const base = template.exercises
    .filter((item) => record.completedExerciseIds.includes(item.id))
    .reduce((sum, item) => sum + (item.estimatedCalories || 0), 0)
  return record.completed ? base + 60 : base
}

export function getWorkoutProgress(date = today()) {
  const schedule = getTrainingScheduleEntry(date)
  if (schedule.isRestDay) {
    return {
      schedule,
      record: null,
      template: null,
      completedCount: 0,
      total: 0,
      progress: 1,
      calories: 0
    }
  }

  const currentRecord = getWorkoutRecord(date) || buildBlankWorkoutRecord(date, schedule.dayType)
  const effectiveRecord =
    currentRecord.dayType === schedule.dayType ? currentRecord : buildBlankWorkoutRecord(date, schedule.dayType)
  const template = getTrainingTemplate(schedule.dayType)
  const total = template ? template.exercises.length : 0
  const completedCount = effectiveRecord.completedExerciseIds.length
  const progress = total ? Number((completedCount / total).toFixed(2)) : 0

  return {
    schedule,
    record: effectiveRecord,
    template,
    completedCount,
    total,
    progress,
    calories: estimateWorkoutCalories(effectiveRecord, template)
  }
}

export function getWeeklyWorkoutSeries(rangeDays = 7, endDate = today()) {
  const dates = getDateRange(endDate, rangeDays)
  return dates.map((date) => {
    const record = getWorkoutRecord(date)
    const template = record ? getTrainingTemplate(record.dayType) : null
    const calories = estimateWorkoutCalories(record, template)
    return {
      date,
      label: getMonthDayLabel(date),
      value: calories,
      completed: Boolean(record && record.completed)
    }
  })
}

export function getWorkoutStreak(endDate = today()) {
  const completed = getCompletedWorkoutRecords(endDate)
  let streak = 0
  for (let index = completed.length - 1; index >= 0; index -= 1) {
    const current = completed[index]
    const previous = completed[index - 1]
    streak += 1
    if (!previous) {
      break
    }
    if (offsetDate(previous.date, 1) === current.date || offsetDate(previous.date, 2) === current.date) {
      continue
    }
    break
  }
  return streak
}

export function getWeeklyCompletedCount(endDate = today()) {
  return getWeeklyWorkoutSeries(7, endDate).filter((item) => item.completed).length
}

export function getDashboardSummary(date = today()) {
  ensureInitialized()
  const settings = getSettings()
  const todayPlan = getTrainingScheduleEntry(date)
  const workout = getWorkoutProgress(date)
  const dietRecord = getDietRecord(date)
  const weightRecord = getWeightRecord(date)
  const weeklySeries = getWeeklyWorkoutSeries(7, date)
  const weeklyTotal = weeklySeries.reduce((sum, item) => sum + item.value, 0)
  return {
    date,
    settings,
    todayPlan,
    workout,
    dietCompletion: getDietCompletion(dietRecord),
    weightValue: weightRecord ? weightRecord.weightKg : null,
    weeklySeries,
    weeklyTotal,
    weeklyCompleted: getWeeklyCompletedCount(date),
    streak: getWorkoutStreak(date),
    calendar: getTrainingCalendar(date, 3, 7)
  }
}

export function getWeightTrendSeries(rangeDays = 7, endDate = today()) {
  const records = getRecentWeightRecords(rangeDays, endDate)
  return records.map((item) => ({
    label: getMonthDayLabel(item.date),
    value: item.weightKg
  }))
}

export function getRandomMotivationQuote() {
  const index = Math.floor(Math.random() * motivationQuotes.length)
  return motivationQuotes[index]
}

export function reinitializeBuiltInPlans() {
  setStorage(STORAGE_KEYS.TRAINING_TEMPLATES, trainingTemplates)
  setStorage(STORAGE_KEYS.DIET_TEMPLATES, dietTemplates)
}

export function resetAllLocalData() {
  Object.keys(STORAGE_KEYS).forEach((key) => {
    uni.removeStorageSync(STORAGE_KEYS[key])
  })
  ensureInitialized()
}
