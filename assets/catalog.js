const availableTopics = ["수학", "국어", "영어", "사회", "미술", "체육", "음악", "실과·안전", "학급 운영", "교사 업무", "바이브코딩", "놀이·생활", "기타"];
const topics = availableTopics.filter(topic => apps.some(app => app.topics.includes(topic)));
const creators = ["엽쌤스쿨", "찰떡쌤"];
const byId = new Map(apps.map(app => [app.id, app]));
const planningByApp = typeof classroomPlanning === "undefined" ? {} : classroomPlanning;
const gradeBands = {
  lower: { label: "초등 저학년", short: "저", grades: ["1", "2"] },
  middle: { label: "초등 중학년", short: "중", grades: ["3", "4"] },
  upper: { label: "초등 고학년", short: "고", grades: ["5", "6"] }
};
const gradeBandKeys = Object.fromEntries(Object.entries(gradeBands).map(([key, { short }]) => [short, key]));
const confirmedGrades = new Set(Object.values(planningByApp).flatMap(info => info.grade?.values ?? []));
const gradeOptions = new Map([
  ...Array.from({ length: 6 }, (_, index) => [String(index + 1), `초등 ${index + 1}학년`]),
  ...Object.entries(gradeBands).map(([key, band]) => [key, band.label])
].filter(([key]) => confirmedGrades.has(key)));
const durationOptions = new Map([5, 10, 15, 20, 25, 30, 40, 60, 80]
  .map(minutes => [String(minutes), durationLabel(minutes)]));
const teacherAppIds = new Set(teacherApps);
const audienceOptions = new Map([["student", "학생과 함께"], ["teacher", "선생님용"]]);
const launchOptions = new Map([["web", "설치 없이 웹에서 열기"], ["install", "PC 설치 필요"]]);
const clearFilters = {
  audience: "", creator: "", topic: "", grade: "", duration: "", launch: "", saved: "", student: "", unlisted: "",
  ...Object.fromEntries(usageConditions.map(({ key }) => [key, ""]))
};
const favoriteKey = "yeoptteok-school-favorites";
const lessonPrefix = "yeoptteok-school-lesson:";
const lessonProgressPrefix = "yeoptteok-school-lesson-progress:";
const lessonClassPrefix = "yeoptteok-school-lesson-class:";
const lessonClassChoicePrefix = "yeoptteok-school-lesson-class-choice:";
const defaultLessonClassName = "기본 진행";
const lessonOpenHereKey = "yeoptteok-school-lesson-open-here";
const lessonFileFormat = "yeoptteok-school-lesson";
const lessonBackupFormat = "yeoptteok-school-lesson-progress";
const lessonLibraryBackupFormat = "yeoptteok-school-lesson-library";
const lessonLinkLimit = 4096;
const hosted = location.protocol === "https:" || location.protocol === "http:";

const search = document.querySelector("#search");
const catalog = document.querySelector("#catalog");
const clear = document.querySelector("#clear");
const cards = document.querySelector("#cards");
const catalogViewOptions = document.querySelector("#catalog-view-options");
const catalogViewKey = "yeoptteok-school-catalog-view";
const results = document.querySelector("#results");
const resultsHead = document.querySelector("#catalog-results-head");
const empty = document.querySelector("#empty");
const emptyMessage = document.querySelector("#empty-message");
const activeFilters = document.querySelector("#active-filters");
const savedSearchDialog = document.querySelector("#saved-search-dialog");
const savedSearchForm = document.querySelector("#saved-search-form");
const savedSearchName = document.querySelector("#saved-search-name");
const savedSearchStatus = document.querySelector("#saved-search-status");
const savedSearchList = document.querySelector("#saved-search-list");
const savedSearchPrefix = "yeoptteok-school-saved-search:";
const savedSearchParams = ["q", ...Object.keys(clearFilters)];
const planningResultsBack = document.querySelector("#planning-results-back");
const mobileSearch = matchMedia("(max-width: 580px), (pointer: coarse)");
const mobileScreen = matchMedia("(max-width: 580px)");
const compactDesktopFilters = matchMedia("(min-width: 760px) and (max-height: 650px), (min-width: 581px) and (orientation: landscape) and (max-height: 500px) and (pointer: coarse)");
const reset = document.querySelector("#reset");
const template = document.querySelector("#card-template");
const detail = document.querySelector("#detail");
const detailPreview = document.querySelector("#detail-preview");
const detailThumbnail = document.querySelector("#detail-thumbnail");
const detailFavorite = document.querySelector("#detail-favorite");
const detailActivity = document.querySelector("#detail-activity");
const detailAddLesson = document.querySelector("#detail-add-lesson");
const detailLessonStatus = document.querySelector("#detail-lesson-status");
const detailOpenLesson = document.querySelector("#detail-open-lesson");
const detailLessonDialog = document.querySelector("#detail-lesson-dialog");
const detailLessonForm = document.querySelector("#detail-lesson-form");
const detailLessonBundle = document.querySelector("#detail-lesson-bundle");
const detailLessonActivity = document.querySelector("#detail-lesson-activity");
const detailLessonName = document.querySelector("#detail-lesson-name");
const detailLessonNameField = document.querySelector("#detail-lesson-name-field");
const detailLessonError = document.querySelector("#detail-lesson-error");
const newLessonChoice = "new";
const previewDialog = document.querySelector("#preview-dialog");
const previewBody = previewDialog.querySelector(".preview-body");
const previewTitle = document.querySelector("#preview-title");
const previewIntro = document.querySelector("#preview-intro");
const previewMeta = document.querySelector("#preview-meta");
const previewPlatform = document.querySelector("#preview-platform");
const previewExample = document.querySelector("#preview-example");
const previewCaption = document.querySelector("#preview-caption");
const previewDemo = document.querySelector("#preview-demo");
const previewDemoDialog = document.querySelector("#preview-demo-dialog");
const previewStage = document.querySelector("#preview-stage");
const previewCanvas = document.querySelector("#preview-canvas");
const previewNavigation = document.querySelector("#preview-navigation");
const previewPrevious = document.querySelector("#preview-previous");
const previewNext = document.querySelector("#preview-next");
const previewPosition = document.querySelector("#preview-position");
const previewStatus = document.querySelector("#preview-status");
const previewLink = document.querySelector("#preview-link");
const previewShare = document.querySelector("#preview-share");
const previewHelp = document.querySelector("#preview-help");
const previewPointers = new Map();
const previewPreloads = new Map();
const topicSelect = document.querySelector("#topics");
const gradeSelect = document.querySelector("#grade-filter");
const durationSelect = document.querySelector("#duration-filter");
const launchSelect = document.querySelector("#launch-filter");
const creatorFilters = document.querySelector("#creators");
const filterToggle = document.querySelector("#filter-toggle");
const filterCount = document.querySelector("#filter-count");
const filterResults = document.querySelector("#filter-results");
const usageFilterOptions = document.querySelector("#usage-filter-options");
const audienceFilters = document.querySelector("#audience-filters");
const usageToggle = document.querySelector("#usage-toggle");
const usageCount = document.querySelector("#usage-count");
const studentFilter = document.querySelector("#student-filter");
const situationSearch = document.querySelector("#situation-search");
const topicButtons = document.querySelector("#topic-buttons");
const favoriteFilter = document.querySelector("#favorite-filter");
const favoriteStatus = document.querySelector("#favorite-status");
const copyButton = document.querySelector("#copy-link");
const copyTeacher = document.querySelector("#copy-teacher");
const copyPCInstall = document.querySelector("#copy-pc-install");
const copyStudent = document.querySelector("#copy-student");
const copyStudentGuide = document.querySelector("#copy-student-guide");
const copyOriginal = document.querySelector("#copy-original");
const sendTeacher = document.querySelector("#send-teacher");
const sendStudent = document.querySelector("#send-student");
const shareDialog = document.querySelector("#share-dialog");
const shareStatuses = shareDialog.querySelectorAll(".copy-state");
const studentShare = document.querySelector("#student-share");
const shareStudentTarget = document.querySelector("#share-student-target");
const openStudent = document.querySelector("#open-student");
const shareStudentQR = document.querySelector("#share-student-qr");
const studentQRDialog = document.querySelector("#lesson-qr-dialog");
const studentQRApp = document.querySelector("#lesson-qr-app");
const studentQRImage = document.querySelector("#lesson-qr-image");
const qrSheet = document.querySelector("#qr-sheet");
const qrPrint = document.querySelector("#lesson-qr-print");
const quickApps = document.querySelector("#quick-apps");
const quickList = document.querySelector("#quick-list");
const emptyActions = document.querySelector("#empty-actions");
const emptyRecommended = document.querySelector("#empty-recommended");
const emptyTopics = document.querySelector("#empty-topics");
const emptyTopicActions = emptyTopics.querySelector(".empty-actions");
// IDs already used in older catalogs keep resolving even after titles change.
const appAliases = new Map([
  ["physical", "sweat-expedition"],
  ["ys-reading", "reading-forest"]
]);
const pinKey = "yeoptteok-school-quick-pins";
const quickDialog = document.querySelector("#quick-dialog");
const quickForm = document.querySelector("#quick-form");
const quickSlots = [...quickForm.querySelectorAll("select")];
const quickStatus = document.querySelector("#quick-status");
const lessonDialog = document.querySelector("#lesson-bundles-dialog");
const sharedLessonDialog = document.querySelector("#shared-lesson-dialog");
const sharedLessonName = document.querySelector("#shared-lesson-name");
const sharedLessonPlan = document.querySelector("#shared-lesson-plan");
const sharedLessonOrder = document.querySelector("#shared-lesson-order");
const sharedLessonSave = document.querySelector("#shared-lesson-save");
const sharedLessonStatus = document.querySelector("#shared-lesson-status");
const lessonListView = document.querySelector("#lesson-list-view");
const lessonList = document.querySelector("#lesson-list");
const lessonEmpty = document.querySelector("#lesson-empty");
const lessonLibrarySearch = document.querySelector("#lesson-library-search");
const lessonLibraryArchive = document.querySelector("#lesson-library-archive");
const lessonLibraryLayout = document.querySelector("#lesson-library-layout");
const lessonLibraryNav = document.querySelector("#lesson-library-nav");
const wideLessonLibrary = matchMedia("(min-width: 900px)");
const recentLesson = document.querySelector("#recent-lesson");
const recentLessonName = document.querySelector("#recent-lesson-name");
const recentLessonStage = document.querySelector("#recent-lesson-stage");
const recentLessonOpen = document.querySelector("#recent-lesson-open");
const lessonResumeDialog = document.querySelector("#lesson-resume-dialog");
const lessonResumeList = document.querySelector("#lesson-resume-list");
const lessonResumeEmpty = document.querySelector("#lesson-resume-empty");
const lessonCreate = document.querySelector("#lesson-create");
const lessonImport = document.querySelector("#lesson-import");
const lessonOpenHere = document.querySelector("#lesson-open-here");
const lessonOpenMode = lessonOpenHere?.closest("label");
const lessonFile = document.querySelector("#lesson-file");
const lessonListStatus = document.querySelector("#lesson-list-status");
const lessonPresentationDialog = document.querySelector("#lesson-presentation-dialog");
const lessonPresentationFrame = document.querySelector("#lesson-presentation-frame");
const lessonQRFocusDialog = document.querySelector("#lesson-qr-focus-dialog");
const lessonQRFocusImage = lessonQRFocusDialog.querySelector("img");
const lessonQRFocusTitle = document.querySelector("#lesson-qr-focus-title");
const lessonQRFocusNote = document.querySelector("#lesson-qr-focus-note");
const lessonQRFocusTarget = document.querySelector("#lesson-qr-focus-target");
const lessonQRFocusCopy = document.querySelector("#lesson-qr-focus-copy");
const lessonQRFocusCopyStatus = document.querySelector("#lesson-qr-focus-copy-status");
const lessonQRFocusCopyValue = document.querySelector("#lesson-qr-focus-copy-value");
const lessonFullscreenButton = document.querySelector("#lesson-presentation-fullscreen");
const lessonProjectorClassSelect = document.querySelector("#lesson-projector-class-select");
const lessonProjectorTimerStatus = document.querySelector("#lesson-projector-timer-status");
const lessonProjectorPauseSwitch = document.querySelector("#lesson-projector-pause-switch");
const lessonPresentationBody = document.querySelector("#lesson-presentation-body");
const lessonPresentationActionDock = document.querySelector("#lesson-presentation-action-dock");
const lessonPresentationName = document.querySelector("#lesson-presentation-name");
const lessonPresentationOpenHere = document.querySelector("#lesson-presentation-open-here");
const lessonBackupDialog = document.querySelector("#lesson-backup-dialog");
const lessonBackupImport = document.querySelector("#lesson-backup-import");
const lessonBackupFile = document.querySelector("#lesson-backup-file");
const lessonBackupStatus = document.querySelector("#lesson-backup-status");
const lessonBackupRestore = document.querySelector("#lesson-backup-restore");
const lessonLibraryBackup = document.querySelector("#lesson-library-backup");
const lessonTemplatesDialog = document.querySelector("#lesson-templates-dialog");
const lessonTemplatesList = document.querySelector("#lesson-templates-list");
const lessonTemplatesStatus = document.querySelector("#lesson-templates-status");
const lessonRunTemplate = document.querySelector("#lesson-run-template");
const lessonPreparationTemplate = document.querySelector("#lesson-preparation-template");
const lessonPreparationItemTemplate = document.querySelector("#lesson-preparation-item-template");
const lessonEditor = document.querySelector("#lesson-editor");
const lessonEditorFields = lessonEditor.querySelector(".lesson-editor-fields");
const lessonEditReview = document.querySelector("#lesson-edit-review");
const lessonExitDialog = document.querySelector("#lesson-exit-dialog");
const lessonName = document.querySelector("#lesson-name");
const lessonPlanFields = document.querySelector("#lesson-plan-fields");
const lessonPlanInputs = [...lessonPlanFields.querySelectorAll("[data-lesson-plan]")];
const lessonAssignedTimeField = document.querySelector("#lesson-assigned-time-field");
const lessonPlanTime = document.querySelector("#lesson-plan-time");
const lessonSearch = document.querySelector("#lesson-search");
const lessonSearchStatus = document.querySelector("#lesson-search-status");
const lessonChoices = document.querySelector("#lesson-choices");
const lessonSelectMultiple = document.querySelector("#lesson-select-multiple");
const lessonSelectionBar = document.querySelector("#lesson-selection-bar");
const lessonSelectionCount = document.querySelector("#lesson-selection-count");
const lessonSelectionPreview = document.querySelector("#lesson-selection-preview");
const lessonSelectionPreviewLabel = lessonSelectionPreview.querySelector("summary");
const lessonSelectionPreviewList = lessonSelectionPreview.querySelector("ul");
const lessonAddSelection = document.querySelector("#lesson-add-selection");
const lessonClearSelection = document.querySelector("#lesson-clear-selection");
const lessonOrderHeading = document.querySelector("#lesson-order-heading");
const lessonOrderJump = document.querySelector("#lesson-order-jump");
const lessonOrder = document.querySelector("#lesson-order");
const lessonEditorStatus = document.querySelector("#lesson-editor-status");
const lessonRowTemplate = document.querySelector("#lesson-row-template");
const missingApp = document.querySelector("#missing-app");
const copyValue = document.querySelector("#copy-value");

let fallbackParams = null;
let draftFilterChanges = null;
let detailApp = null;
let detailActivityKey = null;
let detailOpener = null;
let addedLessonId = null;
let sharedLessonToken = null;
let sharedLesson = null;
let dialogPath = [];
let restoringDialogs = false;
let pendingDialogBack = null;
let lastCatalogURL = location.href;
const customDialogClosers = new Map();
const dialogOpeners = new Map();
let catalogResults = [];
let previewResults = [];
let previewIndex = -1;
let previewImage = previewCanvas.firstElementChild;
let previewOpener = null;
let previewScale = 1;
let previewPinch = null;
let previewSwipe = null;
let sharedApp = null;
let shareRequest = 0;
let favorites = readFavorites();
let pinnedApps = readPins();
let editingLesson = null;
let editingBaseKnown = true;
let draftLessonSteps = [];
const pendingLessonSteps = new Set();
const lessonDraftPrefix = "yeoptteok-school-lesson-draft:";
let activeLessonDraft = null;
let closeLessonAfterConfirmation = false;
const activeLessonClasses = new Map();
const lessonActivityTabs = new Map();
const lessonTabActivityPrefix = "yeoptteok-school-last-activity-tab:";
const lessonTabNoticeResolvedHere = new Set();
const lessonRunRefreshers = new Map();
let presentedLesson = null;
let pendingLessonBackup = null;
let showingArchivedLessons = false;
let publishedCatalogStatus = null;

function normalizedWords(text) {
  return text.normalize("NFKC").toLocaleLowerCase("ko").match(/[\p{L}\p{N}]+/gu) ?? [];
}

function compact(text) {
  return normalizedWords(text).join("");
}

// A school trip ("수학여행") is not a maths app, and a letter home ("가정통신문") is not a newspaper.
const unrelatedWords = { 수학: "수학여행", 사회: "사회정서", 신문: "가정통신문", 통신: "가정통신문", 통일: "통일신라", 설문: "논설문" };

// Ignore spacing, but do not join the end of one word to the next ("교사 진행" is not "사진").
function containsPhrase(words, phrase) {
  const unrelated = unrelatedWords[phrase];
  if (unrelated) words = words.filter(word => !word.startsWith(unrelated));
  return words.some((word, index) => word.includes(phrase) || words.slice(index).join("").startsWith(phrase));
}

const titleOrder = new Intl.Collator("ko", { numeric: true });
const equivalentPhrases = searchEquivalentPhrases.map(group => group.map(normalizedWords));
const audienceOf = app => teacherAppIds.has(app.id) ? "teacher" : "student";
const newAppIds = new Set(Date.now() < Date.parse(`${newApps.until}T24:00:00+09:00`) ? newApps.ids : []);
const koreanDay = new Date(Date.now() + 9 * 3600000).toISOString().slice(5, 10);
const recommendations = seasonalRecommendations.find(({ from, until }) => from <= koreanDay && koreanDay <= until) ?? usualRecommendations;
const recommendedApps = recommendations.ids;
const leadingApps = [...new Set([...newAppIds, ...recommendedApps])];
const leadingRank = app => leadingApps.includes(app.id) ? leadingApps.indexOf(app.id) : leadingApps.length;

// Apps to use with students come first. Each group starts with the new and recommended apps, then follows title order.
const appIndex = [...apps].sort((a, b) => teacherAppIds.has(a.id) - teacherAppIds.has(b.id)
  || leadingRank(a) - leadingRank(b)
  || titleOrder.compare(a.title, b.title)).map(app => {
  const situations = classroomSituations
    .filter(situation => situation.appIds.includes(app.id))
    .flatMap(situation => [situation.label, ...situation.keywords]);
  const studentKeywords = studentURL(app) || lessonActivities(app.id).some(activity => activity.studentQR)
    ? ["학생용 링크", "학생 링크", "학생 공유", "학생에게 공유"]
    : [];
  const fields = [
    app.title, app.creator, app.desc, app.access, app.installPlatforms ?? "", ...app.topics, ...app.keys, ...(app.tags || []),
    ...accessLabels(app), ...situations, ...studentKeywords, ...(teacherAppIds.has(app.id) ? ["선생님용", "교사용"] : [])
  ].map(normalizedWords);
  const aliases = equivalentPhrases.filter(group =>
    group.some(phrase => fields.some(field => containsPhrase(field, phrase.join(""))))).flat();
  const about = [app.desc, ...app.topics, ...app.keys, ...(app.tags || []), ...situations].map(normalizedWords).concat(aliases);
  return { app, fields: fields.concat(aliases), rankedFields: [[normalizedWords(app.title)], about] };
});

function matchesSearch(entry, words, query) {
  return !query || entry.fields.some(field => containsPhrase(field, query))
    || words.every(word => entry.fields.some(field => containsPhrase(field, word)));
}

// Lower is closer: app title, then activity name, then description and keywords, then usage notes.
function searchDistance({ app, rankedFields: [title, about], matchedActivities }, words, query) {
  const activities = matchedActivities.map(({ name }) => normalizedWords(name));
  const levels = [title, activities, about];
  const level = text => {
    // A subject name inside another word does not make a title match ("다국어" for "국어").
    const start = topics.includes(text) && !app.topics.includes(text) ? 1 : 0;
    const index = levels.findIndex((fields, position) => position >= start && fields.some(field => containsPhrase(field, text)));
    // Apps registered under a searched subject come before apps that only cover it in part.
    return (index < 0 ? levels.length : index) + start / 2;
  };
  // The whole phrase counts for more than the same words found apart. Words such as "수업" say little about an app.
  const telling = words.filter(word => !generalWords.test(word));
  const counted = telling.length ? telling : words;
  const apart = 2 + counted.reduce((total, word) => total + level(word), 0) / counted.length;
  const whole = level(query);
  return whole < levels.length ? Math.min(whole, apart) : apart;
}

const generalWords = /^(게임|퀴즈|놀이|활동|수업|도구|앱)$/u;

// "수학게임" is also read as "수학 게임".
function splitJoinedWords(words) {
  return words.flatMap(word => {
    const [, start, end] = word.match(/^(.{2,})(게임|퀴즈|놀이|활동|수업|도구|앱)$/u) ?? [];
    return start ? [start, end] : [word];
  });
}

function findWords(words) {
  const query = words.join("");
  return appIndex.flatMap(entry => {
    const appTitle = normalizedWords(entry.app.title);
    const activities = planningByApp[entry.app.id]?.duration?.activities ?? [];
    const matchedActivities = activities.filter(activity => {
      const title = normalizedWords(activity.name);
      return containsPhrase(title, query) || (words.some(word => containsPhrase(title, word) && !containsPhrase(appTitle, word))
        && words.every(word => containsPhrase(title, word) || entry.fields.some(field => containsPhrase(field, word))));
    });
    return matchedActivities.length || matchesSearch(entry, words, query) ? [{ ...entry, matchedActivities }] : [];
  }).map(entry => ({ entry, distance: searchDistance(entry, words, query) }))
    .sort((a, b) => a.distance - b.distance).map(({ entry }) => entry);
}

function searchText(words) {
  if (!words.length) return appIndex;
  const found = findWords(words);
  const add = entries => found.push(...entries.filter(({ app }) => !found.some(entry => entry.app === app)));
  const split = splitJoinedWords(words);
  if (split.length > words.length) add(findWords(split));
  // "글쓰기 수업" and "미술 앱" also find the apps that never use the last word.
  const subjects = split.filter(word => topics.includes(word));
  const shorter = split.slice(0, -1);
  if (shorter.length && /^(수업|활동|도구|앱)$/u.test(split.at(-1)) && (!found.length || (shorter.length === 1 && subjects.length))) add(findWords(shorter));
  // A subject lists its own apps before the apps that only cover it in part.
  if (split.length > 1 && subjects.length) {
    const ofSubject = ({ app }) => subjects.some(subject => app.topics.includes(subject));
    return [...found.filter(ofSubject), ...found.filter(entry => !ofSubject(entry))];
  }
  return found;
}

// A typed grade or time also finds apps by their registered grade and time, as the filters do.
function searchApps(text) {
  const written = searchText(normalizedWords(text));
  const terms = parsePlanningTerms(text);
  if (!terms) return written;
  const { grade, duration } = terms;
  const planned = searchText(normalizedWords(terms.keywords))
    .filter(entry => matchesFilters(entry, { grade, duration }))
    .map(entry => ({ ...entry, planned: true, matchedActivities: matchingActivities(entry, { grade, duration }) }));
  const plannedIds = new Set(planned.map(({ app }) => app.id));
  const writtenIds = new Set(written.map(({ app }) => app.id));
  // Apps that also name the grade themselves come first. Apps without registered details come last.
  return [
    ...planned.filter(({ app }) => writtenIds.has(app.id)),
    ...planned.filter(({ app }) => !writtenIds.has(app.id)),
    ...written.filter(({ app }) => !plannedIds.has(app.id))
  ];
}

function paramsNow() {
  return fallbackParams ?? new URLSearchParams(location.search);
}

function applyParamChanges(params, changes) {
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  return params;
}

function urlWithParams(changes) {
  const url = new URL(location.href);
  if (fallbackParams) url.search = fallbackParams.toString();
  applyParamChanges(url.searchParams, changes);
  return url;
}

function setParams(changes, method = "pushState") {
  const url = urlWithParams(changes);
  if (url.search === location.search && !fallbackParams) return;
  try {
    history[method](null, "", url);
    lastCatalogURL = location.href;
    fallbackParams = null;
  } catch {
    fallbackParams = url.searchParams;
  }
}

function pushDialogPath(path, url = location.href) {
  try {
    history.pushState({ ...history.state, catalogDialogs: path }, "", url);
    lastCatalogURL = location.href;
    return true;
  } catch {
    return false;
  }
}

function recordDialog(id, context = {}, changes = null) {
  if (restoringDialogs) return;
  const path = [...dialogPath, { id, ...context }];
  if (pushDialogPath(path, changes ? urlWithParams(changes) : location.href)) {
    dialogPath = path;
    if (changes) fallbackParams = null;
  } else if (changes) {
    setParams(changes, "replaceState");
  }
}

function replaceCatalogDialogEntry(entry, context, state = {}) {
  const path = dialogPath.map(item => item === entry ? { ...item, ...context } : item);
  try {
    history.replaceState({ ...history.state, ...state, catalogDialogs: path }, "");
    dialogPath = path;
  } catch {
    // Temporary settings can still be used if browser history is unavailable.
  }
}

function showCatalogDialog(dialog, context = {}, changes = null) {
  if (dialog.open) return;
  dialogOpeners.set(dialog.id, document.activeElement);
  dialog.showModal();
  recordDialog(dialog.id, context, changes);
}

function backFromDialog(id, afterClose) {
  const index = dialogPath.findIndex(entry => entry.id === id);
  if (index < 0) return false;
  if (!pendingDialogBack) {
    pendingDialogBack = { id, afterClose };
    try {
      history.go(index - dialogPath.length);
    } catch {
      pendingDialogBack = null;
      return false;
    }
  }
  return true;
}

function closeCatalogDialog(dialog, afterClose) {
  if (backFromDialog(dialog.id, afterClose)) return;
  dialog.close();
  afterClose?.();
}

window.YDSchoolDialogHistory = {
  open(id, close) {
    customDialogClosers.set(id, close);
    recordDialog(id);
  },
  back: backFromDialog
};

function readFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(favoriteKey) || "[]");
    return new Set(Array.isArray(stored) ? stored.filter(id => byId.has(id)) : []);
  } catch {
    return new Set();
  }
}

function readPins() {
  try {
    const value = JSON.parse(localStorage.getItem(pinKey) || "[]");
    return Array.isArray(value) ? [...new Set(value)].filter(id => favorites.has(id)).slice(0, 3) : [];
  } catch {
    return [];
  }
}

function setStar(button, app) {
  const saved = favorites.has(app.id);
  button.textContent = saved ? "★" : "☆";
  button.setAttribute("aria-pressed", String(saved));
  button.setAttribute("aria-label", app.title + " 즐겨찾기");
  button.title = saved ? "즐겨찾기 해제" : "즐겨찾기 추가";
}

function updateFavorite(app) {
  const wasSaved = favorites.delete(app.id);
  if (!wasSaved) favorites.add(app.id);
  const oldPins = pinnedApps;
  if (wasSaved) pinnedApps = pinnedApps.filter(id => id !== app.id);
  let message = app.title + (wasSaved ? " 즐겨찾기를 해제했습니다." : " 즐겨찾기에 추가했습니다.");
  try {
    localStorage.setItem(favoriteKey, JSON.stringify([...favorites]));
    if (pinnedApps.length !== oldPins.length) localStorage.setItem(pinKey, JSON.stringify(pinnedApps));
  } catch {
    message += " 현재 탭에서만 적용됩니다.";
  }
  const cardFavorite = document.getElementById("card-favorite-" + app.id);
  if (cardFavorite) setStar(cardFavorite, app);
  if (detailApp === app) setStar(detailFavorite, app);
  if (paramsNow().get("saved") === "1" && wasSaved) {
    update();
    if (!detail.open) favoriteFilter.focus();
  } else if (draftFilterChanges) {
    renderFilterPreview();
  }
  renderQuickApps();
  favoriteStatus.textContent = message;
}

function renderQuickApps() {
  const shown = pinnedApps.length ? pinnedApps : [...favorites].reverse().slice(0, 3);
  const savedApps = shown.map(id => byId.get(id));
  quickApps.hidden = savedApps.length === 0;
  quickList.replaceChildren(...savedApps.map(app => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    configureLink(link, app);
    link.textContent = app.title;
    item.append(link);
    return item;
  }));
}

function openQuickDialog() {
  quickStatus.textContent = "";
  const options = [...favorites].map(id => byId.get(id))
    .sort((a, b) => a.title.localeCompare(b.title, "ko"));
  quickSlots.forEach((slot, i) => {
    slot.replaceChildren(new Option("선택 안 함", ""), ...options.map(app => new Option(app.title, app.id)));
    slot.value = pinnedApps[i] || "";
  });
  showCatalogDialog(quickDialog);
}
document.querySelector("#quick-edit").addEventListener("click", openQuickDialog);
document.querySelector("#quick-close").addEventListener("click", () => closeCatalogDialog(quickDialog));
quickForm.addEventListener("submit", event => {
  event.preventDefault();
  const selected = quickSlots.map(slot => slot.value).filter(Boolean);
  if (new Set(selected).size !== selected.length) {
    quickStatus.textContent = "한 앱은 한 번만 고를 수 있어요.";
    return;
  }
  pinnedApps = selected.filter(id => favorites.has(id));
  try {
    localStorage.setItem(pinKey, JSON.stringify(pinnedApps));
    favoriteStatus.textContent = pinnedApps.length ? "고정 순서를 저장했습니다." : "최근 즐겨찾기 순서로 돌아갔습니다.";
  } catch {
    favoriteStatus.textContent = "고정 순서는 현재 탭에서만 적용됩니다.";
  }
  renderQuickApps();
  closeCatalogDialog(quickDialog);
});

function resolveLessonAppId(id) {
  return byId.has(id) ? id : appAliases.get(id);
}

function lessonActivities(appId) {
  return (planningByApp[appId]?.duration?.activities ?? []).filter(activity => activity.id && activity.url);
}

function resolveLessonStep(key) {
  if (typeof key !== "string") return null;
  const [id, activityId, extra] = key.split(":");
  const app = byId.get(resolveLessonAppId(id));
  if (!app || extra !== undefined) return null;
  if (activityId === undefined) return { key: app.id, app, activity: null };
  const activity = lessonActivities(app.id).find(item => item.id === activityId);
  return activity ? { key: `${app.id}:${activity.id}`, app, activity } : null;
}

function lessonStepTitle({ app, activity }) {
  return activity ? `${activity.name} · ${app.title}` : app.title;
}

function lessonStudentEntry({ app, activity }) {
  if (activity?.studentQR) return { url: activity.url, qr: activity.studentQR, activity };
  const url = studentURL(app);
  return url ? { url, qr: studentQRs[app.id], activity: null } : null;
}

function lessonClassroomEntry(step) {
  if (!step.activity?.studentQR || !planningByApp[step.app.id]?.studentClassroomNote) return null;
  const entry = lessonStudentEntry({ app: step.app });
  return entry?.qr ? entry : null;
}

function sameLessonSteps(first, second) {
  return first.length === second.length && first.every((key, index) => key === second[index]);
}

function hasLessonActivities(steps) {
  return steps.some(key => key.includes(":"));
}

function lessonStepCount(steps) {
  return `${hasLessonActivities(steps) ? "단계" : "앱"} ${steps.length}개`;
}

function normalizeLessonPlan(data) {
  const plan = {};
  for (const field of lessonPlanInputs) {
    const key = field.dataset.lessonPlan;
    const value = data?.[key];
    if (field.type === "number") {
      if (Number.isSafeInteger(value) && value >= 0) plan[key] = value;
    } else if (typeof value === "string" && value.trim()) {
      plan[key] = value.trim().slice(0, field.maxLength);
    }
  }
  return Object.keys(plan).length ? plan : null;
}

function lessonTiming(steps, plan) {
  if (!steps.length) return "";
  const times = steps.map(key => resolveLessonStep(key)?.activity?.maxMinutes);
  const known = times.filter(Number.isFinite);
  const activityMinutes = known.reduce((total, time) => total + time, 0);
  const prep = plan?.prepMinutes ?? 0;
  const closing = plan?.closingMinutes ?? 0;
  const unlisted = steps.length - known.length;
  const assigned = unlisted ? plan?.assignedMinutes : undefined;
  const missing = assigned === undefined ? unlisted : 0;
  const total = activityMinutes + (assigned ?? 0) + prep + closing;
  const parts = [];
  if (known.length) parts.push(`활동 약 ${activityMinutes}분`);
  if (assigned !== undefined) parts.push(`활동 배정 ${assigned}분`);
  if (plan?.prepMinutes !== undefined) parts.push(`준비 ${prep}분`);
  if (plan?.closingMinutes !== undefined) parts.push(`정리 ${closing}분`);
  if (missing) parts.push(`소요 시간 미등록 ${missing}단계`);
  if (parts.length === 1 && missing === steps.length) return parts[0];
  return `${missing ? "등록된 시간" : "예상"} ${total}분 (${parts.join(" · ")})`;
}

