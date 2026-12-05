import assert from "node:assert/strict";

export async function checkActivityStudent({ site, newContext, openPage }) {
  const context = await newContext();
  try {
    await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: new URL(site).origin });
    const search = await openPage(context);
    const catalogURL = new URL(site);
    catalogURL.search = new URLSearchParams({ q: "요리 대백과", grade: "5", duration: "15", student: "1" });
    await search.goto(catalogURL.href);
    const card = search.locator("#cards .card").filter({ hasText: "요리 대백과" });
    const recipes = ["바나나 셰이크", "과일 꼬치", "타마고 샌드위치"];
    const list = card.locator(".activity-matches details");
    assert.equal(await list.evaluate(group => group.open), false);
    await list.getByText("조건에 맞는 활동 3개 보기", { exact: true }).click();
    assert.deepEqual(await list.locator("li strong").allTextContents(), recipes);
    await card.locator(".card-detail").click();
    const detailList = search.locator("#detail-activity");
    await detailList.getByText("조건에 맞는 활동 3개 보기", { exact: true }).click();
    assert.deepEqual(await detailList.locator("li strong").allTextContents(), recipes);
    await detailList.getByRole("button", { name: "과일 꼬치 묶음에 담기", exact: true }).click();
    assert.equal(await search.locator("#detail-lesson-activity").inputValue(), "cooking:fruit-skewer");

    catalogURL.search = new URLSearchParams({ q: "과일 꼬치" });
    await search.goto(catalogURL.href);
    await search.locator("#student-filter").click();
    await search.locator("#results").filter({ hasText: /^앱 1개$/ }).waitFor();
    const fruit = card.locator('[data-step-key="cooking:fruit-skewer"]');
    const destination = await fruit.getByRole("link", { name: /활동 열기/ }).getAttribute("href");
    await fruit.getByRole("button", { name: /이 활동 공유/ }).click();
    const share = search.locator("#share-dialog");
    assert.equal(await share.locator("#open-student").getAttribute("href"), destination);
    assert.equal(await share.locator("#share-first-screen").innerText(), "첫 화면 · 레시피 보기");
    const sharePreview = share.locator("#share-student-message");
    const guide = await sharePreview.textContent();
    assert.match(guide, /과일 꼬치/);
    assert.ok(guide.endsWith("\n" + destination));
    await share.locator("#copy-student-guide").click();
    await search.waitForFunction(async preview => (await navigator.clipboard.readText()).replace(/\r\n/g, "\n") === preview, guide);
    await share.locator("#copy-student").click();
    await search.waitForFunction(async url => (await navigator.clipboard.readText()) === url, destination);
    await share.locator("#share-student-qr").click();
    const qrImage = search.locator("#lesson-qr-image");
    assert.equal(await qrImage.getAttribute("src"), "./assets/qr-cooking-fruit-skewer.png");
    assert.ok(await qrImage.evaluate(async img => { await img.decode(); return img.naturalWidth; }));
    await search.goBack();
    await search.locator("#lesson-qr-dialog").waitFor({ state: "hidden" });
    await share.waitFor();
    await share.locator("#share-student-target").selectOption("cooking:banana-shake");
    assert.match(await sharePreview.textContent(), /바나나 셰이크/);
    await share.locator("#share-student-qr").click();
    await search.reload({ waitUntil: "domcontentloaded" });
    await qrImage.waitFor();
    assert.equal(await qrImage.getAttribute("src"), "./assets/qr-cooking-banana-shake.png");
    await search.goBack();
    await share.waitFor();
    assert.equal(await share.locator("#share-student-target").inputValue(), "cooking:banana-shake");
    await search.goBack();
    await share.waitFor({ state: "hidden" });
    assert.equal(await search.locator("#search").inputValue(), "과일 꼬치");
    await search.locator("#search").fill("땀방울 원정대");
    await search.getByRole("button", { name: "땀방울 원정대 공유", exact: true }).click();
    assert.equal(await share.locator("#share-first-screen").innerText(), "첫 화면 · 모둠 비밀번호 입력");
    assert.match(await sharePreview.innerText(), /안내한 모둠 비밀번호.*physical-pi\.vercel\.app\/lobby/s);
    await share.locator("#share-student-qr").click();
    assert.equal(await search.locator("#lesson-qr-title + #lesson-qr-note").innerText(), "안내받은 모둠 비밀번호를 입력하세요.");
    await search.close();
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
    const classroom = "https://reading-blush-zeta.vercel.app/hub?tab=today";
    const copyReading = scope => scope.getByRole("button", { name: "읽기·제출 안내 복사", exact: true });
    const copyClassroom = scope => scope.getByRole("button", { name: "학급 입장 안내 복사", exact: true });
    const readingGuideHas = async (activity, classURL) => page.waitForFunction(async ([activity, classURL]) => {
      const message = await navigator.clipboard.readText();
      return message.includes("글 작성·제출용 학급 로그인") && message.includes(activity) && message.includes(classURL);
    }, [activity, classURL]);
    const classroomGuideHas = async () => page.waitForFunction(async url => {
      const message = await navigator.clipboard.readText();
      return message.includes("아이디와 비밀번호") && message.includes(url) && !message.includes("/missions/");
    }, classroom);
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
      assert.match(await run.locator(".lesson-classroom-note").innerText(), /질문은 바로 읽을/);
      await copyReading(run).click();
      await readingGuideHas(base + mission, classroom);
    }
    await run.getByRole("button", { name: "학급 입장", exact: true }).click();
    assert.equal(await run.locator(".lesson-presentation-qr img").getAttribute("src"), "./assets/qr-reading-forest.png");
    assert.equal(await run.locator(".lesson-presentation-qr figcaption").innerText(), "학급 입장 QR");
    await run.getByRole("button", { name: "학급 입장 링크 복사", exact: true }).click();
    await page.waitForFunction(async url => (await navigator.clipboard.readText()) === url, classroom);
    assert.match(await run.locator(".lesson-classroom-note").innerText(), /아이디와 비밀번호/);
    await copyClassroom(run).click();
    await classroomGuideHas();
    await page.setViewportSize({ width: 1024, height: 576 });
    await run.getByRole("button", { name: "QR만 크게", exact: true }).click();
    const projected = page.locator("#lesson-qr-focus-dialog");
    const image = projected.locator("img");
    await projected.getByRole("button", { name: "활동 읽기", exact: true }).click();
    await image.evaluate(img => img.decode());
    const readingBounds = await image.boundingBox();
    await copyReading(projected).click();
    await readingGuideHas(base + missions.at(-1), classroom);
    await projected.getByText("읽기·제출 안내를 복사했습니다.", { exact: true }).waitFor();
    assert.deepEqual(await image.boundingBox(), readingBounds);
    await projected.getByRole("button", { name: "학급 입장", exact: true }).click();
    await image.evaluate(img => img.decode());
    const classroomBounds = await image.boundingBox();
    await copyClassroom(projected).click();
    await classroomGuideHas();
    await projected.getByText("학급 입장 안내를 복사했습니다.", { exact: true }).waitFor();
    assert.deepEqual(await image.boundingBox(), classroomBounds);
    await page.evaluate(() => {
      navigator.clipboard.writeText = async () => { throw new Error("Clipboard permission denied"); };
    });
    await copyClassroom(projected).click();
    const fallback = projected.getByRole("textbox", { name: "복사할 학생용 안내", exact: true });
    await fallback.waitFor();
    assert.ok((await fallback.inputValue()).includes(classroom));
    assert.deepEqual(await image.boundingBox(), classroomBounds);
    assert.ok(await projected.evaluate(dialog => dialog.open));
  } finally {
    await context.close();
  }
}
