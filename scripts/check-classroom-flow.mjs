import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { checkActivityStudent } from "./check-activity-student.mjs";
import { checkLessonEditing } from "./check-lesson-editing.mjs";
import { checkLessonRecovery } from "./check-lesson-recovery.mjs";
import { checkLessonClosing } from "./check-lesson-closing.mjs";
import { checkClassroomViews } from "./check-classroom-views.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const prefix = "/YD_School/";
const local = !process.env.CLASSROOM_URL;
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css",
  ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml" };
const sampleStatus = JSON.stringify({ version: 1, checkedAt: "2026-12-02T03:04:00.000Z",
  apps: { "reading-forest": { appURL: true, studentEntry: true, studentQR: true } } });
let serverDown = false;
let serverDelay = 0;
const server = createServer(async (request, response) => {
  if (serverDown) return response.writeHead(503).end();
  if (serverDelay) await new Promise(resolve => setTimeout(resolve, serverDelay));
  try {
    const url = new URL(request.url, "http://localhost");
    if (!url.pathname.startsWith(prefix)) return response.writeHead(404).end();
    const file = resolve(root, decodeURIComponent(url.pathname.slice(prefix.length)) || "index.html");
    const fromRoot = relative(root, file);
    if (isAbsolute(fromRoot) || fromRoot.startsWith("..")) return response.writeHead(404).end();
    const bytes = await readFile(file).catch(error => {
      if (file === resolve(root, "catalog-status.json") && error.code === "ENOENT") return sampleStatus;
      throw error;
    });
    response.writeHead(200, { "Content-Type": mime[extname(file)] ?? "application/octet-stream" }).end(bytes);
  } catch {
    response.writeHead(404).end();
  }
});

if (local) await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const site = process.env.CLASSROOM_URL || `http://127.0.0.1:${server.address().port}${prefix}`;
const browser = await chromium.launch({ executablePath: process.env.CATALOG_CHROME || undefined });
const mission = "다른 인물의 하루 일기";
const step = "reading-forest:empathy-34-writing";
const original = "https://reading-blush-zeta.vercel.app/missions/empathy-34-writing";
const lessonName = "3학년 독서 점검";
const classOne = "점검용 1반";
const classTwo = "점검용 2반";
const errors = [];
const lessonDialog = page => page.locator("#lesson-bundles-dialog");
const presentation = page => page.locator("#lesson-presentation-dialog");
const activeLesson = page => page.locator("#lesson-list .lesson-bundle[open]");
const selectedClass = entry => entry.locator(".lesson-class-select option:checked");

async function newContext(viewport = { width: 1280, height: 800 }) {
  return browser.newContext({ viewport, reducedMotion: "reduce", acceptDownloads: true });
}

async function openPage(context, params = {}) {
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  page.on("pageerror", error => { if (page.url().startsWith(site)) errors.push(error.message); });
  const url = new URL(site);
  url.search = new URLSearchParams(params);
  assert.equal((await page.goto(url.href, { waitUntil: "domcontentloaded" })).status(), 200);
  return page;
}

async function addClass(entry, name) {
  await entry.getByRole("button", { name: "반 추가", exact: true }).click();
  await entry.getByRole("textbox", { name: "반 이름", exact: true }).fill(name);
  await entry.getByRole("button", { name: "반 저장", exact: true }).click();
  await selectedClass(entry).filter({ hasText: name }).waitFor({ state: "attached" });
}

