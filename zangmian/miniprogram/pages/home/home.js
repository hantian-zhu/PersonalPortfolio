const cloud = require('../../utils/cloud')

Page({
  data: {
    hasHistory: false
  },

  onShow() {
    if (wx.showShareMenu) {
      wx.showShareMenu({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline']
      })
    }

    const latestResult = wx.getStorageSync('latestIdentityResultV6') || wx.getStorageSync('latestIdentityResultV5')
    this.setData({
      hasHistory: !!latestResult
    })

    cloud.logEvent('home_view', 'home')
  },

  startTest() {
    cloud.logEvent('start_test_click', 'home')

    wx.navigateTo({
      url: '/pages/quiz/quiz'
    })
  },

  viewHistory() {
    cloud.logEvent('history_entry_click', 'home')

    wx.navigateTo({
      url: '/pages/result/result'
    })
  },

  onShareAppMessage() {
    cloud.logEvent('share_click', 'home', {
      scene: 'home_share'
    })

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
