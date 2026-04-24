const STORAGE_KEYS = {
  TRAINING_TEMPLATES: 'fitness_training_templates_v1',
  WORKOUT_RECORDS: 'fitness_workout_records_v1',
  DIET_TEMPLATES: 'fitness_diet_templates_v1',
  DIET_RECORDS: 'fitness_diet_records_v1',
  WEIGHT_RECORDS: 'fitness_weight_records_v1',
  SETTINGS: 'fitness_settings_v1'
};

const DAY_TYPE_ORDER = ['push', 'pull', 'legs'];

const DAY_TYPE_LABEL = {
  push: '推日',
  pull: '拉日',
  legs: '腿日'
};

const MEAL_TYPE_ORDER = ['breakfast', 'lunch', 'dinner', 'snack'];

const MEAL_TYPE_LABEL = {
  breakfast: '早餐',
  lunch: '午餐',
  dinner: '晚餐',
  snack: '加餐'
};

const HOME_PRIMARY_OPTIONS = [
  { value: 'training', label: '训练卡片' },
  { value: 'diet', label: '饮食卡片' },
  { value: 'weight', label: '体重卡片' }
];

module.exports = {
  STORAGE_KEYS,
  DAY_TYPE_ORDER,
  DAY_TYPE_LABEL,
  MEAL_TYPE_ORDER,
  MEAL_TYPE_LABEL,
  HOME_PRIMARY_OPTIONS
};
