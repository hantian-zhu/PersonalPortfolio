Page({
  data: {
    loadingTexts: [
      '正在识别你的表层身份……',
      '正在拆解你的隐藏身份……',
      '正在计算反差指数……',
      '正在生成隐藏平行人生线……'
    ],
    currentText: '正在识别你的表层身份……',
    textIndex: 0,
    stepIndex: 0
  },

  onLoad() {
    if (wx.showShareMenu) {
      wx.showShareMenu({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline']
      })
    }

    this.startTextLoop()

    this.openTimer = setTimeout(() => {
      wx.redirectTo({
        url: '/pages/result/result'
      })
    }, 180)
  },

  startTextLoop() {
    this.timer = setInterval(() => {
      const nextIndex = (this.data.textIndex + 1) % this.data.loadingTexts.length

      this.setData({
        textIndex: nextIndex,
        stepIndex: nextIndex,
        currentText: this.data.loadingTexts[nextIndex]
      })
    }, 700)
  },

  onUnload() {
    clearTimeout(this.openTimer)
    if (this.timer) {
      clearInterval(this.timer)
    }
  },

  onShareAppMessage() {
    return {
      title: '藏面图鉴：你的反差感，藏得住吗？',
      path: '/pages/home/home'
    }
  },


  onShareTimeline() {
    return {
      title: '藏面图鉴：你的反差感，藏得住吗？',
      query: '',
      imageUrl: ''
    }
  },

})
