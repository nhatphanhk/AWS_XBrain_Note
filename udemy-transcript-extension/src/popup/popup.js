const SETTINGS_STORAGE_KEY = 'udemyTranscriptSettings';

const els = {
  refreshBtn: document.getElementById('refreshBtn'),
  statusBanner: document.getElementById('statusBanner'),
  courseCard: document.getElementById('courseCard'),
  courseTitle: document.getElementById('courseTitle'),
  courseStats: document.getElementById('courseStats'),
  courseIdBadge: document.getElementById('courseIdBadge'),
  configPanel: document.getElementById('configPanel'),
  localeSelect: document.getElementById('localeSelect'),
  formatSelect: document.getElementById('formatSelect'),
  downloadModeSelect: document.getElementById('downloadModeSelect'),
  delayInput: document.getElementById('delayInput'),
  preferManualChk: document.getElementById('preferManualChk'),
  includeMergedChk: document.getElementById('includeMergedChk'),
  curriculumPanel: document.getElementById('curriculumPanel'),
  searchInput: document.getElementById('searchInput'),
  selectAllBtn: document.getElementById('selectAllBtn'),
  selectNoneBtn: document.getElementById('selectNoneBtn'),
  selectedSummary: document.getElementById('selectedSummary'),
  sectionsContainer: document.getElementById('sectionsContainer'),
  progressPanel: document.getElementById('progressPanel'),
  progressStatusLabel: document.getElementById('progressStatusLabel'),
  progressNumbers: document.getElementById('progressNumbers'),
  progressBarFill: document.getElementById('progressBarFill'),
  currentLectureLabel: document.getElementById('currentLectureLabel'),
  cntDownloaded: document.getElementById('cntDownloaded'),
  cntSkipped: document.getElementById('cntSkipped'),
  cntFailed: document.getElementById('cntFailed'),
  logBox: document.getElementById('logBox'),
  startBtn: document.getElementById('startBtn'),
  runningControls: document.getElementById('runningControls'),
  pauseResumeBtn: document.getElementById('pauseResumeBtn'),
  cancelBtn: document.getElementById('cancelBtn'),
  resetBtn: document.getElementById('resetBtn'),
};

let curriculumData = null;
const selectedLectureIds = new Set();

function showBanner(message, type = 'info') {
  els.statusBanner.textContent = message;
  els.statusBanner.className = `banner ${type}`;
}

function hideBanner() {
  els.statusBanner.className = 'banner hidden';
}

async function restoreSettings() {
  try {
    const res = await chrome.storage.local.get(SETTINGS_STORAGE_KEY);
    const saved = res[SETTINGS_STORAGE_KEY];
    if (!saved) return;
    if (saved.format) els.formatSelect.value = saved.format;
    if (saved.downloadMode) els.downloadModeSelect.value = saved.downloadMode;
    if (saved.delayMs !== undefined) els.delayInput.value = saved.delayMs;
    if (saved.preferManual !== undefined) els.preferManualChk.checked = saved.preferManual;
    if (saved.includeMerged !== undefined) els.includeMergedChk.checked = saved.includeMerged;
    if (saved.locale) els.localeSelect.dataset.savedLocale = saved.locale;
  } catch {
    // Ignore storage read error
  }
}

async function saveSettings() {
  const settings = {
    locale: els.localeSelect.value,
    format: els.formatSelect.value,
    downloadMode: els.downloadModeSelect.value,
    delayMs: Number(els.delayInput.value) || 350,
    preferManual: els.preferManualChk.checked,
    includeMerged: els.includeMergedChk.checked,
  };
  await chrome.storage.local.set({ [SETTINGS_STORAGE_KEY]: settings }).catch(() => {});
}

