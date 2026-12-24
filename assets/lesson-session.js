const lessonChecklistPrefix = "yeoptteok-school-lesson-checklist:";
const lessonSessionHistoryPrefix = "yeoptteok-school-lesson-sessions:";
const lessonTimerPrefix = "yeoptteok-school-lesson-timer:";
const lessonQRCacheName = "yd-school-lesson-qr";
const lessonQRRequests = new Map();
const refreshedLessonQRs = new Set();

function lessonClassDataKey(prefix, lessonId, classId) {
  return prefix + lessonId + (classId ? ":" + classId : "");
}

function readLessonLocalValue(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function writeLessonStorageGroup(writes) {
  const applied = [];
  try {
    for (const [key, value] of writes) {
      const before = localStorage.getItem(key);
      localStorage.setItem(key, value);
      applied.push({ key, before, value });
    }
  } catch (error) {
    for (const { key, before, value } of applied.reverse()) {
      try {
        if (localStorage.getItem(key) !== value) continue;
        if (before === null) localStorage.removeItem(key);
        else localStorage.setItem(key, before);
      } catch {
        // Preserve changes written by another tab and continue restoring the other keys.
      }
    }
    throw error;
  }
}

function normalizeLessonChecklist(data) {
  if (!Number.isSafeInteger(data?.updatedAt) || data.updatedAt < 0 || !Array.isArray(data.checked)) return null;
  const checked = [...new Set(data.checked.filter(key => typeof key === "string" && key.length <= 420))];
  return { updatedAt: data.updatedAt, checked };
}

function readLessonChecklist(lessonId, classId) {
  return normalizeLessonChecklist(readLessonLocalValue(lessonClassDataKey(lessonChecklistPrefix, lessonId, classId)));
}

function normalizeLessonSupplement(data) {
  if (typeof data?.done !== "boolean" || !Number.isSafeInteger(data.updatedAt)
    || data.updatedAt <= 0 || !Number.isFinite(new Date(data.updatedAt).getTime())) return null;
  return { done: data.done, updatedAt: data.updatedAt };
}

function normalizeCompletedLessonSession(data) {
  const className = typeof data?.className === "string" ? cleanLessonClassName(data.className) : null;
  const lastActivity = typeof data?.lastActivity === "string" ? data.lastActivity.trim() : "";
  if ((data?.className !== null && (!className || className.length > 32)) || !lastActivity
    || !Number.isSafeInteger(data?.completedAt) || data.completedAt <= 0 || !Number.isFinite(new Date(data.completedAt).getTime())) {
    return null;
  }
  const steps = Array.isArray(data.steps) ? data.steps.flatMap(step => {
    const title = typeof step?.title === "string" ? step.title.trim().slice(0, 160) : "";
    const key = typeof step?.key === "string" && step.key.length <= 160 ? step.key : "";
    const supplement = step?.result === "skipped" && normalizeLessonSupplement(step.supplement);
    return title && ["completed", "skipped", "unrecorded"].includes(step.result)
      ? [{ title, result: step.result, ...(key && { key }), ...(supplement && { supplement }) }] : [];
  }) : [];
  return { className, completedAt: data.completedAt, lastActivity: lastActivity.slice(0, 160), ...(steps.length && { steps }) };
}

function completedLessonSessionKey(session) {
  return JSON.stringify([session.className ? lessonClassId(session.className) : "", session.completedAt]);
}

function sameRecordedLessonStep(first, second) {
  return first && second && first.result === second.result
    && (first.key && second.key ? first.key === second.key : first.title === second.title);
}

function mergeCompletedLessonSessions(...groups) {
  const sessions = new Map();
  for (const group of groups) {
    for (const item of group) {
      const session = normalizeCompletedLessonSession(item);
      if (!session) continue;
      const key = completedLessonSessionKey(session);
      const existing = sessions.get(key);
      if (!existing || (!existing.steps && session.steps)) {
        sessions.set(key, session);
        continue;
      }
      if (!session.steps || !existing.steps) continue;
      for (const [index, step] of existing.steps.entries()) {
        const incoming = session.steps[index];
        if (incoming?.supplement && sameRecordedLessonStep(step, incoming)
          && incoming.supplement.updatedAt > (step.supplement?.updatedAt ?? 0)) {
          step.supplement = incoming.supplement;
        }
      }
    }
  }
  return [...sessions.values()].sort((a, b) => b.completedAt - a.completedAt);
}

function completedLessonSession(lesson, entry, progress) {
  if (!progress?.completedAt) return null;
  const step = resolveLessonStep(progress.stepKey);
  if (!step) return null;
  return {
    className: entry.id ? entry.name : null,
    completedAt: progress.completedAt,
    lastActivity: step.activity?.name ?? step.app.title,
    ...(progress.stepResults && { steps: lesson.steps.map(key => ({
      key,
      title: lessonStepTitle(resolveLessonStep(key)),
      result: progress.stepResults[key] ?? "unrecorded"
    })) })
  };
}

function readCompletedLessonSessions(lesson, classes = readLessonClasses(lesson)) {
  const saved = readLessonLocalValue(lessonSessionHistoryPrefix + lesson.id);
  return mergeCompletedLessonSessions(Array.isArray(saved) ? saved : [],
    classes.map(entry => completedLessonSession(lesson, entry, entry.progress)));
}

function needsLessonSupplement(step) {
  return step.result === "skipped" && !step.supplement?.done;
}

function lessonSupplementCount(session) {
  return session?.steps?.filter(needsLessonSupplement).length ?? 0;
}

function saveLessonSupplement(lesson, sessionKey, index, expected, done) {
  function save() {
    const sessions = readCompletedLessonSessions(lesson);
    const session = sessions.find(item => completedLessonSessionKey(item) === sessionKey);
    const step = session?.steps?.[index];
    if (step?.result !== "skipped" || !sameRecordedLessonStep(step, expected)) return false;
    if (Boolean(step.supplement?.done) !== done) {
      step.supplement = { done, updatedAt: Math.max(Date.now(), (step.supplement?.updatedAt ?? 0) + 1) };
      localStorage.setItem(lessonSessionHistoryPrefix + lesson.id, JSON.stringify(sessions));
    }
    return true;
  }
  return navigator.locks ? navigator.locks.request(lessonPrefix + lesson.id, save) : save();
}

function lessonQRCodeSources(lesson) {
  const sources = lesson.steps.flatMap(key => {
    const step = resolveLessonStep(key);
    return step ? [lessonStudentEntry(step)?.qr, lessonClassroomEntry(step)?.qr] : [];
  });
  return [...new Set(sources.filter(Boolean))];
}

async function cacheLessonQR(cache, source, refresh) {
  const url = new URL(source, location.href);
  const saved = await cache.match(url.href);
  if (!navigator.onLine || (saved && refreshedLessonQRs.has(source) && !refresh)) return Boolean(saved);
  if (!lessonQRRequests.has(source)) {
    const request = (async () => {
      const abort = new AbortController();
      const timeout = setTimeout(() => abort.abort(), 8000);
      try {
        const response = await fetch(url, { cache: "no-cache", signal: abort.signal });
        if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) return Boolean(saved);
        await cache.put(url.href, response);
        refreshedLessonQRs.add(source);
        return true;
      } catch {
        return Boolean(saved);
      } finally {
        clearTimeout(timeout);
        lessonQRRequests.delete(source);
      }
    })();
    lessonQRRequests.set(source, request);
  }
  return lessonQRRequests.get(source);
}

