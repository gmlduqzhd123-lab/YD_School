import assert from "node:assert/strict";

export async function checkClassroomViews({ newContext, openPage }) {
  const context = await newContext();
  try {
    const missionBase = "https://reading-blush-zeta.vercel.app/missions/";
    const questions = ["empathy-34-question", "courage-34-writing"];
    for (const id of questions) {
      await context.route(missionBase + id, route => route.fulfill({ contentType: "text/html", body: "Activity" }));
    }
    const page = await openPage(context, { q: "과일 꼬치", grade: "5", duration: "15", student: "1" });
    const card = page.locator("#cards .card").filter({ hasText: "요리 대백과" });
    const preview = card.locator(".card-preview");
    const listView = page.getByRole("button", { name: "간단 목록형", exact: true });
    await preview.waitFor();
    await listView.click();
    assert.equal(await listView.getAttribute("aria-pressed"), "true");
    assert.equal(await preview.isVisible(), false);
    assert.match(await card.locator(".card-list-meta").innerText(), /5학년.*10분/);
    await page.locator("#search").fill("요리 대백과");
    assert.equal(await card.locator(".card-list-meta").innerText(), "초등 5학년 · 조건에 맞는 활동 3개 · 5~15분");
    await card.getByText("조건에 맞는 활동 3개 보기", { exact: true }).click();
    assert.deepEqual(await card.locator(".card-activity-results strong").allInnerTexts(), ["바나나 셰이크", "과일 꼬치", "타마고 샌드위치"]);
    await page.locator("#search").fill("과일 꼬치");
    await card.getByRole("button", { name: /활용 보기/ }).click();
    await page.locator("#detail").waitFor();
    await page.keyboard.press("Escape");
    await page.locator("#detail").waitFor({ state: "hidden" });
    await page.reload({ waitUntil: "domcontentloaded" });
    assert.equal(await listView.getAttribute("aria-pressed"), "true");
    assert.equal(await card.count(), 1);
    assert.equal(await new URL(page.url()).searchParams.get("duration"), "15");
    await page.getByRole("button", { name: "카드형", exact: true }).click();
    await preview.waitFor();

    const library = page.locator("#lesson-bundles-dialog");
    await page.locator("#lesson-bundles-open").click();
    await library.getByRole("button", { name: "새 수업 묶음", exact: true }).click();
    await page.locator("#lesson-name").fill("독서 전자칠판 점검");
    await page.locator("#lesson-plan-fields > summary").click();
    await page.getByLabel("마무리 질문", { exact: true }).fill("오늘 읽은 인물의 마음은 어떠했나요?");
    await page.getByLabel("정리 시간(분)", { exact: true }).fill("2");
    await library.getByRole("button", { name: "여러 개 선택", exact: true }).click();
    const search = page.locator("#lesson-search");
    for (const [index, title] of ["그때 어떤 마음이었을까?", "주인공에게 보내는 응원 편지"].entries()) {
      await search.fill(title);
      await page.locator(`#lesson-choices input[data-step-key="reading-forest:${questions[index]}"]`).check();
    }
    await search.fill("다른 인물의 하루 일기");
    await page.locator('#lesson-choices input[data-step-key="reading-forest:empathy-34-writing"]').check();
    await search.fill("수학 마블");
    await page.getByText("선택한 활동 3개 보기", { exact: true }).click();
    const selectedActivities = page.getByRole("list", { name: "담기 전에 확인할 활동" });
    assert.equal(await selectedActivities.getByRole("listitem").count(), 3);
    await selectedActivities.getByRole("button", { name: /다른 인물의 하루 일기.*선택에서 빼기/ }).click();
    assert.equal(await selectedActivities.getByRole("listitem").count(), 2);
    const add = library.getByRole("button", { name: "선택한 활동 2개 담기", exact: true });
    await add.waitFor();
    await page.reload({ waitUntil: "domcontentloaded" });
    if (!await library.isVisible()) await page.locator("#lesson-bundles-open").click();
    await library.getByRole("button", { name: "이어서 편집", exact: true }).click();
    await add.click();
    assert.deepEqual(await page.locator("#lesson-order li").evaluateAll(rows => rows.map(row => row.dataset.stepKey)),
      questions.map(id => "reading-forest:" + id));
    await library.getByRole("button", { name: "묶음 저장", exact: true }).click();
    await library.getByRole("button", { name: "수업 진행 화면", exact: true }).click();

    const presentation = page.locator("#lesson-presentation-dialog");
    async function launchStep(link, id) {
      const [tab] = await Promise.all([context.waitForEvent("page"), link.click()]);
      await tab.waitForURL(missionBase + id);
      await tab.close();
    }
    async function addClass(name) {
      await presentation.getByRole("button", { name: "반 추가", exact: true }).click();
      await presentation.getByRole("textbox", { name: "반 이름", exact: true }).fill(name);
      await presentation.getByRole("button", { name: "반 저장", exact: true }).click();
    }
    const classroomQr = presentation.getByRole("button", { name: "학급 입장", exact: true });
    const caption = presentation.locator(".lesson-presentation-qr figcaption");
    await addClass("3학년 1반");
    await launchStep(presentation.locator('[data-lesson-run="start"]'), questions[0]);
    await classroomQr.click();
    await launchStep(presentation.locator('[data-lesson-run="next"]'), questions[1]);
    assert.equal(await caption.innerText(), "학급 입장 QR");
    await page.reload({ waitUntil: "domcontentloaded" });
    assert.equal(await classroomQr.getAttribute("aria-pressed"), "true");
    assert.equal(await caption.innerText(), "학급 입장 QR");
    assert.equal(await presentation.locator(".lesson-presentation-qr img").getAttribute("src"), "./assets/qr-reading-forest.png");
    const fullscreen = presentation.getByRole("button", { name: "전자칠판 전체 화면", exact: true });
    await fullscreen.click();
    const exit = presentation.getByRole("button", { name: "전체 화면 나가기", exact: true });
    await exit.waitFor();
    const frame = presentation.locator("#lesson-presentation-frame");
    assert.ok(await frame.evaluate(element => {
      const bounds = element.getBoundingClientRect();
      return bounds.width >= innerWidth - 2 && bounds.height >= innerHeight - 2;
    }));
    const stages = presentation.getByRole("list", { name: "수업 단계", exact: true });
    assert.match(await stages.locator('[data-stage="past"]').innerText(), /그때 어떤 마음.*완료/s);
    assert.match(await stages.locator('[aria-current="step"]').innerText(), /응원 편지.*진행 중/s);
    await presentation.getByRole("button", { name: "마무리 질문 보기", exact: true }).click();
    assert.match(await stages.locator('[aria-current="step"]').innerText(), /수업 정리/);
    assert.equal(await presentation.locator(".lesson-timer-time").innerText(), "02:00");
    await presentation.getByRole("button", { name: "활동 읽기", exact: true }).click();
    assert.equal(await caption.innerText(), "활동 읽기 QR");
    await classroomQr.click();
    await exit.click();
    await fullscreen.waitFor();
    assert.ok(await presentation.isVisible());
    assert.equal(await presentation.locator(".lesson-timer-time").innerText(), "02:00");
    await fullscreen.click();
    await exit.waitFor();
    await page.keyboard.press("Escape");
    await fullscreen.waitFor();
    assert.ok(await presentation.isVisible());
    await addClass("3학년 2반");
    assert.equal(await caption.innerText(), "활동 읽기 QR");
    await presentation.getByRole("button", { name: "묶음으로 돌아가기", exact: true }).click();
    await presentation.waitFor({ state: "hidden" });
    const active = library.locator("#lesson-list .lesson-bundle[open]");
    const selectedBundle = library.locator('#lesson-library-nav button[aria-current="true"]');
    await selectedBundle.getByText("3학년 2반 · 시작 전", { exact: true }).waitFor();
    assert.equal(await selectedBundle.locator(".lesson-library-running").innerText(), "진행 중인 반 1개");
    await launchStep(active.locator(".lesson-order a").last(), questions[1]);
    await active.getByRole("button", { name: "수업 진행 화면", exact: true }).click();
    await page.reload({ waitUntil: "domcontentloaded" });
    await fullscreen.click();
    await exit.waitFor();
    assert.match(await stages.locator('[data-stage="skipped"]').innerText(), /그때 어떤 마음.*건너뜀/s);
    await presentation.getByRole("button", { name: "수업 마치기", exact: true }).click();
    assert.match(await stages.locator('[data-stage="past"]').innerText(), /응원 편지.*완료/s);
    assert.equal(await stages.locator('[data-stage="skipped"]').count(), 1);
    await presentation.getByRole("button", { name: "방금 완료 취소", exact: true }).click();
    assert.match(await stages.locator('[aria-current="step"]').innerText(), /응원 편지.*진행 중/s);
    assert.equal(await stages.locator('[data-stage="skipped"]').count(), 1);
    await exit.click();
    await presentation.getByRole("button", { name: "묶음으로 돌아가기", exact: true }).click();

    const fruit = "초등 5학년 실과 과일 간식";
    await library.getByRole("button", { name: "수업안 템플릿", exact: true }).click();
    await page.getByRole("button", { name: fruit + " 내 묶음으로 복사", exact: true }).click();
    await library.getByRole("button", { name: "묶음 저장", exact: true }).click();
    const nav = library.getByRole("navigation", { name: "수업 묶음 목록" });
    await nav.getByRole("button", { name: /독서 전자칠판 점검/ }).click();
    await nav.getByRole("button", { name: new RegExp(fruit) }).click();
    await page.reload({ waitUntil: "domcontentloaded" });
    assert.equal(await active.locator(".lesson-bundle-heading").innerText(), fruit);
    assert.match(await selectedBundle.innerText(), new RegExp(fruit));
    console.log("PC Chrome: QR choice by class, skipped steps across reload and completion undo, filtered list timing, selection review and split-view state verified.");
  } finally {
    await context.close();
  }
}
