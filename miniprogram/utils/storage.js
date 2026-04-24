const {
  STORAGE_KEYS,
  DAY_TYPE_ORDER,
  MEAL_TYPE_ORDER
} = require('./constants');
const { trainingTemplates, dietTemplates, defaultSettings } = require('./defaults');
const { today, compareDateDesc, compareDateAsc, getDateRange } = require('./date');

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function getStorage(key, fallback) {
  const value = wx.getStorageSync(key);
  if (value === '' || value === undefined || value === null) {
    return clone(fallback);
  }
  return value;
}

function setStorage(key, value) {
  wx.setStorageSync(key, clone(value));
}

function ensureInitialized() {
  if (!wx.getStorageSync(STORAGE_KEYS.TRAINING_TEMPLATES)) {
    setStorage(STORAGE_KEYS.TRAINING_TEMPLATES, trainingTemplates);
  }
  if (!wx.getStorageSync(STORAGE_KEYS.DIET_TEMPLATES)) {
    setStorage(STORAGE_KEYS.DIET_TEMPLATES, dietTemplates);
  }
  if (!wx.getStorageSync(STORAGE_KEYS.SETTINGS)) {
    setStorage(STORAGE_KEYS.SETTINGS, defaultSettings);
  }
  if (!wx.getStorageSync(STORAGE_KEYS.WORKOUT_RECORDS)) {
    setStorage(STORAGE_KEYS.WORKOUT_RECORDS, []);
  }
  if (!wx.getStorageSync(STORAGE_KEYS.DIET_RECORDS)) {
    setStorage(STORAGE_KEYS.DIET_RECORDS, []);
  }
  if (!wx.getStorageSync(STORAGE_KEYS.WEIGHT_RECORDS)) {
    setStorage(STORAGE_KEYS.WEIGHT_RECORDS, []);
  }
}

function getTrainingTemplates() {
  ensureInitialized();
  return getStorage(STORAGE_KEYS.TRAINING_TEMPLATES, trainingTemplates);
}

function getTrainingTemplate(dayType) {
  return getTrainingTemplates().find((item) => item.dayType === dayType);
}

function getDietTemplates() {
  ensureInitialized();
  return getStorage(STORAGE_KEYS.DIET_TEMPLATES, dietTemplates);
}

function getSettings() {
  ensureInitialized();
  return getStorage(STORAGE_KEYS.SETTINGS, defaultSettings);
}

function saveSettings(settings) {
  setStorage(STORAGE_KEYS.SETTINGS, { ...defaultSettings, ...settings });
}

function sortByDateDesc(records) {
  return clone(records).sort((a, b) => compareDateDesc(a.date, b.date));
}

function getWorkoutRecords() {
  ensureInitialized();
  return sortByDateDesc(getStorage(STORAGE_KEYS.WORKOUT_RECORDS, []));
}

function getWorkoutRecord(date) {
  return getWorkoutRecords().find((item) => item.date === date) || null;
}

function saveWorkoutRecord(record) {
  const records = getWorkoutRecords().filter((item) => item.date !== record.date);
  records.push({
    date: record.date,
    dayType: record.dayType,
    completedExerciseIds: record.completedExerciseIds || [],
    completed: Boolean(record.completed),
    note: record.note || ''
  });
  setStorage(STORAGE_KEYS.WORKOUT_RECORDS, sortByDateDesc(records));
}

function buildEmptyDietRecord(date) {
  const meals = {};
  getDietTemplates().forEach((template) => {
    meals[template.mealType] = {
      done: false,
      note: ''
    };
  });
  return {
    date,
    meals
  };
}

function getDietRecords() {
  ensureInitialized();
  return sortByDateDesc(getStorage(STORAGE_KEYS.DIET_RECORDS, []));
}

function getDietRecord(date) {
  const existing = getDietRecords().find((item) => item.date === date);
  if (existing) {
    return existing;
  }
  return buildEmptyDietRecord(date);
}

function saveDietRecord(record) {
  const records = getDietRecords().filter((item) => item.date !== record.date);
  const normalizedMeals = {};
  MEAL_TYPE_ORDER.forEach((mealType) => {
    normalizedMeals[mealType] = {
      done: Boolean(record.meals[mealType] && record.meals[mealType].done),
      note: (record.meals[mealType] && record.meals[mealType].note) || ''
    };
  });
  records.push({
    date: record.date,
    meals: normalizedMeals
  });
  setStorage(STORAGE_KEYS.DIET_RECORDS, sortByDateDesc(records));
}

function getWeightRecords() {
  ensureInitialized();
  return sortByDateDesc(getStorage(STORAGE_KEYS.WEIGHT_RECORDS, []));
}

function getWeightRecord(date) {
  return getWeightRecords().find((item) => item.date === date) || null;
}

function saveWeightRecord(record) {
  const records = getWeightRecords().filter((item) => item.date !== record.date);
  records.push({
    date: record.date,
    weightKg: Number(record.weightKg)
  });
  setStorage(STORAGE_KEYS.WEIGHT_RECORDS, sortByDateDesc(records));
}

function getSuggestedTrainingDay(date = today()) {
  const todayRecord = getWorkoutRecord(date);
  if (todayRecord) {
    return todayRecord.dayType;
  }
  const records = getWorkoutRecords();
  if (!records.length) {
    return DAY_TYPE_ORDER[0];
  }
  const lastType = records[0].dayType;
  const currentIndex = DAY_TYPE_ORDER.indexOf(lastType);
  return DAY_TYPE_ORDER[(currentIndex + 1) % DAY_TYPE_ORDER.length];
}

function getRecentWeightRecords(rangeDays, endDate = today()) {
  const dateRange = getDateRange(endDate, rangeDays);
  const rangeSet = {};
  dateRange.forEach((date) => {
    rangeSet[date] = true;
  });
  return getWeightRecords()
    .filter((item) => rangeSet[item.date])
    .sort((a, b) => compareDateAsc(a.date, b.date));
}

function getWeightDelta(rangeDays, endDate = today()) {
  const records = getRecentWeightRecords(rangeDays, endDate);
  if (records.length < 2) {
    return null;
  }
  const first = records[0].weightKg;
  const last = records[records.length - 1].weightKg;
  return Number((last - first).toFixed(1));
}

function getDietCompletion(record) {
  const meals = record.meals || {};
  return MEAL_TYPE_ORDER.filter((mealType) => meals[mealType] && meals[mealType].done).length;
}

function reinitializeBuiltInPlans() {
  setStorage(STORAGE_KEYS.TRAINING_TEMPLATES, trainingTemplates);
  setStorage(STORAGE_KEYS.DIET_TEMPLATES, dietTemplates);
}

function resetAllLocalData() {
  Object.keys(STORAGE_KEYS).forEach((key) => {
    wx.removeStorageSync(STORAGE_KEYS[key]);
  });
  ensureInitialized();
}

module.exports = {
  ensureInitialized,
  getTrainingTemplates,
  getTrainingTemplate,
  getDietTemplates,
  getSettings,
  saveSettings,
  getWorkoutRecords,
  getWorkoutRecord,
  saveWorkoutRecord,
  getDietRecords,
  getDietRecord,
  saveDietRecord,
  getWeightRecords,
  getWeightRecord,
  saveWeightRecord,
  getSuggestedTrainingDay,
  getRecentWeightRecords,
  getWeightDelta,
  getDietCompletion,
  reinitializeBuiltInPlans,
  resetAllLocalData
};
