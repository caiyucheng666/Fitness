const { HOME_PRIMARY_OPTIONS } = require('../../utils/constants');
const {
  ensureInitialized,
  getSettings,
  saveSettings,
  reinitializeBuiltInPlans,
  resetAllLocalData
} = require('../../utils/storage');

Page({
  data: {
    homePrimaryOptions: HOME_PRIMARY_OPTIONS,
    homePrimaryCard: 'training'
  },

  onShow() {
    ensureInitialized();
    const settings = getSettings();
    this.setData({
      homePrimaryCard: settings.homePrimaryCard || 'training'
    });
  },

  changeHomePrimary(event) {
    const homePrimaryCard = event.detail.value;
    this.setData({ homePrimaryCard });
    saveSettings({ homePrimaryCard });
    wx.showToast({
      title: '首页显示已更新',
      icon: 'none'
    });
  },

  reinitializePlans() {
    wx.showModal({
      title: '重新初始化计划',
      content: '这会恢复内置训练模板和饮食模板，但不会删除历史记录。是否继续？',
      success: (res) => {
        if (!res.confirm) {
          return;
        }
        reinitializeBuiltInPlans();
        wx.showToast({
          title: '内置计划已恢复',
          icon: 'none'
        });
      }
    });
  },

  resetAllData() {
    wx.showModal({
      title: '重置本地数据',
      content: '这会清空训练、饮食、体重记录并重新初始化模板，是否继续？',
      confirmColor: '#b1472f',
      success: (res) => {
        if (!res.confirm) {
          return;
        }
        resetAllLocalData();
        this.onShow();
        wx.showToast({
          title: '本地数据已重置',
          icon: 'none'
        });
      }
    });
  }
});
