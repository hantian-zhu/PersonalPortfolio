const { strict: assert } = require("node:assert");
const { test } = require("node:test");
const { questions } = require("../miniprogram/data/questions");
const { calculateResult } = require("../miniprogram/utils/scoring");
const { buildGuide, normalizeSteps } = require("../miniprogram/utils/guide");

test("all 20 original scenes can be scored and produce matched choices", () => {
  assert.equal(questions.length, 20);
  const answers = questions.map(question => question.options[0].value);
  const result = calculateResult(questions, answers);
  const repeated = calculateResult(questions, answers);
  const guide = buildGuide(result, questions);
  assert.equal(result.outerType, repeated.outerType);
  assert.equal(result.innerType, repeated.innerType);
  assert.equal(guide.answered, 20);
  assert.equal(guide.evidence[0].count, result.outerScores[result.outerType]);
  assert.equal(guide.evidence[1].count, result.innerScores[result.innerType]);
  assert.equal(guide.experiment.steps.length, 3);
  assert(guide.evidence.every(signal => signal.examples.length > 0));
});

test("previous reports without answers can display an action without inventing evidence", () => {
  const guide = buildGuide({ innerType: "growth" }, questions);
  assert.equal(guide.answered, 0);
  assert.deepEqual(guide.evidence.map(signal => signal.examples), [[], []]);
  assert.equal(guide.experiment.title, "练一项可以对比的技能");
});

test("practice progress retains known steps once and in presentation order", () => {
  assert.deepEqual(normalizeSteps(["review", "try", "try", "unknown"]), ["try", "review"]);
  assert.deepEqual(normalizeSteps(null), []);
});

test("native result saves steps and reloads them for the same result", () => {
  const answers = questions.map(question => question.options[0].value);
  const result = calculateResult(questions, answers);
  const storage = new Map([["latestIdentityResultV6", result]]);
  let page;
  global.wx = {
    getStorageSync: key => storage.get(key),
    setStorageSync: (key, value) => storage.set(key, value),
  };
  global.Page = config => {
    page = { ...config, data: { ...config.data }, setData(patch) { Object.assign(this.data, patch); } };
  };
  try {
    require("../miniprogram/pages/result/result");
    page.onShow();
    assert.equal(page.data.guide.answered, 20);
    assert.equal(page.data.practiceDone, 0);
    page.togglePractice({ currentTarget: { dataset: { id: "try" } } });
    assert.equal(page.data.practiceDone, 1);
    page.onShow();
    assert.equal(page.data.practiceDone, 1);
    page.togglePractice({ currentTarget: { dataset: { id: "try" } } });
    assert.equal(page.data.practiceDone, 0);
  } finally {
    delete global.Page;
    delete global.wx;
  }
});