async function prepareLessonQRCodes(sources, refresh = false) {
  if (!sources.length) return { saved: 0, total: 0 };
  try {
    const cache = await caches.open(lessonQRCacheName);
    const ready = await Promise.all(sources.map(source => cacheLessonQR(cache, source, refresh)));
    return { saved: ready.filter(Boolean).length, total: sources.length };
  } catch {
    return { saved: 0, total: sources.length };
  }
}

function prepareSavedLessonQRCodes() {
  const sources = new Set(readLessonBundles().flatMap(lessonQRCodeSources));
  return prepareLessonQRCodes([...sources]);
}

function plannedLessonTimerSeconds(lesson, stepKey) {
  const stepMinutes = resolveLessonStep(stepKey)?.activity?.maxMinutes;
  if (Number.isFinite(stepMinutes)) return Math.round(stepMinutes * 60);
  const unlisted = lesson.steps.filter(key => !Number.isFinite(resolveLessonStep(key)?.activity?.maxMinutes));
  const assigned = (lesson.plan?.assignedMinutes ?? 0) * 60;
  if (!unlisted.length || !Number.isSafeInteger(assigned)) return 0;
  return Math.floor(assigned / unlisted.length) + Number(unlisted.indexOf(stepKey) < assigned % unlisted.length);
}