function populateLocales(availableLocales) {
  els.localeSelect.innerHTML = '';
  const list =
    availableLocales && availableLocales.length > 0
      ? availableLocales
      : [
          { locale: 'en_US', title: 'English (US)' },
          { locale: 'en', title: 'English' },
          { locale: 'vi_VN', title: 'Tiếng Việt' },
        ];

  for (const loc of list) {
    const opt = document.createElement('option');
    opt.value = loc.locale;
    opt.textContent = `${loc.title} (${loc.locale})`;
    els.localeSelect.appendChild(opt);
  }

  const savedLocale = els.localeSelect.dataset.savedLocale;
  if (savedLocale && list.some((l) => l.locale === savedLocale)) {
    els.localeSelect.value = savedLocale;
  }
}

function updateSelectedSummary() {
  const total = curriculumData?.totalLectures || 0;
  const count = selectedLectureIds.size;
  els.selectedSummary.textContent = `Đã chọn: ${count} / ${total} video`;
  els.startBtn.disabled = count === 0;
  els.startBtn.textContent =
    count > 0 ? `Bắt đầu tải (${count} video)` : 'Hãy chọn ít nhất 1 video';
}

function renderSections(filterText = '') {
  if (!curriculumData) return;
  const query = filterText.trim().toLowerCase();
  els.sectionsContainer.innerHTML = '';

  for (const section of curriculumData.sections) {
    const sectionMatches = section.title.toLowerCase().includes(query);
    const visibleLectures = query && !sectionMatches
      ? section.lectures.filter((l) => l.title.toLowerCase().includes(query))
      : section.lectures;

    if (visibleLectures.length === 0) continue;

    const group = document.createElement('div');
    group.className = 'section-group';

    const header = document.createElement('div');
    header.className = 'section-header';

    const left = document.createElement('label');
    left.className = 'section-header-left';

    const secChk = document.createElement('input');
    secChk.type = 'checkbox';
    const allInSectionSelected = section.lectures.every((l) => selectedLectureIds.has(l.id));
    const someInSectionSelected = section.lectures.some((l) => selectedLectureIds.has(l.id));
    secChk.checked = allInSectionSelected;
    secChk.indeterminate = !allInSectionSelected && someInSectionSelected;

    const secTitle = document.createElement('span');
    secTitle.className = 'section-title-text';
    secTitle.textContent = `${String(section.index).padStart(2, '0')}. ${section.title} (${section.lectures.length})`;
    secTitle.title = secTitle.textContent;

    left.append(secChk, secTitle);

    const collapseBtn = document.createElement('button');
    collapseBtn.type = 'button';
    collapseBtn.className = 'toggle-collapse';
    collapseBtn.textContent = query ? '▾' : '▸';

    header.append(left, collapseBtn);

    const listEl = document.createElement('div');
    listEl.className = query ? 'lectures-list' : 'lectures-list hidden';

    collapseBtn.addEventListener('click', () => {
      const isHidden = listEl.classList.toggle('hidden');
      collapseBtn.textContent = isHidden ? '▸' : '▾';
    });

    const lectureCheckboxes = [];
    for (const lec of visibleLectures) {
      const itemLabel = document.createElement('label');
      itemLabel.className = 'lecture-item';

      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = selectedLectureIds.has(lec.id);
      chk.addEventListener('change', () => {
        if (chk.checked) {
          selectedLectureIds.add(lec.id);
        } else {
          selectedLectureIds.delete(lec.id);
        }
        const allChecked = section.lectures.every((l) => selectedLectureIds.has(l.id));
        const someChecked = section.lectures.some((l) => selectedLectureIds.has(l.id));
        secChk.checked = allChecked;
        secChk.indeterminate = !allChecked && someChecked;
        updateSelectedSummary();
      });

      const titleSpan = document.createElement('span');
      const idxText = String(lec.objectIndex ?? lec.displayIndex).padStart(3, '0');
      titleSpan.textContent = `${idxText} - ${lec.title}`;

      itemLabel.append(chk, titleSpan);
      listEl.appendChild(itemLabel);
      lectureCheckboxes.push({ chk, id: lec.id });
    }

    secChk.addEventListener('change', () => {
      const targetChecked = secChk.checked;
      for (const lec of section.lectures) {
        if (targetChecked) {
          selectedLectureIds.add(lec.id);
        } else {
          selectedLectureIds.delete(lec.id);
        }
      }
      for (const pair of lectureCheckboxes) {
        pair.chk.checked = targetChecked;
      }
      secChk.indeterminate = false;
      updateSelectedSummary();
    });

    group.append(header, listEl);
    els.sectionsContainer.appendChild(group);
  }
}

