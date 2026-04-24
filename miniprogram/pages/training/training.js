const { DAY_TYPE_ORDER, DAY_TYPE_LABEL } = require('../../utils/constants');
const { today, getWeekdayLabel } = require('../../utils/date');
const {
  ensureInitialized,
  getTrainingTemplate,
  getWorkoutRecord,
  getWorkoutRecords,
  getSuggestedTrainingDay,
  saveWorkoutRecord
} = require('../../utils/storage');

function buildBlankRecord(date, dayType) {
  return {
    date,
    dayType,
    completedExerciseIds: [],
    completed: false,
    note: ''
  };
}

Page({
  data: {
    currentDate: '',
    weekdayLabel: '',
    tabs: DAY_TYPE_ORDER.map((value) => ({ value, label: DAY_TYPE_LABEL[value] })),
    selectedDayType: 'push',
    template: null,
    exerciseCards: [],
    note: '',
    completed: false,
    history: []
  },

  onShow() {
    this.loadPage();
  },

  loadPage() {
    ensureInitialized();
    const currentDate = today();
    const workoutRecord = getWorkoutRecord(currentDate);
    const selectedDayType = workoutRecord ? workoutRecord.dayType : getSuggestedTrainingDay(currentDate);
    this.hydratePage(selectedDayType);
  },

  hydratePage(dayType) {
    const currentDate = today();
    const template = getTrainingTemplate(dayType);
    const workoutRecord = getWorkoutRecord(currentDate) || buildBlankRecord(currentDate, dayType);
    const effectiveRecord = workoutRecord.dayType === dayType ? workoutRecord : buildBlankRecord(currentDate, dayType);
    const exerciseCards = template.exercises.map((item) => ({
      ...item,
      checked: effectiveRecord.completedExerciseIds.includes(item.id)
    }));
    const history = getWorkoutRecords()
      .slice(0, 7)
      .map((item) => ({
        ...item,
        label: DAY_TYPE_LABEL[item.dayType]
      }));

    this.setData({
      currentDate,
      weekdayLabel: getWeekdayLabel(currentDate),
      selectedDayType: dayType,
      template,
      exerciseCards,
      note: effectiveRecord.note,
      completed: effectiveRecord.completed,
      history
    });
  },

  persistRecord(nextState) {
    const record = {
      date: this.data.currentDate,
      dayType: this.data.selectedDayType,
      completedExerciseIds: this.data.exerciseCards.filter((item) => item.checked).map((item) => item.id),
      completed: this.data.completed,
      note: this.data.note,
      ...nextState
    };
    saveWorkoutRecord(record);
    this.hydratePage(record.dayType);
  },

  handleTabChange(event) {
    const { dayType } = event.currentTarget.dataset;
    if (dayType === this.data.selectedDayType) {
      return;
    }
    const hasProgress =
      this.data.exerciseCards.some((item) => item.checked) || Boolean((this.data.note || '').trim()) || this.data.completed;

    if (!hasProgress) {
      this.hydratePage(dayType);
      return;
    }

    wx.showModal({
      title: '切换训练计划',
      content: '切换后会用新的训练日覆盖今天的勾选和备注，是否继续？',
      success: (res) => {
        if (!res.confirm) {
          return;
        }
        saveWorkoutRecord(buildBlankRecord(this.data.currentDate, dayType));
        this.hydratePage(dayType);
      }
    });
  },

  toggleExercise(event) {
    const { exerciseId } = event.currentTarget.dataset;
    const nextCards = this.data.exerciseCards.map((item) =>
      item.id === exerciseId ? { ...item, checked: !item.checked } : item
    );
    this.setData({
      exerciseCards: nextCards
    });
    this.persistRecord({
      completedExerciseIds: nextCards.filter((item) => item.checked).map((item) => item.id)
    });
  },

  handleNoteInput(event) {
    this.setData({
      note: event.detail.value
    });
  },

  handleNoteBlur(event) {
    this.setData({
      note: event.detail.value
    });
    this.persistRecord({
      note: event.detail.value
    });
  },

  toggleComplete() {
    const nextCompleted = !this.data.completed;
    this.setData({
      completed: nextCompleted
    });
    this.persistRecord({
      completed: nextCompleted
    });
    wx.showToast({
      title: nextCompleted ? '今日训练已完成' : '已取消完成状态',
      icon: 'none'
    });
  }
});