function makeLessonPlanSummary(steps, plan) {
  if (!plan && !hasLessonActivities(steps)) return null;
  const summary = document.createElement("div");
  summary.className = "lesson-plan-summary";
  const fields = [
    ["대상 학년", plan?.grade],
    ["준비물", plan?.materials],
    ["진행 방법", plan?.directions],
    ["마무리 질문", plan?.closingQuestion]
  ].filter(([, value]) => value);
  if (fields.length) {
    const list = document.createElement("dl");
    for (const [label, value] of fields) {
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      description.textContent = value;
      list.append(term, description);
    }
    summary.append(list);
  }
  const timing = lessonTiming(steps, plan);
  if (timing) {
    const time = document.createElement("p");
    time.className = "lesson-plan-time";
    time.textContent = timing;
    summary.append(time);
  }
  return summary.childElementCount ? summary : null;
}

function lessonPayload(name, steps, plan) {
  if (!plan && !hasLessonActivities(steps)) return { name, appIds: steps };
  return { name, steps, ...(plan && { plan }) };
}

function readLessonBundle(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    const steps = saved?.steps ?? saved?.appIds;
    if (typeof saved?.name !== "string" || !saved.name.trim() || !Array.isArray(steps)) return null;
    return {
      id: key.slice(lessonPrefix.length),
      name: saved.name,
      steps: [...new Set(steps.map(step => resolveLessonStep(step)?.key).filter(Boolean))],
      plan: normalizeLessonPlan(saved.plan),
      archived: saved.archived === true,
      createdAt: Number.isFinite(saved.createdAt) ? saved.createdAt : 0
    };
  } catch {
    return null;
  }
}

