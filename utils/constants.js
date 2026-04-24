export const STORAGE_KEYS = {
  TRAINING_TEMPLATES: 'fitness_training_templates_v2',
  WORKOUT_RECORDS: 'fitness_workout_records_v2',
  DIET_TEMPLATES: 'fitness_diet_templates_v2',
  DIET_RECORDS: 'fitness_diet_records_v2',
  WEIGHT_RECORDS: 'fitness_weight_records_v2',
  SETTINGS: 'fitness_settings_v2'
}

export const DAY_TYPE_ORDER = ['push', 'pull', 'legs']
export const REST_DAY_KEY = 'rest'
export const TRAINING_CYCLE = ['push', 'pull', 'legs', 'rest']

export const DAY_TYPE_LABEL = {
  push: 'PUSH',
  pull: 'PULL',
  legs: 'LEGS',
  rest: 'REST'
}

export const DAY_TYPE_TITLE = {
  push: '胸肩三头',
  pull: '背部二头',
  legs: '下肢核心',
  rest: '恢复休息'
}

export const DAY_TYPE_DESCRIPTION = {
  push: '胸部、肩部、三头肌推进训练',
  pull: '背部厚度、宽度与二头强化',
  legs: '下肢力量、臀腿与核心稳定',
  rest: '恢复、拉伸、轻有氧与睡眠优化'
}

export const DAY_TYPE_SHORT = {
  push: '推',
  pull: '拉',
  legs: '腿',
  rest: '休'
}

export const MEAL_TYPE_ORDER = ['breakfast', 'lunch', 'dinner', 'snack']

export const MEAL_TYPE_LABEL = {
  breakfast: '早餐',
  lunch: '午餐',
  dinner: '晚餐',
  snack: '加餐'
}

export const HOME_PRIMARY_OPTIONS = [
  { value: 'training', label: '训练卡片' },
  { value: 'diet', label: '饮食卡片' },
  { value: 'weight', label: '体重卡片' }
]

export const NAV_ITEMS = [
  { key: 'home', label: '概览', url: '/pages/index/index', icon: '◎' },
  { key: 'training', label: '训练', url: '/pages/training/training', icon: '◧' },
  { key: 'diet', label: '饮食', url: '/pages/diet/diet', icon: '◔' },
  { key: 'weight', label: '体重', url: '/pages/weight/weight', icon: '◒' },
  { key: 'settings', label: '设置', url: '/pages/settings/settings', icon: '◌' }
]
