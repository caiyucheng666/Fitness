const { MEAL_TYPE_ORDER, MEAL_TYPE_LABEL } = require('../../utils/constants');
const { today, offsetDate, getWeekdayLabel } = require('../../utils/date');
const {
  ensureInitialized,
  getDietTemplates,
  getDietRecord,
  saveDietRecord,
  getDietRecords,
  getDietCompletion
} = require('../../utils/storage');

function buildMealsForView(templates, record) {
  return templates.map((template) => ({
    ...template,
    mealLabel: MEAL_TYPE_LABEL[template.mealType],
    done: record.meals[template.mealType].done,
    note: record.meals[template.mealType].note
  }));
}

Page({
  data: {
    currentDate: '',
    weekdayLabel: '',
    meals: [],
    completionText: '0 / 4'
  },

  onShow() {
    this.loadForDate(today());
  },

  loadForDate(date) {
    ensureInitialized();
    const templates = getDietTemplates();
    const record = getDietRecord(date);
    this.setData({
      currentDate: date,
      weekdayLabel: getWeekdayLabel(date),
      meals: buildMealsForView(templates, record),
      completionText: `${getDietCompletion(record)} / 4`
    });
    this.loadRecentHistory();
  },

  loadRecentHistory() {
    const history = getDietRecords()
      .slice(0, 7)
      .map((record) => ({
        date: record.date,
        completionText: `${getDietCompletion(record)} / 4`
      }));
    this.setData({ history });
  },

  updateRecord(nextMeals) {
    const recordMeals = {};
    MEAL_TYPE_ORDER.forEach((mealType) => {
      const target = nextMeals.find((item) => item.mealType === mealType);
      recordMeals[mealType] = {
        done: target.done,
        note: target.note
      };
    });
    const record = {
      date: this.data.currentDate,
      meals: recordMeals
    };
    saveDietRecord(record);
    this.setData({
      meals: nextMeals,
      completionText: `${getDietCompletion(record)} / 4`
    });
    this.loadRecentHistory();
  },

  toggleMeal(event) {
    const { mealType } = event.currentTarget.dataset;
    const nextMeals = this.data.meals.map((item) =>
      item.mealType === mealType ? { ...item, done: !item.done } : item
    );
    this.updateRecord(nextMeals);
  },

  handleMealNoteInput(event) {
    const { mealType } = event.currentTarget.dataset;
    const nextMeals = this.data.meals.map((item) =>
      item.mealType === mealType ? { ...item, note: event.detail.value } : item
    );
    this.setData({
      meals: nextMeals
    });
  },

  handleMealNoteBlur(event) {
    const { mealType } = event.currentTarget.dataset;
    const nextMeals = this.data.meals.map((item) =>
      item.mealType === mealType ? { ...item, note: event.detail.value } : item
    );
    this.updateRecord(nextMeals);
  },

  goPrevDate() {
    this.loadForDate(offsetDate(this.data.currentDate, -1));
  },

  goNextDate() {
    this.loadForDate(offsetDate(this.data.currentDate, 1));
  },

  handleDateChange(event) {
    this.loadForDate(event.detail.value);
  }
});
