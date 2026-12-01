import assert from "node:assert/strict";

export async function checkActivityStudent({ site, newContext, openPage }) {
  const context = await newContext();
  try {
    await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: new URL(site).origin });
    const base = "https://reading-blush-zeta.vercel.app/missions/";
    const missions = ["empathy-34-question", "courage-34-writing"];
    // The separate catalog audit checks the real original screens and decodes each published QR.
    await context.route(base + "*", route => route.fulfill({ contentType: "text/html", body: "OK" }));
    const page = await openPage(context);
    await page.locator("#lesson-bundles-open").click();
    await page.locator("#lesson-templates-open").click();
    await page.getByRole("button", { name: "초등 3학년 독서 활동 내 묶음으로 복사", exact: true }).click();
    await page.getByRole("button", { name: "묶음 저장", exact: true }).click();
    const lesson = page.locator("#lesson-list .lesson-bundle[open]");
    await lesson.getByRole("button", { name: "현재 활동 QR", exact: true }).click();
    const qrDialog = page.locator("#lesson-qr-dialog");
    await qrDialog.getByRole("heading", { name: "현재 활동 QR", exact: true }).waitFor();
    assert.equal(await qrDialog.locator("img").getAttribute("src"), "./assets/qr-reading-forest-" + missions[0] + ".png");
    await qrDialog.getByRole("button", { name: "학생용 QR 닫기", exact: true }).click();
    await lesson.getByRole("button", { name: "수업 진행 화면", exact: true }).click();
    const run = page.locator("#lesson-presentation-dialog");
    for (const [index, mission] of missions.entries()) {
      const [activity] = await Promise.all([context.waitForEvent("page"),
        run.locator(index ? '[data-lesson-run="next"]' : '[data-lesson-run="start"]').click()]);
      await activity.waitForURL(base + mission);
      await activity.close();
      await page.bringToFront();
      const qr = run.locator(".lesson-presentation-qr img");
      assert.equal(await qr.getAttribute("src"), "./assets/qr-reading-forest-" + mission + ".png");
      assert.ok(await qr.evaluate(async image => { await image.decode(); return image.naturalWidth; }));
      await run.getByRole("button", { name: "현재 활동 링크 복사", exact: true }).click();
      await page.waitForFunction(async url => (await navigator.clipboard.readText()) === url, base + mission);
    }
    await run.getByRole("button", { name: "학급 입장 링크 복사", exact: true }).click();
    await page.waitForFunction(async () => (await navigator.clipboard.readText()) === "https://reading-blush-zeta.vercel.app/hub?tab=today");
  } finally {
    await context.close();
  }
}
