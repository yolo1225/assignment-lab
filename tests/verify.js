const assert = require("assert");
const { checkDeadline, validateFilename } = require("../services/assignment/deadlineCheck");
const { getPublishTip } = require("../services/assignment/publishTip");

// 1. 截止时间校验
const ddl = 1000;
assert.strictEqual(checkDeadline(900, ddl).allowed, true, "截止前应允许提交");
assert.strictEqual(checkDeadline(1100, ddl).allowed, false, "逾期后应拦截提交");

// 2. 文件名校验（提示：含空格文件名测试在 v1.0.1 补丁中新增）
assert.strictEqual(validateFilename("lab06.zip").valid, true, "正常文件名应通过");

assert.strictEqual(validateFilename("作业 1.zip").valid, true);
assert.strictEqual(validateFilename("").valid, false);
assert.strictEqual(validateFilename("   ").valid, false);

// 3. 发布提示（提示：场景三合并后请核对是否同时包含“未到发布时间”与计划时间）
const tip = getPublishTip("2026-12-10 08:00");
console.log("当前发布提示:", tip);
const publishedTip = getPublishTip("2026-12-10 08:00", true);
assert.strictEqual(publishedTip, "已发布");
console.log("到点后发布提示:", publishedTip);

console.log("基础校验运行完成！");