function readLessonTimers(key) {
  const saved = readLessonLocalValue(key);
  // Previous releases stored just the timer for the current step.
  const entries = Array.isArray(saved) ? saved : [saved];
  return new Map(entries.filter(entry => typeof entry?.stepKey === "string"
    && Number.isFinite(entry.remainingMs) && entry.remainingMs >= 0
    && Number.isFinite(entry.endsAt) && entry.endsAt >= 0).map(entry => [entry.stepKey, entry]));
}

function remainingLessonTime(state) {
  return state.endsAt ? Math.max(0, state.endsAt - Date.now()) : state.remainingMs;
}

function formatLessonTimer(seconds) {
  return [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, "0")).join(":");
}

function lessonTimerStatus(state, seconds = state && Math.ceil(remainingLessonTime(state) / 1000)) {
  if (!seconds) return "";
  if (state.endsAt) return "타이머 진행 중";
  return state.started ? "일시정지 · " + formatLessonTimer(seconds) : "";
}

function readLessonClassTimer(lesson, classId, progress) {
  if (progress?.completedAt) return null;
  const key = lessonClassDataKey(lessonTimerPrefix, lesson.id, classId);
  const timers = readLessonTimers(key);
  const stepKey = progress?.stepKey ?? lesson.steps[0];
  const closing = stepKey === lesson.steps.at(-1) && timers.get("closing:" + stepKey);
  const { closingQuestion, closingMinutes } = lesson.plan ?? {};
  if (closing?.showClosing && (closingQuestion || closingMinutes)) {
    return closing.planned === closingMinutes * 60 ? closing : null;
  }
  const activity = timers.get(stepKey);
  return activity?.planned === plannedLessonTimerSeconds(lesson, stepKey) ? activity : null;
}

function pausedLessonTimers(lesson, classId, now) {
  const key = lessonClassDataKey(lessonTimerPrefix, lesson.id, classId);
  return [...readLessonTimers(key).values()].map(timer => ({
    ...timer, remainingMs: timer.endsAt ? Math.max(0, timer.endsAt - now) : timer.remainingMs, endsAt: 0
  }));
}

function completedLessonTimers(lesson, classId, progress) {
  if (!progress?.completedAt) return null;
  const stored = readLessonLocalValue(lessonProgressKey(lesson.id, classId));
  return stored?.completedAt === progress.completedAt && Array.isArray(stored.undoTimers)
    && normalizeLessonProgress(lesson, stored)?.completedAt === progress.completedAt ? stored.undoTimers : null;
}

function stageLessonTimers(writes, lesson, classId, previous, next) {
  const leavingStep = previous?.stepKey ?? lesson.steps[0];
  const reset = next.completedAt || previous?.completedAt || !next.stepKey;
  if (!reset && leavingStep === next.stepKey) return;
  const key = lessonClassDataKey(lessonTimerPrefix, lesson.id, classId);
  const timers = readLessonTimers(key);
  if (!timers.size) return;
  if (reset) {
    writes.set(key, "[]");
    return;
  }
  for (const timerStep of [leavingStep, "closing:" + leavingStep]) {
    const leaving = timers.get(timerStep);
    if (leaving?.endsAt || leaving?.showClosing) {
      timers.set(timerStep, { ...leaving, remainingMs: remainingLessonTime(leaving), endsAt: 0, showClosing: false });
      writes.set(key, JSON.stringify([...timers.values()]));
    }
  }
}

