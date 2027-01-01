import assert from "node:assert/strict";
import { appendFile, readFile, writeFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { setTimeout as delay } from "node:timers/promises";
import jsQR from "jsqr";
import { chromium } from "playwright";
import { PNG } from "pngjs";

const root = new URL("../", import.meta.url);
const source = await readFile(new URL("assets/catalog-data.js", root), "utf8");
const { apps, classroomPlanning, studentQRs } = runInNewContext(source + "\n;({ apps, classroomPlanning, studentQRs });");

const studentScreens = {
  "sweat-expedition": ["학생 수업 참여", "모둠 비밀번호 (숫자 4개)"],
  "fire-safety": ["훈련 시작", "단계 선택"],
  "math-survival": ["학년", "모험 시작"],
  "tidy-up": ["내가 정리하는 생활 공간", "활동 시작"],
  "escape-class": ["사라진 우정 열쇠", "새 게임"],
  "reading-forest": ["내 교실로 들어가기"],
  history: ["새 탐험가로 시작하기", "이어하기 코드로 계속하기"],
  "vibe-for-u": ["나는 뚝딱이예요", "좋아요!"],
  "code-cart": ["내 레이서 고르기", "출발하기"],
  "art-gallery": ["전시 코드 숫자 6자리", "전시관 입장하기"],
  voca: ["실명은 적지 말고", "새로 시작"],
  "writing-contest": ["학생 참가하기", "참가 코드로 작가실에 입장해요."],
  "math-bridge": ["혼자 하기", "짝과 도전"],
  "moonlight-voyage": ["첫 모험 시작", "게임 익히기"],
  "yeosu-2050": ["여수 기억 탐험대", "선택한 곳 둘러보기"],
  "voca-pang": ["스펠링", "혼자하기"],
  "grade-review": ["몇 학년 공부를 할까요?", "혼자 복습하기"],
  "urimal": ["우리말 원정대", "새로운 모험"],
  "typo-monster": ["만화 읽기 시작하기"],
  "four-cuts": ["만화 책장", "첫 화부터 읽기"],
  "math-comic": ["책 펼치기"]
};
const activityScreens = {
  "sweat-expedition": ["오늘 수업", "수업 시작"],
  "escape-class": ["우리 모둠, 준비됐나요?"],
  "vibe-for-u": ["3분 첫 체험"]
};

function httpURL(value) {
  const url = new URL(value);
  assert.equal(url.protocol, "https:", "HTTPS 주소가 필요합니다.");
  return url;
}

function sameHost(expected, actual) {
  const host = url => httpURL(url).hostname.replace(/^www\./, "");
  assert.equal(host(actual), host(expected), `다른 호스트로 이동했습니다. ${actual}`);
}

async function checkApp(url) {
  httpURL(url);
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  await response.body?.cancel();
  assert.ok(response.ok, `HTTP ${response.status}`);
  sameHost(url, response.url);
  return response.url;
}

async function checkText(page, expected) {
  await page.waitForFunction(texts => {
    const text = document.body?.innerText.replace(/\s+/g, " ") ?? "";
    return texts.every(word => text.includes(word));
  }, expected, { timeout: 12000 });
}

async function checkScreen(context, job) {
  const expected = httpURL(job.url);
  const page = await context.newPage();
  try {
    const response = await page.goto(expected.href, { waitUntil: "domcontentloaded", timeout: 15000 });
    assert.ok(response?.ok(), `HTTP ${response?.status() ?? "응답 없음"}`);
    if (job.kind === "학생 입장") {
      const markers = studentScreens[job.id];
      assert.ok(markers?.length, "학생 입장 화면을 확인할 문구를 등록하세요.");
      await checkText(page, markers);
      const landed = httpURL(page.url());
      const loginForClass = job.id === "reading-forest" && landed.pathname === "/login"
        && landed.searchParams.get("next") === expected.pathname + expected.search;
      sameHost(job.url, landed.href);
      assert.ok(loginForClass || landed.pathname === expected.pathname, `다른 입장 경로를 열었습니다. ${landed.href}`);
    } else {
      const markers = activityScreens[job.id];
      if (markers) await checkText(page, markers);
      else if (job.id === "cooking") {
        const detail = page.locator(".detail-title");
        await detail.filter({ hasText: job.activity.name }).waitFor({ timeout: 12000 });
        assert.equal(await detail.innerText(), job.activity.name);
      } else {
        await page.getByRole("heading", { name: job.activity.name, exact: true }).first().waitFor({ timeout: 12000 });
      }
      assert.equal(page.url(), expected.href, "다른 활동 주소가 열렸습니다.");
    }
    return page.url();
  } finally {
    await page.close();
  }
}

async function checkQR(job) {
  const path = job.qr ?? studentQRs[job.id];
  assert.ok(path?.startsWith("./assets/"), "학생용 QR 이미지가 등록되지 않았습니다.");
  const png = PNG.sync.read(await readFile(new URL(path, root)));
  const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
  assert.ok(decoded, "학생용 QR을 읽을 수 없습니다.");
  assert.equal(httpURL(decoded.data).href, httpURL(job.url).href, "QR 주소와 학생용 링크가 다릅니다.");
  return decoded.data;
}

const jobs = [];
for (const app of apps) {
  jobs.push({ kind: "앱 주소", id: app.id, title: app.title, url: app.url });
  if (app.studentNote) {
    const url = app.shortcuts?.find(shortcut => shortcut.student)?.url ?? app.url;
    jobs.push({ kind: "학생 입장", id: app.id, title: app.title, url });
    jobs.push({ kind: "학생 QR", id: app.id, title: app.title, url });
  }
  for (const { label, url } of app.materials ?? []) {
    jobs.push({ kind: "수업 자료", id: app.id, title: `${app.title} · ${label}`, url });
  }
  for (const activity of classroomPlanning[app.id]?.duration?.activities ?? []) {
    if (!activity.url) continue;
    jobs.push({ kind: "활동 화면", id: app.id, title: `${app.title} · ${activity.name}`, url: activity.url, activity });
    if (activity.studentQR) {
      jobs.push({ kind: "학생 활동 QR", id: app.id, title: `${app.title} · ${activity.name}`, url: activity.url, qr: activity.studentQR });
    }
  }
}

const browser = await chromium.launch({ executablePath: process.env.CATALOG_CHROME || undefined });
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const results = new Array(jobs.length);
let cursor = 0;

async function worker() {
  while (cursor < jobs.length) {
    const index = cursor++;
    const { kind, title, id, url } = jobs[index];
    const isQR = kind === "학생 QR" || kind === "학생 활동 QR";
    const item = { kind, title, id, url };
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const destination = ["앱 주소", "수업 자료"].includes(kind) ? await checkApp(url)
          : isQR ? await checkQR(jobs[index]) : await checkScreen(context, jobs[index]);
        results[index] = { ...item, ok: true, destination };
        break;
      } catch (error) {
        results[index] = { ...item, ok: false, error: error.message.split("\n").slice(0, 4).join(" ") };
        if (!attempt && !isQR) await delay(750);
        else break;
      }
    }
  }
}

