import { decideReservation } from './reservation.js'

const find = (selector) => document.querySelector(selector)
const copyElements = [...document.querySelectorAll('[data-copy]')]
const chineseCopy = Object.fromEntries(copyElements.map((element) => [element.dataset.copy, element.textContent]))
const englishCopy = {
  back: '← Back to portfolio', place: 'Shangtang, Yongjia · Wenzhou', title: 'Rose of Time',
  subtitle: 'A clear booking answer for group gatherings',
  why: 'Why this project',
  context: 'The café already takes orders via WeChat QR codes and has rooms for gatherings. Holidays can get busy. This prototype gives guests a way to request a room early, staff a way to handle it, and guests a place to check the outcome.',
  demo: 'Try a reservation', guide: 'Submit a request as a guest, then confirm it as staff. To test a clash, submit two requests for the same slot before confirming.',
  reset: 'Reset demo', guest: 'Guest view', sampleDay: 'Demo date · 19 December',
  room: 'Space', time: 'Start time', submit: 'Request a booking', history: 'My reservations',
  staff: 'Staff view', inbox: 'Reservation desk', rule: 'One confirmation per slot',
  ruleText: 'Multiple requests can be pending. Only one can be confirmed for the same room, day and start time. Guests can read the reason for a rejection on their original request.',
  scope: 'This case takes the booking flow from the R0.2 mini-program. Both panels share browser demo data. The rooms, dates and times are examples.',
}
const messages = {
  zh: {
    emptyGuest: '提交后，预约号和当前状态会出现在这里。', emptyStaff: '等待顾客提交预约。',
    PENDING_CONFIRMATION: '待确认', CONFIRMED: '已确认', REJECTED: '已拒绝',
    confirm: '确认', reject: '拒绝', submitted: '已提交，等待店员确认。',
    confirmed: '已确认，顾客端已同步。', rejected: '已拒绝，顾客端已同步原因。',
    conflict: '该包间时段已确认给另一笔预约。可拒绝此申请，顾客会看到原因。',
    slotTaken: '该包间时段已确认给另一位客人。', unavailable: '门店无法接待该时段的申请。',
    resetDone: '演示已重置。', alreadyProcessed: '该申请已处理。',
  },
  en: {
    emptyGuest: 'Your reservation ID and status appear here after you submit.', emptyStaff: 'Waiting for a guest request.',
    PENDING_CONFIRMATION: 'Pending', CONFIRMED: 'Confirmed', REJECTED: 'Declined',
    confirm: 'Confirm', reject: 'Decline', submitted: 'Request sent. Waiting for staff approval.',
    confirmed: 'Confirmed. The guest view has updated.', rejected: 'Declined. The guest can see the reason.',
    conflict: 'This room and time are already confirmed for another request. Decline to show the guest the reason.',
    slotTaken: 'This room and time were confirmed for another guest.', unavailable: 'The café cannot accommodate this request at that time.',
    resetDone: 'Demo reset.', alreadyProcessed: 'This request has already been handled.',
  },
}
const spaces = {
  'room-8': { zh: '八人包间', en: 'Room for eight' },
  'room-10': { zh: '十人包间', en: 'Room for ten' },
}
const startTimes = ['14:00', '16:00', '18:00']
const demoDate = '2030-12-19'
const form = find('#request')
const roomSelect = find('#room')
const timeSelect = find('#time')
const languageButton = find('#language')
const announcement = find('#announcement')
const url = new URL(location.href)
let language = url.searchParams.get('lang') === 'en' ? 'en' : 'zh'
let reservations = []
let lastMessage = ''

function element(tag, content, className) {
  const result = document.createElement(tag)
  result.textContent = content
  if (className) result.className = className
  return result
}

function buildRecord(record, isStaff) {
  const labels = messages[language]
  const article = element('article', '', 'record')
  article.dataset.reservation = record.id
  const heading = element('div', '', 'record-head')
  heading.append(element('strong', record.id), element('span', labels[record.status], 'badge ' + record.status))
  article.append(heading, element('p', spaces[record.spaceId][language] + ' · ' + record.startAt, 'details'))
  if (record.reason) article.append(element('p', labels[record.reason], 'details'))
  if (isStaff && record.status === 'PENDING_CONFIRMATION') {
    const actions = element('div', '', 'record-actions')
    for (const [status, label, buttonClass] of [['CONFIRMED', 'confirm', 'primary'], ['REJECTED', 'reject', 'quiet']]) {
      const button = element('button', labels[label], buttonClass)
      button.type = 'button'
      button.dataset.decision = status
      button.addEventListener('click', () => handleDecision(record.id, status))
      actions.append(button)
    }
    article.append(actions)
  }
  return article
}

function handleDecision(id, status) {
  const outcome = decideReservation(reservations, id, status)
  if (!outcome.ok) {
    announce(outcome.reason)
    return
  }
  reservations = outcome.reservations
  renderRecords()
  announce(status === 'CONFIRMED' ? 'confirmed' : 'rejected')
  const updated = find('#queue [data-reservation="' + id + '"]')
  updated.tabIndex = -1
  updated.focus()
}

function renderRecords() {
  for (const [target, isStaff, empty] of [['#history', false, 'emptyGuest'], ['#queue', true, 'emptyStaff']]) {
    const records = reservations.length
      ? reservations.map((record) => buildRecord(record, isStaff))
      : [element('p', messages[language][empty], 'empty')]
    find(target).replaceChildren(...records)
  }
}

function announce(message) {
  lastMessage = message
  announcement.textContent = message ? messages[language][message] : ''
}

function applyLanguage() {
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
  const copy = language === 'zh' ? chineseCopy : englishCopy
  document.title = copy.title + ' · ' + (language === 'zh' ? '包间预约协同' : 'Room reservations')
  for (const item of copyElements) item.textContent = copy[item.dataset.copy]
  languageButton.textContent = language === 'zh' ? 'English' : '中文'
  languageButton.lang = language === 'zh' ? 'en' : 'zh-CN'
  const selectedRoom = roomSelect.value
  roomSelect.replaceChildren(...Object.entries(spaces).map(([id, name]) => new Option(name[language], id, false, id === selectedRoom)))
  renderRecords()
  announce(lastMessage)
}

timeSelect.replaceChildren(...startTimes.map((time) => new Option(time, time)))
form.addEventListener('submit', (event) => {
  event.preventDefault()
  reservations = [...reservations, {
    id: 'RT-' + String(reservations.length + 1).padStart(3, '0'),
    spaceId: roomSelect.value, date: demoDate, startAt: timeSelect.value,
    status: 'PENDING_CONFIRMATION',
  }]
  renderRecords()
  announce('submitted')
})
find('#reset').addEventListener('click', () => {
  reservations = []
  form.reset()
  renderRecords()
  announce('resetDone')
})
languageButton.addEventListener('click', () => {
  language = language === 'zh' ? 'en' : 'zh'
  if (language === 'en') url.searchParams.set('lang', 'en')
  else url.searchParams.delete('lang')
  history.replaceState(history.state, '', url)
  applyLanguage()
})
applyLanguage()