function readLessonBundles() {
  try {
    return Object.keys(localStorage).filter(key => key.startsWith(lessonPrefix))
      .map(readLessonBundle).filter(Boolean).sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

function storeLessonBundle(name, steps, original = null, plan = original?.plan ?? null) {
  const id = original?.id ?? crypto.randomUUID();
  const createdAt = original?.createdAt ?? Date.now();
  const archived = original && (readLessonBundle(lessonPrefix + id)?.archived ?? original.archived);
  localStorage.setItem(lessonPrefix + id, JSON.stringify({ ...lessonPayload(name, steps, plan), createdAt,
    ...(archived && { archived: true }) }));
  prepareLessonQRCodes(lessonQRCodeSources({ steps }));
  renderRecentLesson();
  return id;
}

function updateDetailLessonName() {
  const creating = detailLessonBundle.value === newLessonChoice;
  detailLessonNameField.hidden = !creating;
  detailLessonName.disabled = !creating;
  detailLessonName.required = creating;
}

function populateDetailLessonChoices(stepKey, selected = "") {
  const placeholder = new Option("수업 묶음을 선택하세요", "");
  placeholder.disabled = true;
  const options = readLessonBundles().filter(lesson => !lesson.archived).map(lesson => {
    const added = lesson.steps.includes(stepKey);
    const option = new Option(added ? `${lesson.name} · 이미 담김` : lesson.name, lesson.id);
    option.disabled = added;
    return option;
  });
  detailLessonBundle.replaceChildren(placeholder, ...options, new Option("새 수업 묶음 만들기", newLessonChoice));
  const available = options.filter(option => !option.disabled);
  detailLessonBundle.value = selected === newLessonChoice || available.some(option => option.value === selected)
    ? selected : available.length ? "" : newLessonChoice;
  updateDetailLessonName();
}

function openDetailLessonPicker(stepKey = detailActivityKey) {
  if (!detail.open || !detailApp) return;
  const { id } = detailApp;
  const activities = lessonActivities(id);
  detailLessonActivity.closest("label").hidden = !activities.length;
  detailLessonActivity.disabled = !activities.length;
  detailLessonActivity.replaceChildren(new Option("앱 첫 화면", id), ...activities.map(activity =>
    new Option(`${activity.name} · ${classroomActivityTime(activity)}`, `${id}:${activity.id}`)));
  const selected = resolveLessonStep(stepKey);
  detailLessonActivity.value = selected?.app.id === id ? selected.key : id;
  populateDetailLessonChoices(detailLessonActivity.value);
  document.querySelector("#detail-lesson-app").textContent = detailApp.title;
  detailLessonName.value = "";
  detailLessonError.textContent = "";
  detailAddLesson.focus({ preventScroll: true });
  showCatalogDialog(detailLessonDialog, { stepKey: detailLessonActivity.value });
  detailLessonDialog.scrollTop = 0;
}
detailAddLesson?.addEventListener("click", () => openDetailLessonPicker());

detailLessonActivity.addEventListener("change", () => {
  populateDetailLessonChoices(detailLessonActivity.value, detailLessonBundle.value);
});
detailLessonBundle?.addEventListener("change", updateDetailLessonName);
detailLessonForm?.addEventListener("input", () => { detailLessonError.textContent = ""; });
detailLessonForm?.addEventListener("submit", event => {
  event.preventDefault();
  const step = resolveLessonStep(detailLessonActivity.value);
  const appId = detailApp?.id;
  const choice = detailLessonBundle.value;
  if (!step || step.app.id !== appId || !choice) return;

  const creating = choice === newLessonChoice;
  const lesson = creating ? null : readLessonBundle(lessonPrefix + choice);
  const alreadyAdded = lesson?.steps.includes(step.key);
  if (!creating && (!lesson || lesson.archived || alreadyAdded)) {
    populateDetailLessonChoices(step.key);
    detailLessonError.textContent = lesson?.archived ? "이 묶음은 보관함에 있어요. 다른 묶음을 선택하세요." : alreadyAdded
      ? `이 묶음에 이미 담긴 ${step.activity ? "활동" : "앱"}이에요. 다른 묶음을 선택하세요.`
      : "이 묶음을 찾을 수 없어요. 다른 묶음을 선택하세요.";
    detailLessonBundle.focus();
    return;
  }

  const name = lesson?.name ?? detailLessonName.value.trim();
  if (!name) {
    detailLessonError.textContent = "묶음 이름을 입력하세요.";
    detailLessonName.focus();
    return;
  }

  let id;
  try {
    id = storeLessonBundle(name, [...(lesson?.steps ?? []), step.key], lesson);
  } catch {
    detailLessonError.textContent = "브라우저 저장 공간을 사용할 수 없어 묶음에 담지 못했어요.";
    return;
  }
  closeCatalogDialog(detailLessonDialog, () => {
    if (!detail.open || detailApp?.id !== appId) return;
    addedLessonId = id;
    detailLessonStatus.textContent = step.activity
      ? `‘${name}’ 묶음에 ‘${step.activity.name}’ 활동을 담았습니다.`
      : `‘${name}’ 묶음에 담았습니다.`;
    if (detailOpenLesson) detailOpenLesson.hidden = false;
  });
});

detailOpenLesson?.addEventListener("click", () => {
  const lesson = readLessonBundle(lessonPrefix + addedLessonId);
  if (!lesson) {
    detailLessonStatus.textContent = "이 수업 묶음을 찾을 수 없어요.";
    detailOpenLesson.hidden = true;
    detailAddLesson.focus();
    return;
  }
  detailOpenLesson.focus({ preventScroll: true });
  openLessonBundles(lesson.id);
  focusLessonBundle(lesson.id);
});

function lessonClassId(name) {
  return name.normalize("NFKC").toLocaleLowerCase("ko");
}

function cleanLessonClassName(name) {
  return name.trim().replace(/\s+/g, " ");
}

function lessonClassKeyPrefix(lessonId) {
  return `${lessonClassPrefix}${lessonId}:`;
}

function readLessonClasses(lesson) {
  const defaultClass = { id: "", name: defaultLessonClassName };
  let classes = [];
  try {
    const prefix = lessonClassKeyPrefix(lesson.id);
    classes = Object.keys(localStorage).filter(key => key.startsWith(prefix) && key.length > prefix.length)
      .map(key => ({ id: key.slice(prefix.length), name: localStorage.getItem(key) }))
      .filter(({ name }) => name?.trim())
      .sort((a, b) => titleOrder.compare(a.name, b.name));
  } catch {
    // The default class also covers lessons saved before classes were added.
  }
  return [defaultClass, ...classes].map(entry => ({ ...entry, progress: readLessonProgress(lesson, entry.id) }));
}

function selectedLessonClass(lessonId, classes) {
  let id = activeLessonClasses.get(lessonId);
  if (id === undefined) {
    try {
      id = localStorage.getItem(lessonClassChoicePrefix + lessonId);
    } catch {
      // A class choice in this tab is still usable without storage.
    }
  }
  const selected = classes.find(entry => entry.id === id) ?? classes[0];
  activeLessonClasses.set(lessonId, selected.id);
  return selected;
}

function rememberLessonClassChoice(lessonId, classId) {
  activeLessonClasses.set(lessonId, classId);
  try {
    localStorage.setItem(lessonClassChoicePrefix + lessonId, classId);
    return true;
  } catch {
    return false;
  }
}

function lessonProgressKey(lessonId, classId) {
  const key = lessonProgressPrefix + lessonId;
  return classId ? `${key}:${classId}` : key;
}

function readLessonProgress(lesson, classId) {
  const returning = history.state?.lessonReturn;
  const fallback = returning?.lessonId === lesson.id && (returning.classId ?? "") === classId
    ? normalizeLessonProgress(lesson, returning) : null;
  try {
    const saved = normalizeLessonProgress(lesson, JSON.parse(localStorage.getItem(lessonProgressKey(lesson.id, classId))));
    if (!saved || (fallback && fallback.updatedAt > saved.updatedAt)) return fallback;
    return saved;
  } catch {
    return fallback;
  }
}

function normalizeLessonProgress(lesson, saved) {
  const updatedAt = Number.isFinite(saved?.updatedAt) ? saved.updatedAt : 0;
  if (saved?.stepKey === null) return { stepKey: null, updatedAt, completedAt: null };
  const stepKey = resolveLessonStep(saved?.stepKey ?? saved?.appId)?.key;
  if (!lesson.steps.includes(stepKey)) return null;
  const completedSteps = saved.completedStepKeys ?? saved.completedAppIds;
  const completed = stepKey === lesson.steps.at(-1) && Number.isFinite(saved.completedAt) && saved.completedAt > 0
    && Array.isArray(completedSteps)
    && sameLessonSteps(completedSteps.map(key => resolveLessonStep(key)?.key), lesson.steps);
  const stepResults = normalizeLessonStepResults(lesson, saved.stepResults);
  return { stepKey, updatedAt, completedAt: completed ? saved.completedAt : null, ...(stepResults && { stepResults }) };
}

function normalizeLessonStepResults(lesson, stored) {
  if (!stored || typeof stored !== "object") return null;
  const entries = lesson.steps.filter(key => stored[key] === "completed" || stored[key] === "skipped");
  return entries.length ? Object.fromEntries(entries.map(key => [key, stored[key]])) : null;
}

function lessonProgressRecord(lesson, { stepKey, updatedAt, completedAt, stepResults }) {
  const record = stepKey && !stepKey.includes(":") ? { appId: stepKey, updatedAt } : { stepKey, updatedAt };
  const results = stepKey && normalizeLessonStepResults(lesson, stepResults);
  if (results) record.stepResults = results;
  if (completedAt) {
    record.completedAt = completedAt;
    record[hasLessonActivities(lesson.steps) ? "completedStepKeys" : "completedAppIds"] = lesson.steps;
  }
  return record;
}

function lessonIsInProgress(progress) {
  return Boolean(progress?.stepKey && !progress.completedAt);
}

function lessonClassStage(lesson, progress) {
  const position = lesson.steps.indexOf(progress?.stepKey) + 1;
  return progress?.completedAt ? "수업 완료" : position ? `${position}/${lesson.steps.length}단계` : "시작 전";
}

function setLessonReturn(lessonReturn) {
  try {
    // Keep the running lesson and class on this history entry for Back.
    history.replaceState({ ...history.state, lessonReturn }, "");
  } catch {
    // The saved progress remains available when the bundle is reopened manually.
  }
}

function restoreLessonOpenMode() {
  if (!lessonOpenHere) return;
  lessonOpenHere.checked = Boolean(history.state?.lessonReturn);
  try {
    const choice = sessionStorage.getItem(lessonOpenHereKey);
    if (choice !== null) lessonOpenHere.checked = choice === "1";
  } catch {
    // The history entry still identifies a same-tab return without session storage.
  }
  lessonPresentationOpenHere.checked = lessonOpenHere.checked;
}

function configureLessonLink(link, key) {
  const step = resolveLessonStep(key);
  const { app, activity } = step;
  const runAction = link.hasAttribute("data-lesson-run");
  const target = lessonOpenHere?.checked ? "_self" : "_blank";
  const label = runAction ? link.textContent : app.install ? `${app.title} · 설치 안내` : lessonStepTitle(step);
  if (activity) configureLink(link, { title: lessonStepTitle(step), url: activity.url }, runAction ? label : "활동 열기", target);
  else configureLink(link, app, runAction ? label : undefined, target);
  link.textContent = label;
  link.dataset.appId = app.id;
  link.dataset.stepKey = step.key;
}

function lessonActivityTabKey(lessonId, classId, stepKey) {
  return JSON.stringify([lessonId, classId, stepKey]);
}

function availableLessonActivityTabs(key) {
  const tabs = (lessonActivityTabs.get(key) ?? []).filter(tab => !tab.closed);
  if (tabs.length) lessonActivityTabs.set(key, tabs);
  else lessonActivityTabs.delete(key);
  return tabs;
}

function rememberLessonActivityTab(lessonId, classId, stepKey) {
  const key = lessonClassDataKey(lessonTabActivityPrefix, lessonId, classId);
  lessonTabNoticeResolvedHere.add(key);
  try {
    sessionStorage.setItem(key, stepKey);
  } catch {
    // The tab is still tracked for this page.
  }
}

function previouslyOpenedLessonActivity(lessonId, classId) {
  const key = lessonClassDataKey(lessonTabActivityPrefix, lessonId, classId);
  if (lessonTabNoticeResolvedHere.has(key)) return null;
  try {
    return resolveLessonStep(sessionStorage.getItem(key));
  } catch {
    return null;
  }
}

function forgetLessonActivityNotice(lessonId, classId) {
  const key = lessonClassDataKey(lessonTabActivityPrefix, lessonId, classId);
  lessonTabNoticeResolvedHere.add(key);
  try {
    sessionStorage.removeItem(key);
  } catch {
    // The notice still stays hidden on this page.
  }
}

function openLessonActivityTab(link, lessonId, classId) {
  const tab = window.open("about:blank", "_blank");
  if (!tab) return false;
  try {
    // Keep a reference for focus while the destination stays isolated from its opener.
    tab.opener = null;
    const navigation = tab.document.createElement("a");
    navigation.href = link.href;
    navigation.target = "_self";
    navigation.rel = "noopener noreferrer";
    navigation.referrerPolicy = "no-referrer";
    navigation.click();
    const key = lessonActivityTabKey(lessonId, classId, link.dataset.stepKey);
    lessonActivityTabs.set(key, [...availableLessonActivityTabs(key), tab]);
    rememberLessonActivityTab(lessonId, classId, link.dataset.stepKey);
    return tab;
  } catch {
    tab.close();
    return false;
  }
}

function lessonDocument({ name, steps, plan }) {
  const payload = lessonPayload(name, steps, plan);
  return { format: lessonFileFormat, version: payload.steps ? 2 : 1, ...payload };
}

function exportLessonBundle(lesson) {
  downloadLessonFile("엽떡스쿨", lesson.name, lessonDocument(lesson));
}

function downloadLessonFile(prefix, name, documentData) {
  const data = JSON.stringify(documentData, null, 2);
  const file = new Blob([data + "\n"], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  const filename = name.replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-").trim();
  link.href = url;
  link.download = `${prefix}-${filename || "수업 묶음"}.json`;
  link.hidden = true;
  lessonDialog.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function parseLessonFile(text, allowEmpty = false) {
  let data;
  try {
    data = JSON.parse(text.replace(/^\uFEFF/, ""));
  } catch {
    throw new Error("파일 내용을 읽을 수 없어요. 엽떡스쿨에서 내보낸 파일을 선택하세요.");
  }
  if (data?.format === lessonBackupFormat || data?.format === lessonLibraryBackupFormat) {
    throw new Error("진행 기록 복원에서 이 백업 파일을 선택하세요.");
  }
  if (data?.format !== lessonFileFormat || (data.version !== 1 && data.version !== 2)) {
    throw new Error("지원하는 엽떡스쿨 수업 묶음 파일을 선택하세요.");
  }
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const keys = data.version === 1 ? data.appIds : data.steps;
  if (!name || name.length > lessonName.maxLength || !Array.isArray(keys) || (!allowEmpty && !keys.length)
    || !keys.every(key => typeof key === "string" && key.trim())) {
    throw new Error(data.version === 1 ? "묶음 이름이나 앱 순서가 잘못된 파일이에요." : "묶음 이름이나 실행 순서가 잘못된 파일이에요.");
  }
  const unique = [...new Set(keys)];
  const resolved = (data.version === 1 ? unique.map(resolveLessonAppId) : unique.map(key => resolveLessonStep(key)?.key)).filter(Boolean);
  if (!allowEmpty && !resolved.length) throw new Error(data.version === 1
    ? "이 파일에서 현재 사용할 수 있는 앱을 찾지 못했어요." : "이 파일에서 현재 사용할 수 있는 앱이나 활동을 찾지 못했어요.");
  return { name, steps: [...new Set(resolved)], plan: data.version === 2 ? normalizeLessonPlan(data.plan) : null,
    unavailable: unique.length - resolved.length, version: data.version };
}

function sameLessonDocument(lesson, { name, steps, plan }) {
  return lesson.name === name && sameLessonSteps(lesson.steps, steps) && JSON.stringify(lesson.plan) === JSON.stringify(plan);
}

function findMatchingLesson(document) {
  return readLessonBundles().find(lesson => sameLessonDocument(lesson, document));
}

function storeImportedLesson({ name, steps, plan }) {
  const previous = findMatchingLesson({ name, steps, plan });
  if (previous) return { id: previous.id, reused: true };
  try {
    return { id: storeLessonBundle(name, steps, null, plan), reused: false };
  } catch {
    throw new Error("브라우저 저장 공간을 사용할 수 없어 묶음을 가져오지 못했어요.");
  }
}

function lessonProgressBackup(lesson) {
  const classes = readLessonClasses(lesson);
  return {
    format: lessonBackupFormat, version: 1, sourceId: lesson.id, lesson: lessonDocument(lesson),
    selectedClass: selectedLessonClass(lesson.id, classes).id,
    classes: classes.map(entry => ({
      name: entry.id ? entry.name : null,
      progress: entry.progress,
      checklist: readLessonChecklist(lesson.id, entry.id)
    })),
    sessions: readCompletedLessonSessions(lesson, classes)
  };
}

function exportLessonBackup(lesson) {
  downloadLessonFile("엽떡스쿨-진행기록", lesson.name, lessonProgressBackup(lesson));
}

function exportLessonLibraryBackup() {
  const bundles = readLessonBundles().map(lesson => ({
    ...lessonProgressBackup(lesson),
    sourceId: lesson.id,
    archived: lesson.archived
  }));
  if (!bundles.length) {
    lessonListStatus.textContent = "백업할 수업 묶음이 없어요.";
    return;
  }
  const date = new Intl.DateTimeFormat("sv-SE", { dateStyle: "short", timeZone: "Asia/Seoul" }).format(new Date());
  downloadLessonFile("엽떡스쿨-전체백업", date, { format: lessonLibraryBackupFormat, version: 1, bundles });
}

function parseLessonBackup(text) {
  let data;
  try {
    data = JSON.parse(text.replace(/^\uFEFF/, ""));
  } catch {
    throw new Error("진행 기록 백업 파일을 읽을 수 없어요.");
  }
  const library = data?.format === lessonLibraryBackupFormat;
  if (library && (data.version !== 1 || !Array.isArray(data.bundles) || !data.bundles.length)) {
    throw new Error("엽떡스쿨에서 저장한 전체 백업 파일을 선택하세요.");
  }
  const bundles = (library ? data.bundles : [data]).map(item => parseLessonProgressBackup(item, library));
  const sourceIds = bundles.map(item => item.sourceId).filter(Boolean);
  if (new Set(sourceIds).size !== sourceIds.length) throw new Error("백업 파일에 같은 묶음이 중복돼 있어요.");
  return { library, bundles };
}

function parseLessonProgressBackup(data, library) {
  if (data?.format !== lessonBackupFormat || data.version !== 1 || !data.lesson || !Array.isArray(data.classes) || !data.classes.length) {
    throw new Error("엽떡스쿨의 진행 기록 백업 파일을 선택하세요.");
  }
  const lesson = parseLessonFile(JSON.stringify(data.lesson), library);
  const ids = new Set();
  const classes = data.classes.map(row => {
    const name = typeof row?.name === "string" ? cleanLessonClassName(row.name) : defaultLessonClassName;
    const id = row?.name === null ? "" : lessonClassId(name);
    if (!name || name.length > 32 || (row?.name !== null && typeof row?.name !== "string")
      || id === lessonClassId(defaultLessonClassName) || ids.has(id)) {
      throw new Error("백업 파일의 반 이름을 확인하세요.");
    }
    ids.add(id);
    const checklist = normalizeLessonChecklist(row.checklist);
    if (row.checklist != null && !checklist) throw new Error("백업 파일의 준비 체크리스트를 확인하세요.");
    const saved = row.progress;
    if (saved === null) return { id, name, progress: null, checklist };
    if (!Number.isSafeInteger(saved?.updatedAt) || saved.updatedAt < 0
      || (saved.stepKey !== null && typeof saved.stepKey !== "string")) {
      throw new Error("백업 파일의 진행 기록을 확인하세요.");
    }
    const record = { ...saved, completedStepKeys: lesson.unavailable ? [] : lesson.steps };
    return { id, name, progress: normalizeLessonProgress(lesson, record), checklist };
  });
  const history = data.sessions ?? [];
  if (!Array.isArray(history) || history.some(item => !normalizeCompletedLessonSession(item))) {
    throw new Error("백업 파일의 완료한 차시 기록을 확인하세요.");
  }
  return {
    lesson,
    classes,
    sessions: mergeCompletedLessonSessions(history, classes.map(entry => completedLessonSession(lesson, entry, entry.progress))),
    selectedClass: ids.has(data.selectedClass) ? data.selectedClass : "",
    sourceId: typeof data.sourceId === "string" && /^[\w-]{1,128}$/.test(data.sourceId) ? data.sourceId : null,
    archived: library && data.archived === true
  };
}

function stageLessonRestore(backup, previous, id, writes, updating = false) {
  const lesson = { ...backup.lesson, id, createdAt: previous?.createdAt ?? Date.now(), archived: previous?.archived ?? backup.archived };
  const current = new Map(readLessonClasses(previous ?? lesson).map(entry => [entry.id, entry]));
  const incoming = new Map(backup.classes.map(entry => [entry.id, entry]));
  for (const { id: classId, name, progress, checklist } of backup.classes) {
    const existing = current.get(classId);
    if (classId && !existing) writes.set(lessonClassKeyPrefix(lesson.id) + classId, name);
    if (progress && (!existing?.progress || (!updating && progress.updatedAt > existing.progress.updatedAt))) {
      writes.set(lessonProgressKey(lesson.id, classId), JSON.stringify(lessonProgressRecord(lesson, progress)));
      if (existing?.progress) writes.set(lessonClassDataKey(lessonTimerPrefix, id, classId), "[]");
    }
    const currentChecklist = readLessonChecklist(lesson.id, classId);
    if (checklist && (!currentChecklist || (!updating && checklist.updatedAt > currentChecklist.updatedAt))) {
      writes.set(lessonClassDataKey(lessonChecklistPrefix, lesson.id, classId), JSON.stringify(checklist));
    } else if (updating && currentChecklist && checklist?.updatedAt > currentChecklist.updatedAt) {
      writes.set(lessonClassDataKey(lessonChecklistPrefix, id, classId),
        JSON.stringify({ ...currentChecklist, updatedAt: checklist.updatedAt }));
    }
  }
  const history = mergeCompletedLessonSessions(readCompletedLessonSessions(lesson, [...current.values()]), backup.sessions);
  if (history.length) writes.set(lessonSessionHistoryPrefix + lesson.id, JSON.stringify(history));
  if (updating) {
    const covered = lesson.steps.length > 0 && lesson.steps.every(key => previous.steps.includes(key));
    for (const entry of current.values()) {
      if (!entry.progress) continue;
      const completedAt = covered ? entry.progress.completedAt : null;
      const stepKey = completedAt ? lesson.steps.at(-1) : (lesson.steps.includes(entry.progress.stepKey) ? entry.progress.stepKey : null);
      const updatedAt = Math.max(entry.progress.updatedAt, incoming.get(entry.id)?.progress?.updatedAt ?? 0);
      writes.set(lessonProgressKey(id, entry.id), JSON.stringify(lessonProgressRecord(lesson, { ...entry.progress, completedAt, stepKey, updatedAt })));
      if (stepKey !== entry.progress.stepKey) writes.set(lessonClassDataKey(lessonTimerPrefix, id, entry.id), "[]");
    }
  }
  if (!previous) writes.set(lessonClassChoicePrefix + lesson.id, backup.selectedClass);
  if (!previous || updating) {
    writes.set(lessonPrefix + lesson.id, JSON.stringify({ ...lessonPayload(lesson.name, lesson.steps, lesson.plan),
      createdAt: lesson.createdAt, ...(lesson.archived && { archived: true }) }));
  }
  return lesson;
}

function displacedLessonClasses(lesson, incoming) {
  return readLessonClasses(lesson).filter(({ progress }) => progress?.stepKey && !progress.completedAt
    && !incoming.steps.includes(progress.stepKey));
}

function stagePreviousLesson(original, writes) {
  const snapshot = lessonProgressBackup(original);
  const suffix = " (갱신 전)";
  const name = original.name.slice(0, lessonName.maxLength - suffix.length) + suffix;
  const classes = readLessonClasses(original).map(entry => ({ ...entry, checklist: readLessonChecklist(original.id, entry.id) }));
  stageLessonRestore({ ...snapshot, lesson: { ...original, name }, archived: true, classes }, null, crypto.randomUUID(), writes);
}

function prepareLessonRestoreChoices(backup) {
  const container = document.querySelector("#lesson-backup-changes");
  container.replaceChildren();
  const choices = new Map();
  backup.choices = choices;
  for (const item of backup.bundles) {
    const previous = item.sourceId && readLessonBundle(lessonPrefix + item.sourceId);
    if (!previous || sameLessonDocument(previous, item.lesson)) continue;
    const group = document.createElement("fieldset");
    const title = document.createElement("legend");
    title.textContent = previous.name + " 변경 내용";
    const changes = document.createElement("ul");
    const describe = (label, oldValue, newValue) => {
      if (oldValue === newValue) return;
      const line = document.createElement("li");
      line.textContent = `${label} · ${oldValue || "미입력"} → ${newValue || "미입력"}`;
      changes.append(line);
    };
    describe("묶음 이름", previous.name, item.lesson.name);
    const orderedNames = steps => steps.map(key => lessonStepTitle(resolveLessonStep(key))).join(" → ");
    if (!sameLessonSteps(previous.steps, item.lesson.steps)) describe("실행 순서", orderedNames(previous.steps), orderedNames(item.lesson.steps));
    for (const field of lessonPlanInputs) {
      const key = field.dataset.lessonPlan;
      describe(field.closest("label").firstChild.textContent.trim(),
        String(previous.plan?.[key] ?? ""), String(item.lesson.plan?.[key] ?? ""));
    }
    group.append(title, changes);
    const displaced = displacedLessonClasses(previous, item.lesson);
    if (displaced.length) {
      const note = document.createElement("p");
      note.textContent = `${displaced.map(entry => entry.name).join(", ")}의 현재 활동이 빠집니다. 갱신하면 기존 진도를 ‘갱신 전’ 묶음으로 보관하고 해당 반은 시작 전으로 표시합니다.`;
      group.append(note);
    }
    const choice = { previous, displaced: displaced.map(entry => entry.id), action: "" };
    choices.set(item.sourceId, choice);
    for (const [value, label] of [["update", "기존 묶음 갱신"], ["copy", "사본으로 추가"]]) {
      const option = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "restore-" + item.sourceId;
      radio.value = value;
      radio.addEventListener("change", () => {
        choice.action = value;
        lessonBackupRestore.disabled = [...choices.values()].some(row => !row.action);
      });
      option.append(radio, " " + label);
      group.append(option);
    }
    container.append(group);
  }
  lessonBackupRestore.disabled = choices.size > 0;
}

function restoreLessonBackup(backup) {
  const existing = readLessonBundles();
  const existingById = new Map(existing.map(lesson => [lesson.id, lesson]));
  const occupied = new Set(existingById.keys());
  const reserved = new Set();
  for (const item of backup.bundles) {
    const lesson = existingById.get(item.sourceId);
    if (lesson) reserved.add(lesson.id);
  }
  const claimed = new Set();
  const writes = new Map();
  const restored = backup.bundles.map(item => {
    const original = existingById.get(item.sourceId);
    const choice = backup.choices?.get(item.sourceId);
    if (Boolean(choice) !== Boolean(original && !sameLessonDocument(original, item.lesson))
      || (choice && (!choice.action || !sameLessonDocument(original, choice.previous)))) {
      prepareLessonRestoreChoices(backup);
      throw new Error("저장된 묶음이 달라졌습니다. 변경 내용을 다시 확인하세요.");
    }
    if (choice?.action === "update") {
      const displaced = displacedLessonClasses(original, item.lesson);
      if (!sameLessonSteps(displaced.map(entry => entry.id), choice.displaced)) {
        prepareLessonRestoreChoices(backup);
        throw new Error("진행 중인 반이 달라졌습니다. 변경 내용을 다시 확인하세요.");
      }
      if (displaced.length) stagePreviousLesson(original, writes);
      return stageLessonRestore(item, original, original.id, writes, true);
    }
    if (choice?.action === "copy") {
      const suffix = " (복원 사본)";
      const name = item.lesson.name.slice(0, lessonName.maxLength - suffix.length) + suffix;
      item = { ...item, lesson: { ...item.lesson, name } };
    }
    const previous = original && !choice ? original
      : existing.find(lesson => !reserved.has(lesson.id) && !claimed.has(lesson.id) && sameLessonDocument(lesson, item.lesson));
    const id = previous?.id ?? (item.sourceId && !occupied.has(item.sourceId) ? item.sourceId : crypto.randomUUID());
    occupied.add(id);
    claimed.add(id);
    return stageLessonRestore(item, previous, id, writes);
  });
  try {
    writeLessonStorageGroup(writes);
  } catch {
    throw new Error("브라우저 저장 공간을 사용할 수 없어 진행 기록을 복원하지 못했어요.");
  }
  prepareSavedLessonQRCodes();
  return (restored.find(lesson => !lesson.archived) ?? restored[0]).id;
}

function lessonShareURL(lesson) {
  const bytes = new TextEncoder().encode(JSON.stringify(lessonDocument(lesson)));
  const token = btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  if (token.length > lessonLinkLimit) throw new Error("묶음 링크가 너무 길어요. 내보내기로 파일을 공유해 주세요.");
  const url = new URL("./", location.href);
  url.searchParams.set("lesson", token);
  return url.href;
}

function parseLessonLink(token) {
  if (token.length > lessonLinkLimit || !/^[A-Za-z0-9_-]+$/.test(token)) throw new Error("Invalid lesson link");
  const raw = atob(token.replaceAll("-", "+").replaceAll("_", "/"));
  const bytes = Uint8Array.from(raw, character => character.charCodeAt(0));
  return parseLessonFile(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

function unavailableLessonItems({ unavailable, version }) {
  return unavailable ? `현재 목록에 없는 ${version === 1 ? "앱" : "단계"} ${unavailable}개를 제외했어요.` : "";
}

function reusedLessonMessage(version) {
  return version === 1 ? "같은 이름과 앱 순서의 묶음을 열었어요." : "같은 수업 묶음을 열었어요.";
}

function updateSharedLesson(params) {
  if (!sharedLessonDialog) return;
  const token = params.get("lesson");
  if (token === null) {
    sharedLesson = sharedLessonToken = null;
    if (sharedLessonDialog.open) sharedLessonDialog.close();
    return;
  }
  if (token === sharedLessonToken && sharedLessonDialog.open) return;
  sharedLessonToken = token;
  sharedLesson = null;
  sharedLessonStatus.textContent = "";
  try {
    sharedLesson = parseLessonLink(token);
  } catch {
    sharedLessonStatus.textContent = "수업 묶음 링크를 열 수 없어요. 받은 주소를 다시 확인하세요.";
  }
  sharedLessonName.hidden = sharedLessonOrder.hidden = sharedLessonSave.hidden = !sharedLesson;
  sharedLessonName.textContent = sharedLesson?.name ?? "";
  const plan = sharedLesson && makeLessonPlanSummary(sharedLesson.steps, sharedLesson.plan);
  sharedLessonPlan.replaceChildren(...(plan ? [plan] : []));
  sharedLessonOrder.replaceChildren(...(sharedLesson?.steps ?? []).map(key => {
    const item = document.createElement("li");
    item.textContent = lessonStepTitle(resolveLessonStep(key));
    return item;
  }));
  if (sharedLesson?.unavailable) sharedLessonStatus.textContent = unavailableLessonItems(sharedLesson);
  if (!sharedLessonDialog.open) sharedLessonDialog.showModal();
  sharedLessonDialog.scrollTop = 0;
}

function closeSharedLesson() {
  setParams({ lesson: "" }, "replaceState");
  updateSharedLesson(paramsNow());
}

document.querySelector("#shared-lesson-close")?.addEventListener("click", closeSharedLesson);
sharedLessonSave?.addEventListener("click", () => {
  if (!sharedLesson) return;
  let stored;
  try {
    stored = storeImportedLesson(sharedLesson);
  } catch (error) {
    sharedLessonStatus.textContent = error.message;
    return;
  }
  const version = sharedLesson.version;
  closeSharedLesson();
  openLessonBundles(stored.id);
  lessonListStatus.textContent = stored.reused ? reusedLessonMessage(version) : "내 수업 묶음에 담았습니다.";
  focusLessonBundle(stored.id);
});

function addLessonShare(lesson, bundle, actions, body) {
  const button = document.createElement("button");
  button.className = "secondary";
  button.type = "button";
  button.textContent = "묶음 링크 복사";
  button.setAttribute("aria-label", `${lesson.name} 묶음 링크 복사`);
  const status = document.createElement("p");
  status.className = "copy-state";
  status.setAttribute("role", "status");
  const fallback = document.createElement("textarea");
  fallback.className = "copy-value";
  fallback.setAttribute("aria-label", "교사용 수업 묶음 링크");
  fallback.rows = 2;
  fallback.readOnly = fallback.hidden = true;
  button.addEventListener("click", () => {
    status.textContent = "";
    fallback.hidden = true;
    try {
      copyTextWithFeedback(lessonShareURL(lesson), "교사용 수업 묶음 링크를 복사했습니다.", status, fallback,
        () => lessonDialog.open && !lessonListView.hidden && bundle.open && bundle.isConnected);
    } catch (error) {
      status.textContent = error.message;
    }
  });
  actions.append(button);
  body.append(status, fallback);
}

const lessonQrChoices = new Map();
function readLessonQrChoice(key) {
  if (lessonQrChoices.has(key)) return lessonQrChoices.get(key);
  try {
    return sessionStorage.getItem(key) === "classroom";
  } catch {
    return false;
  }
}

function clearLessonQRFocusFeedback() {
  lessonQRFocusCopyStatus.textContent = "";
  lessonQRFocusCopyValue.hidden = true;
  lessonQRFocusCopyValue.value = "";
}

function studentQRInstruction(app, activity, mode = "") {
  if (mode === "학급 입장") return "학생 아이디와 비밀번호로 로그인하세요.";
  if (mode === "읽기·제출") return "질문을 읽고, 제출은 내 교실에서 하세요.";
  const instructions = activity ? studentActivityQRInstructions : studentQRInstructions;
  return instructions[app.id] ?? "QR을 찍고 학생 화면을 여세요.";
}

function bindLessonStudentShare(run, lesson, presenting) {
  const share = run.querySelector(".lesson-student");
  if (!share) return;
  const actions = share.querySelector(".lesson-student-actions");
  const copy = share.querySelector(".lesson-copy-student");
  const copyGuide = share.querySelector(".lesson-copy-guide");
  const copyClassroom = share.querySelector(".lesson-copy-classroom");
  const classroomNote = share.querySelector(".lesson-classroom-note");
  const qr = share.querySelector(".lesson-show-qr");
  const enlarge = share.querySelector(".lesson-qr-focus-open");
  const unavailable = share.querySelector(".lesson-student-unavailable");
  const status = share.querySelector(".copy-state");
  const fallback = share.querySelector(".copy-value");
  const projectedQR = share.querySelector(".lesson-presentation-qr");
  const projectedActions = projectedQR.querySelector(".lesson-qr-heading-actions");
  const projectedInstruction = projectedQR.querySelector(".lesson-qr-instruction");
  const projectedImage = projectedQR.querySelector("img");
  const target = share.querySelector(".lesson-qr-target");
  const targetButtons = [...target.querySelectorAll("button")];
  const focusTargetButtons = presenting ? [...lessonQRFocusTarget.querySelectorAll("button")] : [];
  const qrTargetButtons = [...targetButtons, ...focusTargetButtons];
  let step;
  let classId;
  let choiceKey;
  let entry;
  let classroom;
  let classroomSelected = false;
  let request = 0;

  function clearFeedback() {
    request++;
    status.textContent = "";
    fallback.hidden = true;
    fallback.value = "";
    if (presenting) clearLessonQRFocusFeedback();
  }

  function copyStudentContent(value, message, focused = false) {
    clearFeedback();
    const currentRequest = request;
    const feedback = focused ? lessonQRFocusCopyStatus : status;
    const textField = focused ? lessonQRFocusCopyValue : fallback;
    copyTextWithFeedback(value, message, feedback, textField, () =>
      currentRequest === request && run.isConnected && (!focused || lessonQRFocusDialog.open) && (presenting ? lessonPresentationDialog.open
        : lessonDialog.open && !lessonListView.hidden && run.closest(".lesson-bundle")?.open));
  }

  function guideMode(selected) {
    if (selected?.activity && classroom) return "읽기·제출";
    if (selected && !selected.activity && planningByApp[step.app.id]?.studentClassroomNote) return "학급 입장";
    return "";
  }

  function renderFocusedQR(selected) {
    lessonQRFocusTarget.hidden = !classroom;
    lessonQRFocusCopy.textContent = copyGuide.textContent;
    lessonQRFocusCopy.title = copyGuide.title;
    lessonQRFocusTitle.textContent = projectedQR.querySelector("figcaption").textContent;
    lessonQRFocusNote.textContent = projectedInstruction.textContent;
    lessonQRFocusImage.alt = projectedImage.alt;
    lessonQRFocusImage.src = selected.qr;
  }

  function displayEntry() {
    clearFeedback();
    const selected = classroomSelected ? classroom : entry;
    const isActivity = Boolean(selected?.activity);
    const mode = guideMode(selected);
    const note = mode === "학급 입장" ? step.app.studentNote : mode === "읽기·제출" ? planningByApp[step.app.id].studentClassroomNote : "";
    classroomNote.textContent = note;
    classroomNote.hidden = !note;
    actions.hidden = !selected;
    unavailable.hidden = Boolean(selected);
    copy.textContent = mode === "학급 입장" ? "학급 입장 링크 복사" : isActivity ? "현재 활동 링크 복사" : "학생용 링크 복사";
    copyGuide.hidden = !presenting;
    copyGuide.textContent = mode ? `${mode} 안내 복사` : "안내와 링크 복사";
    copyGuide.title = mode === "읽기·제출" ? "활동 읽기와 학급 로그인 링크가 함께 복사됩니다." : "";
    if (!presenting) return;
    target.hidden = !classroom;
    for (const button of qrTargetButtons) {
      button.setAttribute("aria-pressed", String((button.dataset.qrTarget === "classroom") === classroomSelected));
    }
    projectedQR.hidden = !selected?.qr;
    enlarge.hidden = projectedQR.hidden;
    const qrIsDocked = enlarge.parentElement === lessonPresentationActionDock;
    if (selected?.qr && copyGuide.parentElement !== projectedActions) {
      if (!qrIsDocked) projectedActions.append(enlarge);
      projectedActions.append(copyGuide);
      projectedQR.before(status, fallback);
    } else if (!selected?.qr && copyGuide.parentElement !== actions) {
      actions.append(copyGuide);
      if (!qrIsDocked) actions.append(enlarge);
      share.append(status, fallback);
    }
    projectedQR.querySelector("figcaption").textContent = mode === "학급 입장" ? "학급 입장 QR"
      : isActivity ? (classroom ? "활동 읽기 QR" : "현재 활동 QR") : "학생 입장 QR";
    projectedInstruction.textContent = studentQRInstruction(step.app, selected?.activity, mode);
    projectedImage.alt = mode === "학급 입장" ? "학급 입장 링크 QR 코드"
      : isActivity ? `${selected.activity.name} 학생용 QR 코드` : "학생용 링크 QR 코드";
    if (selected?.qr) projectedImage.src = selected.qr;
    else projectedImage.removeAttribute("src");
    if (selected?.qr && lessonQRFocusDialog.open) renderFocusedQR(selected);
  }

  copy.addEventListener("click", () => {
    const selected = classroomSelected ? classroom : entry;
    const label = guideMode(selected) === "학급 입장" ? "학급 입장" : selected?.activity ? "현재 활동" : "학생용";
    if (selected) copyStudentContent(selected.url, `${label} 링크를 복사했습니다.`);
  });
  function copySelectedGuide(focused) {
    const selected = classroomSelected ? classroom : entry;
    if (!selected) return;
    const shareStep = { app: step.app, activity: selected.activity };
    const guide = studentGuideText(shareStep, selected.url, selected.activity && classroom);
    const mode = guideMode(selected);
    copyStudentContent(guide, mode ? `${mode} 안내를 복사했습니다.` : "학생용 안내와 링크를 복사했습니다.", focused);
  }

  copyGuide.addEventListener("click", () => copySelectedGuide(false));
  if (presenting) lessonQRFocusCopy.onclick = () => copySelectedGuide(true);
  copyClassroom.addEventListener("click", () => copyStudentContent(studentURL(step.app), "학급 입장 링크를 복사했습니다."));
  qr.addEventListener("click", () => showStudentQR(step, qr));
  enlarge.addEventListener("click", () => {
    const selected = classroomSelected ? classroom : entry;
    if (!presenting || share.hidden || !selected?.qr) return;
    clearFeedback();
    renderFocusedQR(selected);
    enlarge.focus({ preventScroll: true });
    showCatalogDialog(lessonQRFocusDialog);
  });
  for (const button of qrTargetButtons) {
    button.onclick = () => {
      if (!choiceKey) return;
      classroomSelected = button.dataset.qrTarget === "classroom";
      lessonQrChoices.set(choiceKey, classroomSelected);
      try {
        if (classroomSelected) sessionStorage.setItem(choiceKey, "classroom");
        else sessionStorage.removeItem(choiceKey);
      } catch {
        // Keep the selection in this tab even if storage is unavailable.
      }
      displayEntry();
    };
  }

  return (currentStep, currentClassId) => {
    if (currentStep.key === step?.key && classId === currentClassId) return;
    step = currentStep;
    classId = currentClassId;
    entry = lessonStudentEntry(step);
    classroom = lessonClassroomEntry(step);
    choiceKey = presenting && classroom ? "yeoptteok-school-lesson-qr-choice:" + JSON.stringify([lesson.id, classId, step.app.id]) : null;
    classroomSelected = Boolean(choiceKey && readLessonQrChoice(choiceKey));
    const isActivity = Boolean(entry?.activity);
    copyClassroom.hidden = presenting || !classroom;
    qr.textContent = isActivity ? "현재 활동 QR" : "QR 띄우기";
    qr.hidden = presenting || !studentQRDialog || !entry?.qr;
    displayEntry();
  };
}

function makeLessonPreparation(lesson, presenting = false) {
  const preparation = lessonPreparationTemplate.content.firstElementChild.cloneNode(true);
  const summary = preparation.querySelector("summary");
  preparation.id = `${presenting ? "presenting" : "bundle"}-readiness-${lesson.id}`;
  preparation.hidden = presenting;
  const list = preparation.querySelector(".lesson-preparation-list");
  const checks = preparation.querySelector(".lesson-preparation-checks");
  const checkStatus = checks.querySelector(".lesson-preparation-count");
  const reset = checks.querySelector(".lesson-preparation-reset");
  const qrStatus = preparation.querySelector(".lesson-qr-cache-status");
  const qrRetry = preparation.querySelector(".lesson-qr-cache-retry");
  const sources = lessonQRCodeSources(lesson);
  const lessonSteps = lesson.steps.map(resolveLessonStep);
  const appIds = new Set(lessonSteps.map(step => step.app.id));
  const teacherSetup = usageConditions.find(({ key }) => key === "teacher-setup")?.apps ?? {};
  const tasks = [["devices", "수업 기기 준비 확인", "기기 준비"]];
  if (lesson.plan?.materials) tasks.push([`materials:${lesson.plan.materials}`, "수업 계획의 준비물 확인", "준비물"]);
  for (const id of appIds) {
    const app = byId.get(id);
    const item = lessonPreparationItemTemplate.content.firstElementChild.cloneNode(true);
    const info = planningByApp[id];
    const planning = item.querySelector(".lesson-preparation-planning");
    const teacher = item.querySelector(".lesson-preparation-teacher");
    const notes = [info?.grade?.label, info?.duration?.label].filter(Boolean);
    const teacherNote = info?.preparation?.label ?? teacherSetup[id] ?? (app.install ? app.access : "");
    item.querySelector(".lesson-preparation-app").textContent = app.title;
    planning.textContent = notes.join(" · ");
    planning.hidden = !notes.length;
    teacher.textContent = `교사 준비 · ${teacherNote}`;
    teacher.hidden = !teacherNote;
    const studentLink = studentURL(app);
    const hasStudentActivity = lessonSteps.some(step => step.app === app && step.activity?.studentQR);
    const studentNote = hasStudentActivity
      ? `수업 진행 화면에서 현재 활동 QR을 보여 주세요.${info?.studentClassroomNote ? " " + info.studentClassroomNote : ""}`
      : app.studentNote;
    item.querySelector(".lesson-preparation-student").textContent = studentNote ? `학생 입장 · ${studentNote}` : "학생용 링크 미등록";
    if (teacherNote) tasks.push([`teacher:${id}:${teacherNote}`, `${app.title} 교사 준비 확인`, "교사 준비"]);
    if (studentNote) tasks.push([`student:${id}:${app.studentNote || studentNote}`, `${app.title} 학생 입장 안내 확인`, "학생 입장 안내"]);
    for (const [selector, url, label] of [
      [".lesson-preparation-link", studentLink, "학생용 링크 열기"],
      [".lesson-preparation-source", info?.preparation?.source, "교사 준비 안내"]
    ]) {
      if (!url) continue;
      const link = item.querySelector(selector);
      configureLink(link, { title: app.title, url }, label);
      link.hidden = false;
    }
    list.append(item);
  }
  let selected;
  let startStatus;
  let request = 0;

  async function refreshQRs(force = false) {
    if (!sources.length) return;
    const active = ++request;
    qrStatus.hidden = false;
    qrStatus.textContent = "QR 저장 확인 중";
    qrRetry.hidden = true;
    const { saved, total } = await prepareLessonQRCodes(sources, force);
    if (active !== request) return;
    qrStatus.textContent = saved === total ? `오프라인 QR 저장 완료 · ${saved}/${total}개`
      : `오프라인 QR 준비 · ${saved}/${total}개 저장됨`;
    qrRetry.hidden = saved === total;
  }

  const inputs = lesson.archived ? [] : tasks.map(([key, text, short]) => {
    const item = document.createElement("li");
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = key;
    input.dataset.nextCheck = short;
    label.append(input, document.createTextNode(text));
    item.append(label);
    checks.querySelector("ul").append(item);
    input.addEventListener("change", () => saveChecks(input));
    return input;
  });

  function refresh(entry) {
    if (lesson.archived) return;
    selected = entry;
    const checked = new Set(readLessonChecklist(lesson.id, selected.id)?.checked ?? []);
    for (const input of inputs) input.checked = checked.has(input.value);
    const done = inputs.filter(input => input.checked).length;
    checkStatus.textContent = `${selected.name} · 준비 ${done}/${inputs.length}개`;
    if (startStatus) {
      const nextCheck = inputs.find(input => !input.checked);
      const nextLabel = nextCheck ? nextCheck.dataset.nextCheck + " 확인 필요" : "준비 완료";
      startStatus.textContent = `준비 ${done}/${inputs.length} · ${nextLabel}`;
    }
    checks.hidden = false;
    reset.disabled = !done;
  }

  function saveChecks(changed) {
    if (!selected) return;
    const checked = new Set(readLessonChecklist(lesson.id, selected.id)?.checked ?? []);
    if (!changed) checked.clear();
    else if (changed.checked) checked.add(changed.value);
    else checked.delete(changed.value);
    try {
      localStorage.setItem(lessonClassDataKey(lessonChecklistPrefix, lesson.id, selected.id),
        JSON.stringify({ updatedAt: Date.now(), checked: [...checked] }));
      refresh(selected);
    } catch {
      refresh(selected);
      checkStatus.textContent = "브라우저 저장 공간을 사용할 수 없어 준비 상태를 저장하지 못했어요.";
    }
  }

  reset.addEventListener("click", () => saveChecks());
  qrRetry.addEventListener("click", () => refreshQRs(true));
  preparation.addEventListener("toggle", () => {
    if (preparation.open) refreshQRs();
  });
  if (!presenting) refreshQRs();
  return { element: preparation, refresh, bindStartStatus(button) {
    startStatus = button;
    button.setAttribute("aria-controls", preparation.id);
    button.addEventListener("click", () => {
      preparation.hidden = false;
      preparation.open = true;
      (inputs.find(input => !input.checked) ?? summary).focus();
    });
  } };
}

function resolveRecordedLessonStep({ key, title }) {
  if (key) return resolveLessonStep(key);
  // Older records only have titles. Link them when the catalog identifies one source.
  const matches = [];
  for (const app of apps) {
    if (app.title.trim().slice(0, 160) === title) matches.push(app.id);
    for (const activity of lessonActivities(app.id)) {
      if (lessonStepTitle({ app, activity }).trim().slice(0, 160) === title) {
        matches.push(`${app.id}:${activity.id}`);
      }
    }
  }
  return matches.length === 1 ? resolveLessonStep(matches[0]) : null;
}

function makeLessonSessionHistory(lesson) {
  const section = document.createElement("div");
  section.className = "lesson-history";
  const details = document.createElement("details");
  details.className = "lesson-session-history";
  details.id = "lesson-history-" + lesson.id;
  const summary = document.createElement("summary");
  const filter = document.createElement("button");
  filter.className = "secondary lesson-supplement-filter";
  filter.type = "button";
  filter.setAttribute("aria-controls", details.id);
  const feedback = document.createElement("p");
  feedback.className = "lesson-history-status copy-state";
  feedback.setAttribute("role", "status");
  const list = document.createElement("ul");
  list.setAttribute("aria-label", "완료한 차시 기록");
  const empty = document.createElement("p");
  empty.className = "lesson-history-status";
  empty.textContent = "남은 보충이 없어요.";
  details.append(summary, feedback, empty, list);
  section.append(filter, details);
  const date = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" });
  const supplementDate = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeZone: "Asia/Seoul" });
  let onlyRemaining = false;
  let focusedSession = "";

  async function updateSupplement(button, sessionKey, index, record) {
    const done = !record.supplement?.done;
    button.disabled = true;
    try {
      const saved = await saveLessonSupplement(lesson, sessionKey, index, record, done);
      refresh();
      const updated = [...list.querySelectorAll("details")].find(entry => entry.dataset.sessionKey === sessionKey);
      (updated?.querySelector(`[data-lesson-supplement="${index}"]`) ?? filter).focus({ preventScroll: true });
      feedback.textContent = saved ? (done ? "보충 완료를 기록했습니다." : "보충 완료 표시를 취소했습니다.")
        : "차시 기록이 바뀌었어요. 다시 확인해 주세요.";
    } catch {
      feedback.textContent = "보충 기록을 저장하지 못했어요. 다시 시도해 주세요.";
    } finally {
      button.disabled = false;
    }
  }

  function refresh(classes) {
    const sessions = readCompletedLessonSessions(lesson, classes);
    const remaining = sessions.reduce((total, session) => total + lessonSupplementCount(session), 0);
    const shown = onlyRemaining ? sessions.filter(session => lessonSupplementCount(session)
      && (!focusedSession || completedLessonSessionKey(session) === focusedSession)) : sessions;
    const opened = new Set([...list.querySelectorAll("details[open]")].map(entry => entry.dataset.sessionKey));
    section.hidden = !sessions.length && !onlyRemaining;
    filter.hidden = !remaining && !onlyRemaining;
    filter.textContent = onlyRemaining ? "전체 차시 보기" : `보충 남음 ${remaining}개`;
    summary.textContent = onlyRemaining ? `보충할 차시 ${shown.length}개` : `완료한 차시 ${sessions.length}개`;
    empty.hidden = !onlyRemaining || Boolean(shown.length);
    list.hidden = !shown.length;
    list.replaceChildren(...shown.map(session => {
      const item = document.createElement("li");
      const time = document.createElement("time");
      time.dateTime = new Date(session.completedAt).toISOString();
      time.textContent = date.format(new Date(session.completedAt));
      const title = ` · ${session.className ?? defaultLessonClassName} · ${session.lastActivity}`;
      if (!session.steps) {
        item.append(time, title);
        return item;
      }
      const disclosure = document.createElement("details");
      const sessionKey = completedLessonSessionKey(session);
      disclosure.dataset.sessionKey = sessionKey;
      disclosure.open = onlyRemaining || opened.has(sessionKey);
      const heading = document.createElement("summary");
      const completed = session.steps.filter(step => step.result === "completed").length;
      const skippedSteps = session.steps.filter(step => step.result === "skipped");
      const skipped = skippedSteps.length;
      const pending = lessonSupplementCount(session);
      const unknown = session.steps.length - completed - skipped;
      const status = document.createElement("small");
      const counts = [`완료 ${completed}개`, `건너뜀 ${skipped}개`];
      if (unknown) counts.push(`기록 없음 ${unknown}개`);
      if (skipped) counts.push(`보충 완료 ${skipped - pending}개`, `보충 남음 ${pending}개`);
      status.textContent = counts.join(" · ");
      heading.append(time, title, status);
      const steps = document.createElement("ol");
      const labels = { completed: "완료", skipped: "건너뜀", unrecorded: "기록 없음" };
      steps.setAttribute("aria-label", "차시 활동 기록");
      session.steps.forEach((record, index) => {
        if (onlyRemaining && !needsLessonSupplement(record)) return;
        const row = document.createElement("li");
        steps.append(row);
        const label = `${record.title} · ${labels[record.result]}`;
        if (record.result !== "skipped") {
          row.textContent = label;
          return;
        }
        const body = document.createElement("div");
        body.className = "lesson-recorded-activity";
        body.append(label);
        const source = resolveRecordedLessonStep(record);
        if (source) {
          const link = document.createElement("a");
          link.className = "secondary";
          const destination = source.activity ? { title: lessonStepTitle(source), url: source.activity.url } : source.app;
          configureLink(link, destination, destination.install ? installGuideLabel(destination) : "보충으로 열기");
          body.append(link);
        }
        if (record.supplement?.done) {
          const mark = document.createElement("span");
          mark.className = "lesson-supplement-mark";
          const recorded = document.createElement("time");
          recorded.dateTime = new Date(record.supplement.updatedAt).toISOString();
          recorded.textContent = supplementDate.format(new Date(record.supplement.updatedAt));
          mark.append("보충 완료 · ", recorded);
          body.append(mark);
        }
        const toggle = document.createElement("button");
        toggle.className = "secondary";
        toggle.type = "button";
        toggle.textContent = record.supplement?.done ? "보충 완료 취소" : "보충 완료";
        toggle.setAttribute("aria-label", `${record.title} ${toggle.textContent}`);
        toggle.dataset.lessonSupplement = String(index);
        toggle.addEventListener("click", () => updateSupplement(toggle, sessionKey, index, record));
        body.append(toggle);
        row.append(body);
      });
      disclosure.append(heading, steps);
      item.append(disclosure);
      return item;
    }));
  }
  function focusRemainingActivity() {
    const firstAction = list.querySelector(".lesson-recorded-activity :is(a, button)");
    (firstAction ?? filter).focus({ preventScroll: true });
    (firstAction?.closest(".lesson-recorded-activity") ?? filter)
      .scrollIntoView({ block: "nearest", behavior: "instant" });
  }
  filter.addEventListener("click", () => {
    onlyRemaining = !onlyRemaining;
    focusedSession = "";
    details.open = true;
    refresh();
    if (onlyRemaining) focusRemainingActivity();
    else if (filter.hidden) summary.focus({ preventScroll: true });
  });
  section.addEventListener("lessonshowsupplements", event => {
    onlyRemaining = true;
    focusedSession = event.detail;
    details.open = true;
    refresh();
    focusRemainingActivity();
  });
  return { element: section, refresh };
}

const lessonRetryStorageKey = "yeoptteok-school-lesson-retry";
const lessonActivityAttempts = new Map();
const lessonAttemptTabs = new WeakMap();
const lessonAttemptKey = (lessonId, classId) => JSON.stringify([lessonId, classId]);
try {
  const saved = JSON.parse(sessionStorage.getItem(lessonRetryStorageKey));
  // Earlier versions stored only the last retry across all classes.
  for (const attempt of Array.isArray(saved) ? saved : [saved]) {
    if (typeof attempt?.lessonId === "string" && typeof attempt.classId === "string") {
      lessonActivityAttempts.set(lessonAttemptKey(attempt.lessonId, attempt.classId), attempt);
    }
  }
} catch {
  // Each class can still track its attempts on this page.
}

function rememberLessonAttempt(lessonId, classId, details, progress) {
  const attempt = { ...details, lessonId, classId, fromStep: progress?.stepKey ?? null, updatedAt: progress?.updatedAt ?? 0 };
  lessonActivityAttempts.set(lessonAttemptKey(lessonId, classId), attempt);
  try {
    sessionStorage.setItem(lessonRetryStorageKey, JSON.stringify([...lessonActivityAttempts.values()]));
  } catch {
    // The retry remains available in this tab while the page is open.
  }
  return attempt;
}

function makeLessonStageIndicator(run, lesson) {
  const list = run.querySelector(".lesson-presentation-steps");
  const names = lesson.steps.map(key => {
    const { app, activity } = resolveLessonStep(key);
    return activity?.name ?? app.title;
  });
  if (lesson.plan?.closingMinutes || lesson.plan?.closingQuestion) names.push("수업 정리");
  const statuses = names.map(name => {
    const item = document.createElement("li");
    const label = document.createElement("strong");
    label.textContent = name;
    label.title = name;
    const status = document.createElement("small");
    item.append(label, status);
    list.append(item);
    return { item, status };
  });
  return (progress, closing) => {
    const index = lesson.steps.indexOf(progress?.stepKey);
    const completed = Boolean(progress?.completedAt);
    const current = closing ? lesson.steps.length : index;
    for (const [position, { item, status }] of statuses.entries()) {
      const active = !completed && position === current;
      const result = progress?.stepResults?.[lesson.steps[position]];
      const finished = result === "completed" || (completed && position === index && !progress.stepResults);
      const skipped = result === "skipped";
      item.dataset.stage = active ? "current" : finished ? "past" : skipped ? "skipped" : "pending";
      if (active) status.textContent = "진행 중";
      else if (finished) status.textContent = "완료";
      else if (skipped) status.textContent = "건너뜀";
      else if (closing && position === index) status.textContent = "완료 확인 전";
      else if (position < index) status.textContent = "기록 없음";
      else status.textContent = completed ? "수업 종료" : "예정";
      if (active) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    }
  };
}

function movedLessonStepResults(steps, progress, target, advances) {
  const results = { ...progress?.stepResults };
  const from = steps.indexOf(progress?.stepKey);
  const to = steps.indexOf(target);
  for (let index = Math.max(0, from); index < to; index++) {
    const step = steps[index];
    if (advances && index === from && to === from + 1) results[step] = "completed";
    else if (!results[step]) results[step] = "skipped";
  }
  if (results[target] === "skipped") delete results[target];
  return results;
}

function makeLessonRun(lesson, classes, selectedClass, { order, completion, preparation, sessionHistory, onProgress, presenting = false } = {}) {
  const run = lessonRunTemplate.content.firstElementChild.cloneNode(true);
  const status = run.querySelector(".lesson-progress");
  const classSelect = run.querySelector(".lesson-class-select");
  const classSelects = presenting ? [classSelect, lessonProjectorClassSelect] : [classSelect];
  const pauseSwitch = run.querySelector(".lesson-pause-class-input");
  const pauseSwitches = presenting ? [pauseSwitch, lessonProjectorPauseSwitch] : [pauseSwitch];
  const classAdd = run.querySelector(".lesson-class-add");
  const classResume = run.querySelector(".lesson-class-resume");
  const classForm = run.querySelector(".lesson-class-form");
  const className = run.querySelector(".lesson-class-name");
  const classStatus = run.querySelector(".lesson-class-status");
  const runActions = run.querySelector(".lesson-run-actions");
  const start = run.querySelector('[data-lesson-run="start"]');
  const readiness = run.querySelector(".lesson-start-readiness");
  const resume = run.querySelector('[data-lesson-run="resume"]');
  const focusTab = run.querySelector(".lesson-open-activity-tab");
  const tabHelp = run.querySelector(".lesson-tab-help");
  const tabNote = tabHelp.querySelector(".lesson-tab-note");
  const next = run.querySelector('[data-lesson-run="next"]');
  const retry = run.querySelector('[data-lesson-run="retry"]');
  const reportFailure = run.querySelector(".lesson-activity-failed");
  const recovery = run.querySelector(".lesson-recovery");
  const connection = recovery.querySelector(".lesson-connection");
  const finish = run.querySelector("[data-lesson-finish]");
  const completionSupplements = run.querySelector(".lesson-completed-supplements");
  const undo = run.querySelector("[data-lesson-undo]");
  const undoFinish = run.querySelector("[data-lesson-undo-finish]");
  const recoveryStatus = run.querySelector(".lesson-recovery-status");
  const presentationOpen = run.querySelector(".lesson-presentation-open");
  const presentationStage = run.querySelector(".lesson-presentation-stage");
  const presentationClass = run.querySelector(".lesson-presentation-class");
  const presentationPosition = run.querySelector(".lesson-presentation-position");
  const presentationApp = run.querySelector(".lesson-presentation-app");
  const presentationCurrent = run.querySelector(".lesson-presentation-current");
  const presentationNext = run.querySelector(".lesson-presentation-next");
  const student = run.querySelector(".lesson-student");
  const enlargeQR = student.querySelector(".lesson-qr-focus-open");
  const inlineActions = [...runActions.children];
  let actionLayout = "inline";
  if (presenting) {
    preparation = makeLessonPreparation(lesson, true);
    tabHelp.after(preparation.element);
  }
  preparation.bindStartStatus(readiness);
  const { steps } = lesson;
  const orderLinks = order ? [...order.querySelectorAll("a")] : [];
  const updateStudentShare = bindLessonStudentShare(run, lesson, presenting);
  let progress = selectedClass.progress;
  const showStages = presenting ? makeLessonStageIndicator(run, lesson) : null;
  const showTimer = presenting ? makeLessonTimer(run, lesson, closing => showStages(progress, closing), renderClassTimerStates) : null;
  let saveFailed = false;
  let recoveryMessage = "";
  let replacedAction;
  classForm.id = `${presenting ? "presentation" : "lesson"}-class-form-${lesson.id}`;
  classAdd.setAttribute("aria-controls", classForm.id);
  status.hidden = presenting;
  presentationStage.hidden = !presenting;
  presentationOpen.hidden = presenting;
  presentationOpen.addEventListener("click", () => openLessonPresentation(lesson.id));
  classResume.addEventListener("click", () => openLessonResumePicker(lesson.id));
  completionSupplements.addEventListener("click", () => {
    const key = completionSupplements.dataset.sessionKey;
    if (!key) return;
    lessonPresentationDialog.addEventListener("close", () => {
      const bundle = lessonList.querySelector(".lesson-bundle[open]");
      if (bundle?.dataset.id === lesson.id) {
        bundle.querySelector(".lesson-history")?.dispatchEvent(new CustomEvent("lessonshowsupplements", { detail: key }));
      }
    }, { once: true });
    closeCatalogDialog(lessonPresentationDialog);
  });

  function renderClassTimerStates() {
    const timers = new Map(classes.map(entry => {
      const record = entry.id === selectedClass.id ? progress : entry.progress;
      return [entry.id, readLessonClassTimer(lesson, entry.id, record)];
    }));
    for (const select of classSelects) {
      for (const option of select.options) {
        const selectedOnBoard = select === lessonProjectorClassSelect && option.value === selectedClass.id;
        const timerStatus = selectedOnBoard ? "" : lessonTimerStatus(timers.get(option.value));
        const label = option.dataset.classLabel + (timerStatus ? " · " + timerStatus : "");
        if (option.textContent !== label) option.textContent = label;
      }
    }
    if (presenting) {
      const selectedTimerStatus = lessonTimerStatus(timers.get(selectedClass.id));
      lessonProjectorTimerStatus.textContent = selectedTimerStatus;
      lessonProjectorTimerStatus.hidden = !selectedTimerStatus;
      lessonProjectorClassSelect.title = selectedClass.name;
    }
    const selectable = classes.length > 1 && timers.get(selectedClass.id)?.endsAt > Date.now();
    for (const control of pauseSwitches) {
      control.closest("label").hidden = !selectable;
      if (!selectable) control.checked = false;
    }
  }

  function renderClassOptions() {
    for (const select of classSelects) {
      select.replaceChildren(...classes.map(entry => {
        const record = entry.id === selectedClass.id ? progress : entry.progress;
        const label = `${entry.name} · ${lessonClassStage(lesson, record)}`;
        const option = new Option(label, entry.id);
        option.dataset.classLabel = label;
        return option;
      }));
      select.value = selectedClass.id;
    }
    if (presenting) lessonProjectorClassSelect.closest("label").hidden = classes.length < 2;
    classResume.hidden = presenting || !classes.some(entry => entry.id !== selectedClass.id && lessonIsInProgress(entry.progress));
    renderClassTimerStates();
  }

  function currentAttempt() {
    const attempt = lessonActivityAttempts.get(lessonAttemptKey(lesson.id, selectedClass.id));
    return attempt?.fromStep === (progress?.stepKey ?? null) && attempt.updatedAt === (progress?.updatedAt ?? 0)
      && steps.includes(attempt.stepKey) ? attempt : null;
  }

  function renderConnection() {
    const attempt = currentAttempt();
    const pending = attempt?.kind !== "opened" ? attempt : null;
    const online = navigator.onLine;
    if (replacedAction) replacedAction.hidden = false;
    replacedAction = null;
    retry.hidden = !pending || !online;
    reportFailure.hidden = !presenting || attempt?.kind !== "opened" || Boolean(progress?.completedAt);
    let message;
    if (pending) {
      const step = resolveLessonStep(pending.stepKey);
      const title = step.activity?.name ?? step.app.title;
      if (online) {
        message = recoveryMessage || (pending.kind === "reported" ? `‘${title}’ 활동을 다시 열 수 있어요.`
          : `인터넷이 연결됐어요. ‘${title}’ 활동을 다시 열 수 있어요.`);
        configureLessonLink(retry, pending.stepKey);
        replacedAction = [next, start, resume].find(link => !link.hidden && link.dataset.stepKey === pending.stepKey);
      } else {
        message = `오프라인이라 ‘${title}’ 활동을 열 수 없어요. 인터넷에 연결하면 다시 열 수 있어요.`;
      }
    } else {
      message = recoveryMessage || (presenting && saveFailed ? status.textContent
        : !online ? "PC가 오프라인이에요. 외부 활동을 열려면 인터넷에 연결하세요." : "");
    }
    if (replacedAction) {
      const hasFocus = document.activeElement === replacedAction;
      if (retry.nextElementSibling !== replacedAction) replacedAction.before(retry);
      replacedAction.hidden = true;
      if (hasFocus) retry.focus({ preventScroll: true });
    } else if (retry.parentElement !== connection) connection.append(retry);
    connection.hidden = (retry.hidden || Boolean(replacedAction)) && !message;
    recoveryStatus.textContent = message;
  }

  run.addEventListener("lessonconnectionchange", renderConnection);

  function activityTab() {
    if (!progress?.stepKey || progress.completedAt) return;
    const key = lessonActivityTabKey(lesson.id, selectedClass.id, progress?.stepKey);
    return availableLessonActivityTabs(key).at(-1);
  }

  function renderActivityTab() {
    focusTab.hidden = !activityTab();
    const previous = !resume.hidden && focusTab.hidden && previouslyOpenedLessonActivity(lesson.id, selectedClass.id);
    tabHelp.hidden = !previous;
    tabNote.textContent = previous
      ? `최근에 연 활동 · ${previous.activity?.name ?? previous.app.title} · 기존 탭이 열려 있다면 브라우저 탭 목록에서 찾을 수 있어요.` : "";
  }

  run.addEventListener("lessonactivitytabschange", renderActivityTab);
  tabHelp.querySelector(".lesson-dismiss-tab-note").addEventListener("click", () => {
    forgetLessonActivityNotice(lesson.id, selectedClass.id);
    renderActivityTab();
    (resume.hidden ? retry : resume).focus({ preventScroll: true });
  });
  focusTab.addEventListener("click", () => {
    const tab = activityTab();
    if (tab) {
      tab.focus();
      return;
    }
    renderActivityTab();
    recoveryMessage = "활동 탭이 닫혔어요. ‘현재 활동 원본 열기’를 눌러 주세요.";
    renderConnection();
    resume.focus({ preventScroll: true });
  });

  function renderProgress() {
    replacedAction = null;
    renderClassOptions();
    const index = steps.indexOf(progress?.stepKey);
    const started = index >= 0;
    const completed = Boolean(progress?.completedAt);
    onProgress?.(selectedClass, progress, classes);
    preparation?.refresh(selectedClass);
    sessionHistory?.refresh(classes);
    const hasNext = !completed && started && index + 1 < steps.length;
    const canFinish = started && !hasNext && !completed;
    showTimer?.(selectedClass.id, started ? steps[index] : steps[0], completed, canFinish);
    start.hidden = started && !completed;
    readiness.hidden = start.hidden;
    start.textContent = completed ? "처음부터 다시 시작" : "수업 시작";
    configureLessonLink(start, steps[0]);
    resume.hidden = !started || completed;
    next.hidden = !hasNext;
    if (finish) finish.hidden = !canFinish;
    undoFinish.hidden = completedLessonTimers(lesson, selectedClass.id, progress) === null;
    undo.hidden = !started || completed;
    undo.textContent = index <= 0 ? "시작 전으로 되돌리기" : "이전 단계로 되돌리기";
    resume.className = hasNext || canFinish ? "secondary" : "primary";
    if (!resume.hidden) configureLessonLink(resume, steps[index]);
    renderActivityTab();
    if (hasNext) configureNextAction(steps[index + 1]);
    const current = resolveLessonStep(started ? steps[index] : steps[0]);
    const stage = started ? `${index + 1} / ${steps.length}` : current.activity ? "첫 활동" : "첫 앱";
    const position = completed ? `수업 완료 · ${lessonStepCount(steps)}` : `${stage} · ${lessonStepTitle(current)}`;
    const failure = completed ? "완료 상태를 저장하지 못했어요." : "진행 단계를 저장하지 못했어요.";
    status.textContent = saveFailed ? `${position} · ${failure}` : position;
    renderConnection();
    const finishedSession = presenting && completed ? completedLessonSession(lesson, selectedClass, progress) : null;
    const sessionKey = finishedSession && completedLessonSessionKey(finishedSession);
    const pendingSupplements = sessionKey ? lessonSupplementCount(readCompletedLessonSessions(lesson, classes)
      .find(session => completedLessonSessionKey(session) === sessionKey)) : 0;
    completionSupplements.hidden = !pendingSupplements;
    completionSupplements.textContent = pendingSupplements ? `보충 남음 ${pendingSupplements}개` : "";
    completionSupplements.dataset.sessionKey = sessionKey || "";
    if (completion) {
      completion.textContent = selectedClass.id ? `${selectedClass.name} 수업 완료` : "수업 완료";
      completion.hidden = !completed;
    }
    if (presenting) {
      const nextStep = !completed && resolveLessonStep(steps[Math.max(index, 0) + 1]);
      presentationClass.textContent = selectedClass.name;
      presentationPosition.textContent = completed ? "수업 완료" : started ? `현재 ${index + 1} / ${steps.length}단계` : `시작 전 · ${steps.length}단계`;
      presentationApp.hidden = !current.activity;
      presentationApp.textContent = current.app.title;
      presentationCurrent.textContent = current.activity?.name ?? current.app.title;
      const nextTitle = nextStep?.activity && nextStep.app.id === current.app.id ? nextStep.activity.name
        : nextStep && lessonStepTitle(nextStep);
      presentationNext.textContent = nextTitle ? `다음 활동 · ${nextTitle}` : completed ? "" : "마지막 단계";
      presentationNext.hidden = completed;
    }
    student.hidden = completed;
    if (!completed) updateStudentShare?.(current, selectedClass.id);
    orderLinks.forEach((link, linkIndex) => {
      if (!completed && linkIndex === index) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
  }

  function showClassForm(open) {
    classForm.hidden = !open;
    classAdd.setAttribute("aria-expanded", String(open));
    classStatus.textContent = "";
    if (open) className.focus();
    else classForm.reset();
  }

  function cancelClassForm() {
    showClassForm(false);
    classAdd.focus();
  }

  function selectClass(id) {
    const entry = classes.find(item => item.id === id);
    if (!entry) return;
    selectedClass = entry;
    progress = readLessonProgress(lesson, id);
    entry.progress = progress;
    saveFailed = false;
    recoveryMessage = "";
    const savedChoice = rememberLessonClassChoice(lesson.id, id);
    if (presenting) rememberPresentationClass(lesson.id, id);
    if (history.state?.lessonReturn?.lessonId === lesson.id) rememberReturn();
    if (!savedChoice) classStatus.textContent = "선택한 반은 현재 탭에서만 적용됩니다.";
    renderProgress();
  }

  for (const select of classSelects) {
    select.onfocus = renderClassTimerStates;
    select.onpointerdown = renderClassTimerStates;
    select.onchange = () => {
      const id = select.value;
      if (id === selectedClass.id) return;
      if (pauseSwitch.checked) {
        try {
          const key = lessonClassDataKey(lessonTimerPrefix, lesson.id, selectedClass.id);
          const timers = pausedLessonTimers(lesson, selectedClass.id, Date.now());
          localStorage.setItem(key, JSON.stringify(timers));
        } catch {
          renderClassOptions();
          recoveryMessage = "타이머를 일시정지하지 못했어요. 다시 시도해 주세요.";
          renderConnection();
          return;
        }
      }
      for (const control of pauseSwitches) control.checked = false;
      showClassForm(false);
      selectClass(id);
    };
  }
  for (const control of pauseSwitches) {
    control.onchange = () => {
      for (const other of pauseSwitches) other.checked = control.checked;
    };
  }
  classAdd.addEventListener("click", () => showClassForm(classForm.hidden));
  run.querySelector(".lesson-class-cancel").addEventListener("click", cancelClassForm);
  classForm.addEventListener("keydown", event => {
    if (event.key !== "Escape" || event.isComposing) return;
    event.preventDefault();
    cancelClassForm();
  });
  classForm.addEventListener("input", () => { classStatus.textContent = ""; });
  classForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = cleanLessonClassName(className.value);
    if (!name) {
      classStatus.textContent = "반 이름을 입력하세요.";
      className.focus();
      return;
    }
    const id = lessonClassId(name);
    const key = lessonClassKeyPrefix(lesson.id) + id;
    try {
      if (id === lessonClassId(defaultLessonClassName) || localStorage.getItem(key) !== null) {
        classStatus.textContent = "같은 이름의 반이 이미 있어요.";
        className.focus();
        return;
      }
      localStorage.setItem(key, name);
    } catch {
      classStatus.textContent = "브라우저 저장 공간을 사용할 수 없어 반을 추가하지 못했어요.";
      return;
    }
    classes = readLessonClasses(lesson);
    showClassForm(false);
    selectClass(id);
    classSelect.focus();
  });

  function saveProgress(value, restoration) {
    const stored = readLessonProgress(lesson, selectedClass.id);
    const old = progress;
    if ((old?.completedAt ?? null) !== (stored?.completedAt ?? null)
      || (!saveFailed && (old?.stepKey !== stored?.stepKey || old?.updatedAt !== stored?.updatedAt))) {
      refresh();
      recoveryMessage = "다른 화면에서 변경한 수업 진행 상태를 확인해 주세요.";
      return false;
    }
    const completed = [stored, value].map(record => completedLessonSession(lesson, selectedClass, record)).filter(Boolean);
    const key = lessonProgressKey(lesson.id, selectedClass.id);
    try {
      const writes = new Map();
      if (completed.length) {
        const historyKey = lessonSessionHistoryPrefix + lesson.id;
        const sessions = mergeCompletedLessonSessions(readCompletedLessonSessions(lesson), completed);
        const serialized = JSON.stringify(sessions);
        if (localStorage.getItem(historyKey) !== serialized) writes.set(historyKey, serialized);
      }
      const record = lessonProgressRecord(lesson, value);
      if (value.completedAt) record.undoTimers = restoration?.undoTimers ?? pausedLessonTimers(lesson, selectedClass.id, value.completedAt);
      if (restoration) {
        const timerKey = lessonClassDataKey(lessonTimerPrefix, lesson.id, selectedClass.id);
        writes.set(timerKey, JSON.stringify(restoration.timers));
      } else stageLessonTimers(writes, lesson, selectedClass.id, old, value);
      writes.set(key, JSON.stringify(record));
      writeLessonStorageGroup(writes);
      progress = selectedClass.progress = value;
      saveFailed = false;
      renderRecentLesson();
    } catch {
      if (restoration) {
        recoveryMessage = "이전 단계를 저장하지 못했어요. 다시 시도해 주세요.";
        return false;
      }
      saveFailed = true;
      if (completed.length) {
        recoveryMessage = "브라우저 저장 공간을 사용할 수 없어 완료한 차시를 보관하지 못했어요.";
        return false;
      }
      progress = value;
    }
    if (history.state?.lessonReturn?.lessonId === lesson.id) rememberReturn();
    return true;
  }

  function rememberReturn() {
    const record = progress ? lessonProgressRecord(lesson, progress) : {};
    setLessonReturn({ lessonId: lesson.id, classId: selectedClass.id, presenting, ...record });
  }

  function recordProgress(event) {
    const trigger = event.currentTarget;
    const { stepKey } = trigger.dataset;
    if (!stepKey || event.defaultPrevented) return;
    const previousAttempt = currentAttempt();
    const pending = previousAttempt?.kind !== "opened" ? previousAttempt : null;
    if (trigger === retry && !pending) {
      event.preventDefault();
      renderConnection();
      return;
    }
    const restart = trigger === start || (trigger === retry && pending.restart);
    const advances = trigger === next || (trigger === retry && pending.advances);
    const destination = { stepKey, restart, advances };
    if (!navigator.onLine) {
      event.preventDefault();
      rememberLessonAttempt(lesson.id, selectedClass.id, { ...destination, kind: "offline" }, progress);
      renderConnection();
      return;
    }
    if (event.type === "auxclick") return;
    recoveryMessage = "";
    let restoration;
    if (restart || (!progress?.completedAt && (stepKey !== progress?.stepKey || saveFailed))) {
      restoration = { progress, timers: pausedLessonTimers(lesson, selectedClass.id, Date.now()),
        undoTimers: completedLessonTimers(lesson, selectedClass.id, progress) };
      const stepResults = restart ? {} : movedLessonStepResults(steps, progress, stepKey, advances);
      if (!saveProgress({ stepKey, updatedAt: Math.max(Date.now(), (progress?.updatedAt ?? 0) + 1), stepResults })) {
        event.preventDefault();
        renderProgress();
        return;
      }
    }
    const opened = rememberLessonAttempt(lesson.id, selectedClass.id, { ...destination, kind: "opened", restoration }, progress);
    const plainClick = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
    if (plainClick) {
      if (trigger.target === "_self") rememberReturn();
      else {
        const tab = openLessonActivityTab(trigger, lesson.id, selectedClass.id);
        if (tab) {
          lessonAttemptTabs.set(opened, tab);
          event.preventDefault();
        }
      }
    }
    // Let the browser follow the tapped link before updating the controls.
    setTimeout(() => {
      if (!run.isConnected) return;
      const wasFocused = document.activeElement === trigger;
      if (restart) {
        preparation.element.open = false;
        if (presenting) preparation.element.hidden = true;
      }
      renderProgress();
      if (restart && presenting) {
        lessonPresentationDialog.scrollTop = 0;
        lessonPresentationBody.scrollTop = 0;
      }
      if (wasFocused && trigger.hidden) runActions.querySelector(".primary:not([hidden])")?.focus({ preventScroll: true });
    }, 0);
  }

  for (const link of [start, resume, next, retry, ...orderLinks]) {
    link.addEventListener("click", recordProgress);
    link.addEventListener("auxclick", event => { if (event.button === 1) recordProgress(event); });
  }
  function changeLessonProgress(action) {
    const classId = selectedClass.id;
    const revision = progress?.updatedAt;
    function apply() {
      if (!run.isConnected || selectedClass.id !== classId || progress?.updatedAt !== revision) return;
      const savedLesson = readLessonBundle(lessonPrefix + lesson.id);
      if (!savedLesson || savedLesson.archived || !sameLessonSteps(savedLesson.steps, steps)) return;
      const current = readLessonProgress(lesson, classId);
      if (!saveFailed && (current?.updatedAt !== revision || (current?.completedAt ?? null) !== (progress?.completedAt ?? null))) {
        refresh();
        return;
      }
      action();
    }
    // Serialize completion, undo and edits to the same bundle across tabs.
    if (navigator.locks) navigator.locks.request(lessonPrefix + lesson.id, apply).catch(() => {
      recoveryMessage = "수업 기록을 변경하지 못했어요. 다시 시도해 주세요.";
      renderConnection();
    });
    else apply();
  }
  reportFailure.addEventListener("click", () => changeLessonProgress(() => {
    const attempt = currentAttempt();
    if (attempt?.kind !== "opened") return;
    if (attempt.restoration) {
      const prior = attempt.restoration.progress;
      const restored = { ...prior, stepKey: prior?.stepKey ?? null,
        updatedAt: Math.max(Date.now(), (progress?.updatedAt ?? 0) + 1) };
      if (!saveProgress(restored, attempt.restoration)) {
        renderProgress();
        return;
      }
    }
    const key = lessonActivityTabKey(lesson.id, selectedClass.id, attempt.stepKey);
    const failedTab = lessonAttemptTabs.get(attempt);
    if (failedTab) lessonActivityTabs.set(key, availableLessonActivityTabs(key).filter(tab => tab !== failedTab));
    forgetLessonActivityNotice(lesson.id, selectedClass.id);
    const { stepKey, restart, advances } = attempt;
    rememberLessonAttempt(lesson.id, selectedClass.id, { stepKey, restart, advances, kind: "reported" }, progress);
    recoveryMessage = attempt.restoration ? "활동을 열기 전 단계로 돌아왔어요. 이 활동을 다시 열 수 있어요." : "";
    renderProgress();
    (retry.hidden ? recoveryStatus : retry).focus({ preventScroll: true });
  }));
  finish?.addEventListener("click", () => changeLessonProgress(() => {
    if (progress?.completedAt) return;
    const completedAt = Date.now();
    recoveryMessage = "";
    const stepKey = steps.at(-1);
    const stepResults = { ...progress?.stepResults, [stepKey]: "completed" };
    const saved = saveProgress({ stepKey, updatedAt: completedAt, completedAt, stepResults });
    renderProgress();
    if (saved) undoFinish.focus({ preventScroll: true });
  }));
  undoFinish.addEventListener("click", () => changeLessonProgress(() => {
    const timers = completedLessonTimers(lesson, selectedClass.id, progress);
    if (!timers) return;
    const completedAt = progress.completedAt;
    const stepResults = { ...progress.stepResults };
    delete stepResults[progress.stepKey];
    const active = { stepKey: progress.stepKey, updatedAt: Math.max(Date.now(), progress.updatedAt + 1), completedAt: null, stepResults };
    const sessions = readCompletedLessonSessions(lesson).filter(session =>
      session.completedAt !== completedAt || (session.className ? lessonClassId(session.className) : "") !== selectedClass.id);
    try {
      writeLessonStorageGroup(new Map([
        [lessonSessionHistoryPrefix + lesson.id, JSON.stringify(sessions)],
        [lessonClassDataKey(lessonTimerPrefix, lesson.id, selectedClass.id), JSON.stringify(timers)],
        [lessonProgressKey(lesson.id, selectedClass.id), JSON.stringify(lessonProgressRecord(lesson, active))]
      ]));
    } catch {
      recoveryMessage = "완료를 취소하지 못했어요. 다시 시도해 주세요.";
      renderConnection();
      return;
    }
    progress = selectedClass.progress = active;
    saveFailed = false;
    recoveryMessage = "방금 마친 차시의 완료를 취소하고 마지막 활동으로 돌아왔어요.";
    if (history.state?.lessonReturn?.lessonId === lesson.id) rememberReturn();
    renderRecentLesson();
    renderProgress();
    finish.focus({ preventScroll: true });
  }));
  undo.addEventListener("click", () => {
    const index = steps.indexOf(progress?.stepKey);
    if (index < 0 || progress?.completedAt) return;
    const stepKey = steps[index - 1] ?? null;
    const stepResults = stepKey ? { ...progress.stepResults } : {};
    if (stepKey) delete stepResults[stepKey];
    if (saveProgress({ stepKey, updatedAt: Date.now(), stepResults })) {
      recoveryMessage = saveFailed ? "" : index > 0 ? `${index}단계로 되돌렸습니다.` : "시작 전으로 되돌렸습니다.";
    }
    renderProgress();
    if (undo.hidden) start.focus({ preventScroll: true });
  });
  const refresh = () => {
    classes = readLessonClasses(lesson);
    const entry = classes.find(item => item.id === selectedClass.id) ?? classes[0];
    if (entry.id !== selectedClass.id || !saveFailed || entry.progress?.updatedAt > progress?.updatedAt) {
      progress = entry.progress;
      saveFailed = false;
    }
    selectedClass = entry;
    activeLessonClasses.set(lesson.id, entry.id);
    recoveryMessage = "";
    renderProgress();
  };
  function configureNextAction(key) {
    const activity = resolveLessonStep(key).activity;
    next.textContent = activity || (presenting && mobileScreen.matches) ? "다음 활동" : "다음 앱";
    configureLessonLink(next, key);
  }

  function placeActions(expanded) {
    const nextLayout = mobileScreen.matches ? "mobile" : expanded ? "expanded" : "inline";
    if (nextLayout === actionLayout) return;
    const focused = document.activeElement;
    if (actionLayout === "mobile") {
      runActions.append(...inlineActions);
      const qrHome = enlargeQR.hidden ? ".lesson-student-actions" : ".lesson-qr-heading-actions";
      student.querySelector(qrHome).prepend(enlargeQR);
      enlargeQR.textContent = "QR만 크게";
    }
    if (actionLayout === "expanded") {
      preparation.element.before(runActions, tabHelp);
      recovery.prepend(connection);
    }
    lessonPresentationActionDock.replaceChildren();
    if (nextLayout === "mobile") {
      enlargeQR.textContent = "학생 QR";
      lessonPresentationActionDock.append(start, next, finish, enlargeQR, readiness);
    } else if (nextLayout === "expanded") {
      lessonPresentationActionDock.append(runActions, connection, tabHelp);
    }
    actionLayout = nextLayout;
    if (!next.hidden) configureNextAction(next.dataset.stepKey);
    if (focused?.isConnected && document.activeElement !== focused) focused.focus({ preventScroll: true });
  }

  if (presenting) presentedLesson = { id: lesson.id, refresh, placeActions };
  else lessonRunRefreshers.set(lesson.id, refresh);
  renderProgress();
  return run;
}

function unfinishedLessonClasses(lessonId) {
  const running = [];
  for (const lesson of readLessonBundles().filter(item => !item.archived)) {
    if (lessonId && lesson.id !== lessonId) continue;
    for (const entry of readLessonClasses(lesson)) {
      if (lessonIsInProgress(entry.progress)) running.push({ lesson, entry });
    }
  }
  return running.sort((a, b) => b.entry.progress.updatedAt - a.entry.progress.updatedAt);
}

function lessonResumeLabel(lesson, entry) {
  const step = resolveLessonStep(entry.progress.stepKey);
  return `${entry.name} · ${lessonClassStage(lesson, entry.progress)} · ${step.activity?.name ?? step.app.title}`;
}

function renderRecentLesson() {
  const running = unfinishedLessonClasses();
  recentLesson.hidden = !running.length;
  if (!running.length) return;
  const { lesson, entry } = running[0];
  recentLessonName.textContent = running.length > 1 ? `진행 중인 반 ${running.length}개` : lesson.name;
  recentLessonStage.textContent = running.length > 1 ? `최근 · ${lessonResumeLabel(lesson, entry)}` : lessonResumeLabel(lesson, entry);
  recentLessonOpen.setAttribute("aria-controls", running.length > 1 ? lessonResumeDialog.id : lessonPresentationDialog.id);
}

function resumeLessonClass(lesson, entry) {
  rememberLessonClassChoice(lesson.id, entry.id);
  if (lessonDialog.open) showLessonList(lesson.id);
  else openLessonBundles(lesson.id);
  openLessonPresentation(lesson.id);
}

function openLessonResumePicker(lessonId) {
  const running = unfinishedLessonClasses(lessonId);
  lessonResumeEmpty.hidden = Boolean(running.length);
  lessonResumeList.replaceChildren(...running.map(({ lesson, entry }) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "secondary";
    const name = document.createElement("strong");
    name.textContent = lessonResumeLabel(lesson, entry);
    const bundle = document.createElement("small");
    bundle.textContent = lesson.name;
    button.append(name, bundle);
    button.addEventListener("click", () => {
      const current = unfinishedLessonClasses(lesson.id).find(row => row.entry.id === entry.id);
      if (current) closeCatalogDialog(lessonResumeDialog, () => resumeLessonClass(current.lesson, current.entry));
      else {
        renderRecentLesson();
        openLessonResumePicker(lessonId);
        document.querySelector("#lesson-resume-close").focus();
      }
    });
    item.append(button);
    return item;
  }));
  showCatalogDialog(lessonResumeDialog, { lessonId: lessonId ?? null });
}

function revealLessonInLibrary(id) {
  const lesson = id && readLessonBundle(lessonPrefix + id);
  if (!lesson) return;
  showingArchivedLessons = lesson.archived;
  if (!compact(lesson.name).includes(compact(lessonLibrarySearch.value))) lessonLibrarySearch.value = "";
}

function changeLessonArchive(lesson) {
  const key = lessonPrefix + lesson.id;
  const current = readLessonBundle(key);
  if (!current) return;
  const archived = !current.archived;
  try {
    const record = JSON.parse(localStorage.getItem(key));
    if (!record) return;
    if (archived) record.archived = true;
    else delete record.archived;
    localStorage.setItem(key, JSON.stringify(record));
  } catch {
    lessonListStatus.textContent = "브라우저 저장 공간을 사용할 수 없어 묶음 상태를 바꾸지 못했어요.";
    return;
  }
  showLessonList(archived ? undefined : lesson.id, archived ? `‘${current.name}’을 보관함으로 옮겼습니다.`
    : `‘${current.name}’을 수업 묶음으로 옮겼습니다.`);
}

function duplicateLesson(lesson) {
  const current = readLessonBundle(lessonPrefix + lesson.id);
  if (!current?.steps.length) return;
  const usedNames = new Set(readLessonBundles().map(item => item.name));
  let name;
  for (let n = 1; ; n++) {
    const suffix = n === 1 ? " 복사본" : ` 복사본 ${n}`;
    name = current.name.slice(0, lessonName.maxLength - suffix.length).trimEnd() + suffix;
    if (!usedNames.has(name)) break;
  }
  let id;
  try {
    id = storeLessonBundle(name, current.steps, null, current.plan);
  } catch {
    lessonListStatus.textContent = "브라우저 저장 공간을 사용할 수 없어 묶음을 복제하지 못했어요.";
    return;
  }
  const copy = readLessonBundle(lessonPrefix + id);
  if (!copy) return;
  revealLessonInLibrary(id);
  openLessonEditor(copy);
  lessonEditorStatus.textContent = "복사본이 시작 전 상태로 저장됐어요.";
}

const lessonLibrarySelections = new Map();
function lessonLibrarySelectionKey() {
  return "yeoptteok-school-lesson-library-choice:" + (showingArchivedLessons ? "archived" : "active");
}

function rememberedLessonLibrarySelection() {
  const key = lessonLibrarySelectionKey();
  if (lessonLibrarySelections.has(key)) return lessonLibrarySelections.get(key);
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function rememberLessonLibrarySelection(id) {
  if (!id) return;
  const key = lessonLibrarySelectionKey();
  lessonLibrarySelections.set(key, id);
  try {
    sessionStorage.setItem(key, id);
  } catch {
    // The open library still remembers its selection.
  }
  const entry = dialogPath.find(item => item.id === lessonDialog.id);
  const returning = history.state?.lessonReturn;
  const clearReturn = returning && returning.lessonId !== id;
  if (entry?.lessonId !== id || clearReturn) {
    replaceCatalogDialogEntry(entry, { lessonId: id }, clearReturn ? { lessonReturn: null } : {});
  }
}

function selectLessonLibraryItem(id) {
  const bundles = [...lessonList.children];
  const next = bundles.find(bundle => bundle.dataset.id === id);
  if (!next) return;
  if (!next.open) lessonList.scrollTop = 0;
  for (const bundle of bundles) bundle.open = bundle === next;
  for (const button of lessonLibraryNav.querySelectorAll("button")) {
    if (button.dataset.lessonId === id) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
  rememberLessonLibrarySelection(id);
}

lessonLibraryNav.addEventListener("click", event => {
  const button = event.target.closest("button[data-lesson-id]");
  if (button) selectLessonLibraryItem(button.dataset.lessonId);
});
wideLessonLibrary.addEventListener("change", event => {
  if (!event.matches || !lessonDialog.open || lessonListView.hidden) return;
  const bundle = lessonList.querySelector(".lesson-bundle[open]") ?? lessonList.firstElementChild;
  if (bundle) selectLessonLibraryItem(bundle.dataset.id);
});

function renderLessonList(openId = lessonList.querySelector(".lesson-bundle[open]")?.dataset.id) {
  const previousOpenId = lessonList.querySelector(".lesson-bundle[open]")?.dataset.id;
  const navFocusId = lessonLibraryNav.contains(document.activeElement) ? document.activeElement.dataset.lessonId : null;
  renderLessonDrafts(document.querySelector("#lesson-library-drafts"), readLessonDrafts());
  const query = compact(lessonLibrarySearch.value);
  const entries = readLessonBundles().filter(lesson => lesson.archived === showingArchivedLessons
    && compact(lesson.name).includes(query)).map(lesson => {
    const classes = readLessonClasses(lesson);
    const selectedClass = selectedLessonClass(lesson.id, classes);
    const recentAt = classes.reduce((time, { progress }) => progress ? Math.max(time, progress.updatedAt) : time, -1);
    return { lesson, classes, selectedClass, recentAt };
  });
  if (!entries.some(({ lesson }) => lesson.id === openId)) {
    const remembered = rememberedLessonLibrarySelection();
    const recent = entries.filter(({ recentAt }) => recentAt >= 0).sort((a, b) => b.recentAt - a.recentAt)[0];
    openId = entries.some(({ lesson }) => lesson.id === remembered) ? remembered : recent?.lesson.id ?? entries[0]?.lesson.id;
  }
  lessonEmpty.hidden = entries.length > 0;
  lessonLibraryLayout.hidden = !entries.length;
  lessonEmpty.textContent = query ? "이름과 일치하는 묶음이 없어요."
    : showingArchivedLessons ? "보관한 수업 묶음이 없어요." : "앱과 활동을 검색해 수업 순서대로 묶어보세요.";
  lessonLibraryArchive.setAttribute("aria-pressed", String(showingArchivedLessons));
  lessonLibraryArchive.textContent = showingArchivedLessons ? "수업 묶음 보기" : "보관함";
  if (lessonOpenMode) lessonOpenMode.hidden = !entries.length || showingArchivedLessons;
  lessonRunRefreshers.clear();
  const index = document.createElement("ul");
  lessonList.replaceChildren(...entries.map(({ lesson, classes, selectedClass }) => {
    const bundle = document.createElement("details");
    bundle.className = "lesson-bundle";
    bundle.dataset.id = lesson.id;
    bundle.open = lesson.id === openId;
    const summary = document.createElement("summary");
    summary.append(lesson.name);
    const count = document.createElement("span");
    count.className = "lesson-count";
    count.textContent = lessonStepCount(lesson.steps);
    const completion = document.createElement("span");
    completion.className = "lesson-completion";
    completion.hidden = true;
    summary.append(" ", count, " ", completion);

    const body = document.createElement("div");
    body.className = "lesson-bundle-body";
    body.id = "lesson-library-detail-" + lesson.id;
    const heading = document.createElement("h3");
    heading.className = "lesson-bundle-heading";
    heading.tabIndex = -1;
    heading.textContent = lesson.name;
    body.append(heading);

    const navItem = document.createElement("li");
    const navButton = document.createElement("button");
    navButton.className = "lesson-library-item";
    navButton.type = "button";
    navButton.dataset.lessonId = lesson.id;
    navButton.setAttribute("aria-controls", body.id);
    if (bundle.open) navButton.setAttribute("aria-current", "true");
    const title = document.createElement("strong");
    title.textContent = lesson.name;
    const stage = document.createElement("small");
    const running = document.createElement("small");
    running.className = "lesson-library-running";
    const onProgress = (entry, progress, liveClasses) => {
      stage.textContent = `${entry.name} · ${lessonClassStage(lesson, progress)}`;
      const activeClasses = liveClasses.filter(candidate => lessonIsInProgress(candidate.id === entry.id ? progress : candidate.progress));
      running.hidden = lesson.archived || !activeClasses.length;
      running.textContent = `진행 중인 반 ${activeClasses.length}개`;
      running.title = activeClasses.map(candidate => candidate.name).join(", ");
    };
    onProgress(selectedClass, selectedClass.progress, classes);
    navButton.append(title, stage, running);
    navItem.append(navButton);
    index.append(navItem);
    const order = document.createElement("ol");
    order.className = "lesson-order";
    order.setAttribute("aria-label", "실행 순서");
    for (const key of lesson.steps) {
      const item = document.createElement("li");
      if (lesson.archived) item.textContent = lessonStepTitle(resolveLessonStep(key));
      else {
        const link = document.createElement("a");
        configureLessonLink(link, key);
        item.append(link);
      }
      order.append(item);
    }
    const planSummary = makeLessonPlanSummary(lesson.steps, lesson.plan);
    if (planSummary) body.append(planSummary);
    const sessionHistory = makeLessonSessionHistory(lesson);
    if (lesson.steps.length) {
      const preparation = makeLessonPreparation(lesson);
      body.append(preparation.element);
      if (lesson.archived) {
        const records = document.createElement("ul");
        records.className = "lesson-archived-classes";
        records.setAttribute("aria-label", "보관한 반별 진행 기록");
        records.append(...classes.map(entry => {
          const record = document.createElement("li");
          record.textContent = `${entry.name} · ${lessonClassStage(lesson, entry.progress)}`;
          return record;
        }));
        body.append(records);
        sessionHistory.refresh(classes);
      } else if (lessonRunTemplate) body.append(makeLessonRun(lesson, classes, selectedClass, { order, completion, preparation, sessionHistory, onProgress }));
      body.append(order);
    } else sessionHistory.refresh(classes);
    body.append(sessionHistory.element);
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "secondary";
    edit.textContent = "편집";
    edit.setAttribute("aria-label", `${lesson.name} 편집`);
    edit.addEventListener("click", () => openLessonEditor(lesson));
    const actions = document.createElement("div");
    actions.className = "detail-actions";
    const archive = document.createElement("button");
    archive.type = "button";
    archive.className = "secondary";
    archive.textContent = lesson.archived ? "다시 사용" : "보관";
    archive.setAttribute("aria-label", `${lesson.name} ${archive.textContent}`);
    archive.addEventListener("click", () => changeLessonArchive(lesson));
    actions.append(archive, edit);
    body.append(actions);
    if (lesson.steps.length) {
      const duplicate = document.createElement("button");
      duplicate.type = "button";
      duplicate.className = "secondary";
      duplicate.textContent = "복제";
      duplicate.setAttribute("aria-label", `${lesson.name} 복제`);
      duplicate.addEventListener("click", () => duplicateLesson(lesson));
      const download = document.createElement("button");
      download.type = "button";
      download.className = "secondary";
      download.textContent = "내보내기";
      download.setAttribute("aria-label", `${lesson.name} 내보내기`);
      download.addEventListener("click", () => exportLessonBundle(lesson));
      const backup = document.createElement("button");
      backup.type = "button";
      backup.className = "secondary";
      backup.textContent = "진행 기록 백업";
      backup.setAttribute("aria-label", `${lesson.name} 진행 기록 백업`);
      backup.addEventListener("click", () => exportLessonBackup(lesson));
      actions.append(duplicate, download, backup);
      if (hosted) addLessonShare(lesson, bundle, actions, body);
    }
    bundle.append(summary, body);
    return bundle;
  }));
  lessonLibraryNav.replaceChildren(index);
  if (previousOpenId !== openId) lessonList.scrollTop = 0;
  if (navFocusId) {
    const button = [...index.querySelectorAll("button")].find(item => item.dataset.lessonId === navFocusId);
    (button ?? index.querySelector('[aria-current="true"]'))?.focus({ preventScroll: true });
  }
  return openId;
}

function renderLessonChoices() {
  const words = normalizedWords(lessonSearch.value);
  const query = words.join("");
  const matches = searchApps(lessonSearch.value).flatMap(entry => {
    const { app, planned, matchedActivities = [] } = entry;
    // Results found by a grade or time list only the activities that fit it.
    const appMatches = planned || !matchedActivities.length || matchesSearch(entry, words, query);
    const activities = lessonActivities(app.id).filter(activity => (appMatches && !planned) || matchedActivities.includes(activity));
    return [
      ...(appMatches ? [{ app, activity: null, key: app.id }] : []),
      ...activities.map(activity => ({ app, activity, key: `${app.id}:${activity.id}` }))
    ];
  });
  const choices = matches.filter(({ key }) => !draftLessonSteps.includes(key));
  const scrollTop = lessonChoices.scrollTop;
  const selecting = lessonSelectMultiple.getAttribute("aria-pressed") === "true";
  if (choices.length) lessonSearchStatus.textContent = `추가할 수 있는 앱·활동 ${choices.length}개`;
  else if (matches.length) lessonSearchStatus.textContent = "검색 결과는 이미 묶음에 들어 있어요.";
  else lessonSearchStatus.textContent = "검색 결과가 없어요. 앱 이름, 활동 이름, 수업 상황, 학년으로 검색해 보세요.";
  lessonChoices.replaceChildren(...choices.map(step => {
    const item = document.createElement("li");
    const title = document.createElement("span");
    const label = lessonStepTitle(step);
    title.className = "lesson-app-title";
    title.textContent = label;
    if (step.activity) {
      const time = document.createElement("small");
      time.className = "lesson-activity-time";
      time.textContent = classroomActivityTime(step.activity);
      title.append(" ", time);
    }
    if (selecting) {
      const labelElement = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.stepKey = step.key;
      checkbox.checked = pendingLessonSteps.has(step.key);
      checkbox.setAttribute("aria-label", label + " 선택");
      labelElement.append(checkbox, title);
      item.append(labelElement);
      return item;
    }
    const add = document.createElement("button");
    add.className = "secondary";
    add.type = "button";
    add.dataset.stepKey = step.key;
    if (!step.activity) add.dataset.appId = step.app.id;
    add.textContent = "추가";
    add.setAttribute("aria-label", `${label} 추가`);
    item.append(title, add);
    return item;
  }));
  lessonChoices.scrollTop = scrollTop;
  renderLessonSelection();
}

function renderLessonSelection() {
  const count = pendingLessonSteps.size;
  lessonSelectionBar.hidden = !count && lessonSelectMultiple.getAttribute("aria-pressed") === "false";
  lessonSelectionCount.textContent = `활동 ${count}개 선택`;
  lessonAddSelection.textContent = count ? `선택한 활동 ${count}개 담기` : "선택한 활동 담기";
  lessonAddSelection.disabled = lessonClearSelection.disabled = !count;
  lessonSelectionPreview.hidden = !count;
  if (!count) lessonSelectionPreview.open = false;
  lessonSelectionPreviewLabel.textContent = `선택한 활동 ${count}개 보기`;
  lessonSelectionPreviewList.replaceChildren(...[...pendingLessonSteps].map(key => {
    const item = document.createElement("li");
    const title = document.createElement("span");
    title.textContent = lessonStepTitle(resolveLessonStep(key));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "secondary";
    remove.dataset.stepKey = key;
    remove.textContent = "빼기";
    remove.setAttribute("aria-label", `${title.textContent} 선택에서 빼기`);
    item.append(title, remove);
    return item;
  }));
}

function addSelectedLessonSteps() {
  const additions = [...pendingLessonSteps].filter(key => !draftLessonSteps.includes(key));
  draftLessonSteps.push(...additions);
  pendingLessonSteps.clear();
  renderLessonOrder();
  persistLessonDraft();
  return additions.length;
}

function renderLessonOrder() {
  renderLessonChoices();
  lessonOrderHeading.hidden = lessonOrder.hidden = lessonOrderJump.hidden = !draftLessonSteps.length;
  lessonOrderJump.textContent = `담은 ${hasLessonActivities(draftLessonSteps) ? "활동" : "앱"} ${draftLessonSteps.length}개 · 순서 보기`;
  lessonOrder.replaceChildren(...draftLessonSteps.map((key, index) => {
    const step = resolveLessonStep(key);
    const row = lessonRowTemplate.content.firstElementChild.cloneNode(true);
    const title = lessonStepTitle(step);
    row.dataset.stepKey = key;
    if (!step.activity) row.dataset.appId = step.app.id;
    row.querySelector(".lesson-app-title").textContent = title;
    for (const button of row.querySelectorAll("button")) {
      button.setAttribute("aria-label", `${title} ${button.textContent}`);
    }
    row.querySelector('[data-lesson-action="up"]').disabled = index === 0;
    row.querySelector('[data-lesson-action="down"]').disabled = index === draftLessonSteps.length - 1;
    return row;
  }));
  updateLessonPlanTime();
}

function draftLessonPlan() {
  const values = Object.fromEntries(lessonPlanInputs.filter(field => !field.disabled).map(field => [field.dataset.lessonPlan,
    field.type === "number" ? field.valueAsNumber : field.value]));
  return normalizeLessonPlan(values);
}

function updateLessonPlanTime() {
  const canAssign = draftLessonSteps.some(key => !Number.isFinite(resolveLessonStep(key)?.activity?.maxMinutes));
  lessonAssignedTimeField.hidden = !canAssign;
  lessonAssignedTimeField.querySelector("input").disabled = !canAssign;
  lessonPlanTime.textContent = lessonTiming(draftLessonSteps, draftLessonPlan());
}

function readLessonDrafts() {
  try {
    return Object.keys(localStorage).filter(key => key.startsWith(lessonDraftPrefix)).map(key => {
      const raw = localStorage.getItem(key);
      try {
        const data = JSON.parse(raw);
        if (!data || typeof data.name !== "string" || !Array.isArray(data.steps)
          || !(data.lessonId === null || typeof data.lessonId === "string")) return null;
        return { ...data, key, raw };
      } catch { return null; }
    }).filter(Boolean).sort((a, b) => b.savedAt - a.savedAt);
  } catch { return []; }
}

function discardLessonDraft(draft) {
  if (!draft?.key) return;
  if (localStorage.getItem(draft.key) === draft.raw) localStorage.removeItem(draft.key);
}

function persistLessonDraft() {
  if (!activeLessonDraft || lessonEditor.hidden) return;
  lessonEditReview.hidden = true;
  lessonEditReview.replaceChildren();
  try {
    if (!hasLessonChanges()) {
      discardLessonDraft(activeLessonDraft);
      activeLessonDraft = {};
      return;
    }
    const plan = Object.fromEntries(lessonPlanInputs.map(field => [field.dataset.lessonPlan, field.value]));
    const base = editingBaseKnown && editingLesson ? { name: editingLesson.name, steps: editingLesson.steps, plan: editingLesson.plan } : null;
    const raw = JSON.stringify({ lessonId: editingLesson?.id ?? null, base, name: lessonName.value,
      steps: draftLessonSteps, selectedSteps: [...pendingLessonSteps], plan, savedAt: Date.now() });
    let key = activeLessonDraft.key;
    if (!key || localStorage.getItem(key) !== activeLessonDraft.raw) key = lessonDraftPrefix + crypto.randomUUID();
    localStorage.setItem(key, raw);
    activeLessonDraft = { key, raw };
  } catch {
    lessonEditorStatus.textContent = "이 브라우저에 초안을 임시저장하지 못했습니다. 편집을 마치면 묶음 저장을 눌러 주세요.";
  }
}

function renderLessonDrafts(container, drafts, editing = false) {
  container.replaceChildren();
  container.hidden = !drafts.length;
  if (!drafts.length) return;
  const title = document.createElement("h3");
  title.textContent = "임시저장한 초안";
  container.append(title);
  for (const draft of drafts) {
    const row = document.createElement("div");
    const label = document.createElement("p");
    const savedAt = new Date(draft.savedAt);
    const stamp = Number.isFinite(savedAt.getTime()) ? savedAt.toLocaleString("ko-KR", { dateStyle: "short", timeStyle: "short" }) : "";
    label.textContent = [draft.name || "이름 없는 수업 묶음", stamp].filter(Boolean).join(" · ");
    const actions = document.createElement("div");
    actions.className = "detail-actions";
    const resume = document.createElement("button");
    resume.className = "secondary";
    resume.type = "button";
    resume.textContent = "이어서 편집";
    resume.addEventListener("click", () => {
      const latest = readLessonDrafts().find(item => item.key === draft.key);
      if (latest) openLessonEditor(latest.lessonId ? readLessonBundle(lessonPrefix + latest.lessonId) : null, latest);
      else if (editing) openLessonEditor(editingLesson);
      else renderLessonList();
    });
    const discard = document.createElement("button");
    discard.className = "secondary";
    discard.type = "button";
    discard.textContent = "초안 버리기";
    discard.addEventListener("click", () => {
      try {
        discardLessonDraft(draft);
      } catch {
        label.textContent = "초안을 삭제하지 못했습니다.";
        return;
      }
      if (editing) openLessonEditor(editingLesson && readLessonBundle(lessonPrefix + editingLesson.id));
      else {
        renderLessonList();
        lessonCreate.focus();
      }
    });
    actions.append(resume, discard);
    row.append(label, actions);
    container.append(row);
  }
}

function openLessonEditor(lesson = null, draft = null) {
  const base = draft?.base;
  editingBaseKnown = !lesson || !draft || (typeof base?.name === "string" && Array.isArray(base.steps));
  editingLesson = lesson && draft && editingBaseKnown
    ? { ...lesson, name: base.name, steps: base.steps, plan: normalizeLessonPlan(base.plan) } : lesson;
  lessonEditReview.hidden = true;
  lessonEditReview.replaceChildren();
  const recovery = document.querySelector("#lesson-editor-drafts");
  const pending = draft ? [] : readLessonDrafts().filter(item => item.lessonId === (lesson?.id ?? null));
  renderLessonDrafts(recovery, pending, true);
  activeLessonDraft = pending.length ? null : (draft ?? {});
  const form = draft ?? lesson;
  draftLessonSteps = [...new Set((form?.steps ?? []).map(key => resolveLessonStep(key)?.key).filter(Boolean))];
  pendingLessonSteps.clear();
  for (const value of (Array.isArray(draft?.selectedSteps) ? draft.selectedSteps : [])) {
    const key = resolveLessonStep(value)?.key;
    if (key && !draftLessonSteps.includes(key)) pendingLessonSteps.add(key);
  }
  lessonSelectMultiple.setAttribute("aria-pressed", String(pendingLessonSteps.size > 0));
  lessonSelectionPreview.open = false;
  lessonName.value = form?.name ?? "";
  lessonPlanFields.open = Object.values(form?.plan ?? {}).some(value => String(value).length);
  for (const field of lessonPlanInputs) field.value = form?.plan?.[field.dataset.lessonPlan] ?? "";
  lessonEditorStatus.textContent = "";
  lessonListView.hidden = true;
  lessonEditor.hidden = false;
  lessonEditorFields.hidden = Boolean(pending.length);
  lessonEditor.querySelector(".lesson-editor-footer").hidden = Boolean(pending.length);
  lessonSearch.value = "";
  renderLessonOrder();
  lessonChoices.scrollTop = 0;
  lessonDialog.scrollTop = 0;
  if (lessonEditorFields) lessonEditorFields.scrollTop = 0;
  (pending.length ? recovery.querySelector("button") : lessonName).focus();
}

function showLessonList(openId, message = "") {
  activeLessonDraft = null;
  lessonEditor.hidden = true;
  lessonListView.hidden = false;
  revealLessonInLibrary(openId);
  rememberLessonLibrarySelection(renderLessonList(openId));
  renderRecentLesson();
  lessonListStatus.textContent = message;
  lessonDialog.scrollTop = 0;
  const target = lessonList.querySelector(wideLessonLibrary.matches
    ? ".lesson-bundle[open] .lesson-bundle-heading" : ".lesson-bundle[open] > summary") || lessonCreate;
  target.focus();
}

function hasLessonChanges() {
  if (!activeLessonDraft) return false;
  return lessonName.value !== (editingLesson?.name ?? "")
    || pendingLessonSteps.size > 0
    || !sameLessonSteps(draftLessonSteps, editingLesson?.steps ?? [])
    || lessonPlanInputs.some(field => field.validity.badInput
      || field.value !== String(editingLesson?.plan?.[field.dataset.lessonPlan] ?? ""));
}

function openLessonTemplates() {
  if (!lessonDialog.open || lessonTemplatesDialog.open) return;
  const editing = !lessonEditor.hidden;
  lessonTemplatesStatus.textContent = editing ? "수업 묶음 편집을 마친 뒤 템플릿을 복사할 수 있어요." : "";
  lessonTemplatesList.replaceChildren(...classroomLessonTemplates.map(template => {
    const card = document.createElement("article");
    card.className = "lesson-template";
    const title = document.createElement("h3");
    title.textContent = template.name;
    const order = document.createElement("ol");
    order.className = "lesson-order";
    order.setAttribute("aria-label", `${template.name} 실행 순서`);
    for (const key of template.steps) {
      const step = resolveLessonStep(key);
      const item = document.createElement("li");
      item.textContent = step.activity ? `${lessonStepTitle(step)} · ${classroomActivityTime(step.activity)}` : lessonStepTitle(step);
      order.append(item);
    }
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "primary";
    copy.disabled = editing;
    copy.textContent = "내 묶음으로 복사";
    copy.setAttribute("aria-label", `${template.name} 내 묶음으로 복사`);
    copy.addEventListener("click", () => {
      let id;
      try {
        id = storeLessonBundle(template.name, template.steps, null, template.plan);
      } catch {
        lessonTemplatesStatus.textContent = "브라우저 저장 공간을 사용할 수 없어 수업안을 복사하지 못했어요.";
        return;
      }
      for (const button of lessonTemplatesList.querySelectorAll("button")) button.disabled = true;
      closeCatalogDialog(lessonTemplatesDialog, () => {
        const lesson = readLessonBundle(lessonPrefix + id);
        if (!lesson) {
          showLessonList(undefined, "복사한 수업 묶음을 불러오지 못했어요.");
          return;
        }
        openLessonEditor(lesson);
        lessonEditorStatus.textContent = "수업안을 내 묶음에 복사했습니다.";
      });
    });
    card.append(title, makeLessonPlanSummary(template.steps, template.plan), order, copy);
    return card;
  }));
  showCatalogDialog(lessonTemplatesDialog);
  lessonTemplatesDialog.scrollTop = 0;
}

function finishLessonExit(closeDialog) {
  if (!closeDialog) {
    showLessonList(editingLesson?.id);
    return;
  }
  lessonEditor.hidden = true;
  closeCatalogDialog(lessonDialog);
}

function requestLessonExit(closeDialog) {
  if (lessonEditor.hidden || !lessonExitDialog || !hasLessonChanges()) {
    finishLessonExit(closeDialog);
    return;
  }
  closeLessonAfterConfirmation = closeDialog;
  showCatalogDialog(lessonExitDialog, { closeLesson: closeDialog });
}

function openLessonBundles(openId, track = true) {
  lessonEditor.hidden = true;
  lessonListView.hidden = false;
  lessonListStatus.textContent = "";
  if (track) {
    showingArchivedLessons = false;
    lessonLibrarySearch.value = "";
  }
  revealLessonInLibrary(openId);
  openId = renderLessonList(openId);
  if (track) showCatalogDialog(lessonDialog, { lessonId: openId ?? null });
  else if (!lessonDialog.open) lessonDialog.showModal();
  lessonDialog.scrollTop = 0;
}

function openLessonPresentation(id, track = true) {
  if (!lessonDialog.open || !lessonEditor.hidden) return;
  const lesson = readLessonBundle(lessonPrefix + id);
  if (!lesson?.steps.length || lesson.archived) return;
  const classes = readLessonClasses(lesson);
  const selected = selectedLessonClass(id, classes);
  lessonPresentationName.textContent = lesson.name;
  lessonPresentationActionDock.replaceChildren();
  lessonPresentationBody.replaceChildren(makeLessonRun(lesson, classes, selected, { presenting: true }));
  presentedLesson.placeActions(lessonPresentationFrame.classList.contains("is-expanded"));
  if (track) showCatalogDialog(lessonPresentationDialog, { lessonId: id, classId: selected.id });
  else if (!lessonPresentationDialog.open) lessonPresentationDialog.showModal();
}

function rememberPresentationClass(id, classId) {
  const entry = dialogPath.find(item => item.id === lessonPresentationDialog.id && item.lessonId === id);
  if (!entry || entry.classId === classId) return;
  replaceCatalogDialogEntry(entry, { classId });
}

function restoreLessonReturn() {
  const returning = history.state?.lessonReturn;
  const lessonId = returning?.lessonId;
  if (!lessonId) return;
  const lesson = readLessonBundle(lessonPrefix + lessonId);
  if (!lesson?.steps.length) {
    setLessonReturn(null);
    if (lessonDialog.open && lessonEditor.hidden) renderLessonList();
    return;
  }
  activeLessonClasses.set(lessonId, returning.classId ?? "");
  restoreLessonOpenMode();
  openLessonBundles(lesson.id, false);
  if (returning.presenting && !lesson.archived) openLessonPresentation(lesson.id, false);
  else if (!lessonPresentationDialog.open) focusLessonBundle(lesson.id);
}

function focusLessonBundle(lessonId) {
  const bundle = lessonList.querySelector(".lesson-bundle[open]");
  if (bundle?.dataset.id !== lessonId) return;
  if (wideLessonLibrary.matches) {
    lessonList.scrollTop = 0;
    bundle.querySelector(".lesson-bundle-heading").focus({ preventScroll: true });
    return;
  }
  const summary = bundle.querySelector("summary");
  const action = bundle.querySelector(".lesson-run-actions .primary:not([hidden])");
  const top = summary.getBoundingClientRect().top;
  const bottom = (action || summary).getBoundingClientRect().bottom;
  const headerBottom = lessonDialog.querySelector(".dialog-header").getBoundingClientRect().bottom;
  if (top < headerBottom || bottom > lessonDialog.getBoundingClientRect().bottom) {
    lessonDialog.scrollTop += top - headerBottom - 8;
  }
  summary.focus({ preventScroll: true });
}

restoreLessonOpenMode();
for (const checkbox of [lessonOpenHere, lessonPresentationOpenHere]) {
  checkbox.addEventListener("change", () => {
    lessonOpenHere.checked = lessonPresentationOpenHere.checked = checkbox.checked;
    try {
      sessionStorage.setItem(lessonOpenHereKey, checkbox.checked ? "1" : "0");
    } catch {
      // The switch still works for the current document.
    }
    for (const link of document.querySelectorAll(":is(#lesson-list, #lesson-presentation-frame) a[data-step-key]")) {
      configureLessonLink(link, link.dataset.stepKey);
    }
  });
}
document.querySelector("#lesson-presentation-close").addEventListener("click", () => closeCatalogDialog(lessonPresentationDialog));
document.querySelector("#lesson-qr-focus-close").addEventListener("click", () => closeCatalogDialog(lessonQRFocusDialog));
lessonQRFocusDialog.addEventListener("close", () => {
  if (!lessonQRFocusDialog.open) {
    lessonQRFocusImage.removeAttribute("src");
    clearLessonQRFocusFeedback();
  }
});

function setLessonFullscreen(active) {
  lessonPresentationFrame.classList.toggle("is-expanded", active);
  presentedLesson?.placeActions(active);
  lessonFullscreenButton.setAttribute("aria-pressed", String(active));
  lessonFullscreenButton.textContent = active ? "전체 화면 나가기" : "전자칠판 전체 화면";
}

mobileScreen.addEventListener("change", () => {
  presentedLesson?.placeActions(lessonPresentationFrame.classList.contains("is-expanded"));
});

function exitLessonFullscreen() {
  if (document.fullscreenElement === lessonPresentationFrame) document.exitFullscreen().catch(() => {});
  setLessonFullscreen(false);
}

lessonFullscreenButton.addEventListener("click", async () => {
  if (lessonPresentationFrame.classList.contains("is-expanded")) {
    exitLessonFullscreen();
    return;
  }
  if (document.fullscreenEnabled && lessonPresentationFrame.requestFullscreen) {
    try {
      await lessonPresentationFrame.requestFullscreen();
      if (!lessonPresentationDialog.open) exitLessonFullscreen();
      return;
    } catch {
      // Embedded browsers can use the full viewport without entering native fullscreen.
    }
  }
  if (lessonPresentationDialog.open) setLessonFullscreen(true);
});
lessonPresentationFrame.addEventListener("fullscreenchange", () => {
  setLessonFullscreen(document.fullscreenElement === lessonPresentationFrame && lessonPresentationDialog.open);
});
lessonPresentationDialog.addEventListener("cancel", event => {
  if (!lessonPresentationFrame.classList.contains("is-expanded")) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  exitLessonFullscreen();
});

lessonPresentationDialog.addEventListener("close", () => {
  if (lessonPresentationDialog.open) return;
  if (lessonQRFocusDialog.open) lessonQRFocusDialog.close();
  for (const button of lessonQRFocusTarget.querySelectorAll("button")) button.onclick = null;
  lessonQRFocusCopy.onclick = null;
  lessonProjectorClassSelect.onchange = null;
  lessonProjectorClassSelect.onfocus = null;
  lessonProjectorClassSelect.onpointerdown = null;
  lessonProjectorPauseSwitch.onchange = null;
  exitLessonFullscreen();
  if (!presentedLesson) return;
  const { id } = presentedLesson;
  presentedLesson = null;
  lessonPresentationBody.replaceChildren();
  lessonPresentationActionDock.replaceChildren();
  const returning = history.state?.lessonReturn;
  if (returning?.lessonId === id && returning.presenting) setLessonReturn({ ...returning, presenting: false });
  if (lessonDialog.open && lessonEditor.hidden) {
    renderLessonList(id);
    const button = lessonList.querySelector(".lesson-bundle[open] .lesson-presentation-open");
    button?.focus({ preventScroll: true });
  }
});
document.querySelector("#lesson-bundles-open").addEventListener("click", () => openLessonBundles());
recentLessonOpen.addEventListener("click", () => {
  const running = unfinishedLessonClasses();
  if (running.length > 1) openLessonResumePicker();
  else if (running.length) resumeLessonClass(running[0].lesson, running[0].entry);
  else renderRecentLesson();
});
document.querySelector("#lesson-resume-close").addEventListener("click", () => closeCatalogDialog(lessonResumeDialog));
lessonLibrarySearch.addEventListener("input", () => renderLessonList());
lessonLibraryArchive.addEventListener("click", () => {
  showingArchivedLessons = !showingArchivedLessons;
  lessonListStatus.textContent = "";
  rememberLessonLibrarySelection(renderLessonList());
});
lessonDialog.addEventListener("close", () => {
  if (!lessonDialog.open && history.state?.lessonReturn) setLessonReturn(null);
});
document.querySelector("#lesson-bundles-close").addEventListener("click", () => requestLessonExit(true));
lessonCreate.addEventListener("click", () => openLessonEditor());
document.querySelector("#lesson-templates-open").addEventListener("click", openLessonTemplates);
document.querySelector("#lesson-templates-close").addEventListener("click", () => closeCatalogDialog(lessonTemplatesDialog));
lessonPlanFields.addEventListener("input", updateLessonPlanTime);
lessonName.addEventListener("input", persistLessonDraft);
lessonPlanFields.addEventListener("input", persistLessonDraft);
document.querySelector("#lesson-cancel").addEventListener("click", () => requestLessonExit(false));
lessonExitDialog?.addEventListener("submit", event => {
  event.preventDefault();
  const action = event.submitter?.value;
  const closeLesson = closeLessonAfterConfirmation;
  closeCatalogDialog(lessonExitDialog, () => {
    if (action === "discard") {
      try { discardLessonDraft(activeLessonDraft); }
      catch {
        lessonEditorStatus.textContent = "초안을 삭제하지 못했습니다.";
        return;
      }
      activeLessonDraft = null;
      finishLessonExit(closeLesson);
    }
    if (action === "save" && lessonEditor.reportValidity()) saveLessonEditor(closeLesson);
  });
});
lessonImport.addEventListener("click", () => lessonFile.click());
lessonBackupImport.addEventListener("click", () => lessonBackupFile.click());
lessonLibraryBackup.addEventListener("click", exportLessonLibraryBackup);
document.querySelector("#lesson-backup-close").addEventListener("click", () => closeCatalogDialog(lessonBackupDialog));
lessonBackupDialog.addEventListener("close", () => {
  if (!lessonBackupDialog.open) pendingLessonBackup = null;
});
lessonBackupFile.addEventListener("change", async () => {
  const [file] = lessonBackupFile.files;
  lessonBackupFile.value = "";
  if (!file || lessonBackupImport.disabled) return;
  lessonBackupImport.disabled = true;
  lessonListStatus.textContent = "";
  try {
    if (file.size > 12 * 1024 * 1024) throw new Error("파일이 너무 커요. 엽떡스쿨에서 저장한 백업 파일을 선택하세요.");
    const backup = parseLessonBackup(await file.text());
    if (!lessonDialog.open || !lessonEditor.hidden) return;
    pendingLessonBackup = backup;
    const [bundle] = backup.bundles;
    const sessions = backup.bundles.reduce((count, item) => count + item.sessions.length, 0);
    const archived = backup.bundles.filter(item => item.archived).length;
    document.querySelector("#lesson-backup-name").textContent = backup.library
      ? `수업 묶음 ${backup.bundles.length}개 · 보관함 ${archived}개 · 완료한 차시 ${sessions}개` : bundle.lesson.name;
    const labels = backup.library
      ? backup.bundles.map(item => `${item.lesson.name} · ${item.archived ? "보관함" : "사용 중"} · 완료한 차시 ${item.sessions.length}개`)
      : bundle.classes.map(entry => `${entry.name} · ${lessonClassStage(bundle.lesson, entry.progress)}`);
    document.querySelector("#lesson-backup-classes").replaceChildren(...labels.map(label => {
      const row = document.createElement("li");
      row.textContent = label;
      return row;
    }));
    const unavailable = backup.bundles.reduce((count, item) => count + item.lesson.unavailable, 0);
    const note = backup.library
      ? (unavailable ? `현재 목록에 없는 단계 ${unavailable}개는 복원에서 제외합니다.` : "")
      : unavailableLessonItems(bundle.lesson);
    lessonBackupRestore.textContent = backup.library ? "전체 복원하기" : "이 기록 복원하기";
    prepareLessonRestoreChoices(backup);
    lessonBackupStatus.textContent = [backup.choices.size ? "기존 묶음을 갱신하면 이 PC의 반별 진도를 유지합니다." : "같은 반은 최신 기록을 사용합니다.", note].filter(Boolean).join(" ");
    showCatalogDialog(lessonBackupDialog);
  } catch (error) {
    lessonListStatus.textContent = error.message;
  } finally {
    lessonBackupImport.disabled = false;
  }
});
lessonBackupRestore.addEventListener("click", () => {
  if (!pendingLessonBackup) return;
  try {
    const id = restoreLessonBackup(pendingLessonBackup);
    const count = pendingLessonBackup.library ? pendingLessonBackup.bundles.length : 0;
    lessonBackupRestore.disabled = true;
    closeCatalogDialog(lessonBackupDialog, () => {
      if (lessonDialog.open && lessonEditor.hidden) {
        showLessonList(id, count ? `수업 묶음 ${count}개와 반별 기록을 복원했습니다.` : "수업 묶음과 반별 진행 기록을 복원했습니다.");
      }
    });
  } catch (error) {
    lessonBackupStatus.textContent = error.message;
  }
});
lessonFile.addEventListener("change", async () => {
  const [file] = lessonFile.files;
  lessonFile.value = "";
  if (!file || lessonImport.disabled) return;
  lessonImport.disabled = true;
  try {
    if (file.size > 64 * 1024) throw new Error("파일이 너무 커요. 수업 묶음 JSON 파일을 선택하세요.");
    const lesson = parseLessonFile(await file.text());
    const { id, reused } = storeImportedLesson(lesson);
    const message = reused ? reusedLessonMessage(lesson.version) : "수업 묶음을 가져왔습니다.";
    if (lessonDialog.open && lessonEditor.hidden) showLessonList(id, `${message} ${unavailableLessonItems(lesson)}`.trimEnd());
  } catch (error) {
    lessonListStatus.textContent = error.message || "수업 묶음 파일을 읽지 못했어요.";
  } finally {
    lessonImport.disabled = false;
  }
});
// While a Korean letter is still being composed, search after a short pause so the last letter counts too.
function searchWhileTyping(input, apply) {
  let timer;
  let applied = null;
  const run = () => {
    clearTimeout(timer);
    if (applied === input.value) return;
    applied = input.value;
    apply();
  };
  input.addEventListener("input", event => {
    clearTimeout(timer);
    applied = null;
    if (!event.isComposing) return run();
    if (/[ㄱ-ㅎㅏ-ㅣ]$/u.test(input.value)) return;
    // A half-typed word often finds nothing, so wait longer before showing the empty screen.
    timer = setTimeout(run, searchApps(input.value).length ? 150 : 700);
  });
  input.addEventListener("compositionend", run);
}

function applyLessonSearch() {
  renderLessonChoices();
  lessonChoices.scrollTop = 0;
}
searchWhileTyping(lessonSearch, applyLessonSearch);
lessonSearch.addEventListener("keydown", event => {
  if (event.key !== "Enter" || event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  (lessonChoices.querySelector("button, input") || lessonSearch).focus();
});
lessonSelectMultiple.addEventListener("click", () => {
  const selecting = lessonSelectMultiple.getAttribute("aria-pressed") === "true";
  lessonSelectMultiple.setAttribute("aria-pressed", String(!selecting));
  renderLessonChoices();
});
lessonChoices.addEventListener("change", event => {
  const checkbox = event.target.closest('input[type="checkbox"][data-step-key]');
  if (!checkbox) return;
  if (checkbox.checked) pendingLessonSteps.add(checkbox.dataset.stepKey);
  else pendingLessonSteps.delete(checkbox.dataset.stepKey);
  renderLessonSelection();
  persistLessonDraft();
});
lessonSelectionPreviewList.addEventListener("click", event => {
  const button = event.target.closest("button[data-step-key]");
  if (!button || !pendingLessonSteps.delete(button.dataset.stepKey)) return;
  const index = [...lessonSelectionPreviewList.children].indexOf(button.parentElement);
  renderLessonChoices();
  persistLessonDraft();
  const remaining = lessonSelectionPreviewList.children;
  const next = remaining[Math.min(index, remaining.length - 1)]?.querySelector("button");
  (next ?? lessonSelectMultiple).focus();
});
lessonAddSelection.addEventListener("click", () => {
  const count = addSelectedLessonSteps();
  lessonEditorStatus.textContent = `선택한 활동 ${count}개를 담았습니다.`;
  lessonSearch.focus({ preventScroll: true });
});
lessonClearSelection.addEventListener("click", () => {
  pendingLessonSteps.clear();
  renderLessonChoices();
  persistLessonDraft();
  lessonSelectMultiple.focus({ preventScroll: true });
});
lessonChoices.addEventListener("click", event => {
  const button = event.target.closest("button[data-step-key]");
  if (!button) return;
  const step = resolveLessonStep(button.dataset.stepKey);
  if (!step || draftLessonSteps.includes(step.key)) return;
  const index = [...lessonChoices.children].indexOf(button.closest("li"));
  pendingLessonSteps.delete(step.key);
  draftLessonSteps.push(step.key);
  renderLessonOrder();
  lessonEditorStatus.textContent = `${lessonStepTitle(step)} 추가됨`;
  persistLessonDraft();
  const nextChoice = lessonChoices.children[index] || lessonChoices.lastElementChild;
  (nextChoice?.querySelector("button") || lessonSearch).focus({ preventScroll: true });
});
lessonOrderJump.addEventListener("click", () => {
  lessonOrderHeading.focus({ preventScroll: true });
  lessonOrderHeading.scrollIntoView({ block: "start", behavior: "instant" });
});
lessonOrder.addEventListener("click", event => {
  const button = event.target.closest("button[data-lesson-action]");
  if (!button || button.disabled) return;
  const action = button.dataset.lessonAction;
  const index = draftLessonSteps.indexOf(button.closest("li").dataset.stepKey);
  let destination = index;
  if (action === "remove") {
    draftLessonSteps.splice(index, 1);
    destination = Math.min(index, draftLessonSteps.length - 1);
  } else {
    destination += action === "up" ? -1 : 1;
    [draftLessonSteps[index], draftLessonSteps[destination]] = [draftLessonSteps[destination], draftLessonSteps[index]];
  }
  lessonEditorStatus.textContent = "";
  renderLessonOrder();
  persistLessonDraft();
  const row = lessonOrder.children[destination];
  const target = row?.querySelector(`[data-lesson-action="${action}"]:enabled`) || row?.querySelector("button:enabled") || lessonSearch;
  target.focus({ preventScroll: true });
});
function reviewLessonEdit(base, local, current, closeDialog) {
  const selected = new Map([...lessonEditReview.querySelectorAll("input:checked")]
    .map(input => [input.closest("fieldset").dataset.signature, input.value]));
  const groups = [];
  function choice(key, label, options, values) {
    const signature = JSON.stringify([key, values]);
    groups.push({ key, label, options, signature });
    return selected.get(signature);
  }
  function mergedField(key, label, before, mine, stored) {
    const equal = (a, b) => key === "steps" ? sameLessonSteps(a, b) : a === b;
    if (equal(mine, stored) || (editingBaseKnown && equal(stored, before))) return mine;
    if (editingBaseKnown && equal(mine, before)) return stored;
    const describe = value => key === "steps"
      ? value.map(id => lessonStepTitle(resolveLessonStep(id))).join(" → ") : String(value ?? "미입력");
    const action = choice(key, label, [
      ["mine", "내 편집 내용 · " + describe(mine)], ["stored", "현재 저장본 · " + describe(stored)]
    ], [mine, stored]);
    return action === "stored" ? stored : mine;
  }
  const name = mergedField("name", "묶음 이름", base.name, local.name, current.name);
  const steps = mergedField("steps", "실행 순서", base.steps, local.steps, current.steps);
  const plan = {};
  for (const input of lessonPlanInputs) {
    const key = input.dataset.lessonPlan;
    const label = input.closest("label").firstChild.textContent.trim();
    plan[key] = mergedField(key, label, base.plan?.[key], local.plan?.[key], current.plan?.[key]);
  }
  const document = { name, steps, plan: normalizeLessonPlan(plan) };
  let action;
  if (groups.every(group => selected.has(group.signature))) {
    const displaced = displacedLessonClasses(current, document);
    if (displaced.length) {
      const affected = displaced.map(entry => [entry.name, entry.progress.stepKey]);
      const details = affected.map(([className, key]) => className + " · " + lessonStepTitle(resolveLessonStep(key)));
      action = choice("progress", "현재 활동이 빠지는 반", [
        ["copy", "편집본을 사본으로 저장"], ["update", "기존 진도를 보관하고 갱신"]
      ], [affected, current.steps, steps]);
      groups.at(-1).note = details.join("\n") + "\n갱신하면 기존 묶음과 진도는 보관함에 남고 해당 반은 시작 전으로 표시됩니다.";
    }
  }
  if (groups.some(group => !selected.has(group.signature))) {
    renderLessonEditReview(groups, selected);
    lessonEditReview.dataset.closeAfterSave = String(closeDialog);
    lessonEditorStatus.textContent = "저장할 내용을 선택한 뒤 묶음 저장을 눌러 주세요.";
    return null;
  }
  return { document, action };
}

function renderLessonEditReview(groups, selected) {
  lessonEditReview.replaceChildren();
  const title = document.createElement("h3");
  title.textContent = "저장 전 확인";
  lessonEditReview.append(title);
  for (const { key, label, options, signature, note } of groups) {
    const group = document.createElement("fieldset");
    group.dataset.signature = signature;
    const legend = document.createElement("legend");
    legend.textContent = label;
    group.append(legend);
    if (note) {
      const description = document.createElement("p");
      description.textContent = note;
      group.append(description);
    }
    for (const [value, text] of options) {
      const option = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "edit-review-" + key;
      radio.value = value;
      radio.checked = selected.get(signature) === value;
      option.append(radio, " " + text);
      group.append(option);
    }
    lessonEditReview.append(group);
  }
  lessonEditReview.hidden = false;
  const firstUnresolved = [...lessonEditReview.querySelectorAll("fieldset")].find(group => !group.querySelector(":checked"));
  firstUnresolved?.querySelector("input")?.focus();
}

function saveLessonEditor(closeDialog = !lessonEditReview.hidden && lessonEditReview.dataset.closeAfterSave === "true") {
  const base = editingLesson;
  const save = () => {
    if (!lessonEditor.hidden && editingLesson === base) commitLessonEditor(closeDialog);
  };
  if (base && navigator.locks) {
    navigator.locks.request(lessonPrefix + base.id, save).catch(() => {
      lessonEditorStatus.textContent = "저장을 마치지 못했어요. 다시 시도해 주세요.";
    });
  } else save();
}

function commitLessonEditor(closeDialog) {
  const name = lessonName.value.trim();
  if (!name) {
    lessonEditorStatus.textContent = "묶음 이름을 입력하세요.";
    lessonName.focus();
    return;
  }
  if (pendingLessonSteps.size) addSelectedLessonSteps();
  if (!draftLessonSteps.length) {
    lessonEditorStatus.textContent = "실행할 앱이나 활동을 하나 이상 추가하세요.";
    lessonSearch.focus();
    return;
  }
  let id;
  let message = "수업 묶음을 저장했습니다.";
  try {
    const local = { name, steps: draftLessonSteps, plan: draftLessonPlan() };
    const current = editingLesson && readLessonBundle(lessonPrefix + editingLesson.id);
    const edit = current ? reviewLessonEdit(editingLesson, local, current, closeDialog) : { document: local };
    if (!edit) return;
    const document = edit.document;
    if (edit.action === "copy") {
      const suffix = " (편집 사본)";
      id = storeLessonBundle(document.name.slice(0, lessonName.maxLength - suffix.length) + suffix, document.steps, null, document.plan);
      message = "기존 수업의 진도를 유지하고 편집 사본을 저장했습니다.";
    } else if (current && !sameLessonSteps(current.steps, document.steps)) {
      const writes = new Map();
      if (edit.action === "update") {
        stagePreviousLesson(current, writes);
        message = "기존 묶음과 진도를 보관함에 저장하고 편집 내용을 반영했습니다.";
      }
      stageLessonRestore({ lesson: document, classes: [], sessions: [] }, current, current.id, writes, true);
      writeLessonStorageGroup(writes);
      prepareLessonQRCodes(lessonQRCodeSources(document));
      id = current.id;
    } else {
      id = storeLessonBundle(document.name, document.steps, current, document.plan);
    }
  } catch {
    lessonEditorStatus.textContent = "브라우저 저장 공간을 사용할 수 없어 묶음을 저장하지 못했어요.";
    return;
  }
  try { discardLessonDraft(activeLessonDraft); }
  catch { message += " 임시저장한 초안은 초안 목록에서 지울 수 있습니다."; }
  showLessonList(id, message);
  if (closeDialog) closeCatalogDialog(lessonDialog);
}

lessonEditor.addEventListener("submit", event => {
  event.preventDefault();
  saveLessonEditor();
});
lessonEditor.addEventListener("invalid", event => {
  if (lessonPlanFields.contains(event.target)) lessonPlanFields.open = true;
}, true);

function installGuideLabel(app) {
  return app.installLabel ?? "Windows 설치 안내";
}

function configureLink(link, app, label = app.install ? installGuideLabel(app) : app.openLabel ?? "앱 열기", target = "_blank") {
  const guide = app.install ? installGuideLabel(app) : "";
  const destination = guide && label !== guide ? guide : "외부 사이트";
  const tab = target === "_self" ? "현재 탭" : "새 탭";
  link.href = app.install ? app.installUrl ?? app.url : app.url;
  link.target = target;
  link.rel = "noopener noreferrer";
  link.textContent = label;
  link.setAttribute("aria-label", `${app.title} ${label}, ${destination} ${tab}`);
  link.title = guide ? guide + "가 열립니다" : "외부 사이트에서 열립니다";
}

function planningSummary(app) {
  const { grade, duration } = planningByApp[app.id] ?? {};
  const values = grade?.values ?? [];
  const numbered = values.length && values.every(value => /^\d$/.test(value));
  const gradeText = !values.length ? "" : numbered
    ? `${[...new Set([values[0], values.at(-1)])].join("~")}학년`
    : `${values.map(value => gradeBands[value].short).join("·")}학년`;
  const facts = [[gradeText, grade], [duration?.short, duration]].filter(([text]) => text);
  // When both are recommended, the last one says it for both.
  return facts.map(([text, field], index) =>
    text + (field.recommended && !facts[index + 1]?.[1].recommended ? " 권장" : ""));
}
function renderRecommendedApps(list, shown) {
  list.replaceChildren(...shown.map(app => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const title = document.createElement("strong");
    const info = document.createElement("span");
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    title.textContent = app.title.split(" · ")[0];
    info.textContent = planningSummary(app).join(" · ");
    if (appIcons.has(app.id)) {
      const icon = document.createElement("img");
      icon.addEventListener("error", () => icon.remove());
      icon.alt = "";
      icon.width = 186;
      icon.height = 132;
      icon.src = `./assets/icons/${app.id}.webp?v=2`;
      button.append(icon);
    }
    button.append(title, " ", info);
    button.addEventListener("click", () => openCatalogAppDetail(app, undefined, button));
    item.append(button);
    return item;
  }));
}
function classroomActivityTime(activity) {
  return activity.timeLabel ?? `${activity.maxMinutes}분`;
}

function classroomActivityGrade(app, activity) {
  const grades = activity?.grades;
  return grades?.length && grades.every(value => /^\d$/.test(value))
    ? `초등 ${grades.join("·")}학년` : planningByApp[app.id]?.grade?.label;
}

function accessLabels(app) {
  const labels = app.access.split(" · ").filter(label => label !== "웹앱");
  const studentCondition = studentShortcut(app)?.note;
  if (studentCondition) labels.push(studentCondition);
  for (const condition of usageConditions) {
    if (Object.hasOwn(condition.apps, app.id)) labels.push(condition.apps[app.id]);
  }
  return [...new Set(labels)];
}

function versionedPreview(source, revision) {
  return source && revision ? `${source}?v=${revision}` : source;
}

function setThumbnail(image, app, desktopSource = null) {
  const src = versionedPreview(thumbnails[app.id], previewRevisions[app.id]);
  image.hidden = !src;
  image.onerror = () => {
    if (desktopSource?.hasAttribute("srcset") && matchMedia(desktopSource.media).matches) {
      desktopSource.removeAttribute("srcset");
      return;
    }
    image.hidden = true;
  };
  if (desktopSource && src) {
    desktopSource.srcset = versionedPreview(`./assets/previews-desktop/${app.id}.webp`, previewRevisions[app.id]);
  }
  if (src) image.src = src;
  else image.removeAttribute("src");
}

function openCatalogAppDetail(app, activity, trigger) {
  detailOpener = trigger;
  trigger.focus({ preventScroll: true });
  displayDetail(app, activity, true);
}

function makeActivitySearchResult(app, activity) {
  const row = document.createElement("li");
  const name = document.createElement("strong");
  name.textContent = activity.name;
  const meta = document.createElement("small");
  const grade = classroomActivityGrade(app, activity);
  meta.textContent = [grade, classroomActivityTime(activity), !activity.url && "앱에서 활동 선택"].filter(Boolean).join(" · ");
  row.append(name, meta);
  if (activity.url && activity.id) {
    const stepKey = `${app.id}:${activity.id}`;
    row.dataset.stepKey = stepKey;
    const actions = document.createElement("div");
    actions.className = "detail-actions";
    const launch = document.createElement("a");
    launch.className = "primary";
    configureLink(launch, { title: activity.name, url: activity.url }, "이 활동 열기");
    const add = document.createElement("button");
    add.type = "button";
    add.className = "secondary";
    add.textContent = "묶음에 담기";
    add.setAttribute("aria-label", `${activity.name} 묶음에 담기`);
    add.setAttribute("aria-haspopup", "dialog");
    add.addEventListener("click", () => {
      if (!detail.open) openCatalogAppDetail(app, activity, add);
      openDetailLessonPicker(stepKey);
    });
    actions.append(launch, add);
    if (activity.studentQR) {
      const share = document.createElement("button");
      share.type = "button";
      share.className = "secondary";
      share.textContent = "이 활동 공유";
      share.setAttribute("aria-label", activity.name + " 이 활동 공유");
      share.setAttribute("aria-haspopup", "dialog");
      share.addEventListener("click", () => openShare(app, share, activity));
      actions.append(share);
    }
    row.append(actions);
  }
  return row;
}

function renderActivityResults(container, app, activities) {
  container.replaceChildren();
  container.hidden = !activities.length;
  if (!activities.length) return;
  const list = document.createElement("ul");
  list.className = "card-activity-results";
  list.setAttribute("aria-label", "조건에 맞는 활동");
  list.append(...activities.map(activity => makeActivitySearchResult(app, activity)));
  if (activities.length === 1) {
    container.append(list);
    return;
  }
  const group = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = `조건에 맞는 활동 ${activities.length}개 보기`;
  group.append(summary, list);
  container.append(group);
}

function matchingActivityTiming(activities) {
  const seconds = activities.map(activity => Math.round(activity.maxMinutes * 60));
  const min = Math.min(...seconds);
  const max = Math.max(...seconds);
  const format = value => value % 60 === 0 ? `${value / 60}분` : `${value}초`;
  if (activities.some(({ timeLabel }) => /[~–]|이하|이내|초과|미만/.test(timeLabel ?? ""))) return `최대 ${format(max)}`;
  const estimate = activities.some(({ timeLabel }) => timeLabel?.includes("약")) ? "약 " : "";
  if (min === max) return estimate + format(max);
  if (min % 60 === 0 && max % 60 === 0) return `${estimate}${min / 60}~${max / 60}분`;
  if (max < 60) return `${estimate}${min}~${max}초`;
  return `${estimate}${format(min)}~${format(max)}`;
}

function makeCard(app, activities, filters, { unlistedFields = [], showPlatform = false } = {}) {
  const card = template.content.firstElementChild.cloneNode(true);
  const heading = card.querySelector("h3");
  heading.textContent = app.title;
  heading.title = app.title;
  heading.classList.toggle("long-title", app.title.length >= 14);
  heading.classList.toggle("longest-title", app.title.length >= 18);
  const icon = card.querySelector(".card-icon");
  if (appIcons.has(app.id)) {
    icon.addEventListener("error", () => icon.remove());
    icon.src = `./assets/icons/${app.id}.webp?v=2`;
  } else icon.remove();
  card.querySelector(".desc").textContent = app.desc;
  const facts = card.querySelector(".card-facts");
  facts.replaceChildren(...[
    ...(newAppIds.has(app.id) ? [["새 앱", "card-new"]] : []),
    ...(teacherAppIds.has(app.id) ? [["선생님용", "card-audience"]] : []),
    ...planningSummary(app).map(text => [text, ""]),
    ...(app.install ? [["PC용", "card-screen"]] : app.landscapeOnly ? [["가로 화면", "card-screen"]] : []),
    ...(cardNotices[app.id] ? [[cardNotices[app.id], "card-screen"]] : [])
  ].map(([text, className]) => {
    const item = document.createElement("li");
    item.className = className;
    item.textContent = text;
    return item;
  }));
  facts.hidden = !facts.childElementCount;
  const accessNotice = card.querySelector(".card-access-notice");
  const matchedPlatform = showPlatform ? app.installPlatforms : "";
  accessNotice.textContent = app.inviteOnly ? app.access : matchedPlatform ?? "";
  accessNotice.hidden = !accessNotice.textContent;
  accessNotice.classList.toggle("card-platform-notice", Boolean(!app.inviteOnly && matchedPlatform));
  const gap = card.querySelector(".card-planning-gap");
  if (gap && unlistedFields.length) {
    gap.textContent = `${unlistedFields.join("·")} 정보 미등록`;
    gap.hidden = false;
  }
  renderActivityResults(card.querySelector(".activity-matches"), app, activities);
  const selected = activities.length === 1 ? activities[0] : null;
  const listMeta = card.querySelector(".card-list-meta");
  const listDetails = activities.length > 1
    ? [gradeOptions.get(filters.grade), `조건에 맞는 활동 ${activities.length}개`, matchingActivityTiming(activities)]
    : [classroomActivityGrade(app, selected), selected ? classroomActivityTime(selected) : planningByApp[app.id]?.duration?.label];
  if ((filters.launch === "install" || showPlatform) && app.installPlatforms) listDetails.unshift(app.installPlatforms);
  if (teacherAppIds.has(app.id)) listDetails.unshift(audienceOptions.get("teacher"));
  if (newAppIds.has(app.id)) listDetails.unshift("새 앱");
  if (cardNotices[app.id]) listDetails.push(cardNotices[app.id]);
  listMeta.textContent = listDetails.filter(Boolean).join(" · ");
  listMeta.hidden = !listMeta.textContent;
  const actions = card.querySelector(".card-actions");
  actions.classList.toggle("card-actions-install", Boolean(app.install));
  configureLink(actions.querySelector(".primary"), app, app.install ? undefined : "앱 열기");

  const favorite = card.querySelector(".card-favorite");
  favorite.id = "card-favorite-" + app.id;
  setStar(favorite, app);
  favorite.addEventListener("click", () => updateFavorite(app));

  const preview = card.querySelector(".card-preview");
  preview.setAttribute("aria-label", app.title + " 앱 화면 미리보기");
  setThumbnail(preview.querySelector("img"), app, preview.querySelector("source"));
  preview.addEventListener("click", () => showPreview(app, preview));

  const opener = card.querySelector(".card-detail");
  opener.setAttribute("aria-label", app.title + " 활용 보기");
  opener.addEventListener("click", () => openCatalogAppDetail(app, selected, opener));
  const share = card.querySelector(".card-share");
  share.setAttribute("aria-label", app.title + " 공유");
  share.addEventListener("click", () => openShare(app, share, selected));
  return card;
}

function previewCenter() {
  const box = previewStage.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

function previewImagePoint(point) {
  const box = previewImage.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1, (point.x - box.left) / box.width)),
    y: Math.max(0, Math.min(1, (point.y - box.top) / box.height))
  };
}

function updatePreviewGestureHint() {
  const zoomed = previewScale > 1;
  previewStage.tabIndex = zoomed ? 0 : -1;
  const hint = zoomed ? "한 손가락으로 이미지 이동" : previewResults.length > 1
    ? "좌우로 밀어 앱 이동 · 두 손가락 확대"
    : "두 손가락으로 확대·축소";
  if (previewHelp.textContent !== hint) previewHelp.textContent = hint;
}

function setPreviewScale(value, point, imagePoint) {
  previewScale = Math.max(1, Math.min(3, value));
  const zoomed = previewScale > 1;
  if (zoomed && !point) {
    point = previewCenter();
    imagePoint = previewImagePoint(point);
  }

  const box = previewStage.getBoundingClientRect();
  const width = box.width - 2 * previewStage.clientLeft;
  const height = box.height - 2 * previewStage.clientTop;
  const fitWidth = Math.min(width, height * previewImage.naturalWidth / previewImage.naturalHeight);
  previewImage.style.width = `${Math.floor(fitWidth * previewScale)}px`;
  updatePreviewGestureHint();

  if (!zoomed) {
    previewStage.scrollTo(0, 0);
    return;
  }
  // Keep the same image point under the fingers as the image changes size.
  const scaled = previewImage.getBoundingClientRect();
  previewStage.scrollBy(scaled.left + imagePoint.x * scaled.width - point.x,
    scaled.top + imagePoint.y * scaled.height - point.y);
}

function previewTouchPair() {
  const [first, second] = previewPointers.values();
  return {
    x: (first.x + second.x) / 2,
    y: (first.y + second.y) / 2,
    distance: Math.hypot(first.x - second.x, first.y - second.y)
  };
}

previewStage.addEventListener("pointerdown", event => {
  if (event.pointerType !== "touch" || previewCanvas.hidden || previewPointers.size >= 2) return;
  previewStage.setPointerCapture(event.pointerId);
  const point = { x: event.clientX, y: event.clientY };
  previewPointers.set(event.pointerId, point);
  previewSwipe = previewPointers.size === 1 && previewScale === 1 ? point : null;
  if (previewPointers.size === 2) {
    const pair = previewTouchPair();
    previewPinch = { scale: previewScale, distance: Math.max(1, pair.distance), imagePoint: previewImagePoint(pair) };
  }
});

previewStage.addEventListener("pointermove", event => {
  const previous = previewPointers.get(event.pointerId);
  if (!previous) return;
  const position = { x: event.clientX, y: event.clientY };
  previewPointers.set(event.pointerId, position);
  if (previewPinch) {
    const pair = previewTouchPair();
    setPreviewScale(previewPinch.scale * pair.distance / previewPinch.distance, pair, previewPinch.imagePoint);
  } else if (previewScale > 1) {
    previewStage.scrollBy(previous.x - position.x, previous.y - position.y);
  }
});

for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  previewStage.addEventListener(type, event => {
    if (!previewPointers.delete(event.pointerId)) return;
    const start = previewSwipe;
    previewPinch = null;
    previewSwipe = null;
    if (type !== "pointerup" || !start || previewScale !== 1) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const threshold = Math.max(48, Math.min(80, previewStage.clientWidth * .16));
    if (Math.abs(dx) >= threshold && Math.abs(dx) > Math.abs(dy) * 1.35) movePreview(dx < 0 ? 1 : -1);
  });
}

new ResizeObserver(() => {
  if (previewDialog.open && !previewCanvas.hidden) setPreviewScale(previewScale);
}).observe(previewStage, { box: "border-box" });

function showPreview(app, trigger = null) {
  previewOpener = trigger;
  trigger?.focus({ preventScroll: true });
  const index = catalogResults.indexOf(app);
  previewResults = index < 0 ? [app] : catalogResults;
  previewIndex = Math.max(0, index);
  showCatalogDialog(previewDialog, { appId: app.id });
  displayPreview();
}

function showPreviewDemo(app) {
  if (!app.previewDemoUrl) return;
  document.querySelector("#preview-demo-title").textContent = `${app.title} 판서 체험`;
  configureLink(document.querySelector("#preview-demo-source"), { title: app.title, url: app.previewDemoUrl }, "공식 체험 열기");
  showCatalogDialog(previewDemoDialog, { appId: app.id });
}

function setupPreviewDrawing() {
  const canvas = document.querySelector("#preview-demo-canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  const color = document.querySelector("#preview-demo-color");
  const buttons = [...previewDemoDialog.querySelectorAll("[data-draw-tool]")];
  const widths = { pen: 4, marker: 18, eraser: 32 };
  const strokes = [];
  let tool = "pen";
  let active = null;
  let frame = 0;

  function redraw() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.lineCap = "round";
      context.lineJoin = "round";
      for (const mark of strokes) {
        context.globalCompositeOperation = mark.tool === "eraser" ? "destination-out" : "source-over";
        context.globalAlpha = mark.tool === "marker" ? .3 : 1;
        context.lineWidth = widths[mark.tool];
        context.strokeStyle = mark.color;
        context.stroke(mark.path);
      }
    });
  }

  function point(event) {
    const bounds = canvas.getBoundingClientRect();
    return [(event.clientX - bounds.left) * canvas.width / bounds.width,
      (event.clientY - bounds.top) * canvas.height / bounds.height];
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      tool = button.dataset.drawTool;
      for (const choice of buttons) choice.setAttribute("aria-pressed", String(choice === button));
    });
  }
  canvas.addEventListener("pointerdown", event => {
    if (active || event.button !== 0) return;
    const [x, y] = point(event);
    const path = new Path2D();
    path.moveTo(x, y);
    path.lineTo(x + .01, y);
    strokes.push({ tool, color: color.value, path });
    active = { pointerId: event.pointerId, path };
    canvas.setPointerCapture(event.pointerId);
    redraw();
  });
  canvas.addEventListener("pointermove", event => {
    if (active?.pointerId !== event.pointerId) return;
    active.path.lineTo(...point(event));
    redraw();
  });
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
    canvas.addEventListener(name, event => {
      if (active?.pointerId === event.pointerId) active = null;
    });
  }
  previewDemoDialog.addEventListener("close", () => { active = null; });
  document.querySelector("#preview-demo-clear").addEventListener("click", () => {
    active = null;
    strokes.length = 0;
    redraw();
  });
}

