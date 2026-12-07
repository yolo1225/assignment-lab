const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { getScenario, listAssignments, checkSubmission } = require("../services/assignment/coursework");

const root = path.resolve(__dirname, "..");
const host = "127.0.0.1";
const port = Number(process.env.PORT || 8080);
const assets = new Map([
  ["/", ["index.html", "text/html"]],
  ["/styles.css", ["styles.css", "text/css"]],
  ["/app.js", ["app.js", "text/javascript"]],
]);

function sendJson(response, status, data) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(data));
}

const server = http.createServer((request, response) => {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return sendJson(response, 405, { message: "只支持 GET" });
  }

  if (!request.url.startsWith("/")) {
    return sendJson(response, 400, { message: "无效的请求路径" });
  }
  const url = new URL("http://127.0.0.1" + request.url);
  const asset = assets.get(url.pathname);
  if (asset) {
    const [filename, mimeType] = asset;
    return fs.readFile(path.join(root, "frontend", filename), (error, contents) => {
      if (error) {
        return sendJson(response, 500, { message: "无法读取网页资源" });
      }
      response.writeHead(200, { "Content-Type": mimeType + "; charset=utf-8" });
      response.end(contents);
    });
  }

  if (url.pathname === "/api/assignments" || url.pathname === "/api/submission-check") {
    const scenario = getScenario(url.searchParams.get("scenario") || "open");
    if (!scenario) {
      return sendJson(response, 400, { message: "请选择有效的演练时点" });
    }
    if (url.pathname === "/api/assignments") {
      return sendJson(response, 200, { assignments: listAssignments(scenario) });
    }
    const filename = url.searchParams.get("filename") || "";
    return sendJson(response, 200, checkSubmission(scenario, filename));
  }

  sendJson(response, 404, { message: "找不到所请求的页面或接口" });
});

server.listen(port, host, () => {
  const url = "http://" + host + ":" + server.address().port;
  const logPath = path.join(root, "var", "runtime", "runtime.log");
  try {
    fs.mkdirSync(path.dirname(logPath), { recursive: true });
    fs.appendFileSync(logPath, new Date().toISOString() + " " + url + "\n");
  } catch (error) {
    console.error("运行日志写入失败", error.message);
  }
  console.log("作业模块 " + url);
});
