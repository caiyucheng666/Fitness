const trainingTemplates = [
  {
    dayType: 'push',
    title: '推日｜胸 / 三头 / 肩',
    warmups: [
      '胸椎激活 1-2 分钟',
      '泡沫轴胸椎激活 1-2 分钟',
      '弹力带肩袖激活 1-2 分钟',
      '弹力带肘关节预热 1-2 分钟',
      '前锯肌激活 1-2 分钟',
      '身体整合激活 1-2 分钟'
    ],
    exercises: [
      {
        id: 'push-machine-fly',
        name: '器械夹胸',
        setsText: '12-15 × 3',
        weightText: '42kg',
        mode: 'normal',
        note: '常规训练'
      },
      {
        id: 'push-smith-bench',
        name: '史密斯杠铃卧推',
        setsText: '10 × 4',
        weightText: '12.5-15kg',
        mode: 'normal',
        note: '常规训练'
      },
      {
        id: 'push-incline-dumbbell',
        name: '哑铃上斜',
        setsText: '12 × 4',
        weightText: '10kg',
        mode: 'normal',
        note: '常规训练'
      },
      {
        id: 'push-cable-low-chest',
        name: '龙门架夹下胸',
        setsText: '10 × 4',
        weightText: '10-15kg',
        mode: 'superset',
        note: '与俯卧撑组成超级组，动作间不休息。',
        pairWithExerciseId: 'push-pushup'
      },
      {
        id: 'push-pushup',
        name: '俯卧撑',
        setsText: '力竭 × 4',
        weightText: '自重',
        mode: 'superset',
        note: '紧接龙门架夹下胸完成，再休息 60 秒。',
        pairWithExerciseId: 'push-cable-low-chest'
      },
      {
        id: 'push-triceps-pressdown',
        name: '龙门下压',
        setsText: '12 × 4',
        weightText: '27kg',
        mode: 'dropset',
        note: '最后 1 组递减：27kg → 22kg → 18kg。'
      },
      {
        id: 'push-upper-abs',
        name: '高位下拉变形（上腹）',
        setsText: '20 × 2',
        weightText: '-',
        mode: 'normal',
        note: '腹肌补充训练'
      }
    ],
    cardioGuide: '训练日一般不单独做有氧。周末训练后可爬坡 20 分钟，速度 4.2、坡度 12。',
    weeklyRotationNote: '第 1 周推+拉做超级组，腿做递减；第 2 周推+腿做超级组，拉做递减；第 3 周拉+腿做超级组，推做递减；第 4 周恢复常规训练。',
    attentionNotes: [
      '每个训练日最多安排 1 个超级组。',
      '每个训练日最多安排 1 个递减组，并且只放在最后 1 组。',
      '空腹训练后及时补蛋白质和碳水。',
      '保证 7-8 小时睡眠。'
    ]
  },
  {
    dayType: 'pull',
    title: '拉日｜背 / 二头',
    warmups: [
      '手腕热身 1-2 分钟',
      '肩胛激活 1-2 分钟',
      '胸椎活动度激活 1-2 分钟',
      '脊椎活动度激活 1-2 分钟',
      '髋铰链活动 1-2 分钟',
      '泡沫轴梳理 1-2 分钟'
    ],
    exercises: [
      {
        id: 'pull-assisted-pullup',
        name: '辅助引体向上',
        setsText: '4 × 10',
        weightText: '-',
        mode: 'normal',
        note: '常规训练'
      },
      {
        id: 'pull-cable-row',
        name: '龙门架平拉',
        setsText: '12 × 4',
        weightText: '50kg',
        mode: 'superset',
        note: '与哑铃靠墙划船组成超级组，动作间不休息。',
        pairWithExerciseId: 'pull-dumbbell-row'
      },
      {
        id: 'pull-dumbbell-row',
        name: '哑铃靠墙划船',
        setsText: '15 × 4',
        weightText: '12.5kg',
        mode: 'superset',
        note: '紧接龙门架平拉完成，再休息 60 秒。',
        pairWithExerciseId: 'pull-cable-row'
      },
      {
        id: 'pull-lat-pulldown',
        name: '高位下拉',
        setsText: '12 × 4',
        weightText: '88 磅',
        mode: 'normal',
        note: '常规训练'
      },
      {
        id: 'pull-romanian-deadlift',
        name: '罗马尼亚硬拉',
        setsText: '4 × 12',
        weightText: '40kg',
        mode: 'normal',
        note: '记得使用护腰带。'
      },
      {
        id: 'pull-barbell-curl',
        name: '杠铃弯举',
        setsText: '12 × 4',
        weightText: '7.5kg',
        mode: 'dropset',
        note: '最后 1 组递减：7.5kg → 6kg → 5kg。'
      }
    ],
    cardioGuide: '休息日可以安排爬楼、爬坡、跑步或跳绳 30-40 分钟，中等强度轮换进行。',
    weeklyRotationNote: '拉日与推日、腿日按 4 周循环轮换超级组与递减组安排，避免每周固定刺激。',
    attentionNotes: [
      '超级组只保留 1 组配对方案，避免训练量失控。',
      '硬拉和深蹲类动作递减时优先保证动作质量。',
      '蛋白质目标建议保持 130g+。'
    ]
  },
  {
    dayType: 'legs',
    title: '腿日｜腿 / 肩',
    warmups: [
      '足背屈激活 1-2 分钟',
      '髋关节活动度激活 1-2 分钟',
      '筋膜梳理 1-2 分钟'
    ],
    exercises: [
      {
        id: 'legs-single-leg-deadlift',
        name: '单腿硬拉',
        setsText: '4 × 12',
        weightText: '10kg 壶铃',
        mode: 'normal',
        note: '常规训练'
      },
      {
        id: 'legs-hack-squat',
        name: '哈克机深蹲',
        setsText: '4 × 10',
        weightText: '60kg',
        mode: 'dropset',
        note: '最后 1 组递减：60kg → 50kg → 40kg。'
      },
      {
        id: 'legs-bulgarian-squat',
        name: '保加利亚深蹲',
        setsText: '4 × 10',
        weightText: '12.5kg',
        mode: 'normal',
        note: '常规训练'
      },
      {
        id: 'legs-goblet-squat',
        name: '高脚杯深蹲',
        setsText: '3 × 12',
        weightText: '22.5kg',
        mode: 'normal',
        note: '常规训练'
      },
      {
        id: 'legs-dumbbell-press',
        name: '哑铃推举',
        setsText: '12 × 4',
        weightText: '10kg',
        mode: 'superset',
        note: '与前平举组成超级组，动作间不休息。',
        pairWithExerciseId: 'legs-front-raise'
      },
      {
        id: 'legs-front-raise',
        name: '前平举',
        setsText: '12 × 4',
        weightText: '7.5kg',
        mode: 'superset',
        note: '紧接哑铃推举完成，再休息 60 秒。',
        pairWithExerciseId: 'legs-dumbbell-press'
      },
      {
        id: 'legs-lateral-raise',
        name: '前中侧平举',
        setsText: '4 × 12',
        weightText: '7.5kg',
        mode: 'normal',
        note: '常规训练，酸感明显时优先保证动作控制。'
      }
    ],
    cardioGuide: '周末训练后可做 HIIT 15 分钟替代常规爬坡。休息日安排爬楼 / 跑步 / 跳绳轮换。',
    weeklyRotationNote: '腿日是递减组重点日，若疲劳累积明显，第 4 周全部回到常规训练。',
    attentionNotes: [
      '深蹲和硬拉类动作注意核心收紧。',
      '递减组只做最后 1 组，不要四组都递减。',
      '训练后及时补充碳水和蛋白质。'
    ]
  }
];

const dietTemplates = [
  {
    mealType: 'breakfast',
    title: '早餐',
    guideText: '优先保证高蛋白和稳定碳水，避免高糖空热量，给上午训练和工作提供稳定能量。'
  },
  {
    mealType: 'lunch',
    title: '午餐',
    guideText: '以优质蛋白 + 主食 + 蔬菜为核心，控制油炸和重口味外卖，尽量吃到七八分饱。'
  },
  {
    mealType: 'dinner',
    title: '晚餐',
    guideText: '延续高蛋白思路，适当控制总热量和油脂，夜间避免暴食。'
  },
  {
    mealType: 'snack',
    title: '加餐',
    guideText: '围绕训练前后补充蛋白、酸奶、水果或简单碳水，不把加餐吃成第二顿正餐。'
  }
];

const defaultSettings = {
  homePrimaryCard: 'training'
};

module.exports = {
  trainingTemplates,
  dietTemplates,
  defaultSettings
};