try {
  const compactContext = await newContext({ width: 1024, height: 576 });
  const compactPage = await openPage(compactContext);
  const firstTitle = compactPage.locator("#cards .card h3").first();
  assert.ok(await firstTitle.evaluate(title => title.getBoundingClientRect().bottom <= innerHeight));
  const catalogSearch = compactPage.locator("#search");
  for (const label of ["슉슉", "슉쇽 맥", "화면에 글씨 쓰기", "슉쇽 윈도우", "화면에 판서하기", "윈도우11 판서", "슉쇽 윈도우 11", "슉쇽 맥북"]) {
    await catalogSearch.fill(label);
    await compactPage.getByRole("heading", { name: "슉쇽", exact: true }).waitFor();
  }
  assert.match(await compactPage.locator("#cards .card-access-notice:visible").innerText(), /macOS\(Apple Silicon\)/);
  for (const [phrase, title] of [["자리 바꾸기", "교직백서 1000"], ["한글파일", "한글 마감실"],
    ["다문화", "다국어 수업자료 변환기"], ["노래", "우리 함께 아카펠라"]]) {
    await catalogSearch.fill(phrase);
    await compactPage.getByRole("heading", { name: title, exact: true }).waitFor();
  }
  await catalogSearch.fill("슉쇽 윈도우");
  const launchFilter = compactPage.getByRole("combobox", { name: "실행 방식", exact: true });
  const filterToggle = compactPage.locator("#filter-toggle");
  const applyFilters = compactPage.locator("#filter-results");
  await filterToggle.click();
  await compactPage.locator('#creators button[data-value="찰떡쌤"]').click();
  await compactPage.locator("#topics").selectOption({ label: "교사 업무" });
  await launchFilter.selectOption({ label: "설치 없이 웹에서 열기" });
  await applyFilters.click();
  await compactPage.locator("#results").filter({ hasText: /^앱 0개$/ }).waitFor();
  const switchToInstall = compactPage.getByRole("button", { name: "PC 설치 필요로 바꾸기 (앱 1개)", exact: true });
  await switchToInstall.click();
  const switched = new URL(compactPage.url()).searchParams;
  assert.equal(switched.get("q"), "슉쇽 윈도우");
  assert.equal(switched.get("launch"), "install");
  assert.equal(switched.get("creator"), "찰떡쌤");
  assert.equal(switched.get("topic"), "교사 업무");
  const firstInstall = compactPage.locator("#cards .card-actions-install .primary").first();
  assert.ok(await firstInstall.evaluate(button => {
    const rect = button.getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= innerHeight && button.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
  }));
  await compactPage.goBack();
  await switchToInstall.waitFor();
  await filterToggle.click();
  await compactPage.locator("#duration-filter").selectOption("25");
  await applyFilters.click();
  await compactPage.getByRole("button", { name: "25분 이내 조건 해제하고 PC 설치 필요로 바꾸기 (앱 1개)", exact: true }).click();
  assert.deepEqual(Object.fromEntries(new URL(compactPage.url()).searchParams), Object.fromEntries(switched));
  await compactPage.getByRole("button", { name: "슉쇽 앱 화면 미리보기", exact: true }).click();
  const installPreview = compactPage.locator("#preview-dialog");
  await installPreview.getByText("PC 설치형 · Windows 10·11 · macOS(Apple Silicon)", { exact: true }).waitFor();
  await installPreview.getByText("공식 판서 예시", { exact: true }).waitFor();
  assert.equal(await installPreview.locator("#preview-link").getAttribute("href"), "https://shookshok.link/#dl-title");
  await installPreview.getByRole("button", { name: "판서 체험 열기", exact: true }).click();
  const drawing = compactPage.getByRole("dialog", { name: "슉쇽 판서 체험", exact: true });
  assert.equal(await drawing.locator("#preview-demo-source").getAttribute("href"), "https://shookshok.link/#draw-title");
  assert.ok(await drawing.locator("#preview-demo-toolbar").evaluate(toolbar => {
    const rect = toolbar.getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= innerHeight;
  }));
  const canvas = drawing.locator("canvas");
  const box = await canvas.boundingBox();
  await compactPage.mouse.move(box.x + box.width / 3, box.y + box.height / 2);
  await compactPage.mouse.down();
  await compactPage.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 5 });
  await compactPage.mouse.up();
  await compactPage.waitForFunction(() => document.querySelector("#preview-demo-canvas").getContext("2d").getImageData(400, 270, 1, 1).data[3] > 0);
  await drawing.getByRole("button", { name: "비우기", exact: true }).click();
  await compactPage.waitForFunction(() => document.querySelector("#preview-demo-canvas").getContext("2d").getImageData(400, 270, 1, 1).data[3] === 0);
  await compactPage.goBack();
  await drawing.waitFor({ state: "hidden" });
  await installPreview.waitFor();
  await installPreview.getByRole("button", { name: "미리보기 닫기", exact: true }).click();
  await installPreview.waitFor({ state: "hidden" });
  await compactPage.getByRole("button", { name: "슉쇽 활용 보기", exact: true }).click();
  const options = compactPage.locator("#detail-install-list dt");
  assert.deepEqual(await options.allTextContents(), ["Microsoft Store", "Windows 설치 파일(.exe)", "Windows 휴대용(.zip)", "macOS용(.dmg)"]);
  await compactPage.getByRole("button", { name: "상세 닫기", exact: true }).click();
  await compactPage.locator("#detail").waitFor({ state: "hidden" });
  await catalogSearch.fill("");
  await compactPage.getByRole("button", { name: "간단 목록형", exact: true }).click();
  await compactPage.locator("#results").filter({ hasText: /^앱 2개$/ }).waitFor();
  assert.deepEqual(await compactPage.locator("#cards .card-list-meta:visible").allTextContents(), ["선생님용 · Windows 10·11 · macOS(Apple Silicon)", "선생님용 · Windows x64"]);
  await compactPage.getByRole("button", { name: "카드형", exact: true }).click();
  await compactPage.getByRole("button", { name: "필터 초기화", exact: true }).click();
  await catalogSearch.fill("수업서랍");
  await filterToggle.click();
  await launchFilter.selectOption("web");
  await applyFilters.click();
  await filterToggle.click();
  await compactPage.locator("#grade-filter").selectOption("2");
  await filterToggle.click();
  assert.equal(new URL(compactPage.url()).searchParams.get("grade"), "2", "Closing the filter panel keeps the choices made in it");
  await filterToggle.click();
  await compactPage.locator("#grade-filter").selectOption("3");
  await catalogSearch.fill("수학");
  await catalogSearch.press("Enter");
  assert.deepEqual(["q", "grade"].map(key => new URL(compactPage.url()).searchParams.get(key)), ["수학", "3"], "Searching keeps the choices made in the open filter panel");
  await compactPage.evaluate(() => { setParams({ grade: "", q: "수업서랍" }); update(); });
  await compactPage.locator("#cards .card-access-notice").filter({ hasText: /^초대받은 교사 전용$/ }).waitFor();
  await compactPage.getByRole("button", { name: "필터 초기화", exact: true }).click();
  await catalogSearch.fill("5학년 역사 25분");
  assert.deepEqual(await compactPage.locator("#cards h3").allInnerTexts(), ["역사 탐험 퀘스트"], "A typed grade and time narrow the results");
  await compactPage.evaluate(() => { setParams({ grade: "3" }); update(); });
  await compactPage.getByRole("button", { name: /역사 · 초등 5학년 · 25분 이내로 검색/ }).click();
  const savedSearches = compactPage.locator("#saved-search-dialog");
  const openSavedSearches = compactPage.getByRole("button", { name: "저장한 검색", exact: true });
  await openSavedSearches.click();
  await savedSearches.getByRole("textbox", { name: "현재 검색 이름" }).fill("5학년 역사 복습");
  await savedSearches.getByRole("button", { name: "현재 조건 저장", exact: true }).click();
  await savedSearches.getByText("현재 검색 조건을 저장했어요.", { exact: true }).waitFor();
  await savedSearches.getByRole("button", { name: "저장한 검색 닫기", exact: true }).click();
  await savedSearches.waitFor({ state: "hidden" });
  await compactPage.getByRole("button", { name: "필터 초기화", exact: true }).click();
  await catalogSearch.fill("수학");
  await compactPage.reload({ waitUntil: "domcontentloaded" });
  await openSavedSearches.click();
  await savedSearches.getByRole("button", { name: "5학년 역사 복습 검색 불러오기", exact: true }).click();
  await compactPage.waitForURL(url => url.searchParams.get("q") === "역사"
    && url.searchParams.get("grade") === "5" && url.searchParams.get("duration") === "25");
  assert.equal(await compactPage.locator("#cards h3").innerText(), "역사 탐험 퀘스트");
  await compactPage.goBack();
  await compactPage.waitForURL(url => url.searchParams.get("q") === "수학" && !url.searchParams.has("duration"));
  await compactContext.close();

  const context = await newContext();
  const searchPage = await openPage(context);
  await searchPage.setViewportSize({ width: 1366, height: 768 });
  const searchField = searchPage.locator("#search");
  await searchField.fill("땀방울 원정대");
  assert.ok(await searchField.evaluate(field => field === document.activeElement));
  await searchField.press("Enter");
  const firstCard = searchPage.locator("#cards .card").first();
  assert.match(await firstCard.locator("h3:focus").innerText(), /땀방울 원정대/);
  await searchPage.keyboard.press("Tab");
  assert.ok(await firstCard.locator(".card-favorite").evaluate(button => button === document.activeElement));
  assert.ok(await firstCard.locator(".card-actions").evaluate(row => row.getBoundingClientRect().bottom <= innerHeight));
  await searchField.fill("zzzzzzzz");
  await searchPage.locator("#search-form").getByRole("button", { name: "검색", exact: true }).click();
  await searchPage.locator("#empty-message:focus").waitFor();
  await searchPage.keyboard.press("Tab");
  assert.ok(await searchPage.locator("#empty-actions button:focus").isVisible());
  await searchField.fill("사진");
  assert.deepEqual(await searchPage.locator("#cards h3").allInnerTexts(), ["2050 뒤틀린 여수", "상상네컷", "툭"], "A match must not join two separate words");
  await searchField.fill("퀴즈");
  assert.equal(await searchPage.locator("#cards h3").first().innerText(), "빙고 땅따먹기 퀴즈", "App title matches come first");
  const foundTitles = () => searchPage.locator("#cards h3").allInnerTexts();
  for (const [text, param, value] of [
    ["1학년", "grade", "1"], ["5학년", "grade", "5"], ["초등 저학년", "grade", "lower"], ["고학년", "grade", "upper"], ["20분", "duration", "20"]
  ]) {
    await searchField.fill("");
    await searchPage.locator(param === "grade" ? "#grade-filter" : "#duration-filter").selectOption(value);
    const filtered = await foundTitles();
    await searchPage.getByRole("button", { name: "필터 초기화", exact: true }).click();
    await searchField.fill(text);
    const found = await foundTitles();
    assert.ok(filtered.length > 1 && filtered.every(title => found.includes(title)), `Typing ${text} finds every app the filter finds`);
  }
  await searchField.fill("수학");
  for (const name of [/^학생과 함께 \d+$/, /^선생님용 \d+$/, /^찰떡쌤 \d+$/]) {
    const button = searchPage.locator(".filters, #audience-filters").getByRole("button", { name });
    const promised = Number((await button.innerText()).match(/\d+$/)[0]);
    await button.click();
    assert.equal((await foundTitles()).length, promised, "The number on a button matches what it finds in the current search");
    await button.locator("xpath=../button[1]").click();
  }
  await searchField.fill("");
  const audienceFilter = searchPage.getByRole("group", { name: "쓰는 사람" });
  const audienceButton = name => audienceFilter.getByRole("button", { name });
  const allTitles = await foundTitles();
  await audienceButton(/^학생과 함께 \d+$/).click();
  const studentTitles = await foundTitles();
  await audienceButton(/^선생님용 \d+$/).click();
  const teacherTitles = await foundTitles();
  assert.ok(studentTitles.length && teacherTitles.length);
  assert.deepEqual(allTitles, [...studentTitles, ...teacherTitles], "Every app is in one group, and apps for students come first");
  assert.ok(await searchPage.evaluate(() => teacherApps.length === new Set(teacherApps).size && teacherApps.every(id => byId.has(id))));
  assert.ok(await searchPage.evaluate(() => newApps.ids.every(id => byId.has(id))));
  const lastNewDay = Date.parse(await searchPage.evaluate(() => `${newApps.until}T23:59:00+09:00`));
  for (const [time, isNew] of [[lastNewDay, true], [lastNewDay + 120000, false]]) {
    const datedContext = await newContext();
    const datedPage = await datedContext.newPage();
    await datedPage.clock.setFixedTime(new Date(time));
    await datedPage.goto(searchPage.url().split("?")[0], { waitUntil: "domcontentloaded" });
    await datedPage.locator("#cards .card").first().waitFor();
    const [expected, expectedTeacher] = await datedPage.evaluate(isNew => {
      const leading = [...(isNew ? newApps.ids : []), ...recommendedApps];
      return [false, true].map(teacher => leading.filter(id => teacherAppIds.has(id) === teacher).map(id => byId.get(id).title));
    }, isNew);
    const shown = await datedPage.locator("#cards h3").allInnerTexts();
    assert.deepEqual(shown.slice(0, expected.length), expected, "New apps come first, then recommended apps");
    const teacherStart = await datedPage.evaluate(() => apps.length - teacherApps.length);
    assert.deepEqual(shown.slice(teacherStart, teacherStart + expectedTeacher.length), expectedTeacher, "New apps also lead the apps for teachers");
    assert.equal(await datedPage.locator("#cards .card-new").count(), isNew ? await datedPage.evaluate(() => newApps.ids.length) : 0, "The new label ends on its date");
    await datedContext.close();
  }
  for (const [time, title] of [["2027-01-31T23:59:00+09:00", "지금 추천"], ["2027-02-01T00:01:00+09:00", "새 학기 추천"], ["2028-03-31T23:59:00+09:00", "새 학기 추천"], ["2028-04-01T00:01:00+09:00", "지금 추천"]]) {
    const datedContext = await newContext();
    const datedPage = await datedContext.newPage();
    await datedPage.clock.setFixedTime(new Date(time));
    await datedPage.goto(searchPage.url().split("?")[0], { waitUntil: "domcontentloaded" });
    const shelf = datedPage.getByRole("region", { name: title });
    await shelf.getByRole("button").first().waitFor();
    assert.equal(await shelf.getByRole("button").count(), 4, `${title} is shown at ${time}`);
    assert.equal(await datedPage.evaluate(async () => {
      const [font] = await document.fonts.load('16px "YD Title"');
      const width = (text, family) => { const pen = document.createElement("canvas").getContext("2d"); pen.font = `32px ${family}`; return pen.measureText(text).width; };
      return Boolean(font) && [...recommendations.title].every(letter => width(letter, '"YD Title", monospace') === width(letter, '"YD Title", serif')
        && (letter === " " || width(letter, '"YD Title"') !== 32));
    }), true, `The title font has every letter of ${title}`);
    await datedContext.close();
  }
  assert.equal(await searchPage.locator("#active-filters, #reset").evaluateAll(items => items.every(item => item.hidden)), true);
  await searchPage.reload({ waitUntil: "domcontentloaded" });
  assert.equal(await audienceFilter.locator('[aria-pressed="true"]').innerText(), `선생님용 ${teacherTitles.length}`);
  await searchField.fill("빙고");
  await searchPage.getByRole("button", { name: "선생님용 조건 해제 (앱 2개)", exact: true }).click();
  assert.deepEqual(await foundTitles(), ["빙고 땅따먹기 퀴즈", "1~2학년 복습"]);
  await audienceFilter.locator('[aria-pressed="true"]').filter({ hasText: "전체" }).waitFor();
  await searchField.fill("");
  await searchField.fill("단원 복습");
  const reviewTitles = await foundTitles();
  assert.ok(["쌤유니버스 보카", "수다리 · 다섯 세계의 모험", "1~2학년 복습", "보카팡! VocaPang"].every(title => reviewTitles.includes(title)), "A lesson situation finds the new apps");
  await searchField.fill("");
  const musicRequests = [];
  searchPage.on("request", request => { if (request.url().includes(".mp3")) musicRequests.push(request.url()); });
  const musicState = () => searchPage.evaluate(() => ({ paused: music.paused, on: musicOn }));
  await searchPage.reload({ waitUntil: "load" });
  assert.equal(musicRequests.length, 0, "The music is not downloaded before its button is pressed");
  assert.deepEqual(await musicState(), { paused: true, on: false }, "The page opens in silence");
  await searchPage.route("**/*.mp3*", route => route.abort());
  await searchPage.getByRole("button", { name: "배경음악 켜기", exact: true }).click();
  await searchPage.getByText(/^음악을 재생하지 못했어요/).waitFor();
  await searchPage.unroute("**/*.mp3*");
  await searchPage.getByRole("button", { name: "배경음악 켜기", exact: true }).click();
  await searchPage.waitForFunction(() => !music.paused && music.currentTime > 0.1 && !musicStatus.textContent);
  assert.equal(musicRequests.length > 0, true);
  await searchPage.evaluate(() => lessonPresentationDialog.showModal());
  await searchPage.waitForFunction(() => music.paused && musicOn);
  await searchPage.evaluate(() => lessonPresentationDialog.close());
  await searchPage.waitForFunction(() => !music.paused && musicOn);
  await searchPage.evaluate(() => scrollTo({ top: 1500, behavior: "instant" }));
  await searchPage.locator("#scroll-tools").getByRole("button", { name: "배경음악 끄기", exact: true }).click();
  assert.deepEqual(await musicState(), { paused: true, on: false }, "The music stops from anywhere on the page");
  await searchPage.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await searchPage.getByRole("button", { name: "배경음악 켜기", exact: true }).click();
  await searchPage.waitForFunction(() => !music.paused && musicOn);
  await searchPage.evaluate(() => music.pause());
  await searchPage.getByRole("button", { name: "배경음악 켜기", exact: true }).waitFor();
  await searchPage.evaluate(() => music.play());
  await searchPage.getByRole("button", { name: "배경음악 끄기", exact: true }).click();
  assert.deepEqual(await musicState(), { paused: true, on: false }, "The button follows the lock screen controls");
  const videoRequests = [];
  searchPage.on("request", request => { if (/\/intro\.(mp4|webp)/.test(request.url())) videoRequests.push(request.url()); });
  await searchPage.reload({ waitUntil: "load" });
  assert.equal(videoRequests.length, 0, "The video is not downloaded before its button is pressed");
  await searchPage.getByRole("button", { name: "배경음악 켜기", exact: true }).click();
  await searchPage.waitForFunction(() => !music.paused);
  const introduction = searchPage.getByRole("dialog", { name: "1분 소개 영상", exact: true });
  const videoOpen = searchPage.getByRole("button", { name: "1분 소개 영상 보기", exact: true });
  await searchPage.route("**/intro.mp4*", route => route.abort());
  await videoOpen.click();
  await introduction.getByText(/^영상을 불러오지 못했어요/).waitFor();
  await introduction.getByRole("button", { name: "소개 영상 닫기", exact: true }).click();
  await introduction.waitFor({ state: "hidden" });
  await searchPage.unroute("**/intro.mp4*");
  await videoOpen.click();
  await searchPage.waitForFunction(() => !introVideo.paused && introVideo.currentTime > 0.1 && !videoStatus.textContent && music.paused && musicOn);
  await introduction.locator("video").evaluate(video => video.requestFullscreen());
  await searchPage.waitForFunction(() => document.fullscreenElement === introVideo);
  assert.equal(await introduction.locator("video").evaluate(video => getComputedStyle(video).objectFit), "contain", "Full screen shows the whole video, so its captions are never cut off");
  await searchPage.goBack();
  await introduction.waitFor({ state: "hidden" });
  await searchPage.waitForFunction(() => !document.fullscreenElement);
  await searchPage.evaluate(() => introVideo.play().catch(() => {}));
  await searchPage.waitForFunction(() => introVideo.paused && introVideo.currentTime < 0.5 && !music.paused && musicOn);
  await searchPage.locator("#video-open:focus").waitFor();
  await searchPage.getByRole("button", { name: "배경음악 끄기", exact: true }).click();
  await searchPage.getByRole("button", { name: "개발자 소개", exact: true }).click();
  const developers = searchPage.getByRole("dialog", { name: "개발자 소개", exact: true });
  await developers.getByRole("heading", { name: "엽쌤", exact: true }).waitFor();
  for (const name of ["엽쌤", "찰떡쌤"]) {
    const portrait = developers.getByRole("img", { name: `${name} 그림`, exact: true });
    await portrait.scrollIntoViewIfNeeded();
    await searchPage.waitForFunction(image => image.complete && image.naturalWidth > 0, await portrait.elementHandle());
  }
  await developers.getByText("이력 4개 더 보기", { exact: true }).click();
  await developers.getByText("연수·강의", { exact: true }).waitFor();
  const creatorTotal = await searchPage.evaluate(() => apps.filter(app => app.creator === "찰떡쌤").length);
  await developers.getByRole("button", { name: `찰떡쌤 만든 앱 ${creatorTotal}개 보기`, exact: true }).click();
  await developers.waitFor({ state: "hidden" });
  await searchPage.locator("#cards .card h3:focus").waitFor();
  assert.equal((await foundTitles()).length, creatorTotal, "The introduction leads to the apps each developer made");
  await searchPage.getByRole("button", { name: "필터 초기화", exact: true }).click();
  await searchPage.getByRole("button", { name: "의견 보내기", exact: true }).click();
  const feedback = searchPage.getByRole("dialog", { name: "의견 보내기", exact: true });
  const mail = async name => decodeURIComponent(await feedback.getByRole("link", { name, exact: true }).getAttribute("href"));
  assert.match(await mail("안 되는 점 알리기"), /^mailto:[^?]+@naver\.com\?subject=\[엽떡스쿨\] 안 되는 점&body=앱 이름/);
  await feedback.getByRole("button", { name: "의견 보내기 닫기", exact: true }).click();
  await searchPage.locator("#feedback-open:focus").waitFor();
  const feedbackTitle = await searchPage.locator("#cards .card h3").first().textContent();
  await searchPage.locator("#cards .card-detail").first().click();
  await searchPage.getByRole("button", { name: "이 앱 오류·의견 보내기", exact: true }).click();
  assert.ok((await mail("바라는 점 보내기")).includes(`앱: ${feedbackTitle}`), "Feedback from an app's details names the app");
  await searchPage.goBack();
  await feedback.waitFor({ state: "hidden" });
  await searchPage.locator("#detail-feedback:focus").waitFor();
  await searchPage.goBack();
  await searchPage.locator("#detail").waitFor({ state: "hidden" });
  const usageToggle = searchPage.getByRole("button", { name: /^이용 조건/ });
  const groupDevice = searchPage.getByRole("button", { name: "모둠당 기기 한 대", exact: true });
  const filterRow = () => searchPage.locator("#creators button, #usage-toggle, .catalog-selects select, #student-filter, #favorite-filter")
    .evaluateAll(items => new Set(items.map(item => Math.round(item.getBoundingClientRect().top))).size);
  assert.equal(await groupDevice.isVisible(), false);
  assert.equal(await filterRow(), 1, "The PC filters fit on one row");
  await usageToggle.click();
  await groupDevice.click();
  assert.equal(await usageToggle.innerText(), "이용 조건 1");
  assert.equal(await filterRow(), 1, "The PC filters stay on one row with a condition chosen");
  await groupDevice.click();
  await usageToggle.click();
  assert.equal(await groupDevice.isVisible(), false);
  assert.ok(await searchPage.locator("#cards .card-actions").first().evaluate(row => row.getBoundingClientRect().top + scrollY < 940), "The first apps start near the top on a PC");
  assert.ok(await searchPage.locator("#cards .card-facts").first().isVisible(), "PC cards show the grade and time");
  await searchField.fill("6학년 수학");
  const sixthGradeMaths = await foundTitles();
  assert.ok(sixthGradeMaths.length > 1 && sixthGradeMaths.every(title => ["수학 마블", "수학공작소", "매쓰 서바이벌", "생각의 갈림길 AI", "수다리 · 다섯 세계의 모험", "조준! 각도왕",
    "빙고 땅따먹기 퀴즈", "지도안 대백과", "초등 수업 대백과"].includes(title)));
  await searchField.fill("4시 40분");
  assert.deepEqual(await foundTitles(), ["4시 40분의 용사"], "A clock time is not a lesson length");
  for (const text of ["도덕", "인성", "학교폭력", "친구 관계"]) {
    await searchField.fill(text);
    const titles = await foundTitles();
    assert.deepEqual(titles.slice(0, 2).sort(), ["교실 탈출 · 사라진 우정 열쇠", "마음잇기 AI"], `${text} finds the friendship apps first`);
    // 도덕 and 학교폭력 are also covered by the teachers' libraries.
    if (["인성", "친구 관계"].includes(text)) assert.equal(titles.length, 2);
  }
  const found = text => searchPage.evaluate(text => searchApps(text).map(({ app }) => app.title), text);
  for (const [text, title] of [["핼러윈", "신나는 할로윈 안전 놀이터"], ["룰렛", "엽쌤스쿨 쉬는시간 오락실 100"], ["학폭", "교직백서 1000"], ["모둠 편성", "롤린썬더"], ["심폐소생술", "땀방울 원정대"], ["조선시대", "역사 탐험 퀘스트"], ["행동특성 및 종합의견", "담임노트"], ["신문 만들기", "쌤유 글방"], ["짝 바꾸기", "교직백서 1000"],
    ["단어", "쌤유니버스 보카"], ["학급경영", "교직백서 1000"], ["빙고게임", "빙고 땅따먹기 퀴즈"], ["글쓰기수업", "쌤유 글방"], ["회원가입 없는", "매쓰 서바이벌"],
    ["과학", "초등 수업 대백과"], ["영어", "빙고 땅따먹기 퀴즈"], ["나이스", "담임노트"], ["구석기", "역사 탐험 퀘스트"], ["경제", "건물주가 되고 싶은 선생님"], ["점수판", "엽쌤의 아시안게임 체육 수업"],
    ["새학기", "마음잇기 AI"], ["3월", "롤린썬더"], ["첫 만남", "교실 탈출 · 사라진 우정 열쇠"], ["자기소개", "엽쌤스쿨배 글쓰기 대회"], ["학급회의", "교직백서 1000"], ["학급 회의", "내일 네 컷"],
    ["진로", "초등 수업 대백과"], ["환경", "초등 수업 대백과"], ["통일", "지도안 대백과"]]) {
    assert.ok((await found(text)).includes(title), `${text} finds ${title}`);
  }
  assert.ok((await found("국어")).indexOf("쌤유 글방") < (await found("국어")).indexOf("다국어 수업자료 변환기"), "A subject comes before a title that only contains its letters");
  assert.deepEqual(await searchPage.evaluate(() => {
    const generic = new Set(["수업용", "업무용", "여가용", "기타"]);
    return apps.filter(app => app.keys.filter(key => !generic.has(key)).length < 3).map(app => app.title);
  }), [], "Every app has search words of its own");
  assert.equal((await found("국어")).at(-1), "초등 수업 대백과", "Apps that only cover a subject in part come after its own apps");
  assert.ok((await found("수학여행")).includes("전국 맛집 지도") && !(await found("수학")).includes("전국 맛집 지도"), "A school trip is not a maths app");
  assert.ok(["지도안 대백과", "초등 수업 대백과", "수학공작소", "다국어 수업자료 변환기"].includes((await found("수업 준비"))[0]), "The whole phrase comes before its words found apart");
  assert.equal((await found("수업 지도안"))[0], "지도안 대백과");
  assert.deepEqual((await found("미술 수업")).slice(0, 2).sort(), ["상상네컷", "우리들의 아트 갤러리"], "A subject lesson lists the subject's own apps first");
  assert.deepEqual((await found("랜덤 뽑기")).slice(0, 2).sort(), ["달리기 뽑기", "롤린썬더"]);
  assert.equal((await found("사회")).includes("마음잇기 AI"), false, "Social and emotional learning is not social studies");
  assert.ok(await searchPage.evaluate(() => { const start = performance.now(); searchApps(`쿵쿵${"앱".repeat(30)}`); return performance.now() - start < 1000; }), "Repeated words do not freeze the page");
  const thirdGrade = await found("3학년");
  for (const text of ["삼학년", "초3", "3학년 1학기"]) assert.deepEqual((await found(text)).sort(), [...thirdGrade].sort(), `${text} means the third grade`);
  for (const text of ["3~4학년", "3~4학년용", "3ㆍ4학년", "초3,4"]) assert.deepEqual(await found(text), await found("중학년"), `${text} means both grades`);
  assert.deepEqual(await found("5-6학년 수학"), await found("고학년 수학"));
  assert.deepEqual(await found("3-4-5학년"), [], "An unclear grade range is not guessed");
  await searchField.fill("");
  const typing = await searchPage.context().newCDPSession(searchPage);
  await searchField.focus();
  await typing.send("Input.imeSetComposition", { text: "배", selectionStart: 1, selectionEnd: 1 });
  await typing.send("Input.imeSetComposition", { text: "배구", selectionStart: 2, selectionEnd: 2 });
  await searchPage.waitForFunction(() => document.querySelector("#results").textContent === "앱 1개");
  assert.deepEqual(await foundTitles(), ["우리 모두 배구왕"], "The last Korean letter counts while it is still being typed");
  assert.equal(await searchField.inputValue(), "배구");
  await typing.send("Input.insertText", { text: "배구" });
  assert.equal(await searchField.inputValue(), "배구");
  await typing.detach();
  await searchField.fill("생기부");
  assert.deepEqual((await foundTitles()).sort(), ["교직백서 1000", "담임노트"]);
  await searchField.fill("크리스마스");
  const alternatives = searchPage.getByRole("group", { name: "이런 앱은 어때요?" });
  assert.equal(await alternatives.getByRole("button").count(), await searchPage.evaluate(() => recommendedApps.length));
  await alternatives.getByRole("button").last().click();
  await searchPage.locator("#detail-title").getByText(await searchPage.evaluate(() => byId.get(recommendedApps.at(-1)).title), { exact: true }).waitFor();
  await searchPage.keyboard.press("Escape");
  await searchPage.locator("#empty-recommended button:focus").filter({ hasText: "역사 탐험" }).waitFor();
  assert.equal(await searchField.inputValue(), "크리스마스");
  await searchField.fill("방탈춛");
  await searchPage.getByRole("button", { name: "방탈출 검색", exact: true }).click();
  await searchPage.getByRole("heading", { name: "교실 탈출 · 사라진 우정 열쇠", exact: true }).waitFor();
  await searchField.fill("피구");
  await searchPage.getByRole("button", { name: /^체육 앱 보기 \(\d+개\)$/ }).waitFor();
  await searchPage.getByRole("group", { name: "주제로 찾아보기" }).getByRole("button", { name: "국어", exact: true }).click();
  assert.equal(new URL(searchPage.url()).searchParams.get("topic"), "국어");
  assert.ok(await searchPage.locator("#cards .card").count());
  assert.equal(await searchPage.locator("#empty").isVisible(), false);
  await searchPage.getByRole("button", { name: "필터 초기화", exact: true }).click();
  await searchPage.setViewportSize({ width: 390, height: 844 });
  await searchField.fill("빙고");
  assert.ok(await firstCard.evaluate(card => {
    const box = selector => card.querySelector(selector).getBoundingClientRect();
    return box(".card-preview").bottom <= box("h3").top && box(".card-actions").top >= box("h3").bottom;
  }), "The mobile card shows its preview above the title");
  await searchField.fill("");
  const cardLayout = () => searchPage.locator("#cards .card").evaluateAll(cards => {
    const boxes = cards.map(card => card.getBoundingClientRect());
    return {
      columns: new Set(boxes.map(box => Math.round(box.left))).size,
      clipped: cards.filter(card => card.scrollWidth > card.clientWidth || [...card.querySelectorAll(".card-actions > *")].some(button => button.scrollWidth > button.clientWidth))
        .map(card => card.querySelector("h3").textContent)
    };
  });
  for (const width of [390, 320]) {
    await searchPage.setViewportSize({ width, height: 844 });
    assert.deepEqual(await cardLayout(), { columns: 2, clipped: [] }, `Phones show two cards a row at ${width}px`);
  }
  await searchPage.setViewportSize({ width: 390, height: 844 });
  await firstCard.evaluate(card => card.scrollIntoView({ block: "center", behavior: "instant" }));
  assert.ok(await firstCard.locator(".card-favorite, .card-actions .primary, .card-detail").evaluateAll(buttons => buttons.every(button => {
    const box = button.getBoundingClientRect();
    return [box.top - 4, box.bottom + 4].every(y => button.contains(document.elementFromPoint(box.x + box.width / 2, y)));
  })), "Slim card buttons keep a larger tap area");
  await searchPage.evaluate(() => document.documentElement.style.fontSize = "200%");
  assert.deepEqual(await cardLayout(), { columns: 1, clipped: [] }, "Enlarged text shows one card a row");
  await searchPage.evaluate(() => document.documentElement.style.fontSize = "");
  const subjects = searchPage.getByRole("group", { name: "과목·주제로 찾기", exact: true });
  const sports = subjects.getByRole("button", { name: "체육", exact: true });
  assert.equal(await searchPage.locator("#results").evaluate(text => text.offsetWidth), 1, "The total is not repeated before a condition is set");
  await searchPage.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  assert.ok(await sports.evaluate(button => button.getBoundingClientRect().bottom < innerHeight), "The subjects are on the first phone screen");
  await sports.click();
  assert.equal(await sports.getAttribute("aria-pressed"), "true");
  assert.deepEqual((await foundTitles()).sort(), (await searchPage.evaluate(() => apps.filter(app => app.topics.includes("체육")).map(app => app.title))).sort(), "One tap shows the apps of a subject");
  assert.ok(await searchPage.locator("#results").evaluate(text => text.offsetWidth) > 1);
  await searchPage.locator("#filter-toggle").click();
  await searchPage.locator("#grade-filter").selectOption("4");
  await subjects.getByRole("button", { name: "수학", exact: true }).click();
  assert.deepEqual(["topic", "grade"].map(key => new URL(searchPage.url()).searchParams.get(key)), ["수학", "4"], "A subject keeps the choices made in the open filter panel");
  await searchPage.getByRole("button", { name: "필터 초기화", exact: true }).click();
  for (const width of [360, 384, 412]) {
    await searchPage.setViewportSize({ width, height: 844 });
    assert.ok(await searchPage.locator("#topic-buttons, #recommended-list").evaluateAll(async rows => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return rows.every(row => row.scrollWidth > row.clientWidth && getComputedStyle(row).maskImage.includes("gradient"));
    }), `The swipeable rows fade where more buttons follow at ${width}px`);
  }
  await searchPage.setViewportSize({ width: 390, height: 844 });
  await searchField.fill("배구");
  await subjects.getByRole("button", { name: "국어", exact: true }).click();
  await searchPage.getByRole("button", { name: /^국어 앱 보기 \(\d+개\)$/ }).click();
  assert.equal((await foundTitles()).length, await searchPage.evaluate(() => apps.filter(app => app.topics.includes("국어")).length), "A subject with no match for the typed word offers all of its apps");
  await searchPage.getByRole("button", { name: "필터 초기화", exact: true }).click();
  const landscape = await browser.newContext({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });
  const landscapePage = await landscape.newPage();
  await landscapePage.goto(searchPage.url().split("?")[0], { waitUntil: "domcontentloaded" });
  await landscapePage.locator("#topic-buttons.has-more").waitFor();
  assert.ok(await landscapePage.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "A phone on its side shows the whole page width");
  await landscape.close();
  await searchPage.locator("#recommended-list").evaluate(row => { row.scrollLeft = row.scrollWidth; });
  await searchPage.locator("#recommended-list:not(.has-more)").waitFor();
  await searchPage.locator("#recommended-list").evaluate(row => { row.scrollLeft = 0; });
  assert.ok(await searchPage.evaluate(() => apps.every(app => app.steps?.length >= 2 && !/^자세한 이용 조건은 원본/.test(app.note ?? ""))), "Every app explains how to start");
  await searchField.fill("건물주");
  await searchPage.getByRole("button", { name: "건물주가 되고 싶은 선생님 활용 보기", exact: true }).click();
  const detail = searchPage.locator("#detail");
  const lessonFile = detail.getByRole("region", { name: "수업 자료", exact: true }).getByRole("link", { name: /^지도안·활동지/ });
  assert.match(await lessonFile.getAttribute("href"), /\.docx$/, "Lesson files have a named button");
  assert.equal(await detail.locator("#detail-grade a, #detail-duration a").count(), 0);
  assert.ok(await detail.locator("#detail-tip").evaluate(tip => tip.getBoundingClientRect().top < document.querySelector("#detail-steps").getBoundingClientRect().top), "The classroom idea comes before the first steps");
  await searchPage.keyboard.press("Escape");
  await detail.waitFor({ state: "hidden" });
  await searchField.fill("");
  assert.equal(await searchPage.evaluate(async () => {
    const field = document.querySelector("input[type=search]");
    const opener = document.querySelector("#cards .card-detail");
    opener.focus();
    opener.click();
    await new Promise(resolve => setTimeout(resolve, 50));
    const left = new Promise(resolve => addEventListener("popstate", () => { field.focus(); resolve(); }, { once: true }));
    detail.dispatchEvent(new Event("cancel", { cancelable: true }));
    await left;
    await new Promise(resolve => setTimeout(resolve, 100));
    return !detail.open && document.activeElement === field;
  }), true, "Closing the details does not take the focus back from the search field");
  const recommended = searchPage.getByRole("region", { name: await searchPage.evaluate(() => recommendations.title) });
  await recommended.getByRole("button", { name: /^교실 탈출/ }).click();
  await searchPage.locator("#detail-title").filter({ hasText: /^교실 탈출 · 사라진 우정 열쇠$/ }).waitFor();
  for (const position of ["start", "end"]) {
    await searchPage.locator("#detail").evaluate((dialog, end) => dialog.scrollTo({ top: end ? dialog.scrollHeight : 0, behavior: "instant" }), position === "end");
    assert.ok(await searchPage.locator("#detail-link, #detail-share").evaluateAll(buttons => buttons.every(button => {
      const box = button.getBoundingClientRect();
      const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      return button.contains(hit) && box.bottom <= document.querySelector("#detail").getBoundingClientRect().bottom;
    })), `Open and share stay in reach at the ${position} of the details`);
  }
  assert.ok(await searchPage.locator("#detail-link-check").evaluate(text =>
    text.getBoundingClientRect().bottom <= document.querySelector("#detail-link").getBoundingClientRect().top), "The last details clear the pinned buttons");
  await searchPage.evaluate(() => document.documentElement.style.fontSize = "200%");
  assert.ok(await searchPage.locator("#detail-link, #detail-share").evaluateAll(buttons => buttons.every(button =>
    button.scrollWidth <= button.clientWidth && button.closest("dialog").scrollWidth <= button.closest("dialog").clientWidth)), "Enlarged text fits the pinned buttons");
  await searchPage.evaluate(() => document.documentElement.style.fontSize = "");
  await searchPage.keyboard.press("Escape");
  await searchPage.locator("#recommended-list button:focus").filter({ hasText: "교실 탈출" }).waitFor();
  assert.ok(await searchPage.evaluate(() => [usualRecommendations, ...seasonalRecommendations].every(({ ids }) => ids.length === 4 && ids.every(id =>
    byId.has(id) && studentURL(byId.get(id)) && planningByApp[id]?.grade && planningByApp[id]?.duration?.short))), "Recommended apps have a student link, grade and time");
  await searchPage.evaluate(() => { window.printed = 0; window.print = () => { window.printed++; }; showStudentQR({ app: byId.get("math-comic") }); });
  await searchPage.getByRole("button", { name: "한 장으로 인쇄하기", exact: true }).click();
  await searchPage.waitForFunction(() => window.printed === 1);
  await searchPage.emulateMedia({ media: "print" });
  assert.deepEqual(await searchPage.evaluate(() => [...document.body.children].filter(item => item.getClientRects().length).map(item => item.id)), ["qr-sheet"], "Only the QR sheet is printed");
  assert.equal(await searchPage.locator("#qr-sheet h2").innerText(), "우리 학교 지하에 12층이 있다고?!");
  await searchPage.emulateMedia({ media: null });
  await searchPage.keyboard.press("Escape");
  await searchPage.locator("#lesson-qr-dialog").waitFor({ state: "hidden" });
  await searchField.fill("빙고");
  await recommended.waitFor({ state: "hidden" });
  await searchField.fill("");
  const listTop = () => searchPage.locator("#cards").evaluate(list => Math.round(list.getBoundingClientRect().top + scrollY));
  const topBefore = await listTop();
  for (const index of [0, 1, 2]) await searchPage.locator("#cards .card-favorite").nth(index).click();
  assert.ok(await searchPage.locator("#quick-list li").evaluateAll(items => items.length === 3
    && new Set(items.map(item => Math.round(item.getBoundingClientRect().top))).size === 1), "Saved apps share one swipeable row on phones");
  assert.ok(await listTop() - topBefore <= 100, "Saving apps moves the list by one row");
  assert.ok(await searchPage.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  for (const index of [0, 1, 2]) await searchPage.locator("#cards .card-favorite").nth(index).click();
  for (const width of [320, 384]) {
    await searchPage.setViewportSize({ width, height: 693 });
    assert.ok(await searchPage.locator("#cards .tteok").evaluateAll(links => links.every(link => {
      const range = document.createRange();
      range.selectNodeContents(link);
      const label = range.getBoundingClientRect();
      const box = link.getBoundingClientRect();
      const side = parseFloat(getComputedStyle(link).borderInlineStartWidth);
      return getComputedStyle(link).borderImageSource.startsWith("url(") && label.left >= box.left + side && label.right <= box.right - side
        && (link.textContent !== "앱 열기" || label.height < 30);
    })), "The open label fits on the rice cake");
    assert.ok(await searchPage.locator("#cards .card-detail").evaluateAll(buttons => buttons.every(button => {
      const range = document.createRange();
      range.selectNodeContents(button);
      const label = range.getBoundingClientRect();
      const box = button.getBoundingClientRect();
      const side = parseFloat(getComputedStyle(button).borderInlineStartWidth);
      return label.left >= box.left + side && label.right <= box.right - side && box.height >= 36;
    })), "The plain rice cakes keep their label clear of the rounded ends");
  }
  for (const [width, height] of [[1366, 768], [1000, 768], [384, 693]]) {
    await searchPage.setViewportSize({ width, height });
    assert.ok(await searchPage.evaluate(() => document.querySelector(".catalog-title-row").getBoundingClientRect().top
      >= document.querySelector(".hero").getBoundingClientRect().bottom), `The list title sits below the wavy edge at ${width}px`);
    const icons = await searchPage.locator("#cards .card-icon").evaluateAll(images => Promise.all(images.map(async image => {
      image.loading = "eager";
      await image.decode();
      const title = image.parentElement.querySelector("h3");
      const range = document.createRange();
      range.selectNodeContents(title);
      const box = image.getBoundingClientRect();
      const overlaps = [...range.getClientRects()].some(line => line.left < box.right && line.top < box.bottom - 2 && line.bottom > box.top + 2);
      const cropped = image.naturalWidth !== 186 || image.naturalHeight !== 132 || getComputedStyle(image).objectFit !== "contain" || getComputedStyle(image).borderRadius !== "0px";
      return { title: title.textContent, alt: image.alt, problem: cropped || overlaps || title.scrollWidth > title.clientWidth + 1 };
    })));
    assert.ok(icons.length === await searchPage.evaluate(() => appIcons.size) && icons.some(icon => icon.title === "교실 탈출 · 사라진 우정 열쇠"), "Apps with a mascot show it beside the title");
    assert.deepEqual(icons.filter(icon => icon.problem || icon.alt), [], `Mascot icons show the whole drawing and leave the title readable at ${width}px`);
  }
  const cardFacts = title => searchPage.locator("#cards .card").filter({ has: searchPage.getByRole("heading", { name: title, exact: true }) }).locator(".card-facts li:visible").allInnerTexts();
  assert.deepEqual(await cardFacts("화재 탈출 넘버원"), ["1~6학년", "3분 또는 40분", "가로 화면"]);
  assert.deepEqual(await cardFacts("쌤유 글방"), ["3~6학년", "40분 권장"]);
  assert.deepEqual(await cardFacts("롤린썬더"), ["1~6학년", "한 판 1분 이내 권장", "교사 로그인"], "Cards warn about a sign-in before the app is opened");
  assert.deepEqual(await searchPage.evaluate(() => Object.keys(cardNotices).filter(id => !byId.has(id))), []);
  assert.ok(await searchPage.evaluate(() => !searchApps("").some(entry => ["math-marvel", "thinking", "math-studio"].includes(entry.app.id)
    && matchesFilters(entry, readCatalogFilters(new URLSearchParams("duration=5"))))), "A time limit for one question is not a five minute activity");
  assert.deepEqual(await cardFacts("조준! 각도왕"), ["4~6학년 권장", "가로 화면"]);
  assert.deepEqual(await cardFacts("슉쇽"), ["선생님용", "PC용"]);
  assert.deepEqual(await cardFacts("담임노트"), ["선생님용"]);
  assert.deepEqual(await cardFacts("달리기 뽑기"), ["1~6학년", "한 판 1분 이내 권장"], "Recommended values are marked once");
  assert.ok(await searchPage.locator("#cards .card-facts").evaluateAll(lists => lists.every(list => list.innerText.trim())), "Every card shows its details or teacher label");
  await searchPage.evaluate(() => document.documentElement.style.fontSize = "200%");
  assert.ok(await searchPage.locator("#recommended-list button").evaluateAll(buttons =>
    buttons.every(button => button.scrollHeight <= button.clientHeight + 1)), "Enlarged text stays inside the recommended apps");
  assert.ok(await searchPage.locator(".hero h1, .hero .partners, .hero .intro, .site-nav > :not([hidden])").evaluateAll(items => items.every(item => {
    const box = item.getBoundingClientRect();
    const image = document.querySelector(".hero-visual").getBoundingClientRect();
    return box.right <= innerWidth && (box.right <= image.left || box.top >= image.bottom || box.bottom <= image.top);
  })), "Enlarged text stays on screen and clear of the hero picture");
  await searchPage.evaluate(() => document.documentElement.style.fontSize = "");
  await searchPage.locator("#scroll-tools").waitFor({ state: "hidden" });
  await searchPage.locator("#cards .card").nth(20).scrollIntoViewIfNeeded();
  const scrollTools = searchPage.locator("#scroll-tools");
  await scrollTools.waitFor();
  assert.ok(await scrollTools.evaluate(tools => tools.offsetWidth <= 84 && tools.offsetHeight <= 38), "The floating buttons stay small");
  assert.ok(await scrollTools.locator("button:visible").evaluateAll(buttons => buttons.every(button => {
    const box = button.getBoundingClientRect();
    return [box.top - 3, box.bottom + 3].every(y => button.contains(document.elementFromPoint(box.x + box.width / 2, y)));
  })), "The floating buttons keep a larger tap area");
  await searchPage.getByRole("button", { name: "맨 위로", exact: true }).click();
  await searchPage.waitForFunction(() => scrollY === 0);
  await searchPage.locator("#cards .card").nth(20).scrollIntoViewIfNeeded();
  await searchPage.locator("#scroll-search").click();
  await searchPage.locator("#search:focus").waitFor();
  assert.ok(await searchField.evaluate(input => input.getBoundingClientRect().top >= 0 && input.getBoundingClientRect().bottom <= innerHeight));
  await searchPage.locator("#scroll-tools").waitFor({ state: "hidden" });
  await searchPage.close();
  // The link audit exercises the original server. This test controls that response to verify the local flow.
  await context.route(original, route => route.fulfill({ contentType: "text/html; charset=utf-8", body: `<h1>${mission}</h1>` }));
  for (const filters of [{ grade: "5", duration: "25" }, { grade: "3", duration: "10" }]) {
    const mismatch = await openPage(context, { q: mission, ...filters });
    await mismatch.locator("#results").filter({ hasText: /^앱 0개$/ }).waitFor();
    await mismatch.close();
  }
  const page = await openPage(context, { q: "책숲 하루 일기", grade: "4", duration: "15" });
  const result = page.locator(`.card-activity-results [data-step-key="${step}"]`);
  await result.waitFor();
  assert.equal(await result.locator("strong").innerText(), mission);
  assert.match(await result.locator("small").innerText(), /3·4학년.*15분/);
  assert.equal(await result.getByRole("link", { name: /활동 열기/ }).getAttribute("href"), original);
  await result.getByRole("button", { name: mission + " 묶음에 담기", exact: true }).click();
  const picker = page.locator("#detail-lesson-dialog");
  await picker.waitFor();
  assert.equal(await page.locator("#detail-lesson-activity").inputValue(), step);
  await picker.getByRole("textbox", { name: "새 묶음 이름", exact: true }).fill(lessonName);
  await picker.getByRole("button", { name: "담기", exact: true }).click();
  await picker.waitFor({ state: "hidden" });
  await page.locator("#detail-link-check").filter({ hasText: /최근 자동 점검.*학생 입장 링크 확인/ }).waitFor();
  await page.getByRole("button", { name: "이 묶음 열기", exact: true }).click();
  const entry = activeLesson(page);
  assert.deepEqual(await entry.locator(".lesson-order a").evaluateAll(items => items.map(item => item.dataset.stepKey)), [step]);
  const lessonId = await entry.getAttribute("data-id");
  await addClass(entry, classOne);
  const preparation = entry.locator(".lesson-preparation");
  await preparation.locator("summary").click();
  await preparation.locator(".lesson-qr-cache-status").filter({ hasText: /^오프라인 QR 저장 완료 · 2\/2개$/ }).waitFor();
  const deviceCheck = preparation.getByRole("checkbox", { name: "수업 기기 준비 확인", exact: true });
  await deviceCheck.check();
  const [activity] = await Promise.all([context.waitForEvent("page"), entry.locator('[data-lesson-run="start"]').click()]);
  await activity.waitForURL(original);
  await activity.getByRole("heading", { name: mission }).waitFor();
  await activity.close();
  await selectedClass(entry).filter({ hasText: classOne + " · 1/1단계" }).waitFor({ state: "attached" });
  const firstClassId = await entry.locator(".lesson-class-select").inputValue();
  await addClass(entry, classTwo);
  const secondClassId = await entry.locator(".lesson-class-select").inputValue();
  assert.equal(await preparation.evaluate(details => details.open), false);
  await preparation.locator("summary").click();
  assert.equal(await deviceCheck.isChecked(), false);
  await entry.locator(".lesson-class-select").selectOption(firstClassId);
  assert.equal(await deviceCheck.isChecked(), true);
  await entry.locator(".lesson-class-select").selectOption(secondClassId);

  const home = await openPage(context);
  await home.waitForFunction(async () => navigator.serviceWorker.controller &&
    (await caches.open("yd-school-lesson-qr")).match(new URL("./assets/qr-reading-forest-empathy-34-writing.png", location.href)));
  const network = await context.newCDPSession(home);
  await network.send("Network.enable");
  await network.send("Network.setCacheDisabled", { cacheDisabled: true });
  if (local) {
    serverDown = true;
    try {
      assert.equal((await home.reload({ waitUntil: "domcontentloaded" })).status(), 200, "A server error must fall back to the saved page");
      await home.locator("#cards .card").first().waitFor();
      assert.equal(await home.evaluate(() => fetch("./not-saved.json").then(({ status }) => status)), 503);
    } finally {
      serverDown = false;
    }
    serverDelay = 9000;
    try {
      const start = Date.now();
      await home.reload({ waitUntil: "domcontentloaded" });
      await home.locator("#cards .card").first().waitFor();
      assert.ok(Date.now() - start < 7000, "A slow network shows the saved page without the wait");
    } finally {
      serverDelay = 0;
    }
  }
  await context.setOffline(true);
  await home.reload({ waitUntil: "domcontentloaded" });
  assert.equal(await home.evaluate(async () => {
    const probe = new URL("./assets/qr-reading-forest-empathy-34-writing.png", location.href);
    probe.searchParams.set("offline-check", String(Date.now()));
    return fetch(probe, { cache: "no-store" }).then(() => true, () => false);
  }), false, "An uncached request must fail while offline");
  await home.locator("#recent-lesson-stage").filter({ hasText: classOne + " · 1/1단계 · " + mission }).waitFor();
  await home.getByRole("button", { name: "최근 수업 이어서", exact: true }).click();
  const projector = presentation(home);
  await projector.locator(".lesson-presentation-current").filter({ hasText: mission }).waitFor();
  await selectedClass(projector).filter({ hasText: classOne + " · 1/1단계" }).waitFor({ state: "attached" });
  const qr = projector.locator(".lesson-presentation-qr img");
  await qr.waitFor();
  assert.ok(await qr.evaluate(async image => { await image.decode(); return image.naturalWidth > 0; }));
  await projector.getByRole("button", { name: "학급 입장", exact: true }).click();
  assert.equal(await qr.getAttribute("src"), "./assets/qr-reading-forest.png");
  assert.ok(await qr.evaluate(async image => { await image.decode(); return image.naturalWidth > 0; }));
  await projector.getByRole("button", { name: "활동 읽기", exact: true }).click();
  assert.match(await qr.getAttribute("src"), /empathy-34-writing/);
  await context.setOffline(false);

  const time = projector.locator(".lesson-timer-time");
  assert.equal(await time.innerText(), "15:00");
  await projector.getByRole("button", { name: "1분 추가", exact: true }).click();
  assert.equal(await time.innerText(), "16:00");
  await projector.getByRole("button", { name: "타이머 시작", exact: true }).click();
  await home.waitForFunction(() => document.querySelector("#lesson-presentation-dialog .lesson-timer-time").value !== "16:00");
  await projector.getByRole("button", { name: "타이머 일시정지", exact: true }).click();
  const paused = await time.innerText();
  assert.ok(paused < "16:00");
  await home.reload({ waitUntil: "domcontentloaded" });
  await selectedClass(projector).filter({ hasText: classOne + " · 1/1단계" }).waitFor({ state: "attached" });
  assert.equal(await time.innerText(), paused);
  await projector.locator(".lesson-class-select").selectOption(secondClassId);
  assert.equal(await time.innerText(), "15:00");
  await projector.locator(".lesson-class-select").selectOption(firstClassId);
  assert.equal(await time.innerText(), paused);
  await projector.getByRole("button", { name: "타이머 초기화", exact: true }).click();
  assert.equal(await time.innerText(), "15:00");
  await projector.getByRole("button", { name: "묶음으로 돌아가기", exact: true }).click();
  await projector.waitFor({ state: "hidden" });
  const library = lessonDialog(home);
  await library.waitFor();
  const teacherLesson = home.locator(`#lesson-list .lesson-bundle[data-id="${lessonId}"]`);
  await teacherLesson.getByRole("button", { name: "수업 마치기", exact: true }).click();
  const history = teacherLesson.locator(".lesson-session-history");
  await history.getByText("완료한 차시 1개", { exact: true }).click();
  await history.getByRole("listitem").filter({ hasText: `${classOne} · ${mission}` }).waitFor();
  assert.ok(await history.locator("time").getAttribute("datetime"));
  const [restarted] = await Promise.all([context.waitForEvent("page"), teacherLesson.getByRole("link", { name: /처음부터 다시 시작/ }).click()]);
  await restarted.waitForURL(original);
  await restarted.close();
  await selectedClass(teacherLesson).filter({ hasText: classOne + " · 1/1단계" }).waitFor({ state: "attached" });
  assert.equal(await history.getByRole("listitem").count(), 1);
  const [download] = await Promise.all([home.waitForEvent("download"),
    teacherLesson.getByRole("button", { name: lessonName + " 진행 기록 백업", exact: true }).click()]);
  const backupPath = await download.path();
  const saved = JSON.parse(await readFile(backupPath, "utf8"));
  assert.equal(saved.selectedClass, classOne);
  assert.equal(saved.classes.find(item => item.name === classOne).progress.stepKey, step);
  assert.equal(saved.classes.find(item => item.name === classTwo).progress, null);

  await teacherLesson.getByRole("button", { name: lessonName + " 복제", exact: true }).click();
  assert.equal(await home.locator("#lesson-name").inputValue(), lessonName + " 복사본");
  await home.getByRole("button", { name: "묶음 저장", exact: true }).click();
  await library.getByRole("searchbox", { name: "묶음 이름 검색", exact: true }).fill("복사본");
  assert.equal(await library.locator(".lesson-bundle").count(), 1);
  const copy = activeLesson(home);
  assert.deepEqual(await copy.locator(".lesson-class-select option").allTextContents(), ["기본 진행 · 시작 전"]);
  assert.deepEqual(await copy.locator(".lesson-order a").evaluateAll(items => items.map(item => item.dataset.stepKey)), [step]);
  await library.getByRole("searchbox", { name: "묶음 이름 검색", exact: true }).fill("");
  const navigation = library.getByRole("navigation", { name: "수업 묶음 목록" });
  const oldRail = navigation.locator(`button[data-lesson-id="${lessonId}"]`);
  assert.equal(await navigation.getByRole("button").count(), 2);
  assert.ok((await navigation.boundingBox()).x < (await copy.boundingBox()).x);
  await oldRail.click();
  assert.equal(await oldRail.getAttribute("aria-current"), "true");
  assert.equal(await activeLesson(home).locator(".lesson-bundle-heading").innerText(), lessonName);
  assert.match(await oldRail.innerText(), /점검용 1반 · 1\/1단계/);
  await teacherLesson.getByRole("button", { name: lessonName + " 보관", exact: true }).click();
  assert.equal(await teacherLesson.count(), 0);
  assert.equal(await library.locator("#lesson-library-backup").isVisible(), false);
  await library.locator(".lesson-library-transfer summary").click();
  assert.ok(await library.getByRole("button", { name: "묶음 가져오기", exact: true }).isVisible());
  const [wholeDownload] = await Promise.all([home.waitForEvent("download"), library.getByRole("button", { name: "전체 백업", exact: true }).click()]);
  const wholeBackupPath = await wholeDownload.path();
  const wholeBackup = JSON.parse(await readFile(wholeBackupPath, "utf8"));
  assert.equal(wholeBackup.bundles.length, 2);
  const archivedBundle = wholeBackup.bundles.find(item => item.sourceId === lessonId);
  assert.equal(archivedBundle.archived, true);
  assert.equal(archivedBundle.sessions.length, 1);
  assert.ok(archivedBundle.classes.find(item => item.name === classOne).checklist.checked.includes("devices"));
  const noRecent = await openPage(context);
  assert.equal(await noRecent.locator("#recent-lesson").isVisible(), false);
  await noRecent.close();
  await library.getByRole("button", { name: "보관함", exact: true }).click();
  await teacherLesson.getByRole("list", { name: "보관한 반별 진행 기록" }).getByText(classOne + " · 1/1단계").waitFor();
  await teacherLesson.getByRole("button", { name: lessonName + " 다시 사용", exact: true }).click();
  assert.equal(await teacherLesson.getByRole("button", { name: "수업 진행 화면", exact: true }).isVisible(), true);

  const anotherContext = await newContext();
  const other = await openPage(anotherContext);
  await other.locator("#lesson-bundles-open").click();
  await other.locator(".lesson-library-transfer summary").click();
  const [chooser] = await Promise.all([other.waitForEvent("filechooser"), other.getByRole("button", { name: "진행 기록 복원", exact: true }).click()]);
  await chooser.setFiles(backupPath);
  const restore = other.locator("#lesson-backup-dialog");
  await restore.getByText(classOne + " · 1/1단계", { exact: true }).waitFor();
  await restore.getByRole("button", { name: "이 기록 복원하기", exact: true }).click();
  await restore.waitFor({ state: "hidden" });
  const restored = activeLesson(other);
  await selectedClass(restored).filter({ hasText: classOne + " · 1/1단계" }).waitFor({ state: "attached" });
  assert.equal(await restored.locator('[data-lesson-run="resume"]').getAttribute("href"), original);

  await other.locator("#lesson-templates-open").click();
  const templates = other.locator("#lesson-templates-dialog");
  assert.equal(await templates.locator(".lesson-template").count(), 5);
  for (const [name, minutes] of [
    ["초등 3~4학년 수학 마블 복습", 15], ["초등 5학년 사회 역사 정거장 탐구", 35], ["초등 3~4학년 화재 대피 안전교육", 10]
  ]) {
    await templates.locator(".lesson-template").filter({ hasText: name }).getByText(new RegExp(`예상 ${minutes}분`)).waitFor();
  }
  await templates.getByRole("button", { name: "초등 3~4학년 수학 마블 복습 내 묶음으로 복사", exact: true }).click();
  assert.equal(await other.locator('[data-lesson-plan="assignedMinutes"]').inputValue(), "10");
  await other.locator("#lesson-plan-time").filter({ hasText: /예상 15분/ }).waitFor();

  const wholeContext = await newContext();
  const imported = await openPage(wholeContext);
  await imported.locator("#lesson-bundles-open").click();
  const importedLibrary = lessonDialog(imported);
  const wholeRestore = imported.locator("#lesson-backup-dialog");
  await importedLibrary.locator(".lesson-library-transfer summary").click();
  for (let attempt = 0; attempt < 2; attempt++) {
    const [wholeChooser] = await Promise.all([imported.waitForEvent("filechooser"),
      importedLibrary.getByRole("button", { name: "진행 기록 복원", exact: true }).click()]);
    await wholeChooser.setFiles(wholeBackupPath);
    await wholeRestore.getByText("수업 묶음 2개 · 보관함 1개 · 완료한 차시 1개", { exact: true }).waitFor();
    await wholeRestore.getByRole("button", { name: "전체 복원하기", exact: true }).click();
    await wholeRestore.waitFor({ state: "hidden" });
    await importedLibrary.locator(".lesson-bundle-heading").filter({ hasText: lessonName + " 복사본" }).waitFor();
    assert.equal(await importedLibrary.locator(".lesson-bundle").count(), 1);
  }
  await importedLibrary.getByRole("button", { name: "보관함", exact: true }).click();
  assert.equal(await importedLibrary.locator(".lesson-bundle").count(), 1);
  const importedBundle = importedLibrary.locator(`.lesson-bundle[data-id="${lessonId}"]`);
  if (!await importedBundle.evaluate(element => element.open)) await importedLibrary.locator(`#lesson-library-nav button[data-lesson-id="${lessonId}"]`).click();
  await importedBundle.getByText("완료한 차시 1개", { exact: true }).click();
  await importedBundle.getByRole("list", { name: "완료한 차시 기록" }).getByText(`${classOne} · ${mission}`, { exact: false }).waitFor();
  await importedBundle.getByText("완료 1개 · 건너뜀 0개", { exact: true }).click();
  assert.match(await importedBundle.getByRole("list", { name: "차시 활동 기록" }).innerText(), new RegExp(`${mission}.*완료`));
  await importedBundle.getByRole("button", { name: lessonName + " 다시 사용", exact: true }).click();
  await importedBundle.locator(".lesson-preparation summary").click();
  assert.equal(await importedBundle.getByRole("checkbox", { name: "수업 기기 준비 확인", exact: true }).isChecked(), true);
  const fixture = { browser, site, newContext, openPage };
  await checkActivityStudent(fixture);
  await checkLessonEditing(fixture);
  await checkLessonRecovery(fixture);
  await checkLessonClosing(fixture);
  await checkClassroomViews(fixture);
  assert.deepEqual(errors, []);
  console.log(`${local ? "Local" : "Published"} PC Chrome: search focus, activity links and QR, offline recovery, timers, class progress, backups and lesson templates passed.`);
} finally {
  await browser.close();
  if (local) await new Promise(resolve => server.close(resolve));
}
