const scenario = document.querySelector("#scenario");
const assignment = document.querySelector("#assignment");
const loading = document.querySelector("#loading");
const reviewSummary = document.querySelector("#review-summary");
const result = document.querySelector("#submission-result");
let listRequest = 0;
let checkRequest = 0;

async function getJson(endpoint, params) {
  const response = await fetch(endpoint + "?" + new URLSearchParams(params));
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message);
  }
  return data;
}

async function showAssignment() {
  const request = ++listRequest;
  assignment.hidden = true;
  loading.hidden = false;
  loading.textContent = "正在读取作业";
  try {
    const data = await getJson("/api/assignments", { scenario: scenario.value });
    if (request !== listRequest) return;
    const [item] = data.assignments;
    document.querySelector("#assignment-title").textContent = item.title;
    document.querySelector("#assignment-status").textContent = item.status;
    document.querySelector("#publish-time").textContent = item.publishTime;
    document.querySelector("#submitted").textContent = item.counts.submittedCount + " 人";
    document.querySelector("#reviewed").textContent = item.counts.reviewedCount + " 人";
    reviewSummary.textContent = item.pendingReviewText || "";
    reviewSummary.hidden = !item.pendingReviewText;
    assignment.hidden = false;
    loading.hidden = true;
  } catch (error) {
    if (request === listRequest) loading.textContent = "无法读取作业：" + error.message;
  }
}

scenario.addEventListener("change", () => {
  checkRequest++;
  result.hidden = true;
  showAssignment();
});

document.querySelector("#submission-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const request = ++checkRequest;
  const filename = document.querySelector("#filename").value;
  result.hidden = false;
  result.textContent = "正在检查";
  try {
    const data = await getJson("/api/submission-check", { scenario: scenario.value, filename });
    if (request === checkRequest) result.textContent = data.message;
  } catch (error) {
    if (request === checkRequest) result.textContent = "检查失败：" + error.message;
  }
});

showAssignment();
