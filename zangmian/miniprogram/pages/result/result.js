const cloud = require('../../utils/cloud')
const { questions } = require('../../data/questions')
const { buildGuide, normalizeSteps } = require('../../utils/guide')

const practiceKey = 'zangmianPracticeV9'

function practiceState(guide, checked) {
  return {
    practiceDone: checked.length,
    practiceSteps: guide.experiment.steps.map(item => ({
      ...item,
      checked: checked.includes(item.id)
    }))
  }
}

function formatHistoryItem(item) {
  const result = item.result || item
  const created = result.createdAt ? new Date(result.createdAt) : new Date()
  const month = created.getMonth() + 1
  const date = created.getDate()

  return {
    id: item._id || result.cloudRecordId || result.id,
    comboName: result.comboName,
    outerShortName: result.outerShortName || result.outerIdentity,
    innerShortName: result.innerShortName || result.innerIdentity,
    contrastIndex: result.contrastIndex,
    createdText: `${month}/${date}`,
    rarityLabel: result.rarityLabel || '',
    variantName: result.variantName || ''
  }
}

Page({
  data: {
    result: null,
    hasResult: false,
    guide: null,
    practiceDone: 0,
    practiceSteps: [],
    sevenDayExpanded: false,
    activeTab: 'contrast',
    parallelExpanded: false,
    compareExpanded: false,
    posterVisible: false,
    posterMode: 'identity',
    posterTempPath: '',
    posterGenerating: false,
    historyCards: [],
    feedbackValue: '',
    feedbackSubmitted: false,
    deepInterestSubmitted: false
  },

  onShow() {
    if (wx.showShareMenu) {
      wx.showShareMenu({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline']
      })
    }

    const result = wx.getStorageSync('latestIdentityResultV6') || wx.getStorageSync('latestIdentityResultV5')

    if (!result) {
      this.setData({
        hasResult: false
      })
      return
    }

    const guide = buildGuide(result, questions)
    const progress = wx.getStorageSync(practiceKey)
    const checked = progress && progress.id === result.id ? normalizeSteps(progress.checked) : []
    const cards = result.analysisCards || []
    cards.forEach(item => {
      item.expanded = false
    })
    result.analysisCards = cards

    this.setData({
      result,
      guide,
      ...practiceState(guide, checked),
      sevenDayExpanded: false,
      hasResult: true,
      activeTab: 'contrast',
      parallelExpanded: false,
      compareExpanded: false,
      posterVisible: false,
      posterTempPath: '',
      feedbackValue: '',
      feedbackSubmitted: false,
      deepInterestSubmitted: false
    })

    this.loadHistory()

    cloud.logEvent('result_view', 'result', {
      recordId: result.cloudRecordId || '',
      comboName: result.comboName,
      outerIdentity: result.outerShortName,
      innerIdentity: result.innerShortName,
      contrastIndex: result.contrastIndex,
      rarityLabel: result.rarityLabel
    })
  },

  loadHistory() {
    const localHistory = wx.getStorageSync('identityHistoryV6') || []
    this.setData({
      historyCards: localHistory.slice(0, 3).map(item => formatHistoryItem(item))
    })

    cloud.getHistory(res => {
      if (res && res.list && res.list.length) {
        this.setData({
          historyCards: res.list.map(item => formatHistoryItem(item)).slice(0, 3)
        })
      }
    })
  },

  restartTest() {
    cloud.logEvent('restart_click', 'result')
    wx.navigateTo({
      url: '/pages/quiz/quiz'
    })
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    if (!tab) return

    this.setData({
      activeTab: tab
    })

    cloud.logEvent('result_tab_click', 'result', {
      tab
    })
  },

  togglePractice(event) {
    const id = event.currentTarget.dataset.id
    const step = this.data.practiceSteps.find(item => item.id === id)
    if (!step || !this.data.result || !this.data.guide) return

    const checked = this.data.practiceSteps
      .filter(item => item.id === id ? !step.checked : item.checked)
      .map(item => item.id)
    wx.setStorageSync(practiceKey, { id: this.data.result.id, checked })
    this.setData(practiceState(this.data.guide, checked))
  },

  toggleSevenDay() {
    this.setData({ sevenDayExpanded: !this.data.sevenDayExpanded })
  },

  toggleParallel() {
    this.setData({
      parallelExpanded: !this.data.parallelExpanded
    })
  },

  toggleCompare() {
    this.setData({
      compareExpanded: !this.data.compareExpanded
    })
  },

  toggleCard(e) {
    const index = e.currentTarget.dataset.index
    const result = this.data.result
    const cards = result.analysisCards || []

    if (!cards[index]) return

    cards[index].expanded = !cards[index].expanded
    result.analysisCards = cards

    this.setData({
      result
    })
  },

  choosePosterMode(e) {
    const mode = e.currentTarget.dataset.mode || 'identity'
    this.setData({
      posterMode: mode,
      posterVisible: false,
      posterTempPath: ''
    })

    cloud.logEvent('poster_mode_select', 'result', {
      mode
    })
  },

  generatePoster() {
    if (!this.data.result || this.data.posterGenerating) return

    this.setData({
      activeTab: 'poster',
      posterVisible: true,
      posterGenerating: true
    })

    cloud.logEvent('poster_generate_click', 'result', {
      mode: this.data.posterMode,
      comboName: this.data.result.comboName
    })

    wx.showLoading({
      title: '正在生成海报'
    })

    setTimeout(() => {
      this.drawPoster()
    }, 200)
  },

  submitFeedback(e) {
    const value = e.currentTarget.dataset.value
    const result = this.data.result
    if (!value || !result) return

    this.setData({
      feedbackValue: value,
      feedbackSubmitted: true
    })

    cloud.submitFeedback({
      type: 'accuracy',
      value,
      recordId: result.cloudRecordId || '',
      resultSummary: {
        comboName: result.comboName,
        outerIdentity: result.outerShortName,
        innerIdentity: result.innerShortName,
        contrastIndex: result.contrastIndex
      }
    })

    wx.showToast({
      title: '已记录反馈',
      icon: 'success'
    })
  },

  submitDeepInterest() {
    const result = this.data.result
    if (!result) return

    this.setData({
      deepInterestSubmitted: true
    })

    cloud.submitFeedback({
      type: 'deep_interest',
      value: 'want_deep_report',
      recordId: result.cloudRecordId || '',
      resultSummary: {
        comboName: result.comboName,
        outerIdentity: result.outerShortName,
        innerIdentity: result.innerShortName,
        contrastIndex: result.contrastIndex
      }
    })

    cloud.logEvent('deep_interest_click', 'result', {
      comboName: result.comboName
    })

    wx.showToast({
      title: '已记录兴趣',
      icon: 'success'
    })
  },

  drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.lineTo(x + w - r, y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + r)
    ctx.lineTo(x + w, y + h - r)
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    ctx.lineTo(x + r, y + h)
    ctx.quadraticCurveTo(x, y + h, x, y + h - r)
    ctx.lineTo(x, y + r)
    ctx.quadraticCurveTo(x, y, x + r, y)
    ctx.closePath()
  },

  drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const chars = String(text || '').split('')
    let line = ''
    let lines = []

    for (let i = 0; i < chars.length; i += 1) {
      const testLine = line + chars[i]
      const metrics = ctx.measureText(testLine)

      if (metrics.width > maxWidth && line) {
        lines.push(line)
        line = chars[i]
      } else {
        line = testLine
      }
    }

    if (line) lines.push(line)

    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines)
      const lastIndex = lines.length - 1
      if (lines[lastIndex].length > 2) {
        lines[lastIndex] = lines[lastIndex].slice(0, -2) + '…'
      }
    }

    lines.forEach((item, index) => {
      ctx.fillText(item, x, y + index * lineHeight)
    })

    return y + lines.length * lineHeight
  },

  drawPosterBase(ctx) {
    ctx.setFillStyle('#F7EFE4')
    ctx.fillRect(0, 0, 300, 560)

    ctx.setFillStyle('#4B352B')
    this.drawRoundRect(ctx, 18, 18, 264, 524, 22)
    ctx.fill()

    ctx.setFillStyle('#FFF8EC')
    this.drawRoundRect(ctx, 30, 32, 240, 496, 18)
    ctx.fill()
  },

  drawIdentityPoster(ctx, result) {
    this.drawPosterBase(ctx)

    ctx.setFillStyle('#8A6B4F')
    ctx.setFontSize(12)
    ctx.fillText('我的反差身份卡', 48, 62)

    ctx.setFillStyle('#2F241D')
    ctx.setFontSize(16)
    ctx.fillText('表层身份', 48, 102)
    ctx.setFontSize(25)
    this.drawWrappedText(ctx, result.outerShortName, 48, 128, 204, 30, 1)

    ctx.setFillStyle('#B56B3F')
    ctx.setFontSize(16)
    ctx.fillText('隐藏身份', 48, 176)
    ctx.setFontSize(25)
    this.drawWrappedText(ctx, result.innerShortName, 48, 202, 204, 30, 1)

    ctx.setFillStyle('#4B352B')
    this.drawRoundRect(ctx, 48, 246, 204, 54, 14)
    ctx.fill()

    ctx.setFillStyle('#FFF8EC')
    ctx.setFontSize(17)
    ctx.fillText(`反差分 ${result.contrastIndex}/100`, 68, 280)

    ctx.setFillStyle('#2F241D')
    ctx.setFontSize(17)
    this.drawWrappedText(ctx, result.comboName, 48, 330, 204, 23, 2)

    ctx.setFillStyle('#6F5645')
    ctx.setFontSize(12)
    this.drawWrappedText(ctx, result.tagline, 48, 388, 204, 18, 3)

    ctx.setFillStyle('#B56B3F')
    ctx.setFontSize(12)
    ctx.fillText('基于本次情境作答', 48, 460)

    ctx.setFillStyle('#2F241D')
    ctx.setFontSize(16)
    this.drawWrappedText(ctx, result.parallelLife.title, 48, 486, 204, 20, 1)

    ctx.setFillStyle('#9A7659')
    ctx.setFontSize(10)
    ctx.fillText('扫码测测你的反差感藏得住吗', 48, 522)
  },

  drawChallengePoster(ctx, result) {
    this.drawPosterBase(ctx)

    ctx.setFillStyle('#8A6B4F')
    ctx.setFontSize(12)
    ctx.fillText('朋友挑战卡', 48, 62)

    ctx.setFillStyle('#2F241D')
    ctx.setFontSize(24)
    this.drawWrappedText(ctx, '你猜我的隐藏身份是什么？', 48, 110, 204, 30, 2)

    ctx.setFillStyle('#F4D9AD')
    this.drawRoundRect(ctx, 48, 196, 204, 66, 16)
    ctx.fill()

    ctx.setFillStyle('#4B352B')
    ctx.setFontSize(13)
    ctx.fillText('我看起来像', 68, 220)
    ctx.setFontSize(21)
    this.drawWrappedText(ctx, result.outerShortName, 68, 246, 164, 24, 1)

    ctx.setFillStyle('#4B352B')
    this.drawRoundRect(ctx, 48, 300, 204, 88, 16)
    ctx.fill()

    ctx.setFillStyle('#FFF8EC')
    ctx.setFontSize(14)
    ctx.fillText('但我的隐藏身份', 68, 326)
    ctx.setFontSize(24)
    ctx.fillText('你猜得到吗？', 68, 356)

    ctx.setFillStyle('#2F241D')
    ctx.setFontSize(15)
    this.drawWrappedText(ctx, result.friendMisread && result.friendMisread.shareHint ? result.friendMisread.shareHint : '发给朋友看看准不准。', 48, 424, 204, 22, 2)

    ctx.setFillStyle('#B56B3F')
    ctx.setFontSize(12)
    ctx.fillText(`我的反差分 ${result.contrastIndex}/100`, 48, 494)

    ctx.setFillStyle('#9A7659')
    ctx.setFontSize(10)
    ctx.fillText('扫码测测你的反差身份卡', 48, 522)
  },

  drawPoster() {
    const result = this.data.result
    const ctx = wx.createCanvasContext('sharePoster', this)

    if (this.data.posterMode === 'challenge') {
      this.drawChallengePoster(ctx, result)
    } else {
      this.drawIdentityPoster(ctx, result)
    }

    ctx.draw(false, () => {
      wx.canvasToTempFilePath({
        canvasId: 'sharePoster',
        success: res => {
          this.setData({
            posterTempPath: res.tempFilePath,
            posterGenerating: false
          })

          wx.hideLoading()
          wx.showToast({
            title: '海报已生成',
            icon: 'success'
          })

          if (wx.vibrateShort) {
            wx.vibrateShort({
              type: 'light'
            })
          }

          wx.pageScrollTo({
            selector: '#poster-section',
            duration: 400
          })
        },
        fail: () => {
          this.setData({
            posterGenerating: false
          })

          wx.hideLoading()
          wx.showToast({
            title: '海报生成失败',
            icon: 'none'
          })
        }
      }, this)
    })
  },

  savePoster() {
    if (!this.data.posterTempPath) {
      wx.showToast({
        title: '请先生成海报',
        icon: 'none'
      })
      return
    }

    cloud.logEvent('poster_save_click', 'result', {
      mode: this.data.posterMode
    })

    wx.saveImageToPhotosAlbum({
      filePath: this.data.posterTempPath,
      success: () => {
        wx.showToast({
          title: '已保存到相册',
          icon: 'success'
        })
      },
      fail: () => {
        wx.showToast({
          title: '保存失败，请检查相册权限',
          icon: 'none'
        })
      }
    })
  },

  onShareAppMessage() {
    const result = this.data.result

    cloud.logEvent('share_click', 'result', {
      scene: 'result_share',
      comboName: result ? result.comboName : '',
      outerIdentity: result ? result.outerShortName : '',
      innerIdentity: result ? result.innerShortName : ''
    })

    return {
      title: result ? `我生成了「${result.comboName}」，来测测你的藏面图鉴` : '藏面图鉴：你的反差感，藏得住吗？',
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