setupPreviewDrawing();
document.querySelector("#preview-demo-close").addEventListener("click", () => closeCatalogDialog(previewDemoDialog));

function movePreview(offset) {
  const nextIndex = previewIndex + offset;
  if (nextIndex < 0 || nextIndex >= previewResults.length) return;
  previewIndex = nextIndex;
  displayPreview();
}

function previewSource(app) {
  return versionedPreview(`./assets/previews-hd/${app.id}.webp`, previewRevisions[app.id]);
}

function preloadPreviewNeighbors(sources) {
  for (const [source, image] of previewPreloads) {
    if (sources.includes(source)) continue;
    image.removeAttribute("src");
    previewPreloads.delete(source);
  }
  for (const source of sources) {
    if (previewPreloads.has(source)) continue;
    const image = new Image();
    image.fetchPriority = "low";
    image.src = source;
    previewPreloads.set(source, image);
    image.decode().catch(() => {});
  }
}

function displayPreview() {
  const app = previewResults[previewIndex];
  const active = document.activeElement;
  previewNavigation.hidden = previewResults.length < 2;
  previewPosition.textContent = `${previewIndex + 1} / ${previewResults.length}`;
  previewPrevious.disabled = previewIndex === 0;
  previewNext.disabled = previewIndex === previewResults.length - 1;
  if (active === previewPrevious && previewPrevious.disabled) previewNext.focus({ preventScroll: true });
  if (active === previewNext && previewNext.disabled) previewPrevious.focus({ preventScroll: true });

  previewTitle.textContent = app.title + " 미리보기";
  previewIntro.textContent = app.desc;
  previewPlatform.textContent = app.install ? app.access : "";
  previewCaption.textContent = app.previewCaption ?? "";
  previewPlatform.hidden = !previewPlatform.textContent;
  previewCaption.hidden = !previewCaption.textContent;
  previewDemo.hidden = !app.previewDemoUrl;
  previewDemo.onclick = app.previewDemoUrl ? () => {
    previewDemo.focus({ preventScroll: true });
    showPreviewDemo(app);
  } : null;
  previewExample.hidden = previewCaption.hidden && previewDemo.hidden;
  previewMeta.hidden = previewPlatform.hidden && previewExample.hidden;
  previewBody.scrollTop = 0;
  configureLink(previewLink, app);
  previewShare.onclick = () => {
    previewShare.focus({ preventScroll: true });
    openShare(app, previewShare);
  };
  previewStatus.textContent = "고해상도 미리보기를 불러오는 중…";
  previewStatus.hidden = false;
  previewCanvas.hidden = true;
  previewStage.scrollTo(0, 0);
  previewPointers.clear();
  previewPinch = null;
  previewSwipe = null;
  previewScale = 1;
  updatePreviewGestureHint();

  const source = previewSource(app);
  const neighbors = [previewResults[previewIndex - 1], previewResults[previewIndex + 1]]
    .filter(Boolean).map(previewSource);
  const image = previewPreloads.get(source) ?? new Image();
  previewPreloads.delete(source);
  image.id = "preview-image";
  image.alt = app.title + " " + (app.previewCaption ?? "앱 화면");
  image.draggable = false;
  image.fetchPriority = "high";
  let fallback = versionedPreview(thumbnails[app.id], previewRevisions[app.id]);
  image.onload = () => {
    if (!previewDialog.open || previewImage !== image) return;
    image.onload = null;
    image.onerror = null;
    previewCanvas.hidden = false;
    setPreviewScale(1);
    previewStatus.hidden = Boolean(fallback);
  };
  image.onerror = () => {
    if (!previewDialog.open || previewImage !== image) return;
    if (fallback) {
      previewStatus.textContent = "고해상도 이미지를 불러오지 못해 기본 미리보기를 표시합니다.";
      image.src = fallback;
      fallback = null;
      return;
    }
    previewStatus.textContent = "미리보기 이미지를 불러오지 못했습니다.";
  };

  const previousSource = previewImage.getAttribute("src");
  previewImage.onload = null;
  previewImage.onerror = null;
  if (neighbors.includes(previousSource)) {
    previewImage.fetchPriority = "low";
    previewPreloads.set(previousSource, previewImage);
  } else {
    previewImage.removeAttribute("src");
  }
  previewCanvas.replaceChildren(image);
  previewImage = image;
  if (!image.hasAttribute("src")) image.src = source;
  else if (image.complete) {
    if (image.naturalWidth) image.onload();
    else image.onerror();
  }
  preloadPreviewNeighbors(neighbors);
}

