# 微信小程序 MVP：三分化训练 + 饮食打卡 + 体重记录

## 打开方式
- 用微信开发者工具打开当前目录：`C:\Users\Administrator\Documents\Codex\2026-04-23-files-mentioned-by-the-user-md`
- 小程序根目录是 `miniprogram`
- `appid` 当前是 `touristappid`，如果你要真机预览或发布，需要在 [project.config.json](/C:/Users/Administrator/Documents/Codex/2026-04-23-files-mentioned-by-the-user-md/project.config.json:1) 里替换成自己的小程序 `appid`

## 已实现内容
- 首页：今日训练摘要、饮食完成数、晨重状态、最近 7 天体重摘要、快捷入口、设置入口
- 训练页：推 / 拉 / 腿计划内置，动作勾选、训练备注、完成整次训练、最近训练记录
- 饮食页：早餐 / 午餐 / 晚餐 / 加餐打卡，按日切换，备注记录，最近饮食完成率
- 体重页：每日晨重录入、历史列表、7 天 / 30 天自定义折线图
- 设置页：切换首页优先显示卡片、重新初始化内置计划、重置全部本地数据

## 本地存储
- 训练模板：`fitness_training_templates_v1`
- 训练记录：`fitness_workout_records_v1`
- 饮食模板：`fitness_diet_templates_v1`
- 饮食记录：`fitness_diet_records_v1`
- 体重记录：`fitness_weight_records_v1`
- 设置：`fitness_settings_v1`
