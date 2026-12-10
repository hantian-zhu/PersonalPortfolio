// Portfolio build keeps quiz, history and practice on the device.
// Original cloud functions are retained in the v8 backup.
function localOnly() {}

module.exports = {
  callCloud: localOnly,
  logEvent: localOnly,
  submitTest: localOnly,
  getHistory: localOnly,
  submitFeedback: localOnly,
};