previewPrevious.addEventListener("click", () => movePreview(-1));
previewNext.addEventListener("click", () => movePreview(1));
previewDialog.addEventListener("keydown", event => {
  if (previewScale > 1 || previewResults.length < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  movePreview(event.key === "ArrowLeft" ? -1 : 1);
});
document.querySelector("#preview-close").addEventListener("click", () => closeCatalogDialog(previewDialog));
previewDialog.addEventListener("close", () => {
  if (previewDialog.open) return;
  previewShare.onclick = null;
  previewImage.onload = null;
  previewImage.onerror = null;
  previewImage.removeAttribute("src");
  preloadPreviewNeighbors([]);
  previewResults = [];
  previewIndex = -1;
  previewPointers.clear();
  previewPinch = null;
  previewSwipe = null;
  if (previewOpener?.isConnected) previewOpener.focus({ preventScroll: true });
  previewOpener = null;
});

function displayPlanningInfo(app) {
  for (const key of ["grade", "duration"]) {
    const label = detail.querySelector(`#detail-${key}-label`);
    const value = detail.querySelector(`#detail-${key}`);
    if (!label || !value) continue;
    const field = planningByApp[app.id]?.[key];
    label.hidden = value.hidden = !field;
    value.textContent = field?.label ?? "";
  }
}

function detailLink({ label, url, note }) {
  const link = document.createElement("a");
  link.className = "secondary";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = label;
  if (note) {
    const detailNote = document.createElement("span");
    detailNote.className = "shortcut-note";
    detailNote.textContent = " (" + note + ")";
    link.append(detailNote);
  }
  link.setAttribute("aria-label", [label, note, "외부 사이트 새 탭"].filter(Boolean).join(", "));
  return link;
}

function renderDetailLinkCheck(app) {
  const line = document.querySelector("#detail-link-check");
  const live = publishedCatalogStatus?.apps?.[app.id];
  const check = app.linkAudit;
  if (live && typeof live.appURL === "boolean") {
    const time = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" })
      .format(new Date(publishedCatalogStatus.checkedAt));
    line.textContent = [
      `최근 자동 점검 ${time}`,
      live.appURL ? "앱 주소 확인" : "앱 주소 확인 필요",
      typeof live.studentEntry === "boolean" && (live.studentEntry ? "학생 입장 링크 확인" : "학생 입장 링크 확인 필요"),
      live.studentQR === false && "학생용 QR 확인 필요",
      check?.note
    ].filter(Boolean).join(" · ");
    return;
  }
  const results = { checked: "원본 화면 확인", moved: "새 원본 주소 확인", review: "접속 확인 중" };
  line.textContent = check ? [
    "최근 수동 점검 " + check.checkedAt + " · " + (results[check.result] || "확인 전"),
    "마지막 정상 확인 " + (check.lastSuccessAt || "기록 없음"),
    check.note
  ].filter(Boolean).join(" / ") : "접속 점검 기록 없음";
}

async function loadPublishedCatalogStatus() {
  try {
    const response = await fetch("./catalog-status.json", { cache: "no-cache" });
    if (!response.ok) return;
    const data = await response.json();
    if (data?.version !== 1 || !data.apps || !Number.isFinite(Date.parse(data.checkedAt))) return;
    publishedCatalogStatus = data;
    if (detailApp) renderDetailLinkCheck(detailApp);
  } catch {
    // Keep the catalog's existing verification record available offline.
  }
}

function displayDetail(app, activity, fromCard = false) {
  detailActivityKey = activity?.id && activity.url ? `${app.id}:${activity.id}` : null;
  setStar(detailFavorite, app);
  if (detailApp === app && detail.open) return;
  const params = paramsNow();
  const entry = searchApps(params.get("q") || "").find(item => item.app === app) ?? { app };
  const activities = catalogActivities(entry, readCatalogFilters(params), params.get("unlisted") === "1");
  renderActivityResults(detailActivity, app, activities.length || !activity ? activities : [activity]);
  detailApp = app;
  addedLessonId = null;
  if (detailLessonStatus) detailLessonStatus.textContent = "";
  if (detailOpenLesson) detailOpenLesson.hidden = true;
  document.querySelector("#detail-meta").textContent = [app.creator, ...app.topics, audienceOptions.get(audienceOf(app))].join(" · ");
  document.querySelector("#detail-title").textContent = app.title;
  document.querySelector("#detail-desc").textContent = app.desc;
  displayPlanningInfo(app);
  document.querySelector("#detail-requirements").textContent = accessLabels(app).join(" · ") || app.access;
  document.querySelector("#detail-access").textContent = app.note ?? "";
  document.querySelector("#detail-access").hidden = document.querySelector("#detail-access-label").hidden = !app.note;
  document.querySelector("#detail-tip").textContent = app.tip;
  configureLink(document.querySelector("#detail-link"), app);
  const installOptions = app.installOptions ?? [];
  document.querySelector("#detail-install-options").hidden = !installOptions.length;
  document.querySelector("#detail-install-list").replaceChildren(...installOptions.flatMap(({ label, note }) => {
    const title = document.createElement("dt");
    const description = document.createElement("dd");
    title.textContent = label;
    description.textContent = note;
    return [title, description];
  }));
  setThumbnail(detailThumbnail, app);
  const steps = app.steps || [];
  document.querySelector("#detail-steps-label").hidden = steps.length === 0;
  document.querySelector("#detail-steps-block").hidden = steps.length === 0;
  document.querySelector("#detail-steps").replaceChildren(...steps.map(text => {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  }));

  renderDetailLinkCheck(app);

  const shortcuts = app.shortcuts?.filter(shortcut => !shortcut.student) || [];
  document.querySelector("#detail-shortcuts").hidden = shortcuts.length === 0;
  document.querySelector("#shortcut-links").replaceChildren(...shortcuts.map(detailLink));
  const materials = app.materials ?? [];
  document.querySelector("#detail-materials").hidden = materials.length === 0;
  document.querySelector("#material-links").replaceChildren(...materials.map(detailLink));
  detail.scrollTop = 0;
  if (fromCard) showCatalogDialog(detail, { appId: app.id, stepKey: detailActivityKey }, { app: app.id });
  else if (!detail.open) detail.showModal();
}

document.querySelector("#detail-share").addEventListener("click", event => {
  if (detailApp) openShare(detailApp, event.currentTarget, resolveLessonStep(detailActivityKey)?.activity);
});
detailPreview.addEventListener("click", () => {
  if (detailApp) showPreview(detailApp, detailPreview);
});
detailFavorite.addEventListener("click", () => {
  if (detailApp) updateFavorite(detailApp);
});

function studentShortcut(app) {
  return app.shortcuts?.find(shortcut => shortcut.student);
}

function studentURL(app) {
  if (!app.studentNote) return null;
  return studentShortcut(app)?.url || app.url;
}

function showStudentQR(step, opener = null) {
  const entry = lessonStudentEntry(step);
  if (!studentQRDialog || !entry?.qr) return;
  opener?.focus({ preventScroll: true });
  studentQRApp.textContent = entry.activity ? lessonStepTitle(step) : step.app.title;
  studentQRDialog.querySelector("#lesson-qr-title").textContent = entry.activity ? "현재 활동 QR" : "학생용 QR";
  studentQRDialog.querySelector("#lesson-qr-note").textContent = studentQRInstruction(step.app, entry.activity);
  studentQRImage.src = entry.qr;
  studentQRImage.alt = entry.activity ? `${entry.activity.name} 학생용 QR 코드` : "학생용 링크 QR 코드";
  qrSheet.querySelector("h2").textContent = studentQRApp.textContent;
  qrSheet.querySelector("img").src = entry.qr;
  qrSheet.querySelector("p").textContent = studentQRInstruction(step.app, entry.activity);
  showCatalogDialog(studentQRDialog, { appId: step.app.id, ...(entry.activity && { stepKey: step.key }) });
  studentQRDialog.scrollTop = 0;
}

studentQRDialog?.addEventListener("close", () => {
  if (!studentQRDialog.open) studentQRImage.removeAttribute("src");
});
qrPrint.hidden = typeof window.print !== "function";
qrPrint.addEventListener("click", async () => {
  await qrSheet.querySelector("img").decode().catch(() => {});
  if (studentQRDialog.open) window.print();
});
function sharedStudentStep() {
  return resolveLessonStep(shareStudentTarget.value);
}

function sharedStudentNote(step) {
  if (!step.activity) return step.app.studentNote;
  const guide = planningByApp[step.app.id]?.studentClassroomNote ?? step.app.studentNote;
  return [classroomActivityTime(step.activity), guide].filter(Boolean).join(" · ");
}

function studentGuideText(step, url, classroom) {
  const lines = [`[${lessonStepTitle(step)}]`, sharedStudentNote(step)];
  if (classroom) {
    lines.push("", "활동 읽기", url, "", "글 작성·제출용 학급 로그인", step.app.studentNote, classroom.url);
  } else {
    lines.push(url);
  }
  return lines.join("\n");
}

function sharedStudentScreen(step) {
  const labels = step.activity ? studentActivityFirstScreens : studentFirstScreens;
  return labels[step.app.id] ?? (step.activity ? "활동 화면" : "학생용 시작 화면");
}

function renderSharedStudentTarget() {
  const step = sharedStudentStep();
  const entry = step && lessonStudentEntry(step);
  shareRequest++;
  clearShareFeedback();
  document.querySelector("#share-student-actions").hidden = !entry;
  const firstScreen = document.querySelector("#share-first-screen");
  firstScreen.hidden = !entry;
  if (entry) openStudent.href = entry.url;
  else openStudent.removeAttribute("href");
  firstScreen.textContent = entry ? `첫 화면 · ${sharedStudentScreen(step)}` : "";
  document.querySelector("#share-student-message").textContent = entry
    ? studentGuideText(step, openStudent.href) : "";
  sendStudent.hidden = !entry || !canSend({ url: entry.url });
  if (shareStudentQR) shareStudentQR.hidden = !studentQRDialog || !entry?.qr;
}

shareStudentQR?.addEventListener("click", () => {
  const step = sharedStudentStep();
  if (step) showStudentQR(step, shareStudentQR);
});
shareStudentTarget.addEventListener("change", () => {
  renderSharedStudentTarget();
  const current = dialogPath.at(-1);
  if (current?.id !== shareDialog.id) return;
  const path = [...dialogPath.slice(0, -1), { ...current, stepKey: shareStudentTarget.value }];
  try {
    history.replaceState({ ...history.state, catalogDialogs: path }, "");
    dialogPath = path;
  } catch {
    // The selected link and QR still work when history storage is unavailable.
  }
});

function openShare(app, opener = null, activity = null) {
  const studentLink = studentURL(app);
  opener?.focus({ preventScroll: true });
  sharedApp = app;
  const activities = lessonActivities(app.id).filter(item => item.studentQR);
  const options = activities.map(item => new Option(item.name + " · " + classroomActivityTime(item), `${app.id}:${item.id}`));
  if (studentLink) options.unshift(new Option(sharedStudentScreen({ app }), app.id));
  else if (options.length > 1) options.unshift(new Option("활동 선택", ""));
  shareStudentTarget.replaceChildren(...options);
  if (activity?.studentQR) shareStudentTarget.value = `${app.id}:${activity.id}`;
  document.querySelector("#share-target-field").hidden = !activities.length;
  document.querySelector("#share-app-name").textContent = app.title;
  studentShare.hidden = !options.length && audienceOf(app) !== "student";
  document.querySelector("#share-student-missing").hidden = options.length > 0;
  document.querySelector("#share-student-more").open = !mobileScreen.matches;
  const installURL = app.install ? app.installUrl ?? app.url : null;
  copyPCInstall.hidden = !installURL;
  copyOriginal.hidden = app.url === installURL || app.url === studentLink;
  document.querySelector("#original-share").hidden = copyPCInstall.hidden && copyOriginal.hidden;
  copyButton.hidden = !hosted;
  sendTeacher.hidden = !canSend({ url: shareURL(app) });
  renderSharedStudentTarget();
  showCatalogDialog(shareDialog, { appId: app.id, stepKey: shareStudentTarget.value });
  shareDialog.scrollTop = 0;
}

document.querySelector("#share-close").addEventListener("click", () => closeCatalogDialog(shareDialog));

function shareURL(app) {
  if (!hosted) return app.url;
  const url = new URL(location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("app", app.id);
  return url.href;
}

function teacherMessage(app) {
  const guide = ["[엽떡스쿨] " + app.title, app.desc, "이용 안내 — " + [accessLabels(app).join(" · ") || app.access, app.note].filter(Boolean).join(" · ")];
  if (app.steps?.length) {
    guide.push("처음 쓰는 순서", ...app.steps.map((step, i) => (i + 1) + ". " + step));
  }
  guide.push("활용 예시 — " + app.tip, ...(app.materials ?? []).map(({ label, url }) => label + " — " + url));
  if (hosted) guide.push("상세 안내 — " + shareURL(app));
  if (app.install && app.installUrl && app.installUrl !== app.url) guide.push("공식 설치 안내 — " + app.installUrl);
  guide.push("원본 앱 — " + app.url);
  return guide.join("\n");
}

function clearShareFeedback() {
  for (const status of shareStatuses) status.textContent = "";
  copyValue.hidden = true;
}

function activeShareStatus(button) {
  clearShareFeedback();
  return button.closest(".share-panel").querySelector(".copy-state");
}

async function copyTextWithFeedback(value, successMessage, status, fallback, isCurrent) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    if (!isCurrent()) return;
    fallback.value = value;
    fallback.hidden = false;
    status.textContent = "아래 내용을 선택해 복사하세요.";
    status.after(fallback);
    fallback.focus();
    fallback.select();
    return;
  }
  if (isCurrent()) status.textContent = successMessage;
}

