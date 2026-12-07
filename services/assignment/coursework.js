const { checkDeadline, validateFilename } = require("./deadlineCheck");
const { getPublishTip } = require("./publishTip");

const publishTime = "2026-12-10 08:00";
const deadline = 1000;
const scenarios = {
  scheduled: { now: 100, published: false },
  open: { now: 900, published: true },
  closed: { now: 1100, published: true },
};

function getScenario(name) {
  return Object.prototype.hasOwnProperty.call(scenarios, name) ? scenarios[name] : null;
}

function listAssignments(scenario) {
  return [{
    title: "实验六（二）· 版本控制与配置管理",
    publishTime,
    status: getPublishTip(publishTime, scenario.published),
    counts: { classSize: 12, submittedCount: 8, reviewedCount: 5 },
  }];
}

function checkSubmission(scenario, filename) {
  if (!scenario.published) {
    return { allowed: false, message: getPublishTip(publishTime) };
  }

  const deadlineResult = checkDeadline(scenario.now, deadline);
  if (!deadlineResult.allowed) {
    return deadlineResult;
  }

  const filenameResult = validateFilename(filename);
  return filenameResult.valid
    ? deadlineResult
    : { allowed: false, message: filenameResult.message };
}

module.exports = { getScenario, listAssignments, checkSubmission };