try {
  await Promise.all(Array.from({ length: 5 }, worker));
} finally {
  await browser.close();
}

const failures = results.filter(item => !item.ok);
const totals = Object.fromEntries([...new Set(results.map(item => item.kind))].map(kind => [
  kind, results.filter(item => item.kind === kind && item.ok).length + "/" + results.filter(item => item.kind === kind).length
]));
const checkedAt = new Date().toISOString();
const statusKeys = { "앱 주소": "appURL", "학생 입장": "studentEntry", "학생 QR": "studentQR" };
const appStatus = Object.fromEntries(apps.map(app => [app.id, {}]));
for (const result of results) {
  const key = statusKeys[result.kind];
  if (key) appStatus[result.id][key] = result.ok;
}
await Promise.all([
  writeFile(new URL("catalog-audit.json", root), JSON.stringify({ checkedAt, totals, results }, null, 2) + "\n"),
  writeFile(new URL("catalog-status.json", root), JSON.stringify({ version: 1, checkedAt, apps: appStatus }) + "\n")
]);
const summary = [
  "## 엽떡스쿨 링크 점검",
  "",
  ...Object.entries(totals).map(([kind, count]) => `- ${kind} ${count}`),
  "",
  ...failures.flatMap(item => [`- **${item.title} · ${item.kind}**\n  - 주소 ${item.url}\n  - 사유 ${item.error}`])
].join("\n");
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
if (failures.length) process.exitCode = 1;