function copySharedText(button, value, successMessage) {
  const status = activeShareStatus(button);
  const request = ++shareRequest;
  return copyTextWithFeedback(value, successMessage, status, copyValue,
    () => shareDialog.open && request === shareRequest);
}

function canSend(data) {
  return typeof navigator.share === "function" && (navigator.canShare?.(data) ?? true);
}

async function sendSharedLink(button, data) {
  const status = activeShareStatus(button);
  const request = ++shareRequest;
  try {
    await navigator.share(data);
  } catch (error) {
    if (!shareDialog.open || request !== shareRequest || error.name === "AbortError") return;
    status.textContent = "공유 메뉴를 열 수 없어요. 복사 버튼을 이용해 주세요.";
  }
}

copyButton.addEventListener("click", () => {
  copySharedText(copyButton, shareURL(sharedApp), "상세 링크를 복사했습니다.");
});
copyTeacher.addEventListener("click", () => {
  copySharedText(copyTeacher, teacherMessage(sharedApp), "교사용 안내를 복사했습니다.");
});
copyStudent.addEventListener("click", () => {
  copySharedText(copyStudent, openStudent.href, "학생용 링크를 복사했습니다.");
});
copyStudentGuide.addEventListener("click", () => {
  const guide = document.querySelector("#share-student-message").textContent;
  copySharedText(copyStudentGuide, guide, "학생용 안내와 링크를 복사했습니다.");
});
copyOriginal.addEventListener("click", () => {
  copySharedText(copyOriginal, sharedApp.url, "원본 앱 주소를 복사했습니다.");
});
copyPCInstall.addEventListener("click", () => {
  copySharedText(copyPCInstall, sharedApp.installUrl ?? sharedApp.url, "PC용 설치 링크를 복사했습니다.");
});
sendTeacher.addEventListener("click", () => {
  sendSharedLink(sendTeacher, { title: sharedApp.title, text: sharedApp.desc, url: shareURL(sharedApp) });
});
sendStudent.addEventListener("click", () => {
  const step = sharedStudentStep();
  sendSharedLink(sendStudent, { title: lessonStepTitle(step), text: sharedStudentNote(step), url: openStudent.href });
});

