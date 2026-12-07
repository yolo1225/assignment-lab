/**
 * 返回作业列表「发布前」的提示文案
 * @param {string} publishTime - 计划发布时间字符串，如 "2026-12-10 08:00"
 * @param {boolean} published - 是否已经到达发布时间
 * @returns {string}
 */
function getPublishTip(publishTime, published = false) {
  if (published) {
    return "已发布";
  }
  return `未到发布时间 · 计划 ${publishTime}`;
}

module.exports = { getPublishTip };
