export const trainingTemplates = [
  {
    dayType: 'push',
    title: 'PUSH / 上肢推力',
    subtitle: '胸部、肩部、三头肌高质量推动作',
    weeklyRotationNote: '推进日优先高质量复合动作，控制总量，保留爆发力。',
    cardioGuide: '训练后补 12 分钟坡走或风阻单车，保持低到中等强度恢复。',
    attentionNotes: ['离心控制 2-3 秒', '组间休息 60-90 秒', '最后一组接近力竭即可'],
    warmups: ['弹力带开肩', '胸椎伸展', '肩袖激活'],
    exercises: [
      { id: 'push-1', name: '史密斯卧推', setsText: '4 x 8-10', target: '胸大肌', intensity: 'Strength', estimatedCalories: 80, note: '核心收紧，肩胛稳定。' },
      { id: 'push-2', name: '上斜哑铃推举', setsText: '4 x 10', target: '上胸', intensity: 'Power', estimatedCalories: 76, note: '顶峰收缩 1 秒。' },
      { id: 'push-3', name: '绳索夹胸', setsText: '3 x 12-15', target: '胸部线条', intensity: 'Control', estimatedCalories: 58, note: '全程保持张力。' },
      { id: 'push-4', name: '哑铃肩推', setsText: '4 x 10', target: '三角肌前束', intensity: 'Power', estimatedCalories: 74, note: '避免耸肩代偿。' },
      { id: 'push-5', name: '绳索下压', setsText: '3 x 15', target: '三头肌', intensity: 'Finisher', estimatedCalories: 46, note: '手肘固定，节奏干净。' }
    ]
  },
  {
    dayType: 'pull',
    title: 'PULL / 上肢拉力',
    subtitle: '背阔肌、后束、二头肌结构强化',
    weeklyRotationNote: '拉力日优先完成垂直拉和水平拉，再做后束与手臂收尾。',
    cardioGuide: '训练后补 10 分钟划船机，维持顺畅呼吸，避免额外疲劳堆积。',
    attentionNotes: ['保持肩胛下沉', '动作先发力于背部', '避免借力摆动'],
    warmups: ['背阔下压激活', '肩胛后缩练习', '胸椎旋转'],
    exercises: [
      { id: 'pull-1', name: '高位下拉', setsText: '4 x 10', target: '背阔肌', intensity: 'Width', estimatedCalories: 72, note: '顶端完全伸展，下拉贴近锁骨。' },
      { id: 'pull-2', name: '坐姿划船', setsText: '4 x 10-12', target: '中背', intensity: 'Density', estimatedCalories: 78, note: '肩胛后缩后再拉动。' },
      { id: 'pull-3', name: '单臂哑铃划船', setsText: '3 x 12', target: '背部稳定', intensity: 'Control', estimatedCalories: 62, note: '骨盆保持稳定。' },
      { id: 'pull-4', name: '面拉', setsText: '3 x 15', target: '后束', intensity: 'Posture', estimatedCalories: 44, note: '拉向眉心高度。' },
      { id: 'pull-5', name: '杠铃弯举', setsText: '3 x 12', target: '二头肌', intensity: 'Finisher', estimatedCalories: 42, note: '肘部不要前移。' }
    ]
  },
  {
    dayType: 'legs',
    title: 'LEGS / 下肢驱动',
    subtitle: '腿部力量、臀部输出和核心稳定',
    weeklyRotationNote: '腿日优先完成大复合动作，再补充单侧和稳定性训练。',
    cardioGuide: '训练后做 8 分钟轻度拉伸和步行恢复，避免额外高冲击。',
    attentionNotes: ['保持躯干稳定', '注意膝髋协同', '关注动作深度和控制'],
    warmups: ['臀桥激活', '髋屈肌拉伸', '踝关节活动'],
    exercises: [
      { id: 'legs-1', name: '深蹲', setsText: '4 x 8', target: '股四头 / 臀', intensity: 'Strength', estimatedCalories: 96, note: '下蹲保持膝盖与脚尖方向一致。' },
      { id: 'legs-2', name: '罗马尼亚硬拉', setsText: '4 x 10', target: '腘绳肌', intensity: 'Hinge', estimatedCalories: 88, note: '髋主导发力，背部中立。' },
      { id: 'legs-3', name: '保加利亚分腿蹲', setsText: '3 x 10 / 侧', target: '臀腿平衡', intensity: 'Single Leg', estimatedCalories: 74, note: '膝盖轨迹稳定。' },
      { id: 'legs-4', name: '腿举', setsText: '3 x 12', target: '下肢容量', intensity: 'Pump', estimatedCalories: 70, note: '不要锁死膝关节。' },
      { id: 'legs-5', name: '平板支撑', setsText: '3 x 45s', target: '核心', intensity: 'Core', estimatedCalories: 34, note: '肋骨内收，骨盆中立。' }
    ]
  }
]

export const dietTemplates = [
  { mealType: 'breakfast', title: '早餐', guideText: '高蛋白 + 低波动碳水，启动日间代谢。', proteinTarget: '30g 蛋白', calorieRange: '420-520 kcal' },
  { mealType: 'lunch', title: '午餐', guideText: '优先完整蛋白和足量蔬菜，控制油脂密度。', proteinTarget: '40g 蛋白', calorieRange: '520-680 kcal' },
  { mealType: 'dinner', title: '晚餐', guideText: '干净收口，避免夜间暴食和高盐负担。', proteinTarget: '35g 蛋白', calorieRange: '420-560 kcal' },
  { mealType: 'snack', title: '加餐', guideText: '围绕训练前后补能，避免无意识零食摄入。', proteinTarget: '20g 蛋白', calorieRange: '150-240 kcal' }
]

export const motivationQuotes = [
  {
    author: 'Arnold Schwarzenegger',
    quote: '别只想着完成计划，再多做一次真正让身体记住成长。'
  },
  {
    author: 'Ronnie Coleman',
    quote: '重量会过去，真正留下来的是你敢不敢继续推到最后。'
  },
  {
    author: 'Dwayne Johnson',
    quote: '纪律不是情绪来了才开始，而是今天照样把该做的做完。'
  },
  {
    author: 'Chris Bumstead',
    quote: '体型来自那些看起来普通、但你坚持完成的每一天。'
  },
  {
    author: 'David Goggins',
    quote: '当大脑说够了的时候，你往往只用了自己的一部分能力。'
  }
]

export const defaultSettings = {
  homePrimaryCard: 'training',
  calorieGoal: 680,
  weeklyGoal: 4
}