function makeLessonTimer(run, lesson, onClosingChange, onTimerStatusChange) {
  const timer = run.querySelector(".lesson-timer");
  const output = timer.querySelector("output");
  const toggle = timer.querySelector(".lesson-timer-toggle");
  const reset = timer.querySelector(".lesson-timer-reset");
  const status = timer.querySelector(".lesson-timer-status");
  const closingToggle = run.querySelector(".lesson-closing-toggle");
  const closingQuestion = run.querySelector(".lesson-closing-question");
  const question = lesson.plan?.closingQuestion || "";
  const closingMinutes = lesson.plan?.closingMinutes || 0;
  const closingKey = "closing:" + lesson.steps.at(-1);
  const label = timer.querySelector(".lesson-timer-label");
  closingQuestion.textContent = question || "수업 정리";
  closingQuestion.id = "lesson-closing-" + lesson.id;
  closingToggle.setAttribute("aria-controls", closingQuestion.id);
  output.setAttribute("aria-live", "off");
  let key = "";
  let stepKey = "";
  let activityKey = "";
  let showingClosing = false;
  let planned = 0;
  let state;
  let notice = "";
  let unsavedTimers = null;
  let previousStatus = "";

  function draw() {
    if (!state || timer.hidden) return;
    const seconds = Math.ceil(remainingLessonTime(state) / 1000);
    const label = formatLessonTimer(seconds);
    if (output.value !== label) output.value = label;
    const running = Boolean(state.endsAt && seconds > 0);
    const timerStatus = lessonTimerStatus(state, seconds);
    if (timerStatus !== previousStatus) {
      previousStatus = timerStatus;
      onTimerStatusChange();
    }
    toggle.textContent = running ? "타이머 일시정지" : showingClosing ? "정리 타이머 시작" : "타이머 시작";
    toggle.disabled = !seconds;
    const ended = showingClosing ? "정리 시간이 끝났어요." : "활동 시간이 끝났어요.";
    const message = notice || (!seconds ? (state.started ? ended : "시간 추가 버튼으로 활동 시간을 맞추세요.") : "");
    if (status.textContent !== message) status.textContent = message;
  }

  function persistTimers(timers) {
    try {
      localStorage.setItem(key, JSON.stringify([...timers.values()]));
      unsavedTimers = null;
      notice = "";
    } catch {
      unsavedTimers = timers;
      notice = "타이머가 현재 화면에서만 유지돼요.";
    }
  }

  function save(remainingMs, running, started = true) {
    state = { stepKey, planned, remainingMs, endsAt: running ? Date.now() + remainingMs : 0, started };
    if (showingClosing) state.showClosing = true;
    const timers = unsavedTimers ?? readLessonTimers(key);
    timers.set(stepKey, state);
    persistTimers(timers);
    draw();
  }

  toggle.addEventListener("click", () => {
    const left = remainingLessonTime(state);
    if (left) save(left, !state.endsAt);
  });
  for (const add of timer.querySelectorAll(".lesson-timer-add")) add.addEventListener("click", () => {
    const left = remainingLessonTime(state);
    save(left + add.dataset.minutes * 60000, Boolean(state.endsAt && left), state.started);
  });
  reset.addEventListener("click", () => save(planned * 1000, false, false));
  function showClock(timers, closing) {
    showingClosing = closing;
    stepKey = closing ? closingKey : activityKey;
    planned = closing ? closingMinutes * 60 : plannedLessonTimerSeconds(lesson, stepKey);
    closingToggle.setAttribute("aria-expanded", String(closing));
    closingToggle.textContent = closing ? "활동으로 돌아가기" : question ? "마무리 질문 보기" : "정리 시간 보기";
    closingQuestion.hidden = !closing;
    onClosingChange(closing);
    timer.hidden = closing && !closingMinutes;
    const title = closing ? "정리 타이머" : "활동 타이머";
    label.textContent = title;
    timer.setAttribute("aria-label", title);
    const saved = timers.get(stepKey);
    state = saved?.planned === planned ? saved
      : { stepKey, planned, endsAt: 0, remainingMs: planned * 1000, started: false };
    draw();
  }
  closingToggle.addEventListener("click", () => {
    const closing = !showingClosing;
    const timers = unsavedTimers ?? readLessonTimers(key);
    const outgoing = { ...state, endsAt: 0, remainingMs: remainingLessonTime(state) };
    timers.set(stepKey, outgoing);
    const closingClock = timers.get(closingKey);
    const seconds = closingMinutes * 60;
    const saved = closingClock?.planned === seconds ? closingClock
      : { stepKey: closingKey, planned: seconds, endsAt: 0, remainingMs: seconds * 1000, started: false };
    timers.set(closingKey, { ...saved, showClosing: closing });
    persistTimers(timers);
    showClock(timers, closing);
  });
  const ticker = setInterval(() => {
    if (!run.isConnected) clearInterval(ticker);
    else draw();
  }, 250);

  return (classId, nextStepKey, completed, finalStep) => {
    closingToggle.hidden = !finalStep || !(question || closingMinutes);
    if (completed) {
      timer.hidden = true;
      closingQuestion.hidden = true;
      closingToggle.setAttribute("aria-expanded", "false");
      onClosingChange(false);
      notice = "";
      unsavedTimers = null;
      state = null;
      return;
    }
    const nextKey = lessonClassDataKey(lessonTimerPrefix, lesson.id, classId);
    if (key !== nextKey || activityKey !== nextStepKey) {
      notice = "";
      unsavedTimers = null;
    }
    key = nextKey;
    activityKey = nextStepKey;
    const timers = unsavedTimers ?? readLessonTimers(key);
    showClock(timers, !closingToggle.hidden && timers.get(closingKey)?.showClosing === true);
  };
}