function showConfigMode() {
  els.progressPanel.classList.add('hidden');
  els.runningControls.classList.add('hidden');
  els.resetBtn.classList.add('hidden');

  if (curriculumData) {
    els.courseCard.classList.remove('hidden');
    els.configPanel.classList.remove('hidden');
    els.curriculumPanel.classList.remove('hidden');
    els.startBtn.classList.remove('hidden');
  }
}

function renderProgressState(state) {
  const activeStatuses = ['running', 'paused', 'completed', 'cancelled', 'error'];
  if (!state || !activeStatuses.includes(state.status)) {
    showConfigMode();
    return;
  }

  els.configPanel.classList.add('hidden');
  els.curriculumPanel.classList.add('hidden');
  els.startBtn.classList.add('hidden');
  els.progressPanel.classList.remove('hidden');

  if (state.courseTitle) {
    els.courseCard.classList.remove('hidden');
    els.courseTitle.textContent = state.courseTitle;
    els.courseIdBadge.textContent = `ID: ${state.courseId || '—'}`;
  }

  const total = state.total || 0;
  const completed = state.completed || 0;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const statusTextMap = {
    running: 'Đang tải transcript...',
    paused: 'Đang tạm dừng',
    completed: 'Hoàn tất tải xuống!',
    cancelled: 'Đã hủy tiến trình',
    error: `Lỗi: ${state.errorMessage || 'Không xác định'}`,
  };

  els.progressStatusLabel.textContent = statusTextMap[state.status] || state.status;
  els.progressNumbers.textContent = `${completed} / ${total} (${pct}%)`;
  els.progressBarFill.style.width = `${pct}%`;
  els.currentLectureLabel.textContent = state.currentTitle
    ? `Đang xử lý: ${state.currentTitle}`
    : '';
  els.cntDownloaded.textContent = state.downloaded || 0;
  els.cntSkipped.textContent = state.skipped || 0;
  els.cntFailed.textContent = state.failed || 0;

  els.logBox.innerHTML = '';
  for (const entry of state.logs || []) {
    const line = document.createElement('div');
    line.className = `log-line ${entry.level || 'info'}`;
    line.textContent = `[${entry.time}] ${entry.message}`;
    els.logBox.appendChild(line);
  }

  if (state.status === 'running' || state.status === 'paused') {
    els.runningControls.classList.remove('hidden');
    els.resetBtn.classList.add('hidden');
    els.pauseResumeBtn.textContent = state.status === 'paused' ? 'Tiếp tục' : 'Tạm dừng';
  } else {
    els.runningControls.classList.add('hidden');
    els.resetBtn.classList.remove('hidden');
  }
}

async function loadCurriculum() {
  hideBanner();
  showBanner('Đang đọc thông tin khóa học từ Udemy...', 'info');
  els.courseCard.classList.add('hidden');
  els.configPanel.classList.add('hidden');
  els.curriculumPanel.classList.add('hidden');
  els.startBtn.classList.add('hidden');

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url || !/https:\/\/[^/]*udemy\.com\/course\//i.test(tab.url)) {
    showBanner(
      'Vui lòng mở trang một khóa học Udemy (https://www.udemy.com/course/...) và đảm bảo bạn đã đăng nhập.',
      'error'
    );
    return;
  }

  const resp = await chrome.runtime.sendMessage({
    type: 'LOAD_CURRICULUM',
    tabId: tab.id,
  });

  if (!resp?.ok) {
    showBanner(
      `Không thể tải danh sách bài giảng: ${resp?.error || 'Hãy thử tải lại trang Udemy và đăng nhập.'}`,
      'error'
    );
    return;
  }

  hideBanner();
  curriculumData = resp.data;
  selectedLectureIds.clear();
  for (const sec of curriculumData.sections) {
    for (const lec of sec.lectures) {
      selectedLectureIds.add(lec.id);
    }
  }

  els.courseTitle.textContent = curriculumData.course.courseTitle;
  els.courseStats.textContent = `${curriculumData.sections.length} chương · ${curriculumData.totalLectures} video`;
  els.courseIdBadge.textContent = `ID: ${curriculumData.course.courseId}`;

  populateLocales(curriculumData.availableLocales);
  renderSections(els.searchInput.value);
  updateSelectedSummary();
  showConfigMode();
}