function includesGrade(grades, grade) {
  return grades?.includes(grade) || gradeBands[grade]?.grades.some(member => grades?.includes(member));
}

function matchingActivities(entry, filters, allowUnlisted = false) {
  const planning = planningByApp[entry.app.id];
  const candidates = entry.matchedActivities?.length ? entry.matchedActivities : planning?.duration?.activities ?? [];
  const needsStudentActivity = filters.studentOnly && !studentURL(entry.app);
  return candidates.filter(activity => {
    const grades = activity.grades ?? planning?.grade?.values;
    return (!filters.grade || includesGrade(grades, filters.grade) || (allowUnlisted && !grades))
      && (!needsStudentActivity || activity.studentQR)
      && (!filters.duration || activity.maxMinutes <= Number(filters.duration));
  }).sort((a, b) => a.maxMinutes - b.maxMinutes || titleOrder.compare(a.name, b.name));
}

function catalogActivities(entry, filters, allowUnlisted = false) {
  if (!entry.matchedActivities?.length && !filters.duration && !filters.grade
    && !(filters.studentOnly && !studentURL(entry.app))) return [];
  return matchingActivities(entry, filters, allowUnlisted);
}

function matchesFilters(entry, filters, allowUnlisted = false) {
  const app = entry.app;
  const planning = planningByApp[app.id];
  const activities = matchingActivities(entry, filters, allowUnlisted);
  const needsActivity = entry.matchedActivities?.length || (filters.duration && (!allowUnlisted || planning?.duration?.activities));
  const matchesPlanning = needsActivity ? activities.length > 0
    : !filters.grade || includesGrade(planning?.grade?.values, filters.grade) || (allowUnlisted && !planning?.grade);
  return (!filters.audience || audienceOf(app) === filters.audience)
    && (!filters.topic || app.topics.includes(filters.topic))
    && (!filters.creator || app.creator === filters.creator)
    && (!filters.launch || filters.launch === (app.install ? "install" : "web"))
    && matchesPlanning
    && (!filters.studentOnly || Boolean(studentURL(app)) || activities.some(activity => activity.studentQR))
    && (!filters.savedOnly || favorites.has(app.id))
    && usageConditions.every(({ key, apps }) => !filters[key] || Object.hasOwn(apps, app.id));
}

function unlistedPlanningFields(app, filters) {
  const { grade, duration } = planningByApp[app.id] ?? {};
  return [filters.grade && !grade ? "학년" : "", filters.duration && !duration?.activities ? "시간" : ""].filter(Boolean);
}

function topicSuggestion(topic, filters) {
  const count = appIndex.filter(entry => matchesFilters(entry, { ...filters, topic })).length;
  return { label: `${topic} 앱 보기 (${count}개)`, count, changes: { q: "", topic } };
}

function relatedTopicSuggestions(query, filters) {
  const text = compact(query);
  if (!text) return [];
  return topics.filter(topic => {
    const keywords = [topic, ...(relatedTopicKeywords[topic] || [])];
    return keywords.some(keyword => text.includes(compact(keyword)))
      && appIndex.some(entry => matchesFilters(entry, { ...filters, topic }));
  }).slice(0, 2).map(topic => topicSuggestion(topic, filters));
}

function durationLabel(minutes) {
  return `${minutes}분 이내`;
}

function parseDuration(value) {
  const minutes = Number(value);
  return /^\d+$/.test(value ?? "") && Number.isSafeInteger(minutes) && minutes > 0 ? String(minutes) : "";
}

function updateDurationSelect(duration, appliedDuration) {
  if (!durationSelect) return;
  const custom = durationSelect.querySelector("option[data-query-duration]");
  if (custom && custom.value !== appliedDuration) custom.remove();
  if (appliedDuration && !durationOptions.has(appliedDuration) && custom?.value !== appliedDuration) {
    const option = new Option(durationLabel(appliedDuration), appliedDuration);
    option.dataset.queryDuration = "";
    const next = [...durationSelect.options].find(preset => Number(preset.value) > Number(appliedDuration));
    durationSelect.add(option, next ?? null);
  }
  durationSelect.value = duration;
}

// "3~4학년", "초3" and "삼학년" are read as the grades in the filter.
function readGradeWords(input) {
  const bands = { "1-2": "저", "3-4": "중", "5-6": "고" };
  return input
    .replace(/(^|[\s(]|초등?\s*)([1-6])\s*(?:학년)?\s*[~〜～∼–—,·\u119e\u30fb\-]\s*([1-6])\s*학년[군용]?(?=$|[\s,·:)])/gu,
      (text, before, first, last) => bands[`${first}-${last}`] ? `${before}${bands[`${first}-${last}`]}학년` : text)
    .replace(/(^|[\s(])초(?:등)?\s*([1-6])\s*[~〜～∼–—,·\u119e\u30fb]\s*([1-6])(?=$|[\s:)])/gu,
      (text, before, first, last) => bands[`${first}-${last}`] ? `${before}${bands[`${first}-${last}`]}학년` : text)
    .replace(/(^|[\s,·:(])초(?:등)?\s*([1-6])(?=$|[\s,·:)])(?!\s*[,·\u119e\u30fb]\s*[1-6](?=$|[\s,·:)]))/gu, "$1$2학년")
    .replace(/(^|[\s,·:(]|초등\s*)([일이삼사오육])학년(?=$|[\s,·:)])/gu,
      (_, before, number) => `${before}${"일이삼사오육".indexOf(number) + 1}학년`);
}

function parsePlanningTerms(query) {
  if (!query) return null;
  const input = readGradeWords(query.normalize("NFKC"));
  const gradePattern = /(^|[\s,·:(])(?:(초(?:등(?:학교)?)?|중(?:등|학교)?|고(?:등(?:학교)?|교)?)\s*)?(?:(\d+)\s*|([저중고]))학년용?(?=$|[\s,·:)])/gu;
  const durationPattern = /(^|[\s,·:(])(\d+)\s*분(?:\s*(이내|이하|안에|미만|이상|초과|전|후))?(?=$|[\s,·:)])/gu;
  const grades = [...input.matchAll(gradePattern)];
  const durations = [...input.matchAll(durationPattern)];
  if (grades.length > 1 || durations.length > 1 || (!grades.length && !durations.length)) return null;
  const [gradeTerm] = grades;
  const [durationTerm] = durations;
  const grade = gradeTerm?.[3] ?? gradeBandKeys[gradeTerm?.[4]];
  const duration = parseDuration(durationTerm?.[2]);
  if (gradeTerm && (!gradeOptions.has(grade) || (gradeTerm[2] && !gradeTerm[2].startsWith("초")))) return null;
  if (durationTerm && (!duration || (durationTerm[3] && !["이내", "이하", "안에"].includes(durationTerm[3])))) return null;
  for (const term of [gradeTerm, durationTerm].filter(Boolean)) {
    const previous = input.slice(0, term.index + term[1].length);
    if (/\d\s*(?:[~〜～∼–—,·\u119e\u30fb\-]|에서|부터|시간|시)\s*$/u.test(previous)) return null;
  }

  // The term is not registered, so "3학년 1학기" is searched as the grade.
  const semesterPattern = /(^|[\s,·:(])[12]\s*학기(?=$|[\s,·:)])/gu;
  const keywords = (gradeTerm ? input.replace(semesterPattern, (_, separator) => separator) : input)
    .replace(gradePattern, (_, separator) => separator)
    .replace(durationPattern, (_, separator) => separator)
    .replace(/\([\s,·:]*\)/g, " ")
    .replace(/([,·:])(?:\s*[,·:])+/g, "$1")
    .replace(/^[\s,·:]+|[\s,·:]+$/g, "")
    .replace(/\s+/g, " ");
  return { keywords, grade, duration };
}

function planningSearchSuggestion(query, filters) {
  const terms = parsePlanningTerms(query);
  if (!terms) return null;
  const { keywords, grade, duration } = terms;
  const changes = { q: keywords };
  if (grade) changes.grade = grade;
  if (duration) changes.duration = duration;
  const nextFilters = { ...filters, ...changes };
  const count = searchText(normalizedWords(keywords)).filter(entry => matchesFilters(entry, nextFilters)).length;
  if (!count) return null;

  const label = [keywords, gradeOptions.get(grade), duration && durationLabel(duration)].filter(Boolean).join(" · ");
  return { label: `${label}${label.endsWith("학년") ? "으로" : "로"} 검색 (앱 ${count}개)`, changes };
}

function oneEditApart(shorter, longer) {
  if (shorter.length > longer.length) [shorter, longer] = [longer, shorter];
  if (longer.length - shorter.length > 1) return false;
  let index = 0;
  while (index < shorter.length && shorter[index] === longer[index]) index++;
  if (shorter.length === longer.length) {
    return index < shorter.length && shorter.slice(index + 1) === longer.slice(index + 1);
  }
  return shorter.slice(index) === longer.slice(index + 1);
}

function closeSpelling(first, second) {
  if (Math.min(first.length, second.length) < 2) return false;
  if (first.length >= 4 && oneEditApart(first, second)) return true;
  // Compare consonants and vowels so a one-key typo in a short Korean word is still found.
  const [firstLetters, secondLetters] = [first, second].map(text => text.normalize("NFD"));
  return firstLetters.length >= 5 && first[0] === second[0] && oneEditApart(firstLetters, secondLetters);
}

function similarSearchSuggestions(query, filters) {
  const text = compact(query);
  if (text.length < 2) return [];
  const available = appIndex.filter(entry => matchesFilters(entry, filters));
  const titles = available.filter(({ app }) => closeSpelling(text, compact(app.title))).map(({ app }) => app.title);
  const situations = classroomSituations.filter(({ label, keywords, appIds }) =>
    [label, ...keywords].some(term => closeSpelling(text, compact(term)))
    && available.some(({ app }) => appIds.includes(app.id))
  ).map(({ label }) => label);
  const terms = available.flatMap(({ app }) => [app.title, app.desc, ...app.topics, ...app.keys, ...(app.tags || [])]
    .flatMap(field => [field, ...field.split(/[\s·,]+/)])).filter(term => closeSpelling(text, compact(term)));
  const suggestions = new Map();
  for (const term of [...titles, ...situations, ...terms]) {
    if (!suggestions.has(compact(term))) suggestions.set(compact(term), term);
  }
  return [...suggestions.values()].slice(0, 2)
    .map(term => ({ label: `${term} 검색`, changes: { q: term } }));
}

function renderActiveFilters(active) {
  activeFilters.hidden = active.length === 0;
  activeFilters.replaceChildren(...active.map(({ param, label }, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter";
    button.textContent = `${label} ×`;
    button.setAttribute("aria-label", `${label} 필터 해제`);
    button.addEventListener("click", () => {
      if (draftFilterChanges) delete draftFilterChanges[param];
      setParams({ [param]: "", unlisted: "" });
      update();
      const target = activeFilters.children[index] || activeFilters.lastElementChild || results;
      target.focus({ preventScroll: true });
    });
    return button;
  }));
}

function filterRecoverySuggestions(queryMatches, filters, active) {
  const groups = new Map();
  function countGroup(blocked) {
    if (!blocked.length) return;
    const signature = blocked.map(({ param }) => param).join(",");
    const group = groups.get(signature);
    if (group) group.count++;
    else groups.set(signature, { blocked, count: 1 });
  }
  for (const entry of queryMatches) {
    const blocked = active.filter(({ key }) => !matchesFilters(entry, { [key]: filters[key] }));
    if (filters.grade && filters.duration
      && !blocked.some(({ key }) => key === "grade" || key === "duration")
      && !matchingActivities(entry, filters).length) {
      // A timed activity may belong to a different grade even when each filter matches on its own.
      for (const option of ["grade", "duration"]) {
        countGroup(active.filter(item => item.key === option || blocked.includes(item)));
      }
    } else {
      countGroup(blocked);
    }
  }
  const ranked = [...groups.values()].sort((a, b) => a.blocked.length - b.blocked.length || b.count - a.count);
  return ranked.filter(({ blocked }) => blocked.length === ranked[0].blocked.length).slice(0, 3).map(({ blocked, count }) => ({
    label: `${blocked.map(({ label }) => label).join("·")} 조건 해제 (앱 ${count}개)`,
    changes: Object.fromEntries(blocked.map(({ param }) => [param, ""]))
  }));
}

function revealResults(target = empty.hidden ? results : emptyMessage, scrollTarget = resultsHead ?? target) {
  const viewport = window.visualViewport;
  const keyboardMayBeOpen = viewport && viewport.height < window.innerHeight - 80;
  target.focus({ preventScroll: true });
  if (!mobileSearch.matches) return;

  const show = () => {
    if (document.activeElement === target) scrollTarget.scrollIntoView({ block: "start", behavior: "instant" });
  };
  requestAnimationFrame(show);
  if (keyboardMayBeOpen) {
    const controller = new AbortController();
    viewport.addEventListener("resize", show, { signal: controller.signal });
    setTimeout(() => controller.abort(), 550);
  }
}

function revealInstallResult() {
  const card = cards.firstElementChild;
  const install = card?.querySelector(".card-actions-install .primary");
  if (!install) return revealResults();
  card.querySelector("h3").focus({ preventScroll: true });
  install.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
}

function installRecoverySuggestion(queryMatches, filters, active) {
  const planning = active.filter(({ key }) => key === "grade" || key === "duration");
  const choices = [[], ...planning.map(item => [item])];
  if (planning.length === 2) choices.push(planning);
  const ranked = choices.map(removed => {
    const changes = { launch: "install", ...Object.fromEntries(removed.map(({ param }) => [param, ""])) };
    const next = { ...filters, ...changes };
    return { removed, changes, count: queryMatches.filter(entry => matchesFilters(entry, next)).length };
  }).filter(({ count }) => count > 0).sort((a, b) => a.removed.length - b.removed.length || b.count - a.count);
  const best = ranked[0];
  if (!best) return null;
  const removedLabels = best.removed.map(({ label }) => label).join("·");
  const action = removedLabels ? `${removedLabels} 조건 해제하고 PC 설치 필요로 바꾸기` : "PC 설치 필요로 바꾸기";
  return { label: `${action} (앱 ${best.count}개)`, changes: best.changes };
}

function showSearchRecovery(queryMatches, filters, active, query, unlisted) {
  const suggestions = filterRecoverySuggestions(queryMatches, filters, active);
  if (unlisted.length) {
    const fields = new Set(unlisted.flatMap(({ app }) => unlistedPlanningFields(app, filters)));
    const label = ["학년", "시간"].filter(field => fields.has(field)).join("·");
    suggestions.unshift({ label: `${label} 정보 미등록 앱 ${unlisted.length}개 보기`, changes: { unlisted: "1" } });
  }
  if (!queryMatches.length && query) {
    suggestions.push(...similarSearchSuggestions(query, filters));
    suggestions.push(...relatedTopicSuggestions(query, filters));
  }
  if (queryMatches.length && query && filters.topic) {
    const topicOnly = topicSuggestion(filters.topic, filters);
    if (topicOnly.count) suggestions.unshift(topicOnly);
  }
  if (query && (!queryMatches.length || !suggestions.length)) suggestions.push({ label: "검색어만 지우기", changes: { q: "" } });
  const planning = planningSearchSuggestion(query, filters);
  if (planning) suggestions.unshift(planning);
  if (filters.launch === "web") {
    const install = installRecoverySuggestion(queryMatches, filters, active);
    if (install) suggestions.unshift(install);
  }

  const makeButton = suggestion => {
    const { label, changes } = suggestion;
    const button = document.createElement("button");
    button.className = suggestion === planning || changes.launch === "install" ? "primary" : "secondary";
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => {
      setFilterExpanded(false);
      setParams({ unlisted: "", ...changes });
      update();
      if (changes.launch === "install") revealInstallResult();
      else revealResults();
    });
    return button;
  };
  emptyActions.replaceChildren(...suggestions.map(makeButton));

  const recommended = queryMatches.length || !query ? []
    : recommendedApps.map(id => byId.get(id)).filter(app => matchesFilters({ app }, filters));
  emptyRecommended.hidden = !recommended.length;
  renderRecommendedApps(emptyRecommended.querySelector("ul"), recommended);

  const suggested = new Set(suggestions.map(({ changes }) => changes.topic));
  const others = queryMatches.length || !query || filters.topic ? [] : topics.filter(topic => !suggested.has(topic)
    && appIndex.some(entry => matchesFilters(entry, { ...filters, topic })));
  emptyTopics.hidden = !others.length;
  emptyTopicActions.replaceChildren(...others.map(topic => makeButton({ ...topicSuggestion(topic, filters), label: topic })));
}

function readCatalogFilters(params) {
  return {
    audience: audienceOptions.has(params.get("audience")) ? params.get("audience") : "",
    topic: topics.includes(params.get("topic")) ? params.get("topic") : "",
    creator: creators.includes(params.get("creator")) ? params.get("creator") : "",
    grade: gradeOptions.has(params.get("grade")) ? params.get("grade") : "",
    duration: parseDuration(params.get("duration")),
    launch: launchOptions.has(params.get("launch")) ? params.get("launch") : "",
    savedOnly: params.get("saved") === "1",
    studentOnly: params.get("student") === "1",
    ...Object.fromEntries(usageConditions.map(({ key }) => [key, params.get(key) === "1"]))
  };
}

function catalogActiveFilters(filters) {
  const { audience, creator, topic, grade, duration, launch } = filters;
  return [
    { key: "audience", param: "audience", label: audienceOptions.get(audience) },
    { key: "creator", param: "creator", label: creator },
    { key: "topic", param: "topic", label: topic },
    { key: "grade", param: "grade", label: gradeOptions.get(grade) },
    { key: "duration", param: "duration", label: durationLabel(duration) },
    { key: "launch", param: "launch", label: launchOptions.get(launch) },
    ...usageConditions.map(({ key, label }) => ({ key, param: key, label })),
    { key: "studentOnly", param: "student", label: "학생 링크" },
    { key: "savedOnly", param: "saved", label: "즐겨찾기" }
  ].filter(({ key }) => filters[key]);
}

function savedSearchDescription(params) {
  const terms = [params.get("q")?.trim(), ...catalogActiveFilters(readCatalogFilters(params)).map(({ label }) => label)];
  if (params.get("unlisted") === "1") terms.push("학년·시간 정보 미등록 포함");
  return terms.filter(Boolean).join(" · ") || "전체 앱";
}

function readSavedSearches() {
  const entries = [];
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (!key?.startsWith(savedSearchPrefix)) continue;
      const record = readLessonLocalValue(key);
      if (typeof record?.name === "string" && record.name.trim() && typeof record.conditions === "string") {
        entries.push({ key, name: record.name, conditions: record.conditions });
      }
    }
  } catch {
    // Searching still works when browser storage is unavailable.
  }
  return entries.sort((a, b) => a.name.localeCompare(b.name, "ko"));
}

function renderSavedSearches() {
  const entries = readSavedSearches();
  catalog.classList.toggle("has-saved-searches", entries.length > 0);
  document.querySelector("#saved-search-empty").hidden = entries.length > 0;
  document.querySelector("#saved-search-current").textContent = "현재 조건 · " + savedSearchDescription(paramsNow());
  savedSearchList.replaceChildren(...entries.map(({ key, name, conditions }) => {
    const item = document.createElement("li");
    const load = document.createElement("button");
    const title = document.createElement("strong");
    const description = document.createElement("small");
    const params = new URLSearchParams(conditions);
    load.type = "button";
    load.className = "secondary saved-search-entry";
    load.setAttribute("aria-label", name + " 검색 불러오기");
    title.textContent = name;
    description.textContent = savedSearchDescription(params);
    load.append(title, description);
    load.addEventListener("click", () => closeCatalogDialog(savedSearchDialog, () => {
      setFilterExpanded(false);
      setParams(Object.fromEntries(savedSearchParams.map(param => [param, params.get(param) ?? ""])));
      update();
      requestAnimationFrame(() => revealResults());
    }));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "secondary";
    remove.textContent = "삭제";
    remove.setAttribute("aria-label", name + " 검색 삭제");
    remove.addEventListener("click", () => {
      try {
        localStorage.removeItem(key);
        renderSavedSearches();
        savedSearchStatus.textContent = "저장한 검색을 삭제했어요.";
        savedSearchName.focus();
      } catch {
        savedSearchStatus.textContent = "저장한 검색을 삭제하지 못했어요.";
      }
    });
    item.append(load, remove);
    return item;
  }));
}

