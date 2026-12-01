import assert from "node:assert/strict";

export async function checkLessonClosing({ newContext, openPage }) {
  const context = await newContext();
  try {
    // The separate catalog audit checks the original activity. This test exercises the classroom controls.
    const activity = "https://reading-blush-zeta.vercel.app/missions/courage-34-writing";
    await context.route(activity, route => route.fulfill({ contentType: "text/html", body: "Activity" }));
    const page = await openPage(context);
    await page.locator("#lesson-bundles-open").click();
    await page.locator("#lesson-templates-open").click();
    await page.getByRole("button", { name: "초등 3학년 독서 활동 내 묶음으로 복사", exact: true }).click();
    const question = await page.locator('[data-lesson-plan="closingQuestion"]').inputValue();
    await page.getByRole("button", { name: "묶음 저장", exact: true }).click();
    const bundle = page.locator("#lesson-list .lesson-bundle[open]");
    const run = page.locator("#lesson-presentation-dialog");
    await bundle.getByRole("button", { name: "수업 진행 화면", exact: true }).click();
    assert.equal(await run.locator(".lesson-closing-toggle").isVisible(), false);
    await run.getByRole("button", { name: "묶음으로 돌아가기", exact: true }).click();
    const [tab] = await Promise.all([context.waitForEvent("page"), bundle.locator(".lesson-order a").last().click()]);
    await tab.waitForURL(activity);
    await tab.close();
    await bundle.getByRole("button", { name: "수업 진행 화면", exact: true }).click();
    const open = run.getByRole("button", { name: "마무리 질문 보기", exact: true });
    const time = run.locator(".lesson-timer-time");
    await run.getByRole("button", { name: "1분 추가", exact: true }).click();
    assert.equal(await time.innerText(), "16:00");
    await open.click();
    assert.equal(await run.locator(".lesson-closing-question").innerText(), question);
    assert.equal(await time.innerText(), "02:00");
    await run.getByRole("button", { name: "정리 타이머 시작", exact: true }).click();
    await page.waitForFunction(() => document.querySelector("#lesson-presentation-dialog .lesson-timer-time").value.startsWith("01:"));
    await page.reload({ waitUntil: "domcontentloaded" });
    await run.getByRole("button", { name: "타이머 일시정지", exact: true }).click();
    const remaining = await time.innerText();
    assert.match(remaining, /^01:/);
    await run.getByRole("button", { name: "활동으로 돌아가기", exact: true }).click();
    assert.equal(await time.innerText(), "16:00");
    await open.click();
    assert.equal(await time.innerText(), remaining);
    await run.getByRole("button", { name: "이전 단계로 되돌리기", exact: true }).click();
    assert.equal(await run.locator(".lesson-closing-toggle").isVisible(), false);
    assert.equal(await run.locator(".lesson-closing-question").isVisible(), false);
    assert.equal(await time.innerText(), "10:00");
  } finally {
    await context.close();
  }
}