function bindEvents() {
  els.refreshBtn.addEventListener('click', () => {
    loadCurriculum();
  });

  [
    els.localeSelect,
    els.formatSelect,
    els.downloadModeSelect,
    els.delayInput,
    els.preferManualChk,
    els.includeMergedChk,
  ].forEach((el) => el.addEventListener('change', saveSettings));

  els.searchInput.addEventListener('input', () => {
    renderSections(els.searchInput.value);
  });

  els.selectAllBtn.addEventListener('click', () => {
    if (!curriculumData) return;
    for (const sec of curriculumData.sections) {
      for (const lec of sec.lectures) {
        selectedLectureIds.add(lec.id);
      }
    }
    renderSections(els.searchInput.value);
    updateSelectedSummary();
  });

  els.selectNoneBtn.addEventListener('click', () => {
    selectedLectureIds.clear();
    renderSections(els.searchInput.value);
    updateSelectedSummary();
  });

  els.startBtn.addEventListener('click', async () => {
    if (!curriculumData || selectedLectureIds.size === 0) return;
    await saveSettings();

    const items = [];
    for (const sec of curriculumData.sections) {
      for (const lec of sec.lectures) {
        if (selectedLectureIds.has(lec.id)) {
          items.push({
            sectionIndex: sec.index,
            sectionTitle: sec.title,
            lecture: lec,
          });
        }
      }
    }

    const resp = await chrome.runtime.sendMessage({
      type: 'START_DOWNLOAD',
      payload: {
        course: curriculumData.course,
        items,
        options: {
          locale: els.localeSelect.value,
          format: els.formatSelect.value,
          downloadMode: els.downloadModeSelect.value,
          includeMerged: els.includeMergedChk.checked,
          preferManual: els.preferManualChk.checked,
          delayMs: Math.max(0, Number(els.delayInput.value) || 350),
        },
      },
    });

    if (!resp?.ok) {
      showBanner(resp?.error || 'Không thể bắt đầu tải.', 'error');
    }
  });

  els.pauseResumeBtn.addEventListener('click', async () => {
    const isPaused = els.pauseResumeBtn.textContent === 'Tiếp tục';
    const resp = await chrome.runtime.sendMessage({
      type: isPaused ? 'RESUME_DOWNLOAD' : 'PAUSE_DOWNLOAD',
    });
    if (resp?.state) {
      renderProgressState(resp.state);
    }
  });

  els.cancelBtn.addEventListener('click', async () => {
    await chrome.runtime.sendMessage({ type: 'CANCEL_DOWNLOAD' });
  });

  els.resetBtn.addEventListener('click', async () => {
    await chrome.runtime.sendMessage({ type: 'RESET_DOWNLOAD_STATE' });
    if (!curriculumData) {
      await loadCurriculum();
    } else {
      showConfigMode();
    }
  });

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg?.type === 'DOWNLOAD_PROGRESS' && msg.state) {
      renderProgressState(msg.state);
    }
  });
}

async function init() {
  await restoreSettings();
  bindEvents();

  const stateResp = await chrome.runtime
    .sendMessage({ type: 'GET_DOWNLOAD_STATE' })
    .catch(() => null);

  if (
    stateResp?.ok &&
    stateResp.state &&
    ['running', 'paused', 'completed', 'cancelled', 'error'].includes(stateResp.state.status)
  ) {
    renderProgressState(stateResp.state);
    return;
  }

  await loadCurriculum();
}

init();