function openSavedSearches() {
  savedSearchForm.reset();
  savedSearchStatus.textContent = "";
  renderSavedSearches();
  showCatalogDialog(savedSearchDialog);
  (savedSearchList.querySelector("button") ?? savedSearchName).focus();
}

document.querySelector("#saved-search-open").addEventListener("click", openSavedSearches);
document.querySelector("#saved-search-close").addEventListener("click", () => closeCatalogDialog(savedSearchDialog));
savedSearchForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = savedSearchName.value.trim().replace(/\s+/g, " ");
  if (!name) {
    savedSearchStatus.textContent = "검색 이름을 입력하세요.";
    savedSearchName.focus();
    return;
  }
  const key = savedSearchPrefix + name.normalize("NFKC").toLocaleLowerCase("ko-KR");
  const current = paramsNow();
  const conditions = new URLSearchParams(savedSearchParams.filter(param => current.has(param)).map(param => [param, current.get(param)]));
  try {
    if (localStorage.getItem(key) !== null) {
      savedSearchStatus.textContent = "같은 이름의 검색이 이미 있어요.";
      savedSearchName.focus();
      return;
    }
    localStorage.setItem(key, JSON.stringify({ name, conditions: conditions.toString() }));
    savedSearchForm.reset();
    renderSavedSearches();
    savedSearchStatus.textContent = "현재 검색 조건을 저장했어요.";
  } catch {
    savedSearchStatus.textContent = "브라우저에 검색 조건을 저장하지 못했어요.";
  }
});

function renderFilterControls(filters, count, appliedDuration = filters.duration) {
  topicSelect.value = filters.topic;
  for (const button of topicButtons.children) {
    button.setAttribute("aria-pressed", String(button.dataset.topic === filters.topic));
  }
  if (gradeSelect) gradeSelect.value = filters.grade;
  updateDurationSelect(filters.duration, appliedDuration);
  launchSelect.value = filters.launch;
  for (const button of audienceFilters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.audience === filters.audience));
  }
  studentFilter.setAttribute("aria-pressed", String(filters.studentOnly));
  favoriteFilter.setAttribute("aria-pressed", String(filters.savedOnly));
  for (const button of creatorFilters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.value === filters.creator));
  }
  for (const button of usageFilterOptions.children) {
    button.setAttribute("aria-pressed", String(filters[button.dataset.key]));
  }
  const usageTotal = usageConditions.filter(({ key }) => filters[key]).length;
  usageCount.textContent = usageTotal ? " " + usageTotal : "";
  if (filterResults) filterResults.textContent = `앱 ${count}개 보기`;
}

// Each count shows what that button would find with the current search and the other filters.
function renderFilterCounts(queryMatches, filters) {
  for (const [group, key] of [[audienceFilters, "audience"], [creatorFilters, "creator"]]) {
    for (const button of group.children) {
      const count = button.querySelector(".filter-count");
      const value = button.dataset.audience ?? button.dataset.value;
      if (count) count.textContent = String(queryMatches.filter(entry => matchesFilters(entry, { ...filters, [key]: value })).length);
    }
  }
}

function renderFilterPreview(queryMatches = searchApps(paramsNow().get("q") || "")) {
  const applied = paramsNow();
  const draft = readCatalogFilters(applyParamChanges(new URLSearchParams(applied), draftFilterChanges));
  const count = queryMatches.filter(entry => matchesFilters(entry, draft)).length;
  renderFilterControls(draft, count, parseDuration(applied.get("duration")));
  renderFilterCounts(queryMatches, draft);
}

function changeFilter(key, value) {
  if (draftFilterChanges) {
    const applied = paramsNow().get(key) ?? "";
    if (value === applied) delete draftFilterChanges[key];
    else draftFilterChanges[key] = value;
    renderFilterPreview();
    return;
  }
  setParams({ [key]: value, unlisted: "" });
  update();
  if (key === "launch" && value === "install") revealInstallResult();
}

function setCatalogView(view) {
  const selected = view === "list" ? "list" : "card";
  cards.dataset.view = selected;
  for (const button of catalogViewOptions.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.catalogView === selected));
  }
}

try {
  setCatalogView(localStorage.getItem(catalogViewKey));
} catch {
  setCatalogView("card");
}
catalogViewOptions.addEventListener("click", event => {
  const button = event.target.closest("button[data-catalog-view]");
  if (!button) return;
  setCatalogView(button.dataset.catalogView);
  try {
    localStorage.setItem(catalogViewKey, cards.dataset.view);
  } catch {
    // The selected view still applies to the current page.
  }
});

function update() {
  const params = paramsNow();
  const q = params.get("q") || "";
  const filters = readCatalogFilters(params);
  const { creator, topic, grade, duration, launch, studentOnly, savedOnly } = filters;
  const filterTotal = [creator, topic, grade, duration, launch, ...usageConditions.map(({ key }) => filters[key])].filter(Boolean).length;
  if (search.value !== q) search.value = q;
  clear.hidden = q.length === 0;
  catalog.classList.toggle("is-filtering", Boolean(q.trim() || filterTotal || studentOnly));
  catalog.classList.toggle("has-conditions", Boolean(q.trim() || filterTotal || studentOnly || savedOnly || filters.audience));
  filterCount.textContent = filterTotal ? " " + filterTotal : "";

  const words = normalizedWords(q);
  const query = words.join("");
  for (const button of situationSearch.children) {
    button.setAttribute("aria-pressed", String(button.dataset.query === query));
  }
  const active = catalogActiveFilters(filters);
  const queryMatches = searchApps(q);
  const matching = queryMatches.filter(entry => matchesFilters(entry, filters));
  const unlisted = !matching.length && (grade || duration)
    ? queryMatches.filter(entry => unlistedPlanningFields(entry.app, filters).length && matchesFilters(entry, filters, true)) : [];
  const showingUnlisted = params.get("unlisted") === "1" && unlisted.length > 0;
  const shown = showingUnlisted ? unlisted : matching;
  if (draftFilterChanges) renderFilterPreview(queryMatches);
  else {
    renderFilterControls(filters, matching.length);
    renderFilterCounts(queryMatches, filters);
  }
  catalogResults = shown.map(({ app }) => app);
  const showPlatform = words.some(word => /^(?:(?:윈도우|windows)(?:10|11)?|맥|맥북|macbook|macos)$/.test(word));
  cards.replaceChildren(...shown.map(entry => makeCard(entry.app, catalogActivities(entry, filters, showingUnlisted), filters, {
    showPlatform,
    unlistedFields: showingUnlisted ? unlistedPlanningFields(entry.app, filters) : []
  })));
  cards.removeAttribute("aria-busy");

  results.textContent = `${showingUnlisted ? "정보 미등록 " : ""}앱 ${shown.length}개`;
  if (planningResultsBack) planningResultsBack.hidden = !showingUnlisted;
  // The audience buttons already show their own state.
  const removable = active.filter(({ key }) => key !== "audience");
  renderActiveFilters(removable);
  reset.hidden = !removable.length;
  empty.hidden = shown.length > 0;
  if (shown.length === 0) {
    emptyMessage.textContent = savedOnly && favorites.size === 0
      ? "아직 즐겨찾기한 앱이 없어요. 앱 카드에서 즐겨찾기에 추가해 보세요."
      : queryMatches.length || !q.trim() ? "조건에 맞는 앱이 없어요." : `‘${q.trim()}’ 검색 결과가 없어요.`;
    showSearchRecovery(queryMatches, filters, active, q, unlisted);
  } else {
    emptyActions.replaceChildren();
    emptyRecommended.querySelector("ul").replaceChildren();
    emptyTopicActions.replaceChildren();
  }

  updateAppDetail(params, filters, queryMatches);
  updateSharedLesson(params);
}

function updateAppDetail(params = paramsNow(), filters = readCatalogFilters(params), queryMatches) {
  const requestedId = params.get("app");
  const app = byId.get(requestedId) || byId.get(appAliases.get(requestedId));
  missingApp.hidden = !requestedId || Boolean(app);
  if (app) {
    const entry = (queryMatches ?? searchApps(params.get("q") || "")).find(item => item.app === app);
    const saved = history.state?.catalogDialogs?.find(item => item.id === detail.id && item.appId === app.id);
    const step = resolveLessonStep(saved?.stepKey);
    const activities = catalogActivities(entry ?? { app }, filters, params.get("unlisted") === "1");
    const activity = step?.app === app ? step.activity : activities.length === 1 ? activities[0] : null;
    displayDetail(app, activity);
  }
  else if (detail.open) detail.close();
}

for (const creator of ["", ...creators]) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter";
  button.dataset.value = creator;
  button.textContent = creator || "모두";
  if (!creator) button.setAttribute("aria-label", "두 선생님 모두");
  else {
    const count = document.createElement("span");
    count.className = "filter-count";
    button.append(" ", count);
  }
  button.addEventListener("click", () => changeFilter("creator", creator));
  creatorFilters.append(button);
}
for (const { select, key, placeholder, options } of [
  { select: topicSelect, key: "topic", placeholder: "모든 주제", options: topics.map(topic => [topic, topic]) },
  { select: gradeSelect, key: "grade", placeholder: "대상 학년", options: gradeOptions },
  { select: durationSelect, key: "duration", placeholder: "예상 소요 시간", options: durationOptions },
  { select: launchSelect, key: "launch", placeholder: "모든 실행 방식", options: launchOptions }
]) {
  if (!select) continue;
  select.add(new Option(placeholder, ""));
  for (const [value, label] of options) select.add(new Option(label, value));
  select.addEventListener("change", () => changeFilter(key, select.value));
}

for (const { key, label } of usageConditions) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter";
  button.dataset.key = key;
  button.textContent = label;
  button.addEventListener("click", () => {
    changeFilter(key, button.getAttribute("aria-pressed") === "true" ? "" : "1");
  });
  usageFilterOptions.append(button);
}

for (const { label } of classroomSituations.filter(situation => situation.quickSearch)) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter";
  button.dataset.query = compact(label);
  button.textContent = label;
  button.addEventListener("click", () => {
    const selected = button.getAttribute("aria-pressed") === "true";
    setParams({ q: selected ? "" : label, unlisted: "" });
    update();
  });
  situationSearch.append(button);
}

for (const topic of topics.filter(topic => topic !== "기타")) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter";
  button.dataset.topic = topic;
  button.textContent = topic;
  button.addEventListener("click", () => {
    const selected = button.getAttribute("aria-pressed") === "true";
    const changes = draftFilterChanges;
    setFilterExpanded(false);
    setParams({ ...changes, topic: selected ? "" : topic, unlisted: "" });
    update();
  });
  topicButtons.append(button);
}

// Fades the edge of a swipeable row while more buttons wait beyond it.
for (const row of document.querySelectorAll("#topic-buttons, #recommended-list, .quick-apps ul")) {
  const mark = () => row.classList.toggle("has-more", row.scrollWidth - row.clientWidth - row.scrollLeft > 8);
  row.addEventListener("scroll", mark, { passive: true });
  new ResizeObserver(mark).observe(row);
  new MutationObserver(mark).observe(row, { childList: true });
  row.addEventListener("focusin", ({ target }) => {
    if (target.matches(":focus-visible")) target.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
}

function setFilterExpanded(expanded) {
  const hadDraft = draftFilterChanges !== null;
  draftFilterChanges = expanded ? {} : null;
  filterToggle.setAttribute("aria-expanded", String(expanded));
  if (expanded || !hadDraft) return;
  const params = paramsNow();
  const filters = readCatalogFilters(params);
  renderFilterControls(filters, planningResultsBack?.hidden === false ? 0 : catalogResults.length);
  renderFilterCounts(searchApps(params.get("q") || ""), filters);
}

// Choices made in the open panel count even when it is closed without the "앱 N개 보기" button.
function applyFilterDraft(changes) {
  if (!Object.keys(changes ?? {}).length) return false;
  setParams({ ...changes, unlisted: "" });
  return true;
}

function toggleFilter() {
  const expanded = filterToggle.getAttribute("aria-expanded") === "true";
  const changes = draftFilterChanges;
  setFilterExpanded(!expanded);
  if (expanded && applyFilterDraft(changes)) update();
  if (!expanded) {
    filterToggle.focus({ preventScroll: true });
    filterToggle.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

filterToggle.addEventListener("click", toggleFilter);

const music = document.querySelector("#music");
const musicStatus = document.querySelector("#music-status");
let musicOn = false;
const videoDialog = document.querySelector("#video-dialog");
const musicCanPlay = () => musicOn && !document.hidden && !lessonPresentationDialog.open && !videoDialog.open;

// The music starts only from its button. It rests while another tab, a lesson screen or the video is open.
function syncMusic() {
  for (const button of document.querySelectorAll("[data-music]")) {
    const label = musicOn ? "끄기" : "켜기";
    button.classList.toggle("is-playing", musicOn);
    button.setAttribute("aria-label", "배경음악 " + label);
    button.title = "배경음악 " + label;
    const text = button.querySelector(".music-label");
    if (text) text.textContent = "음악 " + label;
    else button.hidden = !musicOn;
  }
  if (!musicCanPlay()) {
    music.pause();
    return;
  }
  if (!music.paused) return;
  if (music.error) music.load();
  music.play().catch(error => {
    if (error.name === "AbortError" || !musicOn) return;
    musicOn = false;
    syncMusic();
    musicStatus.textContent = "음악을 재생하지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.";
  });
}

for (const button of document.querySelectorAll("[data-music]")) {
  button.addEventListener("click", () => {
    musicOn = !musicOn;
    musicStatus.textContent = "";
    syncMusic();
    if (button.hidden) document.querySelector(".site-nav [data-music]").focus({ preventScroll: true });
  });
}
// The lock screen and headset buttons can also pause or play the music.
music.addEventListener("pause", () => {
  if (!music.paused || !musicCanPlay()) return;
  musicOn = false;
  syncMusic();
});
music.addEventListener("play", () => {
  if (music.paused || musicCanPlay()) return;
  musicOn = true;
  syncMusic();
});
document.addEventListener("visibilitychange", syncMusic);
for (const dialog of [lessonPresentationDialog, videoDialog]) new MutationObserver(syncMusic).observe(dialog, { attributeFilter: ["open"] });

const scrollTools = document.querySelector("#scroll-tools");
new IntersectionObserver(([entry]) => {
  scrollTools.hidden = entry.isIntersecting || entry.boundingClientRect.top > 0;
}).observe(search.form);
document.querySelector("#scroll-search").addEventListener("click", () => {
  search.form.scrollIntoView({ block: "start", behavior: "instant" });
  search.focus({ preventScroll: true });
});
document.querySelector("#scroll-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "instant" });
  document.querySelector(".brand").focus({ preventScroll: true });
});
mobileScreen.addEventListener("change", () => setFilterExpanded(false));
compactDesktopFilters.addEventListener("change", () => setFilterExpanded(false));
filterResults?.addEventListener("click", () => {
  const changes = draftFilterChanges;
  setFilterExpanded(false);
  if (Object.keys(changes ?? {}).length || paramsNow().get("unlisted") === "1") {
    // Leave the previous entry at its results before adding the entire filter selection to history.
    resultsHead?.scrollIntoView({ block: "start", behavior: "instant" });
    setParams({ ...changes, unlisted: "" });
    update();
  }
  if (changes?.launch === "install") return revealInstallResult();
  const firstCard = cards.firstElementChild;
  revealResults(firstCard?.querySelector("h3") ?? emptyMessage, resultsHead ?? firstCard ?? empty);
});
usageToggle.addEventListener("click", () => {
  usageToggle.setAttribute("aria-expanded", String(usageToggle.getAttribute("aria-expanded") !== "true"));
});
for (const button of audienceFilters.children) {
  const { audience } = button.dataset;
  const count = document.createElement("span");
  count.className = "filter-count";
  button.append(" ", count);
  button.addEventListener("click", () => changeFilter("audience", audience));
}
studentFilter.addEventListener("click", () => {
  changeFilter("student", studentFilter.getAttribute("aria-pressed") === "true" ? "" : "1");
});
favoriteFilter.addEventListener("click", () => {
  changeFilter("saved", favoriteFilter.getAttribute("aria-pressed") === "true" ? "" : "1");
});
function applySearch() {
  if (search.value !== (paramsNow().get("q") ?? "")) {
    setParams({ q: search.value, unlisted: "" }, "replaceState");
  }
  update();
}
searchWhileTyping(search, applySearch);
document.querySelector("#search-form").addEventListener("submit", event => {
  event.preventDefault();
  const changes = draftFilterChanges;
  setFilterExpanded(false);
  applyFilterDraft(changes);
  applySearch();
  if (mobileScreen.matches) {
    revealResults();
    return;
  }
  const firstCard = cards.firstElementChild;
  const target = firstCard?.querySelector("h3") ?? emptyMessage;
  target.focus({ preventScroll: true });
  (firstCard ?? empty).scrollIntoView({ block: "start", behavior: "instant" });
});
clear.addEventListener("click", () => {
  setParams({ q: "", unlisted: "" });
  update();
  search.focus();
});
reset.addEventListener("click", () => {
  setFilterExpanded(false);
  setParams(clearFilters);
  update();
  revealResults();
});
planningResultsBack?.addEventListener("click", () => {
  setFilterExpanded(false);
  setParams({ unlisted: "" });
  update();
  revealResults();
});
document.querySelector("#back-to-catalog").addEventListener("click", () => {
  setParams({ app: "", q: "", ...clearFilters }, "replaceState");
  update();
  search.focus();
});
function closeAppDetail() {
  if (backFromDialog(detail.id)) return;
  if (detailLessonDialog?.open) detailLessonDialog.close();
  setParams({ app: "" }, "replaceState");
  detail.close();
}
document.querySelector("#close").addEventListener("click", closeAppDetail);
detail.addEventListener("close", () => {
  if (detail.open) return;
  if (detailLessonDialog?.open) detailLessonDialog.close();
  detailApp = null;
  if (detailOpener && !movedToField()) (detailOpener.isConnected ? detailOpener : favoriteFilter).focus();
  detailOpener = null;
});
function closeOnBackdrop(dialog, close) {
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
  });
}

closeOnBackdrop(detail, closeAppDetail);
if (detailLessonDialog) closeOnBackdrop(detailLessonDialog, () => closeCatalogDialog(detailLessonDialog));
closeOnBackdrop(lessonTemplatesDialog, () => closeCatalogDialog(lessonTemplatesDialog));
closeOnBackdrop(savedSearchDialog, () => closeCatalogDialog(savedSearchDialog));
savedSearchDialog.addEventListener("close", () => {
  // Phones hide the button that opened the window once no saved search is left.
  if (document.activeElement === document.body) results.focus({ preventScroll: true });
});
closeOnBackdrop(previewDialog, () => closeCatalogDialog(previewDialog));
closeOnBackdrop(previewDemoDialog, () => closeCatalogDialog(previewDemoDialog));
if (studentQRDialog) closeOnBackdrop(studentQRDialog, () => closeCatalogDialog(studentQRDialog));
const introVideo = document.querySelector("#intro-video");
const videoStatus = document.querySelector("#video-status");
function openVideo() {
  // The poster is an image of its own, so it is not loaded with the page either.
  introVideo.poster = introVideo.dataset.poster;
  videoStatus.textContent = "";
  if (introVideo.error) introVideo.load();
  showCatalogDialog(videoDialog);
}
document.querySelector("#video-open").addEventListener("click", () => {
  openVideo();
  // If the browser does not start it, the play button of the video is still there.
  introVideo.play().catch(() => {});
});
introVideo.addEventListener("error", () => {
  videoStatus.textContent = "영상을 불러오지 못했어요. 인터넷 연결을 확인하고 창을 닫았다가 다시 열어 주세요.";
});
// The play key of a keyboard or headset still reaches the video after its window is closed.
introVideo.addEventListener("play", () => { if (!videoDialog.open) introVideo.pause(); });
introVideo.addEventListener("playing", () => { videoStatus.textContent = ""; });
videoDialog.addEventListener("close", () => {
  introVideo.pause();
  introVideo.currentTime = 0;
  // Going back from full screen would leave the page covered by the closed video.
  if (document.fullscreenElement === introVideo) document.exitFullscreen().then(() => {
    if (document.activeElement === document.body) document.querySelector("#video-open").focus({ preventScroll: true });
  }, () => {});
  videoStatus.textContent = "";
});
closeOnBackdrop(videoDialog, () => closeCatalogDialog(videoDialog));
const developerDialog = document.querySelector("#developer-dialog");
document.querySelector("#developer-open").addEventListener("click", () => showCatalogDialog(developerDialog));
closeOnBackdrop(developerDialog, () => closeCatalogDialog(developerDialog));
for (const button of developerDialog.querySelectorAll("[data-developer]")) {
  const creator = button.dataset.developer;
  button.textContent = `만든 앱 ${apps.filter(app => app.creator === creator).length}개 보기`;
  button.setAttribute("aria-label", `${creator} ${button.textContent}`);
  button.addEventListener("click", () => closeCatalogDialog(developerDialog, () => {
    setFilterExpanded(false);
    setParams({ ...clearFilters, q: "", creator });
    update();
    // Closing the dialog returns focus to the menu in the next frame; move to the list after that.
    requestAnimationFrame(() => {
      const title = document.querySelector("#cards .card h3");
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
      (resultsHead ?? title).scrollIntoView({ block: "start", behavior: "instant" });
    });
  }));
}

const feedbackDialog = document.querySelector("#feedback-dialog");
// Kept in two parts so that programs collecting addresses from pages find it less easily.
const feedbackEmail = ["gmlduqzhd", "naver.com"].join("@");
const feedbackStatus = feedbackDialog.querySelector(".copy-state");
const feedbackCopyValue = feedbackDialog.querySelector(".copy-value");

function feedbackLink(subject, app, lines) {
  const title = `[엽떡스쿨] ${subject}${app ? ` - ${app.title}` : ""}`;
  const body = [app ? `앱: ${app.title}` : "앱 이름(있으면): ", ...lines].join("\r\n");
  return `mailto:${feedbackEmail}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

function openFeedback(app = null) {
  const name = document.querySelector("#feedback-app");
  name.textContent = app?.title ?? "";
  name.hidden = !app;
  document.querySelector("#feedback-problem").href = feedbackLink("안 되는 점", app,
    ["사용한 기기(휴대폰, 태블릿, PC): ", "", "어떤 점이 안 되나요?", ""]);
  document.querySelector("#feedback-wish").href = feedbackLink("바라는 점", app, ["", "어떤 점을 바라시나요?", ""]);
  document.querySelector("#feedback-email").textContent = feedbackEmail;
  feedbackStatus.textContent = "";
  feedbackCopyValue.hidden = true;
  showCatalogDialog(feedbackDialog, app ? { appId: app.id } : {});
}
document.querySelector("#feedback-open").addEventListener("click", () => openFeedback());
document.querySelector("#detail-feedback").addEventListener("click", () => openFeedback(detailApp));
document.querySelector("#feedback-copy").addEventListener("click", () => {
  feedbackCopyValue.hidden = true;
  copyTextWithFeedback(feedbackEmail, "메일 주소를 복사했습니다.", feedbackStatus, feedbackCopyValue, () => feedbackDialog.open);
});
closeOnBackdrop(feedbackDialog, () => closeCatalogDialog(feedbackDialog));
if (sharedLessonDialog) closeOnBackdrop(sharedLessonDialog, closeSharedLesson);

for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    if (dialog === detail) closeAppDetail();
    else if (dialog === sharedLessonDialog) closeSharedLesson();
    else if (dialog === lessonDialog) requestLessonExit(true);
    else closeCatalogDialog(dialog);
  });
}
document.addEventListener("submit", event => {
  if (event.defaultPrevented || event.target.getAttribute("method") !== "dialog") return;
  const dialog = event.target.closest("dialog");
  if (!dialog) return;
  event.preventDefault();
  closeCatalogDialog(dialog);
});

function restoreDialog(entry) {
  const app = byId.get(entry.appId);
  switch (entry.id) {
    case "detail": updateAppDetail(); break;
    case "detail-lesson-dialog": openDetailLessonPicker(entry.stepKey); break;
    case "lesson-bundles-dialog":
      openLessonBundles(entry.lessonId);
      if (entry.lessonId) focusLessonBundle(entry.lessonId);
      break;
    case "lesson-presentation-dialog":
      if (typeof entry.classId === "string") activeLessonClasses.set(entry.lessonId, entry.classId);
      openLessonPresentation(entry.lessonId);
      if (!lessonPresentationDialog.open) requestAnimationFrame(() => backFromDialog(lessonPresentationDialog.id));
      break;
    case "lesson-resume-dialog": openLessonResumePicker(entry.lessonId); break;
    case "lesson-qr-focus-dialog":
      lessonPresentationFrame.querySelector(".lesson-qr-focus-open:not([hidden])")?.click();
      if (!lessonQRFocusDialog.open) requestAnimationFrame(() => backFromDialog(lessonQRFocusDialog.id));
      break;
    case "lesson-backup-dialog":
      if (pendingLessonBackup) showCatalogDialog(lessonBackupDialog);
      else requestAnimationFrame(() => backFromDialog(lessonBackupDialog.id));
      break;
    case "lesson-templates-dialog": openLessonTemplates(); break;
    case "lesson-exit-dialog":
      if (!lessonEditor.hidden) requestLessonExit(entry.closeLesson);
      break;
    case "quick-dialog": openQuickDialog(); break;
    case "saved-search-dialog": openSavedSearches(); break;
    case "preview-dialog": if (app) showPreview(app); break;
    case "preview-demo-dialog": if (app) showPreviewDemo(app); break;
    case "share-dialog": if (app) openShare(app, null, resolveLessonStep(entry.stepKey)?.activity); break;
    case "lesson-qr-dialog":
      if (app) showStudentQR(resolveLessonStep(entry.stepKey) ?? { app }, shareDialog.open ? shareStudentQR : lessonList.querySelector(".lesson-bundle[open] .lesson-show-qr"));
      break;
    case "video-dialog": openVideo(); break;
    case "feedback-dialog": openFeedback(app); break;
    case "developer-dialog": showCatalogDialog(developerDialog); break;
    case "homepage-qr": window.YSQr?.open(); break;
    case "install-guide": window.YSInstall?.showGuide?.(); break;
  }
}

// Focus returns a moment after a dialog closes. Someone who is already typing in a field of the page keeps their place.
function movedToField() {
  const focused = document.activeElement;
  return focused?.matches("input, textarea, select") && !focused.closest("dialog");
}

function syncCatalogHistory() {
  const wanted = history.state?.catalogDialogs ?? [];
  let keep = 0;
  while (keep < dialogPath.length && keep < wanted.length) {
    const current = dialogPath[keep];
    const next = wanted[keep];
    if (current.id !== next.id || current.appId !== next.appId || current.lessonId !== next.lessonId
      || current.classId !== next.classId || current.stepKey !== next.stepKey) break;
    keep++;
  }
  const closing = dialogPath.slice(keep);
  if (closing.some(entry => entry.id === lessonDialog.id) && !lessonEditor.hidden && hasLessonChanges()
    && pushDialogPath(dialogPath, lastCatalogURL)) {
    pendingDialogBack = null;
    requestLessonExit(true);
    return;
  }

  const opener = dialogOpeners.get(closing[0]?.id);
  for (const { id } of closing.reverse()) {
    dialogOpeners.delete(id);
    if (customDialogClosers.has(id)) {
      const close = customDialogClosers.get(id);
      customDialogClosers.delete(id);
      close();
    } else {
      document.getElementById(id)?.close();
    }
  }
  dialogPath = wanted;
  const previous = new URL(lastCatalogURL).searchParams;
  const next = new URLSearchParams(location.search);
  const appChanged = previous.get("app") !== next.get("app");
  previous.delete("app");
  next.delete("app");
  lastCatalogURL = location.href;
  fallbackParams = null;
  if (previous.toString() !== next.toString()) {
    setFilterExpanded(false);
    update();
  } else if (appChanged) {
    updateAppDetail();
  }
  restoringDialogs = true;
  try {
    for (const entry of wanted.slice(keep)) restoreDialog(entry);
  } finally {
    restoringDialogs = false;
  }
  if (opener?.isConnected && wanted.length === keep) {
    // Restore focus after the browser has applied the history entry's own focus state.
    requestAnimationFrame(() => {
      if (!movedToField() && dialogPath === wanted && opener.isConnected) opener.focus({ preventScroll: true });
    });
  }
  const pending = pendingDialogBack;
  pendingDialogBack = null;
  if (pending && !wanted.some(entry => entry.id === pending.id)) pending.afterClose?.();
}

window.addEventListener("popstate", syncCatalogHistory);
window.addEventListener("storage", event => {
  const { key } = event;
  if (key?.startsWith(savedSearchPrefix)) {
    renderSavedSearches();
    return;
  }
  if (key?.startsWith(lessonDraftPrefix)) {
    if (lessonDialog.open && lessonEditor.hidden) renderLessonDrafts(document.querySelector("#lesson-library-drafts"), readLessonDrafts());
    else if (lessonDialog.open && !activeLessonDraft) openLessonEditor(editingLesson);
    return;
  }
  if (key?.startsWith(lessonPrefix)) {
    prepareSavedLessonQRCodes();
    renderRecentLesson();
    if (lessonDialog.open && lessonEditor.hidden) renderLessonList();
    if (lessonPresentationDialog.open && key === lessonPrefix + presentedLesson?.id) {
      const lesson = readLessonBundle(key);
      if (lesson?.steps.length && !lesson.archived) openLessonPresentation(lesson.id, false);
      else closeCatalogDialog(lessonPresentationDialog);
    }
    return;
  }
  if (key?.startsWith(lessonTimerPrefix)) {
    const belongsTo = id => key === lessonTimerPrefix + id || key.startsWith(lessonTimerPrefix + id + ":");
    for (const [id, refresh] of lessonRunRefreshers) if (belongsTo(id)) refresh();
    if (presentedLesson && belongsTo(presentedLesson.id)) presentedLesson.refresh();
    return;
  }
  if (key?.startsWith(lessonSessionHistoryPrefix) || key?.startsWith(lessonChecklistPrefix)) {
    if (lessonDialog.open && lessonEditor.hidden) {
      for (const [id, refresh] of lessonRunRefreshers) {
        if (key === lessonChecklistPrefix + id || key.startsWith(lessonChecklistPrefix + id + ":")
          || key === lessonSessionHistoryPrefix + id) refresh();
      }
      if (showingArchivedLessons && key.startsWith(lessonSessionHistoryPrefix)) renderLessonList();
    }
    const checklistKey = presentedLesson && lessonChecklistPrefix + presentedLesson.id;
    if (checklistKey && (key === checklistKey || key.startsWith(checklistKey + ":")
      || key === lessonSessionHistoryPrefix + presentedLesson.id)) presentedLesson.refresh();
    return;
  }
  if (key?.startsWith(lessonClassPrefix) || key?.startsWith(lessonProgressPrefix)) {
    renderRecentLesson();
    if (lessonDialog.open && lessonEditor.hidden) {
      for (const [lessonId, refresh] of lessonRunRefreshers) {
        const progressKey = lessonProgressKey(lessonId, "");
        if (key === progressKey || key.startsWith(progressKey + ":") || key.startsWith(lessonClassKeyPrefix(lessonId))) refresh();
      }
      if (presentedLesson) {
        const progressKey = lessonProgressKey(presentedLesson.id, "");
        if (key === progressKey || key.startsWith(progressKey + ":") || key.startsWith(lessonClassKeyPrefix(presentedLesson.id))) {
          presentedLesson.refresh();
        }
      }
    }
    return;
  }
  if (key !== favoriteKey && key !== pinKey && key !== null) return;
  favorites = readFavorites();
  pinnedApps = readPins();
  renderQuickApps();
  if (key === null) {
    renderRecentLesson();
    activeLessonClasses.clear();
    if (lessonDialog.open && lessonEditor.hidden) renderLessonList();
    if (lessonPresentationDialog.open) closeCatalogDialog(lessonPresentationDialog);
  }
  update();
});
document.querySelector("#recommended-name").textContent = recommendations.title;
renderRecommendedApps(document.querySelector("#recommended-list"), recommendedApps.map(id => byId.get(id)));
renderQuickApps();
renderRecentLesson();
renderSavedSearches();
update();
prepareSavedLessonQRCodes();
window.addEventListener("online", () => prepareSavedLessonQRCodes());
window.addEventListener("focus", () => {
  document.querySelectorAll(".lesson-run").forEach(run => run.dispatchEvent(new Event("lessonactivitytabschange")));
});
for (const eventName of ["online", "offline"]) {
  window.addEventListener(eventName, () => {
    document.querySelectorAll(".lesson-run").forEach(run => run.dispatchEvent(new Event("lessonconnectionchange")));
  });
}
loadPublishedCatalogStatus();
syncCatalogHistory();
restoreLessonReturn();
window.addEventListener("pageshow", event => {
  if (event.persisted || !lessonDialog.open) restoreLessonReturn();
});
