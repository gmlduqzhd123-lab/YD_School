import assert from "node:assert/strict";

export async function checkLessonRecovery({ newContext, openPage }) {
  const context = await newContext({ width: 1024, height: 576 });
  try {
    const first = "https://reading-blush-zeta.vercel.app/missions/empathy-34-question";
    const second = "https://reading-blush-zeta.vercel.app/missions/courage-34-writing";
    let secondUnavailable = false;
    for (const url of [first, second]) {
      await context.route(url, route => {
        const unavailable = url === second && secondUnavailable;
        return route.fulfill({ status: unavailable ? 503 : 200, contentType: "text/html",
          body: unavailable ? "<title>Unavailable activity</title>" : "<title>Activity</title>" });
      });
    }
    const page = await openPage(context);
    const presentation = page.locator("#lesson-presentation-dialog");
    const rows = page.locator("#lesson-list .lesson-bundle[open]");
    const selected = presentation.locator(".lesson-class-select option:checked");
    const clock = presentation.locator(".lesson-timer-time");
    const retry = presentation.locator('[data-lesson-run="retry"]');
    const next = presentation.locator('[data-lesson-run="next"]');
    const start = presentation.locator('[data-lesson-run="start"]');
    const dock = presentation.locator("#lesson-presentation-action-dock");
    async function openActivity(link, url, title = "Activity") {
      const [tab] = await Promise.all([context.waitForEvent("page"), link.click()]);
      await tab.waitForURL(url);
      assert.equal(await tab.title(), title);
      await tab.close();
      await page.bringToFront();
    }
    async function setOffline(offline) {
      await context.setOffline(offline);
      await page.waitForFunction(expected => navigator.onLine === expected, !offline);
    }
    await page.locator("#lesson-bundles-open").click();
    await page.locator("#lesson-templates-open").click();
    await page.getByRole("button", { name: "초등 3학년 독서 활동 내 묶음으로 복사", exact: true }).click();
    await page.getByRole("button", { name: "묶음 저장", exact: true }).click();
    const lessonId = await rows.getAttribute("data-id");
    // Existing installations can have a single timer instead of per-step timers.
    await page.evaluate(id => {
      localStorage.setItem("yeoptteok-school-lesson-timer:" + id,
        JSON.stringify({ stepKey: "reading-forest:empathy-34-question", planned: 600, remainingMs: 660000, endsAt: 0, started: true }));
    }, lessonId);
    await rows.getByRole("button", { name: "수업 진행 화면", exact: true }).click();
    assert.equal(await clock.innerText(), "11:00");
    await presentation.getByRole("button", { name: "전자칠판 전체 화면", exact: true }).click();
    const exit = presentation.getByRole("button", { name: "전체 화면 나가기", exact: true });
    await exit.waitFor();
    const connection = dock.locator(".lesson-connection");
    await setOffline(true);
    await start.click();
    await connection.locator(".lesson-recovery-status").filter({ hasText: /오프라인.*그때 어떤 마음/ }).waitFor();
    assert.equal(await retry.isVisible(), false);
    assert.match(await selected.textContent(), /시작 전/);
    assert.equal(context.pages().length, 1);
    assert.equal(await clock.innerText(), "11:00");
    await setOffline(false);
    await dock.locator('[data-lesson-run="retry"]').waitFor();
    assert.equal(await start.isVisible(), false);
    const reconnectLayout = await dock.evaluate(element => {
      const dock = element.getBoundingClientRect();
      const retry = element.querySelector('[data-lesson-run="retry"]').getBoundingClientRect();
      const status = element.querySelector(".lesson-recovery-status").getBoundingClientRect();
      const body = document.querySelector("#lesson-presentation-body");
      const qr = body.querySelector(".lesson-presentation-qr img").getBoundingClientRect();
      body.scrollTop = body.scrollHeight;
      const afterScroll = element.getBoundingClientRect().top;
      body.scrollTop = 0;
      return { top: dock.top, bottom: dock.bottom, viewport: [innerWidth, innerHeight], afterScroll,
        retryTop: retry.top, retryBottom: retry.bottom, statusTop: status.top, statusBottom: status.bottom, qrBottom: qr.bottom };
    });
    assert.deepEqual(reconnectLayout.viewport, [1024, 576]);
    assert.ok(Math.abs(reconnectLayout.bottom - reconnectLayout.viewport[1]) <= 1);
    assert.ok(reconnectLayout.retryTop >= reconnectLayout.top && reconnectLayout.retryBottom <= reconnectLayout.bottom);
    assert.ok(reconnectLayout.statusTop >= reconnectLayout.top && reconnectLayout.statusBottom <= reconnectLayout.bottom);
    assert.ok(reconnectLayout.qrBottom <= reconnectLayout.top);
    assert.equal(reconnectLayout.afterScroll, reconnectLayout.top);
    await openActivity(retry, first);
    await selected.filter({ hasText: /1\/2단계/ }).waitFor({ state: "attached" });
    await connection.waitFor({ state: "hidden" });
    // Opening the activity can end native fullscreen at any moment, and the same button turns it back on.
    // Find and press it in one step so that a late click cannot re-enter fullscreen.
    assert.ok(await presentation.evaluate(dialog => {
      const exit = [...dialog.querySelectorAll("button")].find(button => button.textContent === "전체 화면 나가기");
      if (!exit) return true;
      const box = exit.getBoundingClientRect();
      if (!exit.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2))) return false;
      exit.click();
      return true;
    }), "The exit button stays within reach");
    await presentation.getByRole("button", { name: "전자칠판 전체 화면", exact: true }).waitFor();
    const classSelect = presentation.locator(".lesson-class-select");
    await presentation.getByRole("button", { name: "반 추가", exact: true }).click();
    await presentation.getByRole("textbox", { name: "반 이름", exact: true }).fill("2반");
    await presentation.getByRole("button", { name: "반 저장", exact: true }).click();
    const otherClass = await classSelect.inputValue();
    assert.equal(await clock.innerText(), "10:00");
    await classSelect.selectOption("");
    await presentation.getByRole("button", { name: "타이머 시작", exact: true }).click();
    await page.waitForFunction(() => document.querySelector("#lesson-presentation-dialog .lesson-timer-time").value !== "11:00");
    await setOffline(true);
    await presentation.locator('[data-lesson-run="resume"]').click();
    await presentation.locator(".lesson-recovery-status").filter({ hasText: /오프라인.*그때 어떤 마음/ }).waitFor();
    assert.equal(context.pages().length, 1);
    await next.click();
    await presentation.locator(".lesson-recovery-status").filter({ hasText: /오프라인.*주인공에게/ }).waitFor();
    assert.match(await selected.textContent(), /1\/2단계/);
    assert.equal(await presentation.getByRole("button", { name: "타이머 일시정지", exact: true }).isVisible(), true);
    assert.equal(context.pages().length, 1);
    await classSelect.selectOption(otherClass);
    await start.click();
    await presentation.locator(".lesson-recovery-status").filter({ hasText: /오프라인.*그때 어떤 마음/ }).waitFor();
    await classSelect.selectOption("");
    await setOffline(false);
    await page.reload({ waitUntil: "domcontentloaded" });
    await retry.waitFor();
    assert.equal(await retry.getAttribute("href"), second);
    assert.equal(await next.isVisible(), false);
    await classSelect.selectOption(otherClass);
    assert.equal(await retry.getAttribute("href"), first);
    assert.equal(await start.isVisible(), false);
    await classSelect.selectOption("");

    secondUnavailable = true;
    await openActivity(retry, second, "Unavailable activity");
    await selected.filter({ hasText: /2\/2단계/ }).waitFor({ state: "attached" });
    const failed = presentation.getByRole("button", { name: "활동이 안 열렸어요", exact: true });
    await failed.click();
    await selected.filter({ hasText: /1\/2단계/ }).waitFor({ state: "attached" });
    await presentation.getByRole("button", { name: "타이머 시작", exact: true }).waitFor();
    await retry.waitFor();
    assert.equal(await next.isVisible(), false);
    assert.equal(await retry.getAttribute("href"), second);
    secondUnavailable = false;
    await openActivity(retry, second);
    assert.equal(await clock.innerText(), "15:00");
    await classSelect.selectOption(otherClass);
    assert.equal(await retry.getAttribute("href"), first);
    await classSelect.selectOption("");
    await page.reload({ waitUntil: "domcontentloaded" });
    await selected.filter({ hasText: /2\/2단계/ }).waitFor({ state: "attached" });
    await presentation.locator("[data-lesson-undo]").click();
    const [minutes, seconds] = (await clock.innerText()).split(":").map(Number);
    assert.ok(minutes * 60 + seconds > 600 && minutes * 60 + seconds < 660);
    assert.ok(await presentation.getByRole("button", { name: "타이머 시작", exact: true }).isVisible());
    await openActivity(next, second);
    await presentation.getByRole("button", { name: "1분 추가", exact: true }).click();
    await presentation.getByRole("button", { name: "5분 추가", exact: true }).click();
    assert.equal(await clock.innerText(), "21:00");
    await presentation.getByRole("button", { name: "10분 추가", exact: true }).click();
    assert.equal(await clock.innerText(), "31:00");
    await presentation.getByRole("button", { name: "타이머 초기화", exact: true }).click();
    await presentation.getByRole("button", { name: "1분 추가", exact: true }).click();
    await presentation.getByRole("button", { name: "타이머 시작", exact: true }).click();
    await page.waitForFunction(() => document.querySelector("#lesson-presentation-dialog .lesson-timer-time").value !== "16:00");
    const undoFinish = presentation.getByRole("button", { name: "방금 완료 취소", exact: true });
    await presentation.locator("[data-lesson-finish]").click();
    await undoFinish.waitFor();
    const remainingSeconds = await page.evaluate(({ lessonId, second }) => {
      const completed = JSON.parse(localStorage.getItem("yeoptteok-school-lesson-progress:" + lessonId));
      const sessionKey = "yeoptteok-school-lesson-sessions:" + lessonId;
      const history = JSON.parse(localStorage.getItem(sessionKey));
      const others = [{ className: null, completedAt: completed.completedAt - 86400000, lastActivity: "지난 수업" },
        { className: "2반", completedAt: completed.completedAt, lastActivity: "다른 반 수업" }];
      localStorage.setItem(sessionKey, JSON.stringify([...history, ...others]));
      const timer = completed.undoTimers.find(timer => timer.stepKey === second);
      return Math.ceil(timer.remainingMs / 1000);
    }, { lessonId, second: "reading-forest:courage-34-writing" });
    assert.ok(remainingSeconds > 900 && remainingSeconds < 960);
    await page.reload({ waitUntil: "domcontentloaded" });
    await undoFinish.waitFor();
    const mirror = await openPage(context);
    await mirror.locator("#lesson-bundles-open").click();
    const mirrorRun = mirror.locator(`.lesson-bundle[data-id="${lessonId}"]`);
    const mirrorUndo = mirrorRun.getByRole("button", { name: "방금 완료 취소", exact: true });
    await mirrorUndo.waitFor();
    // Reject the last write in the transaction and verify history and timer writes roll back.
    await page.evaluate(id => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === "yeoptteok-school-lesson-progress:" + id) {
          Storage.prototype.setItem = original;
          throw new DOMException("test", "QuotaExceededError");
        }
        return original.call(this, key, value);
      };
    }, lessonId);
    await undoFinish.click();
    await presentation.locator(".lesson-recovery-status").filter({ hasText: "완료를 취소하지 못했어요" }).waitFor();
    assert.equal(await page.evaluate(id => JSON.parse(localStorage.getItem("yeoptteok-school-lesson-sessions:" + id)).length, lessonId), 3);
    await mirrorUndo.click();
    await selected.filter({ hasText: /2\/2단계/ }).waitFor({ state: "attached" });
    await undoFinish.waitFor({ state: "hidden" });
    assert.ok(await presentation.getByRole("button", { name: "타이머 시작", exact: true }).isVisible());
    const restoredTime = (await clock.innerText()).split(":").map(Number);
    assert.equal(restoredTime[0] * 60 + restoredTime[1], remainingSeconds);
    const history = await page.evaluate(id => JSON.parse(localStorage.getItem("yeoptteok-school-lesson-sessions:" + id)), lessonId);
    assert.deepEqual(history.map(item => item.lastActivity).sort(), ["다른 반 수업", "지난 수업"].sort());
    await mirror.close();
    await presentation.locator("[data-lesson-finish]").click();
    await undoFinish.waitFor();
    await openActivity(start, first);
    assert.equal(await clock.innerText(), "10:00");
    assert.equal(await undoFinish.isVisible(), false);

    await presentation.getByRole("button", { name: "묶음으로 돌아가기", exact: true }).click();
    await page.locator("#lesson-open-here").check();
    await setOffline(true);
    await rows.locator(".lesson-order a").nth(1).click();
    assert.equal(await rows.locator(".lesson-class-select option:checked").textContent(), "기본 진행 · 1/2단계");
    assert.match(await rows.locator(".lesson-recovery-status").innerText(), /오프라인.*주인공에게/);
    await setOffline(false);
    await page.reload({ waitUntil: "domcontentloaded" });
    const retryOrder = rows.locator('[data-lesson-run="retry"]');
    assert.equal(await retryOrder.getAttribute("href"), second);
    await retryOrder.click();
    await page.waitForURL(second);
    await page.goBack();
    await rows.locator(".lesson-class-select option:checked").filter({ hasText: /2\/2단계/ }).waitFor({ state: "attached" });
    console.log("PC Chrome: per-class retries, failed activity recovery, timers, step and completion undo, and cross-tab history verified.");
  } finally {
    await context.close();
  }
}
