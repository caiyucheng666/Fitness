const { today, offsetDate, getWeekdayLabel } = require('../../utils/date');
const {
  ensureInitialized,
  getWeightRecord,
  saveWeightRecord,
  getWeightRecords,
  getRecentWeightRecords,
  getWeightDelta
} = require('../../utils/storage');

Page({
  data: {
    currentDate: '',
    weekdayLabel: '',
    weightInput: '',
    rangeDays: 7,
    history: [],
    rangeSummary: '最近 7 天暂无足够数据',
    chartEmpty: false
  },

  onShow() {
    this.loadPage(today());
  },

  loadPage(date) {
    ensureInitialized();
    const currentRecord = getWeightRecord(date);
    this.setData({
      currentDate: date,
      weekdayLabel: getWeekdayLabel(date),
      weightInput: currentRecord ? String(currentRecord.weightKg) : '',
      history: getWeightRecords(),
      rangeSummary: this.buildRangeSummary(this.data.rangeDays),
      chartEmpty: getRecentWeightRecords(this.data.rangeDays).length === 0
    });
    this.drawChart();
  },

  buildRangeSummary(rangeDays) {
    const delta = getWeightDelta(rangeDays);
    if (delta === null) {
      return `最近 ${rangeDays} 天暂无足够数据`;
    }
    return `最近 ${rangeDays} 天${delta > 0 ? '上升' : '下降'} ${Math.abs(delta)} kg`;
  },

  handleInput(event) {
    this.setData({
      weightInput: event.detail.value
    });
  },

  saveWeight() {
    const weight = Number(this.data.weightInput);
    if (!weight || weight <= 0) {
      wx.showToast({
        title: '请输入正确体重',
        icon: 'none'
      });
      return;
    }
    saveWeightRecord({
      date: this.data.currentDate,
      weightKg: Number(weight.toFixed(1))
    });
    wx.showToast({
      title: '体重已保存',
      icon: 'none'
    });
    this.loadPage(this.data.currentDate);
  },

  changeRange(event) {
    const rangeDays = Number(event.currentTarget.dataset.range);
    this.setData({
      rangeDays,
      rangeSummary: this.buildRangeSummary(rangeDays),
      chartEmpty: getRecentWeightRecords(rangeDays).length === 0
    });
    this.drawChart();
  },

  goPrevDate() {
    this.loadPage(offsetDate(this.data.currentDate, -1));
  },

  goNextDate() {
    this.loadPage(offsetDate(this.data.currentDate, 1));
  },

  handleDateChange(event) {
    this.loadPage(event.detail.value);
  },

  drawChart() {
    const rangeDays = this.data.rangeDays;
    const records = getRecentWeightRecords(rangeDays);
    const ctx = wx.createCanvasContext('weightChart', this);
    const width = 640;
    const height = 360;
    const padding = { top: 40, right: 30, bottom: 64, left: 56 };

    ctx.setFillStyle('#fffaf2');
    ctx.fillRect(0, 0, width, height);

    if (!records.length) {
      ctx.setFillStyle('#8b8175');
      ctx.setFontSize(24);
      ctx.fillText(`最近 ${rangeDays} 天还没有体重数据`, 160, 180);
      ctx.draw();
      return;
    }

    const weights = records.map((item) => item.weightKg);
    const minWeight = Math.min(...weights);
    const maxWeight = Math.max(...weights);
    const spread = Math.max(maxWeight - minWeight, 1);
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    ctx.setStrokeStyle('rgba(31, 59, 55, 0.15)');
    ctx.setLineWidth(2);
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, height - padding.bottom);
    ctx.lineTo(width - padding.right, height - padding.bottom);
    ctx.stroke();

    ctx.setStrokeStyle('rgba(29, 111, 95, 0.15)');
    for (let i = 1; i <= 3; i += 1) {
      const y = padding.top + (chartHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();
    }

    const stepX = records.length === 1 ? 0 : chartWidth / (records.length - 1);
    const points = records.map((item, index) => {
      const x = records.length === 1 ? padding.left + chartWidth / 2 : padding.left + stepX * index;
      const ratio = (item.weightKg - minWeight) / spread;
      const y = height - padding.bottom - ratio * chartHeight;
      return { x, y, ...item };
    });
    const labelEvery = Math.max(1, Math.ceil(points.length / 6));

    ctx.setStrokeStyle('#1d6f5f');
    ctx.setLineWidth(5);
    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });
    ctx.stroke();

    points.forEach((point) => {
      ctx.setFillStyle('#1d6f5f');
      ctx.beginPath();
      ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.setFillStyle('#655c51');
      ctx.setFontSize(20);
      ctx.fillText(`${point.weightKg}`, point.x - 16, point.y - 14);
      if (index % labelEvery === 0 || index === points.length - 1) {
        ctx.fillText(point.date.slice(5), point.x - 22, height - 22);
      }
    });

    ctx.setFillStyle('#655c51');
    ctx.setFontSize(20);
    ctx.fillText(`${maxWeight}kg`, 8, padding.top + 8);
    ctx.fillText(`${minWeight}kg`, 8, height - padding.bottom + 6);
    ctx.draw();
  }
});
