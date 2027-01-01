// Opens, updates or closes the one issue that tells the site owner about broken app links.
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";

const title = "앱 점검에서 확인할 것이 있어요";
const { GITHUB_REPOSITORY: repo, GITHUB_RUN_ID: run, GITHUB_SERVER_URL: server = "https://github.com", OUTCOME: outcome } = process.env;
const gh = (...args) => execFileSync("gh", args, { encoding: "utf8" });
const api = (path, fields = {}, method = "POST") => gh("api", "-X", method, `repos/${repo}/${path}`,
  ...Object.entries(fields).flatMap(([name, value]) => ["-f", `${name}=${value}`]));

const open = JSON.parse(gh("api", `repos/${repo}/issues?state=open&creator=github-actions%5Bbot%5D&per_page=100`))
  .find(issue => issue.title === title && !issue.pull_request);

if (outcome === "success") {
  if (open) {
    api(`issues/${open.number}/comments`, { body: "이번 점검에서는 모든 앱이 정상이라 닫습니다." });
    api(`issues/${open.number}`, { state: "closed" }, "PATCH");
  }
  console.log("모든 앱이 정상입니다.");
} else {
  const plain = text => String(text).replace(/[`\r\n]+/g, " ").slice(0, 300);
  let failures = [];
  try {
    failures = JSON.parse(await readFile(new URL("../catalog-audit.json", import.meta.url), "utf8")).results.filter(item => !item.ok);
  } catch {
    // The check stopped before it wrote its results. The log linked below tells why.
  }
  const body = [
    failures.length ? `앱 점검에서 ${failures.length}곳이 평소와 달랐습니다. 10분 뒤 다시 점검해도 같았습니다.` : "앱 점검을 끝까지 마치지 못했습니다.",
    "앱이 열리지 않거나, 첫 화면의 글자나 버튼 이름이 바뀌었을 수 있습니다.",
    "",
    ...failures.map(item => `- **${plain(item.title)}** (${plain(item.kind)})\n  - ${item.url}\n  - \`${plain(item.error)}\``),
    "",
    `[점검 기록](${server}/${repo}/actions/runs/${run})`
  ].join("\n");
  if (open) api(`issues/${open.number}/comments`, { body });
  else api("issues", { title, body, "assignees[]": repo.split("/")[0] });
  console.log(body);
}
