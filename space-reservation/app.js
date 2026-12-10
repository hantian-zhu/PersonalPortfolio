import { decideReservation } from './reservation.js'

const find = (selector) => document.querySelector(selector)
const copyElements = [...document.querySelectorAll('[data-copy]')]
const chineseCopy = Object.fromEntries(copyElements.map((element) => [element.dataset.copy, element.textContent]))
const labelElements = [...document.querySelectorAll('[data-label]')]
const chineseLabels = Object.fromEntries(labelElements.map((element) => [element.dataset.label, element.getAttribute('aria-label')]))
const englishLabels = { briefLabel: 'Case overview', flowLabel: 'Reservation workflow' }
const englishCopy = {
  back: '← Back to portfolio', type: 'Personal project · Workflow design', title: 'Venue Reservation and Operations',
  subtitle: 'One reservation ID links guest requests, staff decisions and guest updates.',
  why: 'Business problem', context: 'Group visits need a confirmed space. Guests need a clear decision, and staff need to see competing requests and prevent double bookings.',
  design: 'Design approach', approach: 'Separate requesting a slot from approving it. Share the booking record across both views and check for conflicts before confirming.',
  flow: 'Reservation status', apply: 'Request', pending: 'Pending', result: 'Confirmed / Declined',
  demo: 'Reservation workflow demo', guide: 'Submit a booking and handle it at the staff desk. Load the example to test two requests for the same slot.',
  loadScenario: 'Load conflict example', reset: 'Reset', guest: 'Guest view', sampleDay: 'Demo date · 19 December',
  room: 'Space', time: 'Start time', submit: 'Request a booking', history: 'My reservations',
  staff: 'Staff desk', rule: 'Business rules and scope',
  ruleText: 'Multiple requests can be pending. Only one can be confirmed for the same space, date and slot. Guests can read the reason on a declined request.',
  scope: 'This prototype uses a generic venue and sample data to demonstrate the two workflows. Records are kept on this page.',
}
const messages = {
  zh: {
    emptyGuest: '提交后，预约号和当前状态会出现在这里。', emptyStaff: '等待顾客提交预约。',
    PENDING_CONFIRMATION: '待确认', CONFIRMED: '已确认', REJECTED: '已拒绝',
    confirm: '确认', reject: '拒绝', submitted: '已提交，等待店员确认。',
    confirmed: '已确认，顾客端已同步。', rejected: '已拒绝，顾客端已同步原因。',
    conflict: '该空间时段已确认给另一笔预约。可拒绝此申请，顾客会看到原因。',
    slotTaken: '该空间时段已确认给另一位客人。', unavailable: '门店无法接待该时段的申请。',
    resetDone: '演示已重置。', alreadyProcessed: '该申请已处理。', scenarioReady: '已载入两笔同档申请。先确认一笔，再验证第二笔的冲突提示。', pendingCount: (n) => n + ' 笔待确认',
  },
  en: {
    emptyGuest: 'Your reservation ID and status appear here after you submit.', emptyStaff: 'Waiting for a guest request.',
    PENDING_CONFIRMATION: 'Pending', CONFIRMED: 'Confirmed', REJECTED: 'Declined',
    confirm: 'Confirm', reject: 'Decline', submitted: 'Request sent. Waiting for staff approval.',
    confirmed: 'Confirmed. The guest view has updated.', rejected: 'Declined. The guest can see the reason.',
    conflict: 'This room and time are already confirmed for another request. Decline to show the guest the reason.',
    slotTaken: 'This room and time were confirmed for another guest.', unavailable: 'The venue cannot accommodate this request at that time.',
    resetDone: 'Demo reset.', alreadyProcessed: 'This request has already been handled.', scenarioReady: 'Two requests for the same slot are ready. Confirm one and try to confirm the other.', pendingCount: (n) => n + ' pending',
  },
}
const spaces = {
  'space-a': { zh: '示例空间 A', en: 'Demo space A' },
  'space-b': { zh: '示例空间 B', en: 'Demo space B' },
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
  const pending = reservations.filter((record) => record.status === 'PENDING_CONFIRMATION').length
  find('#queue-count').textContent = messages[language].pendingCount(pending)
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
  document.title = copy.title
  const labels = language === 'zh' ? chineseLabels : englishLabels
  for (const item of labelElements) item.setAttribute('aria-label', labels[item.dataset.label])
  for (const item of copyElements) item.textContent = copy[item.dataset.copy]
  languageButton.textContent = language === 'zh' ? 'English' : '中文'
  languageButton.lang = language === 'zh' ? 'en' : 'zh-CN'
  const selectedRoom = roomSelect.value
  roomSelect.replaceChildren(...Object.entries(spaces).map(([id, name]) => new Option(name[language], id, false, id === selectedRoom)))
  renderRecords()
  announce(lastMessage)
}

function makeReservation(sequence, spaceId, startAt) {
  return {
    id: 'RSV-' + String(sequence).padStart(3, '0'),
    spaceId, date: demoDate, startAt, status: 'PENDING_CONFIRMATION',
  }
}

timeSelect.replaceChildren(...startTimes.map((time) => new Option(time, time)))
form.addEventListener('submit', (event) => {
  event.preventDefault()
  reservations = [...reservations, makeReservation(reservations.length + 1, roomSelect.value, timeSelect.value)]
  renderRecords()
  announce('submitted')
})
find('#scenario').addEventListener('click', () => {
  reservations = [1, 2].map((sequence) => makeReservation(sequence, 'space-a', '14:00'))
  renderRecords()
  announce('scenarioReady')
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
