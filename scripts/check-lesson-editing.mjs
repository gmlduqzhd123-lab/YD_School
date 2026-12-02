import assert from "node:assert/strict";

export async function checkLessonEditing({ newContext, openPage }) {
  const context = await newContext();
  try {
    const page = await openPage(context);
    const library = page.locator("#lesson-bundles-dialog");
    const restore = page.locator("#lesson-backup-dialog");
    const source = "editing-check";
    const steps = ["reading-forest:empathy-34-question", "reading-forest:courage-34-writing"];
    const baseline = {
      format: "yeoptteok-school-lesson-progress", version: 1, sourceId: source, selectedClass: "1반",
      lesson: { format: "yeoptteok-school-lesson", version: 2, name: "독서 수업", steps, plan: { materials: "독서 카드" } },
      classes: [{ name: null, progress: null }, { name: "1반", progress: { stepKey: steps[0], updatedAt: 100 } }],
      sessions: [{ className: "1반", completedAt: 200, lastActivity: "지난 독서 활동" }]
    };
    const changed = structuredClone(baseline);
    changed.lesson.plan.materials = "활동지";
    changed.classes[1].progress = { stepKey: steps[1], updatedAt: 300 };
    async function preview(file) {
      await page.locator("#lesson-backup-file").setInputFiles({
        name: "test.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(file))
      });
      await restore.waitFor();
    }
    async function apply() {
      await restore.locator("#lesson-backup-restore").click();
      await restore.waitFor({ state: "hidden" });
    }
    const original = library.locator(`.lesson-bundle[data-id="${source}"]`);
    await page.locator("#lesson-bundles-open").click();
    await preview(baseline);
    await apply();
    await preview(changed);
    assert.equal(await restore.locator("#lesson-backup-restore").isEnabled(), false);
    await restore.getByText("준비물 · 독서 카드 → 활동지").waitFor();
    await restore.getByRole("button", { name: "진행 기록 복원 닫기" }).click();
    await restore.waitFor({ state: "hidden" });
    assert.ok((await original.locator("dd").allTextContents()).includes("독서 카드"));
    await preview(changed);
    await restore.getByLabel("기존 묶음 갱신").check();
    await apply();
    assert.equal(await library.locator(".lesson-bundle").count(), 1);
    assert.ok((await original.locator("dd").allTextContents()).includes("활동지"));
    assert.match(await original.locator(".lesson-class-select option:checked").innerText(), /1반 · 1\/2단계/);
    assert.equal(await original.locator(".lesson-session-history summary").innerText(), "완료한 차시 1개");
    await preview(changed);
    assert.equal(await restore.locator("fieldset").count(), 0);
    await apply();
    assert.match(await original.locator(".lesson-class-select option:checked").innerText(), /1반 · 1\/2단계/);

    const bulk = { format: "yeoptteok-school-lesson-library", version: 1, bundles: [baseline] };
    for (let i = 0; i < 2; i++) {
      await preview(bulk);
      await restore.getByLabel("사본으로 추가").check();
      await apply();
      assert.equal(await library.locator(".lesson-bundle").count(), 2);
      await library.locator(".lesson-bundle-heading").filter({ hasText: "독서 수업 (복원 사본)" }).waitFor();
    }
    changed.lesson.steps = [steps[1]];
    await preview(changed);
    await restore.getByText(/1반의 현재 활동이 빠집니다/).waitFor();
    await restore.getByLabel("기존 묶음 갱신").check();
    await apply();
    assert.match(await original.locator(".lesson-class-select option:checked").innerText(), /1반 · 시작 전/);
    await page.locator("#lesson-library-archive").click();
    const archived = library.locator(".lesson-bundle");
    assert.match(await archived.locator("summary").first().innerText(), /갱신 전/);
    assert.ok((await archived.getByRole("list", { name: "보관한 반별 진행 기록" }).innerText()).includes("1반 · 1/2단계"));
    await page.locator("#lesson-library-archive").click();
    await page.locator("#lesson-templates-open").click();
    await page.getByRole("button", { name: "초등 3학년 독서 활동 내 묶음으로 복사", exact: true }).click();
    await page.locator("#lesson-name").fill("편집하던 독서 수업");
    await page.getByLabel("준비물", { exact: true }).fill("책과 색연필");
    await page.locator('#lesson-order [data-lesson-action="down"]').first().click();
    const expectedSteps = await page.locator("#lesson-order li").evaluateAll(rows => rows.map(row => row.dataset.stepKey));
    await page.reload({ waitUntil: "domcontentloaded" });
    if (!await library.isVisible()) await page.locator("#lesson-bundles-open").click();
    await library.getByRole("button", { name: "이어서 편집", exact: true }).click();
    assert.equal(await page.locator("#lesson-name").inputValue(), "편집하던 독서 수업");
    assert.equal(await page.getByLabel("준비물", { exact: true }).inputValue(), "책과 색연필");
    assert.deepEqual(await page.locator("#lesson-order li").evaluateAll(rows => rows.map(row => row.dataset.stepKey)), expectedSteps);
    await library.getByRole("button", { name: "묶음 저장", exact: true }).click();
    assert.equal(await page.locator("#lesson-library-drafts").isVisible(), false);

    await library.getByRole("button", { name: "새 수업 묶음", exact: true }).click();
    await page.locator("#lesson-name").fill("새 묶음 초안");
    const second = await openPage(context);
    await second.locator("#lesson-bundles-open").click();
    await second.getByRole("button", { name: "이어서 편집", exact: true }).click();
    await second.locator("#lesson-name").fill("다른 탭의 수정");
    await page.locator("#lesson-name").fill("첫 탭의 수정");
    await page.locator("#lesson-cancel").click();
    await page.locator('#lesson-exit-dialog [value="discard"]').click();
    await page.locator("#lesson-library-drafts").getByText(/다른 탭의 수정/).waitFor();
    await page.getByRole("button", { name: "초안 버리기", exact: true }).click();
    assert.equal(await page.locator("#lesson-library-drafts").isVisible(), false);
    await second.close();

    const live = structuredClone(baseline);
    live.sourceId = "live-edit";
    live.lesson.name = "진행 중인 독서 수업";
    live.classes.push({ name: "2반", progress: { stepKey: steps[1], updatedAt: 100 } });
    await preview(live);
    await apply();
    let editId = live.sourceId;
    const entry = tab => tab.locator(`.lesson-bundle[data-id="${editId}"]`);
    async function edit(tab) {
      const row = entry(tab);
      if (!await row.evaluate(element => element.open)) await tab.locator(`#lesson-library-nav button[data-lesson-id="${editId}"]`).click();
      await row.getByRole("button", { name: / 편집$/ }).click();
    }
    const save = tab => tab.getByRole("button", { name: "묶음 저장", exact: true }).click();
    const review = page.locator("#lesson-edit-review");
    for (const action of ["편집본을 사본으로 저장", "기존 진도를 보관하고 갱신"]) {
      await edit(page);
      await page.locator('#lesson-order [data-lesson-action="remove"]').first().click();
      await save(page);
      await review.getByText(/1반 · 그때 어떤 마음/).waitFor();
      await review.getByLabel(action, { exact: true }).check();
      await save(page);
      await page.locator("#lesson-editor").waitFor({ state: "hidden" });
      if (action.startsWith("편집본")) {
        await library.locator(".lesson-bundle[open] .lesson-bundle-heading").filter({ hasText: "편집 사본" }).waitFor();
        assert.match(await entry(page).locator(".lesson-class-select option:checked").textContent(), /1반 · 1\/2단계/);
      }
    }
    assert.match(await entry(page).locator(".lesson-class-select option:checked").textContent(), /1반 · 시작 전/);
    assert.ok((await entry(page).locator(".lesson-class-select option").allTextContents()).includes("2반 · 1/1단계"));
    await page.locator("#lesson-library-archive").click();
    const snapshot = library.locator(".lesson-bundle").filter({ has: page.locator("summary").filter({ hasText: "진행 중인 독서 수업 (갱신 전)" }) });
    assert.match(await snapshot.locator(".lesson-archived-classes").textContent(), /1반 · 1\/2단계/);
    await page.locator("#lesson-library-archive").click();

    const other = await openPage(context);
    await other.locator("#lesson-bundles-open").click();
    await edit(page);
    await edit(other);
    await page.getByLabel("준비물", { exact: true }).fill("교실 PC와 독서 활동지");
    await other.locator("#lesson-name").fill("독서 2차시");
    await save(page);
    await page.locator("#lesson-editor").waitFor({ state: "hidden" });
    // Restore the second tab's draft after another tab has already saved.
    await other.reload({ waitUntil: "domcontentloaded" });
    if (!await other.locator("#lesson-bundles-dialog").isVisible()) await other.locator("#lesson-bundles-open").click();
    await other.getByRole("button", { name: "이어서 편집", exact: true }).click();
    await save(other);
    await entry(other).getByText("교실 PC와 독서 활동지", { exact: true }).waitFor();
    assert.match(await entry(other).locator("summary").first().textContent(), /독서 2차시/);
    await edit(page);
    await edit(other);
    await page.getByLabel("준비물", { exact: true }).fill("독서 카드 A");
    await other.getByLabel("준비물", { exact: true }).fill("독서 카드 B");
    await save(other);
    await other.locator("#lesson-editor").waitFor({ state: "hidden" });
    await save(page);
    await review.getByLabel("현재 저장본 · 독서 카드 B", { exact: true }).waitFor();
    await review.getByLabel("내 편집 내용 · 독서 카드 A", { exact: true }).check();
    await save(page);
    await entry(page).getByText("독서 카드 A", { exact: true }).waitFor();

    const parallel = structuredClone(baseline);
    parallel.sourceId = editId = "parallel-edit";
    parallel.lesson.name = "활동 세 개";
    parallel.lesson.steps.push("reading-forest:empathy-34-writing");
    await preview(parallel);
    await apply();
    await edit(page);
    await edit(other);
    await page.getByLabel("준비물", { exact: true }).fill("수업 준비물");
    await other.getByLabel("진행 방법", { exact: true }).fill("모둠 활동");
    await Promise.all([page, other].map(tab => tab.locator("#lesson-editor").evaluate(form => form.requestSubmit())));
    await Promise.all([page, other].map(tab => tab.locator("#lesson-editor").waitFor({ state: "hidden" })));
    await entry(page).getByText("모둠 활동", { exact: true }).waitFor();
    await entry(page).getByText("수업 준비물", { exact: true }).waitFor();
    await edit(page);
    await edit(other);
    await page.locator('#lesson-order [data-lesson-action="down"]').first().click();
    await other.locator('#lesson-order [data-lesson-action="up"]').last().click();
    const storedOrder = await other.locator("#lesson-order li").evaluateAll(rows => rows.map(row => row.dataset.stepKey));
    await save(other);
    await other.locator("#lesson-editor").waitFor({ state: "hidden" });
    await save(page);
    const orderConflict = review.getByRole("group", { name: "실행 순서", exact: true });
    await orderConflict.getByRole("radio", { name: /^현재 저장본 ·/ }).check();
    await save(page);
    await page.locator("#lesson-editor").waitFor({ state: "hidden" });
    assert.deepEqual(await entry(page).locator(".lesson-order a").evaluateAll(rows => rows.map(row => row.dataset.stepKey)), storedOrder);
  } finally {
    await context.close();
  }
}
