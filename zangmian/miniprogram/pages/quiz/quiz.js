const { questions } = require('../../data/questions')
const { calculateResult } = require('../../utils/scoring')
const cloud = require('../../utils/cloud')

function saveLocalHistory(result) {
  const history = wx.getStorageSync('identityHistoryV6') || []
  const nextHistory = [result].concat(history.filter(item => item.id !== result.id)).slice(0, 3)
  wx.setStorageSync('identityHistoryV6', nextHistory)
}

Page({
  data: {
    questions,
    currentIndex: 0,
    currentQuestion: questions[0],
    answers: [],
    selectedValue: '',
    progressText: `1 / ${questions.length}`,
    progressPercent: Math.round((1 / questions.length) * 100),
    isAdvancing: false
  },

  onLoad() {
    if (wx.showShareMenu) {
      wx.showShareMenu({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline']
      })
    }

    this.startedAt = Date.now()
    cloud.logEvent('quiz_view', 'quiz', {
      totalQuestions: questions.length
    })

    wx.setNavigationBarTitle({
      title: '第 1 幕'
    })
  },

  selectOption(e) {
    if (this.data.isAdvancing) return

    const value = e.currentTarget.dataset.value
    const answers = this.data.answers
    answers[this.data.currentIndex] = value

    if (this.autoTimer) {
      clearTimeout(this.autoTimer)
    }

    cloud.logEvent('question_answered', 'quiz', {
      questionIndex: this.data.currentIndex + 1,
      questionId: this.data.currentQuestion.id,
      optionValue: value
    })

    this.setData({
      answers,
      selectedValue: value,
      isAdvancing: true
    })

    this.autoTimer = setTimeout(() => {
      this.setData({
        isAdvancing: false
      })
      this.nextQuestion()
    }, 360)
  },

  nextQuestion() {
    if (!this.data.selectedValue) {
      wx.showToast({
        title: '先选一个最像的反应',
        icon: 'none'
      })
      return
    }

    const nextIndex = this.data.currentIndex + 1

    if (nextIndex >= questions.length) {
      this.submitQuiz()
      return
    }

    const nextSelectedValue = this.data.answers[nextIndex] || ''

    this.setData({
      currentIndex: nextIndex,
      currentQuestion: questions[nextIndex],
      selectedValue: nextSelectedValue,
      progressText: `${nextIndex + 1} / ${questions.length}`,
      progressPercent: Math.round(((nextIndex + 1) / questions.length) * 100)
    })

    wx.setNavigationBarTitle({
      title: `第 ${nextIndex + 1} 幕`
    })
  },

  prevQuestion() {
    if (this.autoTimer) {
      clearTimeout(this.autoTimer)
    }

    if (this.data.currentIndex === 0) {
      this.setData({
        isAdvancing: false
      })
      return
    }

    const prevIndex = this.data.currentIndex - 1
    const prevSelectedValue = this.data.answers[prevIndex] || ''

    this.setData({
      currentIndex: prevIndex,
      currentQuestion: questions[prevIndex],
      selectedValue: prevSelectedValue,
      isAdvancing: false,
      progressText: `${prevIndex + 1} / ${questions.length}`,
      progressPercent: Math.round(((prevIndex + 1) / questions.length) * 100)
    })

    cloud.logEvent('previous_question_click', 'quiz', {
      questionIndex: prevIndex + 1
    })

    wx.setNavigationBarTitle({
      title: `第 ${prevIndex + 1} 幕`
    })
  },

  submitQuiz() {
    if (!questions.every((question, index) => question.options.some(item => item.value === this.data.answers[index]))) return
    const durationMs = Date.now() - (this.startedAt || Date.now())
    const result = calculateResult(questions, this.data.answers)

    wx.setStorageSync('latestIdentityResultV6', result)
    saveLocalHistory(result)

    cloud.logEvent('quiz_completed', 'quiz', {
      durationMs,
      totalQuestions: questions.length,
      comboName: result.comboName,
      outerIdentity: result.outerShortName,
      innerIdentity: result.innerShortName,
      contrastIndex: result.contrastIndex
    })

    cloud.submitTest(result, this.data.answers, {
      durationMs,
      totalQuestions: questions.length
    }, cloudResult => {
      if (cloudResult && cloudResult.recordId) {
        const latest = wx.getStorageSync('latestIdentityResultV6') || result
        latest.cloudRecordId = cloudResult.recordId
        wx.setStorageSync('latestIdentityResultV6', latest)
      }
    })

    wx.navigateTo({
      url: '/pages/loading/loading'
    })
  },

  onUnload() {
    if (this.autoTimer) {
      clearTimeout(this.autoTimer)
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
