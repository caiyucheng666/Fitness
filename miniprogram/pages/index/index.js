const {
  DAY_TYPE_LABEL
} = require('../../utils/constants');
const {
  today,
  getWeekdayLabel
} = require('../../utils/date');
const {
  ensureInitialized,
  getSettings,
  getSuggestedTrainingDay,
  getTrainingTemplate,
  getWorkoutRecord,
  getDietRecord,
  getWeightRecord,
  getWeightDelta,
  getRecentWeightRecords,
  getDietCompletion
} = require('../../utils/storage');

function buildCardMap(summary) {
  return {
    training: {
      key: 'training',
      title: '今日训练',
      value: summary.trainingStatus,
      detail: summary.trainingDetail,
      accent: 'pill--green'
    },
    diet: {
      key: 'diet',
      title: '饮食进度',
      value: `${summary.dietDone}/4 餐`,
      detail: summary.dietDetail,
      accent: 'pill--gold'
    },
    weight: {
      key: 'weight',
      title: '晨重记录',
      value: summary.weightValue,
      detail: summary.weightDetail,
      accent: 'pill--brick'
    }
  };
}

Page({
  data: {
    currentDate: '',
    weekdayLabel: '',
    primaryCardKey: 'training',
    primaryCard: null,
    secondaryCards: [],
    recommendedDayLabel: '',
    quickActions: [
      { key: 'training', label: '去训练打卡', url: '/pages/training/training', type: 'switchTab' },
      { key: 'diet', label: '去饮食记录', url: '/pages/diet/diet', type: 'switchTab' },
      { key: 'weight', label: '去体重记录', url: '/pages/weight/weight', type: 'switchTab' }
    ],
    recentWeightPoints: [],
    recentWeightDeltaText: '最近 7 天暂无足够数据'
  },

  onShow() {
    this.loadSummary();
  },

  loadSummary() {
    ensureInitialized();
    const currentDate = today();
    const settings = getSettings();
    const suggestedDayType = getSuggestedTrainingDay(currentDate);
    const template = getTrainingTemplate(suggestedDayType);
    const workoutRecord = getWorkoutRecord(currentDate);
    const dietRecord = getDietRecord(currentDate);
    const weightRecord = getWeightRecord(currentDate);
    const weightDelta = getWeightDelta(7, currentDate);
    const recentWeights = getRecentWeightRecords(7, currentDate);
    const summary = {
      trainingStatus: workoutRecord && workoutRecord.completed ? '已完成' : '待打卡',
      trainingDetail: workoutRecord
        ? `${DAY_TYPE_LABEL[workoutRecord.dayType]} · ${workoutRecord.completedExerciseIds.length} 个动作已勾选`
        : `推荐 ${DAY_TYPE_LABEL[suggestedDayType]} · ${template.exercises.length} 个动作`,
      dietDone: getDietCompletion(dietRecord),
      dietDetail: getDietCompletion(dietRecord) === 4 ? '今日饮食已全部打卡' : '继续完成早餐 / 午餐 / 晚餐 / 加餐',
      weightValue: weightRecord ? `${weightRecord.weightKg} kg` : '未记录',
      weightDetail: weightRecord ? '今日晨重已保存' : '建议晨起空腹记录'
    };
    const cardMap = buildCardMap(summary);
    const primaryCardKey = settings.homePrimaryCard || 'training';
    const orderedKeys = [primaryCardKey, 'training', 'diet', 'weight'].filter(
      (item, index, list) => list.indexOf(item) === index
    );
    this.setData({
      currentDate,
      weekdayLabel: getWeekdayLabel(currentDate),
      primaryCardKey,
      primaryCard: cardMap[orderedKeys[0]],
      secondaryCards: orderedKeys.slice(1).map((key) => cardMap[key]),
      recommendedDayLabel: DAY_TYPE_LABEL[suggestedDayType],
      recentWeightPoints: recentWeights,
      recentWeightDeltaText:
        weightDelta === null
          ? '最近 7 天暂无足够数据'
          : weightDelta === 0
            ? '最近 7 天体重基本持平'
            : `最近 7 天体重${weightDelta > 0 ? '上升' : '下降'} ${Math.abs(weightDelta)} kg`
    });
  },

  handleQuickAction(event) {
    const { url, type } = event.currentTarget.dataset;
    if (type === 'switchTab') {
      wx.switchTab({ url });
      return;
    }
    wx.navigateTo({ url });
  },

  openSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    });
  }
});
