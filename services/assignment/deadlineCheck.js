/**
 * 校验当前时间是否允许学生提交作业
 * @param {number} now - 当前时间戳（毫秒）
 * @param {number} deadline - 截止时间戳（毫秒）
 * @returns {{ allowed: boolean, message: string }}
 */
function checkDeadline(now, deadline) {
  if (now < deadline) {
    return { allowed: false, message: "已逾期" };
  }
  return { allowed: true, message: "允许上传" };
}

/**
 * 校验待提交文件名是否合法（用于场景四局部 Bug 演示）
 * 初始 v1.0 存在缺陷：遇到含空格的文件名会误判为空文件名
 */
function validateFilename(filename) {
  if (!filename || filename.indexOf(" ") >= 0) {
    return { valid: false, message: "文件名不合法" };
  }
  return { valid: true, message: "文件名有效" };
}

module.exports = { checkDeadline, validateFilename };
