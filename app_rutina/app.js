(() => {
  const STORAGE_KEY = "rutina_semanal_state_v2";
  const LEGACY_STORAGE_KEY = "rutina_semanal_state_v1";

  // Estado principal de la aplicación
  let state = loadState();
  let selectedDayId = getTodayDayId();
  let activeFilter = "all";
  let activeAppTab = "routine"; // "routine" | "progress"
  let progressMetric = "weight"; // "weight" | "volume"
  let selectedProgressKey = "";
  let toastTimeout = null;

  // Estado temporal del editor de imágenes dentro del modal
  let modalDraftImages = [];

  // Estado del visor de movimiento (lightbox)
  const lightbox = {
    exercise: null,
    images: [],
    index: 0,
    playing: false,
    intervalId: null
  };

  // Estado del temporizador (basado en timestamp para mantenerse preciso en iOS Safari)
  const timer = {
    totalSeconds: 90,
    remainingSeconds: 90,
    running: false,
    finished: false,
    endTimeMs: null,
    intervalId: null,
    contextLabel: "Descanso"
  };

  let audioCtx = null;

  // Referencias al DOM
  const els = {
    todayDateLabel: document.getElementById("todayDateLabel"),
    goTodayBtn: document.getElementById("goTodayBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    openSettingsBtn: document.getElementById("openSettingsBtn"),
    routineTabBtn: document.getElementById("routineTabBtn"),
    progressTabBtn: document.getElementById("progressTabBtn"),
    dayNav: document.getElementById("dayNav"),
    dayTabs: document.getElementById("dayTabs"),
    routineView: document.getElementById("routineView"),
    dayHero: document.getElementById("dayHero"),
    dayBadges: document.getElementById("dayBadges"),
    dayTitle: document.getElementById("dayTitle"),
    daySubtitle: document.getElementById("daySubtitle"),
    addExerciseBtn: document.getElementById("addExerciseBtn"),
    filterBar: document.getElementById("filterBar"),
    betweenRestBanner: document.getElementById("betweenRestBanner"),
    betweenRestText: document.getElementById("betweenRestText"),
    coreReminder: document.getElementById("coreReminder"),
    coreReminderText: document.getElementById("coreReminderText"),
    exerciseList: document.getElementById("exerciseList"),

    // Vista Progreso / Gráficas
    progressView: document.getElementById("progressView"),
    progressExerciseSelect: document.getElementById("progressExerciseSelect"),
    metricWeightBtn: document.getElementById("metricWeightBtn"),
    metricVolumeBtn: document.getElementById("metricVolumeBtn"),
    progressStatsGrid: document.getElementById("progressStatsGrid"),
    progressChartTitle: document.getElementById("progressChartTitle"),
    progressChartSub: document.getElementById("progressChartSub"),
    progressChartContainer: document.getElementById("progressChartContainer"),
    progressLogForm: document.getElementById("progressLogForm"),
    logWeightInput: document.getElementById("logWeightInput"),
    logSetsInput: document.getElementById("logSetsInput"),
    logRepsInput: document.getElementById("logRepsInput"),
    logDateInput: document.getElementById("logDateInput"),
    progressSessionsCount: document.getElementById("progressSessionsCount"),
    progressSessionsList: document.getElementById("progressSessionsList"),

    // Temporizador
    timerDock: document.getElementById("timerDock"),
    timerProgressFill: document.getElementById("timerProgressFill"),
    timerPresetsToggle: document.getElementById("timerPresetsToggle"),
    timerContextLabel: document.getElementById("timerContextLabel"),
    timerDisplay: document.getElementById("timerDisplay"),
    timerMinusBtn: document.getElementById("timerMinusBtn"),
    timerPlayPauseBtn: document.getElementById("timerPlayPauseBtn"),
    timerPlusBtn: document.getElementById("timerPlusBtn"),
    timerResetBtn: document.getElementById("timerResetBtn"),
    timerSoundBtn: document.getElementById("timerSoundBtn"),
    timerPresetsDrawer: document.getElementById("timerPresetsDrawer"),

    // Modal de ejercicio
    exerciseModalBackdrop: document.getElementById("exerciseModalBackdrop"),
    exerciseModalTitle: document.getElementById("exerciseModalTitle"),
    closeExerciseModalBtn: document.getElementById("closeExerciseModalBtn"),
    cancelExerciseModalBtn: document.getElementById("cancelExerciseModalBtn"),
    deleteExerciseBtn: document.getElementById("deleteExerciseBtn"),
    exerciseForm: document.getElementById("exerciseForm"),
    exId: document.getElementById("exId"),
    exName: document.getElementById("exName"),
    exMuscleGroup: document.getElementById("exMuscleGroup"),
    exSetsReps: document.getElementById("exSetsReps"),
    exWeight: document.getElementById("exWeight"),
    exRestLabel: document.getElementById("exRestLabel"),
    exRestSeconds: document.getElementById("exRestSeconds"),
    exNotes: document.getElementById("exNotes"),
    exSessionNote: document.getElementById("exSessionNote"),
    modalImagesList: document.getElementById("modalImagesList"),
    addImagePresetSelect: document.getElementById("addImagePresetSelect"),
    addImageUrlInput: document.getElementById("addImageUrlInput"),
    addImageUrlBtn: document.getElementById("addImageUrlBtn"),
    addImageFileInput: document.getElementById("addImageFileInput"),

    // Lightbox de movimiento
    imageLightboxBackdrop: document.getElementById("imageLightboxBackdrop"),
    closeLightboxBtn: document.getElementById("closeLightboxBtn"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxPrevBtn: document.getElementById("lightboxPrevBtn"),
    lightboxNextBtn: document.getElementById("lightboxNextBtn"),
    lightboxStepCounter: document.getElementById("lightboxStepCounter"),
    lightboxCaptionText: document.getElementById("lightboxCaptionText"),
    lightboxControlsRow: document.getElementById("lightboxControlsRow"),
    lightboxDots: document.getElementById("lightboxDots"),
    lightboxPlayBtn: document.getElementById("lightboxPlayBtn"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxBadge: document.getElementById("lightboxBadge"),
    lightboxMeta: document.getElementById("lightboxMeta"),
    lightboxNote: document.getElementById("lightboxNote"),

    // Modal de ajustes
    settingsModalBackdrop: document.getElementById("settingsModalBackdrop"),
    closeSettingsModalBtn: document.getElementById("closeSettingsModalBtn"),
    exportBackupBtn: document.getElementById("exportBackupBtn"),
    copyBackupBtn: document.getElementById("copyBackupBtn"),
    importFileInput: document.getElementById("importFileInput"),
    restoreDefaultsBtn: document.getElementById("restoreDefaultsBtn"),

    // Modal temporizador guiado (Elasticidad)
    guidedTimerBackdrop: document.getElementById("guidedTimerBackdrop"),
    closeGuidedModalBtn: document.getElementById("closeGuidedModalBtn"),
    guidedTimerTitle: document.getElementById("guidedTimerTitle"),
    guidedPhaseCard: document.getElementById("guidedPhaseCard"),
    guidedPhaseLabel: document.getElementById("guidedPhaseLabel"),
    guidedRoundLabel: document.getElementById("guidedRoundLabel"),
    guidedTimeDisplay: document.getElementById("guidedTimeDisplay"),
    guidedProgressFill: document.getElementById("guidedProgressFill"),
    guidedPlayPauseBtn: document.getElementById("guidedPlayPauseBtn"),
    guidedSkipBtn: document.getElementById("guidedSkipBtn"),
    guidedResetBtn: document.getElementById("guidedResetBtn"),
    guidedPresetsRow: document.getElementById("guidedPresetsRow"),
    guidedStretchInput: document.getElementById("guidedStretchInput"),
    guidedTransitionInput: document.getElementById("guidedTransitionInput"),
    guidedRoundsInput: document.getElementById("guidedRoundsInput"),

    // Toast
    toast: document.getElementById("toast")
  };

  // --- Inicialización ---
  function init() {
    applyTheme(state.theme);
    updateSoundButtonUI();
    populateMuscleGroupSelect();
    populateImagePresetSelect();
    els.coreReminderText.textContent = CORE_REMINDER_TEXT;
    if (els.betweenRestText && typeof BETWEEN_EXERCISES_REST_TEXT === "string") {
      els.betweenRestText.textContent = BETWEEN_EXERCISES_REST_TEXT;
    }
    if (els.logDateInput) {
      els.logDateInput.value = getLocalTodayDateStr();
    }
    renderTodayDate();
    bindEvents();
    renderAll();
    updateTimerUI();
  }

  function sanitizeSessionLogs(rawLogs) {
    if (!Array.isArray(rawLogs)) return [];
    return rawLogs
      .filter(
        (l) =>
          l &&
          typeof l.exerciseKey === "string" &&
          typeof l.date === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(l.date) &&
          Number.isFinite(Number(l.weightKg)) &&
          Number(l.weightKg) > 0
      )
      .map((l) => {
        const weightKg = Math.round(Number(l.weightKg) * 100) / 100;
        const sets = Math.max(1, Math.round(Number(l.sets) || 3));
        const reps = Math.max(1, Math.round(Number(l.reps) || 10));
        return {
          id: String(l.id || `log-${l.date}-${Math.random().toString(36).slice(2, 7)}`),
          exerciseKey: l.exerciseKey,
          exerciseName: String(l.exerciseName || l.exerciseKey),
          date: l.date,
          weightKg,
          sets,
          reps,
          volume: Math.round(sets * reps * weightKg)
        };
      });
  }

  function cloneDefaultDays() {
    return JSON.parse(JSON.stringify(DEFAULT_ROUTINE.days));
  }

  function createFreshState(theme = "light", soundEnabled = true) {
    return {
      version: DEFAULT_ROUTINE.version,
      theme,
      themeMigratedV2: true,
      soundEnabled,
      days: cloneDefaultDays(),
      sessionLogs: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.days) || parsed.days.length !== 7) {
          return createFreshState();
        }
        const migrated = {
          version: DEFAULT_ROUTINE.version,
          theme: parsed.theme === "dark" ? "dark" : "light",
          themeMigratedV2: true,
          soundEnabled: parsed.soundEnabled !== false,
          days: parsed.days,
          sessionLogs: sanitizeSessionLogs(parsed.sessionLogs)
        };
        migrateExerciseSequences(migrated.days);
        migrated.days.forEach((d) => {
          (d.exercises || []).forEach((ex) => {
            if (ex.name === "Curl femoral sentado o tumbado") {
              ex.name = "Curl femoral tumbado o sentado";
            }
          });
        });
        migrated.sessionLogs.forEach((l) => {
          if (l.exerciseKey === "curl femoral sentado o tumbado") {
            l.exerciseKey = "curl femoral tumbado o sentado";
            l.exerciseName = "Curl femoral tumbado o sentado";
          }
        });
        return migrated;
      }

      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        const fresh = createFreshState(
          legacy && legacy.theme === "dark" ? "dark" : "light",
          legacy ? legacy.soundEnabled !== false : true
        );
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        } catch {
          // ignore
        }
        return fresh;
      }
      return createFreshState();
    } catch {
      return createFreshState();
    }
  }

  function migrateExerciseSequences(savedDays) {
    const byId = new Map();
    const byName = new Map();
    DEFAULT_ROUTINE.days.forEach((d) => {
      d.exercises.forEach((ex) => {
        if (Array.isArray(ex.images) && ex.images.length > 0) {
          byId.set(ex.id, ex.images);
          byName.set(ex.name.trim().toLowerCase(), ex.images);
        }
      });
    });

    let updated = false;
    savedDays.forEach((day) => {
      if (!Array.isArray(day.exercises)) return;
      day.exercises.forEach((ex) => {
        if (!Array.isArray(ex.images) || ex.images.length === 0) {
          const defaultSeq =
            byId.get(ex.id) || byName.get((ex.name || "").trim().toLowerCase());
          if (defaultSeq) {
            ex.images = JSON.parse(JSON.stringify(defaultSeq));
            delete ex.image;
            updated = true;
          } else if (typeof ex.image === "string" && ex.image.trim()) {
            ex.images = [{ src: ex.image.trim(), caption: "Movimiento" }];
            delete ex.image;
            updated = true;
          } else {
            ex.images = [];
          }
        }
      });
    });

    return updated;
  }

  function getExerciseImages(exercise) {
    if (Array.isArray(exercise.images)) {
      return exercise.images.filter((item) => item && item.src);
    }
    if (typeof exercise.image === "string" && exercise.image.trim()) {
      return [{ src: exercise.image.trim(), caption: "Movimiento" }];
    }
    return [];
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("No se pudo guardar en el almacenamiento local.");
    }
  }

  function getTodayDayId() {
    const jsDay = new Date().getDay(); // 0=Dom ... 6=Sáb
    const found = state.days.find((d) => d.dayIndex === jsDay);
    return found ? found.id : "lunes";
  }

  function getSelectedDay() {
    return state.days.find((d) => d.id === selectedDayId) || state.days[0];
  }

  // --- Renderizado ---
  function renderTodayDate() {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long"
    }).format(now);
    els.todayDateLabel.textContent = formatted;
  }

  function renderAll() {
    renderAppTabVisibility();
    renderDayTabs();
    renderDayHero();
    renderBetweenRestBanner();
    renderCoreReminder();
    renderExercises();
    populateProgressExerciseSelect();
    renderProgressView();
  }

  function renderAppTabVisibility() {
    const isProgress = activeAppTab === "progress";
    if (els.routineView) els.routineView.hidden = isProgress;
    if (els.progressView) els.progressView.hidden = !isProgress;
    if (els.dayNav) els.dayNav.hidden = isProgress;
    if (els.goTodayBtn) els.goTodayBtn.hidden = isProgress;
    if (els.timerDock) els.timerDock.hidden = isProgress;

    if (els.routineTabBtn) {
      els.routineTabBtn.classList.toggle("active", !isProgress);
      els.routineTabBtn.setAttribute("aria-selected", String(!isProgress));
    }
    if (els.progressTabBtn) {
      els.progressTabBtn.classList.toggle("active", isProgress);
      els.progressTabBtn.setAttribute("aria-selected", String(isProgress));
    }
  }

  function renderBetweenRestBanner() {
    if (!els.betweenRestBanner) return;
    const day = getSelectedDay();
    const show = !day.isRestDay && day.exercises.length > 0 && day.type === "strength";
    els.betweenRestBanner.hidden = !show;
  }

  function renderDayTabs() {
    const todayId = getTodayDayId();
    els.dayTabs.innerHTML = "";

    state.days.forEach((day) => {
      const isSelected = day.id === selectedDayId;
      const isToday = day.id === todayId;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isSelected));
      btn.className = "day-tab";
      if (isSelected) btn.classList.add("active");
      if (isToday) btn.classList.add("is-today-tab");

      btn.innerHTML = `
        <span class="day-tab-short">${escapeHtml(day.shortName)}</span>
        <span class="day-tab-indicator">
          ${isToday ? `<span class="day-dot is-today"></span>` : ""}
        </span>
      `;

      btn.addEventListener("click", () => {
        selectedDayId = day.id;
        activeFilter = "all";
        renderAll();
      });

      els.dayTabs.appendChild(btn);
    });
  }

  function renderDayHero() {
    const day = getSelectedDay();
    const isToday = day.id === getTodayDayId();

    const badges = [];
    if (isToday) {
      badges.push(`<span class="day-pill today">Hoy</span>`);
    }

    const typeLabels = {
      strength: "Entrenamiento de fuerza",
      mobility: "Descanso activo · Movilidad",
      optional: "Sesión opcional",
      rest: "Descanso y recuperación"
    };
    const badgeType = day.type || "strength";
    els.dayHero.className = `day-hero type-${badgeType}`;
    badges.push(`<span class="day-pill ${badgeType}">${typeLabels[badgeType] || "Entrenamiento"}</span>`);
    els.dayBadges.innerHTML = badges.join("");

    els.dayTitle.textContent = `${day.name} — ${day.title}`;
    els.daySubtitle.textContent = day.subtitle || "";

    renderFilterBar(day);
  }

  function renderFilterBar(day) {
    els.filterBar.innerHTML = "";
    if (day.exercises.length === 0) {
      els.filterBar.hidden = true;
      return;
    }

    const categories = new Set(
      day.exercises.map((ex) => (MUSCLE_GROUPS[ex.muscleGroup] || MUSCLE_GROUPS.pecho).category)
    );

    if (categories.size <= 1) {
      els.filterBar.hidden = true;
      activeFilter = "all";
      return;
    }

    els.filterBar.hidden = false;
    const filterDefs = [{ id: "all", label: `Todos (${day.exercises.length})` }];

    if (categories.has("fuerza")) {
      const count = day.exercises.filter((ex) => (MUSCLE_GROUPS[ex.muscleGroup]?.category || "fuerza") === "fuerza").length;
      filterDefs.push({ id: "fuerza", label: `Fuerza (${count})` });
    }
    if (categories.has("movilidad")) {
      const count = day.exercises.filter((ex) => MUSCLE_GROUPS[ex.muscleGroup]?.category === "movilidad").length;
      filterDefs.push({ id: "movilidad", label: `Movilidad (${count})` });
    }
    if (categories.has("core")) {
      const count = day.exercises.filter((ex) => MUSCLE_GROUPS[ex.muscleGroup]?.category === "core").length;
      filterDefs.push({ id: "core", label: `Core / Definición (${count})` });
    }

    if (!filterDefs.some((f) => f.id === activeFilter)) {
      activeFilter = "all";
    }

    filterDefs.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip" + (activeFilter === f.id ? " active" : "");
      btn.textContent = f.label;
      btn.addEventListener("click", () => {
        activeFilter = f.id;
        renderFilterBar(day);
        renderCoreReminder();
        renderExercises();
      });
      els.filterBar.appendChild(btn);
    });
  }

  function renderCoreReminder() {
    const day = getSelectedDay();
    const dayHasCore =
      Boolean(day.hasCore) || day.exercises.some((ex) => ex.muscleGroup === "core");
    const shouldShow = dayHasCore && (activeFilter === "all" || activeFilter === "core");
    els.coreReminder.hidden = !shouldShow;
  }

  function renderExercises() {
    const day = getSelectedDay();
    els.exerciseList.innerHTML = "";

    if (day.exercises.length === 0) {
      const suggestions = day.restSuggestions || [
        "Día libre para recuperar articulaciones y sistema nervioso.",
        "Puedes añadir movilidad ligera o cualquier ejercicio si decides entrenar."
      ];

      const restCard = document.createElement("article");
      restCard.className = "rest-day-card";
      restCard.innerHTML = `
        <div class="rest-day-header">
          <div class="rest-day-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
            </svg>
          </div>
          <div>
            <h3>Recuperación y actividad ligera opcional</h3>
            <p>El descanso es parte del progreso y ayuda a cuidar hombros, espalda y cadera.</p>
          </div>
        </div>
        <ul class="rest-suggestions">
          ${suggestions.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ul>
      `;
      els.exerciseList.appendChild(restCard);
      return;
    }

    const filtered = day.exercises.filter((ex) => {
      if (activeFilter === "all") return true;
      const cat = MUSCLE_GROUPS[ex.muscleGroup]?.category || "fuerza";
      return cat === activeFilter;
    });

    if (filtered.length === 0) {
      els.exerciseList.innerHTML = `
        <div class="empty-filter-state">
          No hay ejercicios en esta categoría para ${escapeHtml(day.name)}.
        </div>
      `;
      return;
    }

    filtered.forEach((exercise) => {
      const realIndex = day.exercises.findIndex((e) => e.id === exercise.id);
      const card = buildExerciseCard(day, exercise, realIndex, day.exercises.length);
      els.exerciseList.appendChild(card);
    });
  }

  function buildExerciseCard(day, exercise, index, totalCount) {
    const group = MUSCLE_GROUPS[exercise.muscleGroup] || MUSCLE_GROUPS.pecho;
    const images = getExerciseImages(exercise);
    const isCautionNote =
      /molestia|hombro|lumbar|dolor|fallo|alternativa/i.test(exercise.notes || "");

    const stripColsClass =
      images.length === 1 ? "cols-1" : images.length >= 3 ? "cols-3" : "";

    const galleryHtml =
      images.length > 0
        ? `
        <div class="motion-gallery-block">
          <div class="motion-gallery-head">
            <span class="motion-gallery-label">Movimiento (${images.length} ${images.length === 1 ? "imagen" : "fases"})</span>
            ${
              images.length > 1
                ? `
              <button type="button" class="motion-play-btn" title="Ver animación paso a paso">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.14v14l11-7-11-7z"/>
                </svg>
                Ver movimiento
              </button>
            `
                : ""
            }
          </div>
          <div class="motion-strip ${stripColsClass}">
            ${images
              .map(
                (img, idx) => `
              <button type="button" class="motion-frame" data-frame-index="${idx}" aria-label="Ver fase ${idx + 1} de ${escapeAttr(exercise.name)}">
                <div class="motion-frame-media">
                  <img src="${escapeAttr(img.src)}" alt="${escapeAttr(img.caption || exercise.name)}" loading="lazy" />
                  <span class="motion-step-pill">${idx + 1}/${images.length}</span>
                </div>
                ${
                  img.caption
                    ? `<span class="motion-frame-caption">${escapeHtml(img.caption)}</span>`
                    : ""
                }
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const card = document.createElement("article");
    card.className = `exercise-card accent-${group.color}`;
    card.dataset.exerciseId = exercise.id;

    const historyHtml = renderWeightHistoryHtml(exercise);
    const prKg = group.category !== "movilidad" ? getExercisePrKg(exercise.name) : null;
    const prChipHtml =
      prKg !== null
        ? `<span class="pr-chip" title="Mejor marca histórica registrada">PR: ${escapeHtml(formatNumEs(prKg))} kg</span>`
        : "";
    const guidedBtnHtml =
      group.category === "movilidad"
        ? `<button type="button" class="guided-chip-btn" title="Abrir temporizador guiado por intervalos">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.14v14l11-7-11-7z"/>
            </svg>
            Modo guiado
          </button>`
        : "";

    card.innerHTML = `
      <div class="exercise-card-top">
        <div class="exercise-heading">
          <div class="exercise-title-row">
            <h3 class="exercise-name">${escapeHtml(exercise.name)}</h3>
            <span class="muscle-badge muscle-${group.color}">${escapeHtml(group.label)}</span>
          </div>

          <div class="exercise-meta-row">
            <span class="meta-chip">${escapeHtml(exercise.setsReps || "3 series")}</span>
            <button type="button" class="rest-chip-btn ${exercise.restType ? `rest-${escapeAttr(exercise.restType)}` : ""}" title="Iniciar temporizador con este descanso">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="13" r="8"/>
                <path d="M12 9v4l2.5 1.5"/>
                <path d="M9 2h6"/>
              </svg>
              Descanso ${escapeHtml(exercise.restLabel || `${exercise.restSeconds || 60}s`)}
            </button>
            ${prChipHtml}
            ${guidedBtnHtml}
          </div>
        </div>

        <div class="card-tools">
          <button type="button" class="card-tool-btn move-up-btn" aria-label="Subir ejercicio" title="Subir" ${index === 0 ? "disabled style='opacity:.3;pointer-events:none;'" : ""}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m18 15-6-6-6 6"/>
            </svg>
          </button>
          <button type="button" class="card-tool-btn move-down-btn" aria-label="Bajar ejercicio" title="Bajar" ${index === totalCount - 1 ? "disabled style='opacity:.3;pointer-events:none;'" : ""}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>
          <button type="button" class="card-tool-btn edit-ex-btn" aria-label="Editar ejercicio" title="Editar ejercicio">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
          </button>
        </div>
      </div>

      ${galleryHtml}

      <div class="quick-edit-grid">
        <div class="weight-inline-group">
          <label class="inline-field">
            <span class="inline-field-label">Peso</span>
            <input type="text" class="inline-input weight-input" value="${escapeAttr(exercise.weight || "")}" placeholder="Añadir peso..." />
          </label>
          ${
            group.category !== "movilidad"
              ? `<button type="button" class="btn-log-today" title="Registrar sesión de hoy con este peso">Registrar hoy</button>`
              : ""
          }
        </div>
        <label class="inline-field">
          <span class="inline-field-label">Nota</span>
          <input type="text" class="inline-input note-input session-note-input" value="${escapeAttr(exercise.sessionNote || "")}" placeholder="Nota rápida (sensaciones, subir peso...)" />
        </label>
      </div>

      <div class="weight-history-slot">${historyHtml}</div>

      ${
        exercise.notes
          ? `
        <div class="tech-note${isCautionNote ? " caution" : ""}">
          <div><span class="tech-note-tag">Técnica:</span> ${escapeHtml(exercise.notes)}</div>
        </div>
      `
          : ""
      }
    `;

    // Eventos de galería de movimiento
    card.querySelectorAll(".motion-frame").forEach((frameBtn) => {
      const frameIndex = Number(frameBtn.dataset.frameIndex) || 0;
      frameBtn.addEventListener("click", () => {
        openImageLightbox(exercise, frameIndex, false);
      });
    });

    const playBtn = card.querySelector(".motion-play-btn");
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        openImageLightbox(exercise, 0, true);
      });
    }

    // Botón de descanso directo en la tarjeta
    card.querySelector(".rest-chip-btn").addEventListener("click", () => {
      const restSec = Number(exercise.restSeconds) || 60;
      loadTimerDuration(restSec, exercise.name, true);
      showToast(`Temporizador iniciado: ${formatTime(restSec)}`);
    });

    const guidedBtn = card.querySelector(".guided-chip-btn");
    if (guidedBtn) {
      guidedBtn.addEventListener("click", () => {
        openGuidedTimerModal(exercise);
      });
    }

    // Edición rápida de peso y nota (con historial automático al confirmar cambio)
    const weightInput = card.querySelector(".weight-input");
    const historySlot = card.querySelector(".weight-history-slot");
    let weightBeforeFocus = (exercise.weight || "").trim();

    weightInput.addEventListener("focus", () => {
      weightBeforeFocus = (exercise.weight || "").trim();
    });

    weightInput.addEventListener("input", (e) => {
      exercise.weight = e.target.value;
      saveState();
    });

    weightInput.addEventListener("change", () => {
      const changed = recordWeightChange(exercise, weightBeforeFocus, exercise.weight);
      const logged = recordExerciseSessionLog(exercise, exercise.weight);
      if (changed || logged) {
        saveState();
        historySlot.innerHTML = renderWeightHistoryHtml(exercise);
        updateCardPrChip(card, exercise, group.category);
        weightBeforeFocus = (exercise.weight || "").trim();
        renderProgressView();
        showToast("Peso guardado en tu historial");
      }
    });

    const logTodayBtn = card.querySelector(".btn-log-today");
    if (logTodayBtn) {
      logTodayBtn.addEventListener("click", () => {
        const numericWeight = parseMaxNumericWeight(exercise.weight);
        if (numericWeight === null) {
          showToast("Escribe un peso en kg para registrar la sesión");
          weightInput.focus();
          return;
        }
        recordWeightChange(exercise, weightBeforeFocus, exercise.weight);
        recordExerciseSessionLog(exercise, exercise.weight, { forceConfirm: true });
        saveState();
        historySlot.innerHTML = renderWeightHistoryHtml(exercise);
        updateCardPrChip(card, exercise, group.category);
        weightBeforeFocus = (exercise.weight || "").trim();
        renderProgressView();
        showToast(`Sesión de hoy registrada (${formatNumEs(numericWeight)} kg)`);
      });
    }

    card.querySelector(".session-note-input").addEventListener("input", (e) => {
      exercise.sessionNote = e.target.value;
      saveState();
    });

    // Reordenar
    const moveUpBtn = card.querySelector(".move-up-btn");
    if (moveUpBtn) {
      moveUpBtn.addEventListener("click", () => moveExercise(day, index, -1));
    }
    const moveDownBtn = card.querySelector(".move-down-btn");
    if (moveDownBtn) {
      moveDownBtn.addEventListener("click", () => moveExercise(day, index, 1));
    }

    // Editar ejercicio
    card.querySelector(".edit-ex-btn").addEventListener("click", () => {
      openExerciseModal(exercise);
    });

    return card;
  }

  function moveExercise(day, index, direction) {
    const target = index + direction;
    if (target < 0 || target >= day.exercises.length) return;
    const temp = day.exercises[index];
    day.exercises[index] = day.exercises[target];
    day.exercises[target] = temp;
    saveState();
    renderExercises();
  }

  // --- Lightbox de movimiento multi-imagen ---
  function openImageLightbox(exercise, startIndex = 0, autoPlay = false) {
    const imgs = getExerciseImages(exercise);
    if (imgs.length === 0) return;

    stopLightboxAutoPlay();
    lightbox.exercise = exercise;
    lightbox.images = imgs;
    lightbox.index = Math.max(0, Math.min(imgs.length - 1, startIndex));

    const group = MUSCLE_GROUPS[exercise.muscleGroup] || MUSCLE_GROUPS.pecho;
    els.lightboxTitle.textContent = exercise.name;
    els.lightboxBadge.textContent = group.label;
    els.lightboxBadge.className = `muscle-badge muscle-${group.color}`;

    const parts = [
      exercise.setsReps,
      exercise.weight,
      exercise.restLabel ? `Descanso ${exercise.restLabel}` : ""
    ].filter(Boolean);
    els.lightboxMeta.textContent = parts.join(" · ");
    els.lightboxNote.textContent = exercise.notes || "";
    els.lightboxNote.hidden = !exercise.notes;

    const multi = imgs.length > 1;
    els.lightboxPrevBtn.hidden = !multi;
    els.lightboxNextBtn.hidden = !multi;
    els.lightboxControlsRow.hidden = !multi;

    renderLightboxFrame();
    els.imageLightboxBackdrop.hidden = false;

    if (autoPlay && multi) {
      startLightboxAutoPlay();
    }
  }

  function renderLightboxFrame() {
    const current = lightbox.images[lightbox.index];
    if (!current) return;
    els.lightboxImg.src = current.src;
    els.lightboxImg.alt = current.caption || lightbox.exercise?.name || "";
    els.lightboxStepCounter.textContent = `${lightbox.index + 1} / ${lightbox.images.length}`;
    els.lightboxCaptionText.textContent = current.caption || `Fase ${lightbox.index + 1}`;

    els.lightboxDots.innerHTML = "";
    lightbox.images.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "lightbox-dot" + (idx === lightbox.index ? " active" : "");
      dot.setAttribute("aria-label", `Ir a fase ${idx + 1}`);
      dot.addEventListener("click", () => {
        lightbox.index = idx;
        renderLightboxFrame();
      });
      els.lightboxDots.appendChild(dot);
    });
  }

  function stepLightbox(delta) {
    if (lightbox.images.length <= 1) return;
    lightbox.index = (lightbox.index + delta + lightbox.images.length) % lightbox.images.length;
    renderLightboxFrame();
  }

  function startLightboxAutoPlay() {
    if (lightbox.images.length <= 1) return;
    stopLightboxAutoPlay();
    lightbox.playing = true;
    updateLightboxPlayBtnUI();
    lightbox.intervalId = window.setInterval(() => {
      stepLightbox(1);
    }, 1250);
  }

  function stopLightboxAutoPlay() {
    if (lightbox.intervalId !== null) {
      clearInterval(lightbox.intervalId);
      lightbox.intervalId = null;
    }
    lightbox.playing = false;
    updateLightboxPlayBtnUI();
  }

  function updateLightboxPlayBtnUI() {
    if (lightbox.playing) {
      els.lightboxPlayBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" rx="1"/>
          <rect x="14" y="4" width="4" height="16" rx="1"/>
        </svg>
        Pausar
      `;
    } else {
      els.lightboxPlayBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5.14v14l11-7-11-7z"/>
        </svg>
        Animar movimiento
      `;
    }
  }

  function closeImageLightbox() {
    stopLightboxAutoPlay();
    els.imageLightboxBackdrop.hidden = true;
  }

  // --- Modal Crear / Editar ejercicio ---
  function populateMuscleGroupSelect() {
    els.exMuscleGroup.innerHTML = Object.entries(MUSCLE_GROUPS)
      .map(([key, cfg]) => `<option value="${key}">${escapeHtml(cfg.label)}</option>`)
      .join("");
  }

  function populateImagePresetSelect() {
    const library = Array.isArray(EXERCISE_IMAGE_LIBRARY) ? EXERCISE_IMAGE_LIBRARY : [];
    const options = [
      `<option value="">+ Elegir ilustración de la biblioteca...</option>`,
      ...library.map(
        (item) => `<option value="${escapeAttr(item.path)}">${escapeHtml(item.label)}</option>`
      )
    ];
    els.addImagePresetSelect.innerHTML = options.join("");
  }

  function renderModalImagesList() {
    els.modalImagesList.innerHTML = "";
    if (modalDraftImages.length === 0) {
      els.modalImagesList.innerHTML = `<span class="drawer-caption">Sin imágenes todavía. Añade una o varias fases debajo.</span>`;
      return;
    }

    modalDraftImages.forEach((img, idx) => {
      const row = document.createElement("div");
      row.className = "modal-image-item";
      row.innerHTML = `
        <img class="modal-image-thumb" src="${escapeAttr(img.src)}" alt="Fase ${idx + 1}" />
        <input type="text" class="modal-image-caption-input" value="${escapeAttr(img.caption || "")}" placeholder="Descripción de la fase (ej: 1. Inicio)" />
        <button type="button" class="card-tool-btn remove-img-btn" aria-label="Quitar imagen" title="Quitar imagen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>
      `;

      row.querySelector(".modal-image-caption-input").addEventListener("input", (e) => {
        modalDraftImages[idx].caption = e.target.value;
      });

      row.querySelector(".remove-img-btn").addEventListener("click", () => {
        modalDraftImages.splice(idx, 1);
        renderModalImagesList();
      });

      els.modalImagesList.appendChild(row);
    });
  }

  function openExerciseModal(exercise = null) {
    const isEdit = Boolean(exercise);
    els.exerciseModalTitle.textContent = isEdit ? "Editar ejercicio" : "Añadir ejercicio";
    els.deleteExerciseBtn.hidden = !isEdit;

    els.exId.value = isEdit ? exercise.id : "";
    els.exName.value = isEdit ? exercise.name : "";
    els.exMuscleGroup.value = isEdit ? exercise.muscleGroup || "pecho" : "pecho";
    els.exSetsReps.value = isEdit ? exercise.setsReps || "" : "3 series × 10-12 reps";
    els.exWeight.value = isEdit ? exercise.weight || "" : "";
    els.exRestLabel.value = isEdit ? exercise.restLabel || "" : "60s";
    els.exRestSeconds.value = isEdit ? exercise.restSeconds || 60 : 60;
    els.exNotes.value = isEdit ? exercise.notes || "" : "";
    els.exSessionNote.value = isEdit ? exercise.sessionNote || "" : "";

    modalDraftImages = isEdit
      ? JSON.parse(JSON.stringify(getExerciseImages(exercise)))
      : [];
    els.addImagePresetSelect.value = "";
    els.addImageUrlInput.value = "";
    renderModalImagesList();

    els.exerciseModalBackdrop.hidden = false;
    setTimeout(() => els.exName.focus(), 40);
  }

  function closeExerciseModal() {
    els.exerciseModalBackdrop.hidden = true;
  }

  function handleSaveExercise(e) {
    e.preventDefault();
    const day = getSelectedDay();
    const id = els.exId.value.trim();
    const name = els.exName.value.trim();
    if (!name) return;

    const restSeconds = Math.max(10, Math.min(600, Number(els.exRestSeconds.value) || 60));
    const restLabel = els.exRestLabel.value.trim() || `${restSeconds}s`;

    const cleanImages = modalDraftImages
      .filter((img) => img && img.src && img.src.trim())
      .map((img, i) => ({
        src: img.src.trim(),
        caption: (img.caption || "").trim() || `${i + 1}. Fase ${i + 1}`
      }));

    const payload = {
      name,
      muscleGroup: els.exMuscleGroup.value,
      images: cleanImages,
      setsReps: els.exSetsReps.value.trim() || "3 series",
      weight: els.exWeight.value.trim(),
      restLabel,
      restSeconds,
      notes: els.exNotes.value.trim(),
      sessionNote: els.exSessionNote.value.trim()
    };

    if (id) {
      const existing = day.exercises.find((ex) => ex.id === id);
      if (existing) {
        const prevWeight = (existing.weight || "").trim();
        Object.assign(existing, payload);
        recordWeightChange(existing, prevWeight, payload.weight);
        if (prevWeight !== payload.weight.trim()) {
          recordExerciseSessionLog(existing, payload.weight);
        }
        delete existing.image;
      }
      showToast("Ejercicio actualizado");
    } else {
      const newEx = {
        id: `${day.id}-${Date.now()}`,
        ...payload
      };
      day.exercises.push(newEx);
      if (newEx.muscleGroup === "core") {
        day.hasCore = true;
      }
      recordExerciseSessionLog(newEx, payload.weight);
      showToast("Ejercicio añadido");
    }

    saveState();
    closeExerciseModal();
    renderAll();
  }

  function handleDeleteExercise() {
    const day = getSelectedDay();
    const id = els.exId.value.trim();
    if (!id) return;
    const ex = day.exercises.find((item) => item.id === id);
    if (!ex) return;

    if (!window.confirm(`¿Eliminar "${ex.name}" de ${day.name}?`)) return;

    day.exercises = day.exercises.filter((item) => item.id !== id);
    saveState();
    closeExerciseModal();
    renderAll();
    showToast("Ejercicio eliminado");
  }

  // --- Temporizador de descanso ---
  function formatTime(totalSec) {
    const safe = Math.max(0, Math.ceil(totalSec));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function loadTimerDuration(seconds, label = "Descanso", autoStart = false) {
    stopTimerInterval();
    timer.totalSeconds = Math.max(10, seconds);
    timer.remainingSeconds = timer.totalSeconds;
    timer.finished = false;
    timer.running = false;
    timer.contextLabel = label || "Descanso";

    if (autoStart) {
      startTimer();
    } else {
      updateTimerUI();
    }
  }

  function startTimer() {
    if (timer.remainingSeconds <= 0) {
      timer.remainingSeconds = timer.totalSeconds;
    }
    unlockAudioContext();
    timer.finished = false;
    timer.running = true;
    timer.endTimeMs = Date.now() + timer.remainingSeconds * 1000;
    stopTimerInterval();

    timer.intervalId = window.setInterval(tickTimer, 200);
    updateTimerUI();
  }

  function pauseTimer() {
    if (!timer.running) return;
    const leftMs = Math.max(0, timer.endTimeMs - Date.now());
    timer.remainingSeconds = Math.ceil(leftMs / 1000);
    timer.running = false;
    stopTimerInterval();
    updateTimerUI();
  }

  function resetTimer() {
    stopTimerInterval();
    timer.running = false;
    timer.finished = false;
    timer.remainingSeconds = timer.totalSeconds;
    updateTimerUI();
  }

  function adjustTimer(deltaSeconds) {
    if (timer.running) {
      const leftMs = Math.max(0, timer.endTimeMs - Date.now());
      const nextSec = Math.max(5, Math.ceil(leftMs / 1000) + deltaSeconds);
      timer.remainingSeconds = nextSec;
      timer.totalSeconds = Math.max(timer.totalSeconds, nextSec);
      timer.endTimeMs = Date.now() + nextSec * 1000;
    } else {
      const nextSec = Math.max(5, timer.remainingSeconds + deltaSeconds);
      timer.remainingSeconds = nextSec;
      timer.totalSeconds = nextSec;
      timer.finished = false;
    }
    updateTimerUI();
  }

  function tickTimer() {
    if (!timer.running) return;
    const leftMs = timer.endTimeMs - Date.now();
    if (leftMs <= 0) {
      timer.remainingSeconds = 0;
      timer.running = false;
      timer.finished = true;
      stopTimerInterval();
      updateTimerUI();
      notifyTimerFinished();
      return;
    }
    timer.remainingSeconds = Math.ceil(leftMs / 1000);
    updateTimerUI();
  }

  function stopTimerInterval() {
    if (timer.intervalId !== null) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
    }
  }

  function updateTimerUI() {
    els.timerDisplay.textContent = formatTime(timer.remainingSeconds);
    els.timerContextLabel.textContent = timer.finished
      ? "¡Descanso completado!"
      : timer.contextLabel;

    els.timerDock.classList.toggle("running", timer.running);
    els.timerDock.classList.toggle("finished", timer.finished);

    const ratio =
      timer.totalSeconds > 0
        ? Math.max(0, Math.min(1, timer.remainingSeconds / timer.totalSeconds))
        : 0;
    els.timerProgressFill.style.width = `${ratio * 100}%`;
  }

  function unlockAudioContext() {
    if (!state.soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function notifyTimerFinished() {
    showToast("¡Descanso terminado! Listo para la siguiente serie");
    if (navigator.vibrate) {
      navigator.vibrate([180, 90, 180]);
    }
    if (!state.soundEnabled) return;

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes = [659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.14);
        gain.gain.setValueAtTime(0.001, now + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.16, now + i * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.18);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 0.19);
      });
    } catch {
      // Silencioso si el navegador bloquea audio
    }
  }

  // --- Tema y ajustes ---
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0c1222" : "#2563eb");
    }
  }

  function updateSoundButtonUI() {
    els.timerSoundBtn.classList.toggle("muted", !state.soundEnabled);
    els.timerSoundBtn.setAttribute(
      "title",
      state.soundEnabled ? "Sonido activado" : "Sonido silenciado"
    );
  }

  function openSettingsModal() {
    els.settingsModalBackdrop.hidden = false;
  }

  function closeSettingsModal() {
    els.settingsModalBackdrop.hidden = true;
  }

  function exportBackupFile() {
    const dateStamp = getLocalTodayDateStr();
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mi-rutina-backup-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Copia de seguridad descargada");
  }

  async function copyBackupToClipboard() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(state, null, 2));
      showToast("Datos copiados al portapapeles");
    } catch {
      showToast("No se pudo copiar automáticamente; usa Descargar copia");
    }
  }

  function handleImportFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.days) || parsed.days.length !== 7) {
          throw new Error("Formato inválido");
        }
        state = {
          version: DEFAULT_ROUTINE.version,
          theme: parsed.theme === "light" ? "light" : "dark",
          themeMigratedV2: true,
          soundEnabled: parsed.soundEnabled !== false,
          days: parsed.days,
          sessionLogs: sanitizeSessionLogs(parsed.sessionLogs)
        };
        migrateExerciseSequences(state.days);
        saveState();
        applyTheme(state.theme);
        updateSoundButtonUI();
        closeSettingsModal();
        renderAll();
        showToast("Copia de seguridad restaurada");
      } catch {
        showToast("El archivo no es una copia válida de la rutina");
      } finally {
        els.importFileInput.value = "";
      }
    };
    reader.readAsText(file);
  }

  // --- Eventos globales ---
  function bindEvents() {
    els.goTodayBtn.addEventListener("click", () => {
      selectedDayId = getTodayDayId();
      activeFilter = "all";
      renderAll();
      showToast(`Mostrando hoy (${getSelectedDay().name})`);
    });

    els.themeToggleBtn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme(state.theme);
      saveState();
    });

    els.openSettingsBtn.addEventListener("click", openSettingsModal);
    els.closeSettingsModalBtn.addEventListener("click", closeSettingsModal);
    els.settingsModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.settingsModalBackdrop) closeSettingsModal();
    });

    els.addExerciseBtn.addEventListener("click", () => openExerciseModal(null));

    // Formulario de ejercicio
    els.exerciseForm.addEventListener("submit", handleSaveExercise);
    els.closeExerciseModalBtn.addEventListener("click", closeExerciseModal);
    els.cancelExerciseModalBtn.addEventListener("click", closeExerciseModal);
    els.deleteExerciseBtn.addEventListener("click", handleDeleteExercise);
    els.exerciseModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.exerciseModalBackdrop) closeExerciseModal();
    });

    // Añadir imágenes en el modal
    els.addImagePresetSelect.addEventListener("change", () => {
      const val = els.addImagePresetSelect.value;
      if (!val) return;
      const selectedOption = els.addImagePresetSelect.options[els.addImagePresetSelect.selectedIndex];
      modalDraftImages.push({
        src: val,
        caption: `${modalDraftImages.length + 1}. ${selectedOption?.textContent || "Fase"}`
      });
      els.addImagePresetSelect.value = "";
      renderModalImagesList();
    });

    els.addImageUrlBtn.addEventListener("click", () => {
      const url = els.addImageUrlInput.value.trim();
      if (!url) return;
      modalDraftImages.push({
        src: url,
        caption: `${modalDraftImages.length + 1}. Fase ${modalDraftImages.length + 1}`
      });
      els.addImageUrlInput.value = "";
      renderModalImagesList();
    });

    els.addImageFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      compressImageFileToDataUrl(file, 640, 0.8)
        .then((dataUrl) => {
          modalDraftImages.push({
            src: dataUrl,
            caption: `${modalDraftImages.length + 1}. Fase ${modalDraftImages.length + 1}`
          });
          renderModalImagesList();
          showToast("Imagen añadida");
        })
        .catch(() => {
          showToast("No se pudo procesar la imagen seleccionada");
        })
        .finally(() => {
          els.addImageFileInput.value = "";
        });
    });

    // Lightbox de movimiento
    els.closeLightboxBtn.addEventListener("click", closeImageLightbox);
    els.imageLightboxBackdrop.addEventListener("click", (e) => {
      if (e.target === els.imageLightboxBackdrop) closeImageLightbox();
    });
    els.lightboxPrevBtn.addEventListener("click", () => {
      stopLightboxAutoPlay();
      stepLightbox(-1);
    });
    els.lightboxNextBtn.addEventListener("click", () => {
      stopLightboxAutoPlay();
      stepLightbox(1);
    });
    els.lightboxPlayBtn.addEventListener("click", () => {
      if (lightbox.playing) {
        stopLightboxAutoPlay();
      } else {
        startLightboxAutoPlay();
      }
    });

    // Cambio entre pestañas Rutina / Progreso
    if (els.routineTabBtn) {
      els.routineTabBtn.addEventListener("click", () => {
        activeAppTab = "routine";
        renderAppTabVisibility();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    if (els.progressTabBtn) {
      els.progressTabBtn.addEventListener("click", () => {
        activeAppTab = "progress";
        populateProgressExerciseSelect();
        renderProgressView();
        renderAppTabVisibility();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    if (els.progressExerciseSelect) {
      els.progressExerciseSelect.addEventListener("change", () => {
        selectedProgressKey = els.progressExerciseSelect.value;
        prefillProgressLogForm();
        renderProgressView();
      });
    }
    [els.metricWeightBtn, els.metricVolumeBtn].forEach((btn) => {
      if (!btn) return;
      btn.addEventListener("click", () => {
        progressMetric = btn.dataset.metric === "volume" ? "volume" : "weight";
        els.metricWeightBtn.classList.toggle("active", progressMetric === "weight");
        els.metricVolumeBtn.classList.toggle("active", progressMetric === "volume");
        renderProgressView();
      });
    });
    if (els.progressLogForm) {
      els.progressLogForm.addEventListener("submit", handleSaveProgressLog);
    }

    // Ajustes y copias
    els.exportBackupBtn.addEventListener("click", exportBackupFile);
    els.copyBackupBtn.addEventListener("click", copyBackupToClipboard);
    els.importFileInput.addEventListener("change", handleImportFile);

    els.restoreDefaultsBtn.addEventListener("click", () => {
      if (!window.confirm("¿Restaurar la rutina original? Se perderán los ejercicios y pesos personalizados.")) return;
      state.days = cloneDefaultDays();
      saveState();
      closeSettingsModal();
      renderAll();
      showToast("Rutina original restaurada");
    });

    // Controles del temporizador
    els.timerPlayPauseBtn.addEventListener("click", () => {
      if (timer.running) {
        pauseTimer();
      } else {
        startTimer();
      }
    });

    els.timerResetBtn.addEventListener("click", resetTimer);
    els.timerMinusBtn.addEventListener("click", () => adjustTimer(-15));
    els.timerPlusBtn.addEventListener("click", () => adjustTimer(15));

    els.timerSoundBtn.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      saveState();
      updateSoundButtonUI();
      showToast(state.soundEnabled ? "Aviso sonoro activado" : "Aviso sonoro silenciado");
    });

    els.timerPresetsToggle.addEventListener("click", () => {
      const willOpen = els.timerPresetsDrawer.hidden;
      els.timerPresetsDrawer.hidden = !willOpen;
      els.timerPresetsToggle.setAttribute("aria-expanded", String(willOpen));
    });

    els.timerPresetsDrawer.querySelectorAll(".preset-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const seconds = Number(chip.dataset.seconds) || 60;
        loadTimerDuration(seconds, "Descanso rápido", true);
        els.timerPresetsDrawer.hidden = true;
        els.timerPresetsToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Teclado en escritorio
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeExerciseModal();
        closeSettingsModal();
        closeImageLightbox();
        closeGuidedTimerModal();
      } else if (!els.imageLightboxBackdrop.hidden) {
        if (e.key === "ArrowLeft") {
          stopLightboxAutoPlay();
          stepLightbox(-1);
        } else if (e.key === "ArrowRight") {
          stopLightboxAutoPlay();
          stepLightbox(1);
        }
      }
    });

    // Eventos del temporizador guiado (Elasticidad)
    if (els.closeGuidedModalBtn) {
      els.closeGuidedModalBtn.addEventListener("click", closeGuidedTimerModal);
    }
    if (els.guidedTimerBackdrop) {
      els.guidedTimerBackdrop.addEventListener("click", (e) => {
        if (e.target === els.guidedTimerBackdrop) closeGuidedTimerModal();
      });
    }
    if (els.guidedPlayPauseBtn) {
      els.guidedPlayPauseBtn.addEventListener("click", () => {
        if (guided.running) {
          pauseGuidedTimer();
        } else {
          startGuidedTimer();
        }
      });
    }
    if (els.guidedSkipBtn) {
      els.guidedSkipBtn.addEventListener("click", skipGuidedPhase);
    }
    if (els.guidedResetBtn) {
      els.guidedResetBtn.addEventListener("click", resetGuidedTimer);
    }
    if (els.guidedPresetsRow) {
      els.guidedPresetsRow.querySelectorAll(".guided-preset-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          els.guidedStretchInput.value = chip.dataset.sec || "45";
          syncGuidedConfigFromInputs();
        });
      });
    }
    [els.guidedStretchInput, els.guidedTransitionInput, els.guidedRoundsInput].forEach((inp) => {
      if (!inp) return;
      inp.addEventListener("change", syncGuidedConfigFromInputs);
    });

    // Sincronizar temporizador al volver a la pestaña en iPhone
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        if (timer.running) tickTimer();
        if (guided.running) tickGuidedTimer();
      }
    });
  }

  // --- Utilidades ---
  function formatShortDate(dateObj = new Date()) {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short"
    }).format(dateObj);
  }

  function recordWeightChange(exercise, previousValue, nextValue) {
    const prev = (previousValue || "").trim();
    const next = (nextValue || "").trim();
    if (!next || prev === next) return false;

    if (!Array.isArray(exercise.weightHistory)) {
      exercise.weightHistory = [];
    }

    if (exercise.weightHistory.length === 0 && prev) {
      exercise.weightHistory.push({ value: prev, date: "base" });
    }

    const last = exercise.weightHistory[exercise.weightHistory.length - 1];
    const todayLabel = formatShortDate();
    if (last && last.value === next && last.date === todayLabel) {
      return false;
    }

    exercise.weightHistory.push({ value: next, date: todayLabel });
    if (exercise.weightHistory.length > 5) {
      exercise.weightHistory = exercise.weightHistory.slice(-5);
    }
    return true;
  }

  // --- Progreso / Gráficas de marcas ---
  function getExercisePrKg(exerciseName) {
    const key = normalizeExerciseKey(exerciseName);
    if (!key || !Array.isArray(state.sessionLogs)) return null;
    let maxKg = null;
    state.sessionLogs.forEach((l) => {
      if (l.exerciseKey === key && Number.isFinite(l.weightKg)) {
        if (maxKg === null || l.weightKg > maxKg) maxKg = l.weightKg;
      }
    });
    return maxKg;
  }

  function updateCardPrChip(card, exercise, category) {
    if (!card || category === "movilidad") return;
    const metaRow = card.querySelector(".exercise-meta-row");
    if (!metaRow) return;
    const prKg = getExercisePrKg(exercise.name);
    let chip = metaRow.querySelector(".pr-chip");
    if (prKg === null) {
      if (chip) chip.remove();
      return;
    }
    if (!chip) {
      chip = document.createElement("span");
      chip.className = "pr-chip";
      chip.title = "Mejor marca histórica registrada";
      metaRow.appendChild(chip);
    }
    chip.textContent = `PR: ${formatNumEs(prKg)} kg`;
  }

  // --- Temporizador guiado por intervalos (Elasticidad) ---
  const guided = {
    stretchSec: 45,
    transitionSec: 10,
    totalRounds: 3,
    round: 1,
    phase: "stretch", // "stretch" | "transition" | "done"
    totalPhaseSeconds: 45,
    remainingSeconds: 45,
    running: false,
    endTimeMs: null,
    intervalId: null
  };

  function inferGuidedDefaults(exercise) {
    const text = String(exercise.setsReps || "");
    const setsMatch = text.match(/(\d+)\s*series?/i);
    let rounds = setsMatch ? parseInt(setsMatch[1], 10) : 3;
    if (/\/\s*pierna|por\s+pierna|por\s+lado/i.test(text)) {
      rounds = Math.min(12, Math.max(2, rounds * 2));
    }
    const secMatch = text.match(/(\d+)(?:\s*-\s*(\d+))?\s*s\b/i);
    let stretchSec = 45;
    if (secMatch) {
      const low = parseInt(secMatch[1], 10);
      stretchSec = low >= 30 ? low : 45;
    }
    return {
      stretchSec: Math.max(5, Math.min(300, stretchSec)),
      transitionSec: 10,
      rounds: Math.max(1, Math.min(20, rounds))
    };
  }

  function openGuidedTimerModal(exercise) {
    if (!els.guidedTimerBackdrop) return;
    stopGuidedInterval();
    const defs = inferGuidedDefaults(exercise);
    guided.stretchSec = defs.stretchSec;
    guided.transitionSec = defs.transitionSec;
    guided.totalRounds = defs.rounds;

    els.guidedTimerTitle.textContent = exercise.name;
    els.guidedStretchInput.value = String(defs.stretchSec);
    els.guidedTransitionInput.value = String(defs.transitionSec);
    els.guidedRoundsInput.value = String(defs.rounds);

    resetGuidedTimer();
    els.guidedTimerBackdrop.hidden = false;
  }

  function closeGuidedTimerModal() {
    if (!els.guidedTimerBackdrop) return;
    pauseGuidedTimer();
    els.guidedTimerBackdrop.hidden = true;
  }

  function syncGuidedConfigFromInputs() {
    guided.stretchSec = Math.max(5, Math.min(300, parseInt(els.guidedStretchInput.value, 10) || 45));
    guided.transitionSec = Math.max(0, Math.min(120, parseInt(els.guidedTransitionInput.value, 10) || 0));
    guided.totalRounds = Math.max(1, Math.min(20, parseInt(els.guidedRoundsInput.value, 10) || 3));
    els.guidedStretchInput.value = String(guided.stretchSec);
    els.guidedTransitionInput.value = String(guided.transitionSec);
    els.guidedRoundsInput.value = String(guided.totalRounds);
    if (!guided.running) {
      resetGuidedTimer();
    } else {
      updateGuidedUI();
    }
  }

  function resetGuidedTimer() {
    stopGuidedInterval();
    guided.running = false;
    guided.phase = "stretch";
    guided.round = 1;
    guided.totalPhaseSeconds = guided.stretchSec;
    guided.remainingSeconds = guided.stretchSec;
    guided.endTimeMs = null;
    updateGuidedUI();
  }

  function startGuidedTimer() {
    if (guided.phase === "done") {
      resetGuidedTimer();
    }
    unlockAudioContext();
    guided.running = true;
    guided.endTimeMs = Date.now() + guided.remainingSeconds * 1000;
    stopGuidedInterval();
    guided.intervalId = window.setInterval(tickGuidedTimer, 200);
    updateGuidedUI();
  }

  function pauseGuidedTimer() {
    if (!guided.running) return;
    const leftMs = Math.max(0, guided.endTimeMs - Date.now());
    guided.remainingSeconds = Math.ceil(leftMs / 1000);
    guided.running = false;
    stopGuidedInterval();
    updateGuidedUI();
  }

  function stopGuidedInterval() {
    if (guided.intervalId !== null) {
      clearInterval(guided.intervalId);
      guided.intervalId = null;
    }
  }

  function advanceGuidedPhase(fromUserSkip = false) {
    if (guided.phase === "stretch") {
      if (guided.round >= guided.totalRounds) {
        guided.phase = "done";
        guided.running = false;
        guided.remainingSeconds = 0;
        guided.totalPhaseSeconds = 1;
        stopGuidedInterval();
        updateGuidedUI();
        if (!fromUserSkip) notifyGuidedFinished();
        else showToast("Bloque de elasticidad completado");
        return;
      }
      if (guided.transitionSec > 0) {
        guided.phase = "transition";
        guided.totalPhaseSeconds = guided.transitionSec;
        guided.remainingSeconds = guided.transitionSec;
      } else {
        guided.round += 1;
        guided.phase = "stretch";
        guided.totalPhaseSeconds = guided.stretchSec;
        guided.remainingSeconds = guided.stretchSec;
      }
    } else if (guided.phase === "transition") {
      guided.round += 1;
      guided.phase = "stretch";
      guided.totalPhaseSeconds = guided.stretchSec;
      guided.remainingSeconds = guided.stretchSec;
    }

    if (guided.running) {
      guided.endTimeMs = Date.now() + guided.remainingSeconds * 1000;
    }
    if (!fromUserSkip) playGuidedPhaseBeep(guided.phase);
    updateGuidedUI();
  }

  function skipGuidedPhase() {
    if (guided.phase === "done") {
      resetGuidedTimer();
      return;
    }
    advanceGuidedPhase(true);
  }

  function tickGuidedTimer() {
    if (!guided.running) return;
    const leftMs = guided.endTimeMs - Date.now();
    if (leftMs <= 0) {
      advanceGuidedPhase(false);
      return;
    }
    guided.remainingSeconds = Math.ceil(leftMs / 1000);
    updateGuidedUI();
  }

  function playGuidedPhaseBeep(nextPhase) {
    if (navigator.vibrate) {
      navigator.vibrate(nextPhase === "stretch" ? [140] : [80, 60, 80]);
    }
    if (!state.soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(nextPhase === "stretch" ? 880 : 587.33, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.15, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch {
      // ignore
    }
  }

  function notifyGuidedFinished() {
    showToast("¡Estiramiento guiado completado!");
    if (navigator.vibrate) {
      navigator.vibrate([180, 90, 180]);
    }
    if (!state.soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      [659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.14);
        gain.gain.setValueAtTime(0.001, now + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.16, now + i * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.18);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 0.19);
      });
    } catch {
      // ignore
    }
  }

  function updateGuidedUI() {
    if (!els.guidedPhaseCard) return;
    els.guidedPhaseCard.className = `guided-phase-card phase-${guided.phase}`;

    if (guided.phase === "done") {
      els.guidedPhaseLabel.textContent = "¡Completado!";
      els.guidedRoundLabel.textContent = `${guided.totalRounds} de ${guided.totalRounds} rondas`;
    } else if (guided.phase === "transition") {
      els.guidedPhaseLabel.textContent = "Cambia / Prepárate";
      els.guidedRoundLabel.textContent = `Siguiente: Ronda ${guided.round + 1} de ${guided.totalRounds}`;
    } else {
      els.guidedPhaseLabel.textContent = "Estira";
      els.guidedRoundLabel.textContent = `Ronda ${guided.round} de ${guided.totalRounds}`;
    }

    els.guidedTimeDisplay.textContent = formatTime(guided.remainingSeconds);
    const ratio =
      guided.totalPhaseSeconds > 0
        ? Math.max(0, Math.min(1, guided.remainingSeconds / guided.totalPhaseSeconds))
        : 0;
    els.guidedProgressFill.style.width = `${ratio * 100}%`;

    els.guidedPlayPauseBtn.textContent = guided.running
      ? "Pausar"
      : guided.phase === "done"
      ? "Repetir"
      : "Iniciar";

    if (els.guidedPresetsRow) {
      els.guidedPresetsRow.querySelectorAll(".guided-preset-chip").forEach((chip) => {
        chip.classList.toggle("active", Number(chip.dataset.sec) === guided.stretchSec);
      });
    }
  }

  function getLocalTodayDateStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function normalizeExerciseKey(name) {
    return String(name || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function parseMaxNumericWeight(weightStr) {
    const matches = String(weightStr || "").match(/[\d.,]+/g);
    if (!matches) return null;
    const nums = matches
      .map((m) => parseFloat(m.replace(",", ".")))
      .filter((n) => Number.isFinite(n) && n > 0);
    return nums.length > 0 ? Math.max(...nums) : null;
  }

  function parseSetsAndReps(setsRepsStr) {
    const text = String(setsRepsStr || "");
    const setsMatch = text.match(/(\d+)\s*series?/i);
    const repsMatch = text.match(/[×x]\s*(\d+)(?:\s*-\s*(\d+))?/i);
    const sets = setsMatch ? parseInt(setsMatch[1], 10) : 3;
    let reps = 10;
    if (repsMatch) {
      const low = parseInt(repsMatch[1], 10);
      const high = repsMatch[2] ? parseInt(repsMatch[2], 10) : low;
      reps = Math.round((low + high) / 2);
    }
    return { sets: Math.max(1, sets), reps: Math.max(1, reps) };
  }

  function recordExerciseSessionLog(exercise, weightStr, options = {}) {
    const forceConfirm = Boolean(options.forceConfirm);
    const weightKg = parseMaxNumericWeight(weightStr);
    if (weightKg === null) return false;
    if (!Array.isArray(state.sessionLogs)) state.sessionLogs = [];

    const key = normalizeExerciseKey(exercise.name);
    const today = getLocalTodayDateStr();
    const { sets, reps } = parseSetsAndReps(exercise.setsReps);
    const volume = Math.round(sets * reps * weightKg);

    const existing = state.sessionLogs.find(
      (l) => l.exerciseKey === key && l.date === today
    );
    if (existing) {
      if (!forceConfirm && existing.weightKg === weightKg && existing.sets === sets && existing.reps === reps) {
        return false;
      }
      existing.weightKg = weightKg;
      existing.sets = sets;
      existing.reps = reps;
      existing.volume = volume;
      existing.exerciseName = exercise.name;
      return true;
    }

    state.sessionLogs.push({
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      exerciseKey: key,
      exerciseName: exercise.name,
      date: today,
      weightKg,
      sets,
      reps,
      volume
    });
    return true;
  }

  function getProgressExerciseCatalog() {
    const byKey = new Map();
    state.days.forEach((day) => {
      (day.exercises || []).forEach((ex) => {
        const key = normalizeExerciseKey(ex.name);
        if (!key || byKey.has(key)) return;
        const group = MUSCLE_GROUPS[ex.muscleGroup] || MUSCLE_GROUPS.pecho;
        if (group.category === "movilidad") return;
        byKey.set(key, {
          key,
          name: ex.name,
          dayName: day.name,
          groupLabel: group.label,
          setsReps: ex.setsReps || "",
          currentWeight: ex.weight || ""
        });
      });
    });
    // Also include any logged exercise key not currently in catalog
    (state.sessionLogs || []).forEach((log) => {
      if (!byKey.has(log.exerciseKey)) {
        byKey.set(log.exerciseKey, {
          key: log.exerciseKey,
          name: log.exerciseName,
          dayName: "Historial",
          groupLabel: "Ejercicio",
          setsReps: `${log.sets} series × ${log.reps} reps`,
          currentWeight: `${log.weightKg} kg`
        });
      }
    });
    return Array.from(byKey.values());
  }

  function populateProgressExerciseSelect() {
    if (!els.progressExerciseSelect) return;
    const catalog = getProgressExerciseCatalog();
    if (catalog.length === 0) {
      els.progressExerciseSelect.innerHTML = `<option value="">Sin ejercicios</option>`;
      selectedProgressKey = "";
      return;
    }

    if (!selectedProgressKey || !catalog.some((c) => c.key === selectedProgressKey)) {
      selectedProgressKey = catalog[0].key;
    }

    els.progressExerciseSelect.innerHTML = catalog
      .map(
        (item) =>
          `<option value="${escapeAttr(item.key)}">${escapeHtml(item.name)} (${escapeHtml(item.dayName)})</option>`
      )
      .join("");
    els.progressExerciseSelect.value = selectedProgressKey;
    prefillProgressLogForm();
  }

  function prefillProgressLogForm() {
    if (!els.progressLogForm) return;
    const catalog = getProgressExerciseCatalog();
    const item = catalog.find((c) => c.key === selectedProgressKey);
    if (item) {
      const { sets, reps } = parseSetsAndReps(item.setsReps);
      els.logSetsInput.value = String(sets);
      els.logRepsInput.value = String(reps);
      const numW = parseMaxNumericWeight(item.currentWeight);
      els.logWeightInput.value = numW !== null ? String(numW) : "";
    }
    if (!els.logDateInput.value) {
      els.logDateInput.value = getLocalTodayDateStr();
    }
  }

  function handleSaveProgressLog(e) {
    e.preventDefault();
    if (!selectedProgressKey) return;
    const catalog = getProgressExerciseCatalog();
    const item = catalog.find((c) => c.key === selectedProgressKey);
    const exName = item ? item.name : selectedProgressKey;

    const weightKg = parseFloat(String(els.logWeightInput.value).replace(",", "."));
    const sets = Math.max(1, parseInt(els.logSetsInput.value, 10) || 3);
    const reps = Math.max(1, parseInt(els.logRepsInput.value, 10) || 8);
    const date = els.logDateInput.value;

    if (!Number.isFinite(weightKg) || weightKg <= 0) {
      showToast("Introduce un peso válido en kg");
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      showToast("Selecciona una fecha válida");
      return;
    }

    if (!Array.isArray(state.sessionLogs)) state.sessionLogs = [];
    const volume = Math.round(sets * reps * weightKg);
    const cleanWeight = Math.round(weightKg * 100) / 100;

    const existing = state.sessionLogs.find(
      (l) => l.exerciseKey === selectedProgressKey && l.date === date
    );
    if (existing) {
      const ok = window.confirm(
        `Ya hay una sesión de ${exName} el ${formatDateEsShort(date)} (${formatNumEs(existing.weightKg)} kg, ${existing.sets}×${existing.reps}). ¿Quieres sobrescribirla?`
      );
      if (!ok) return;
      existing.weightKg = cleanWeight;
      existing.sets = sets;
      existing.reps = reps;
      existing.volume = volume;
      existing.exerciseName = exName;
    } else {
      state.sessionLogs.push({
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        exerciseKey: selectedProgressKey,
        exerciseName: exName,
        date,
        weightKg: cleanWeight,
        sets,
        reps,
        volume
      });
    }

    // If the session is for today (or latest), also reflect the weight on matching routine cards
    const sorted = state.sessionLogs
      .filter((l) => l.exerciseKey === selectedProgressKey)
      .sort((a, b) => a.date.localeCompare(b.date));
    const latest = sorted[sorted.length - 1];
    if (latest && latest.date === date) {
      state.days.forEach((d) => {
        (d.exercises || []).forEach((ex) => {
          if (normalizeExerciseKey(ex.name) === selectedProgressKey) {
            const prev = (ex.weight || "").trim();
            const nextStr = `${cleanWeight} kg`;
            ex.weight = nextStr;
            recordWeightChange(ex, prev, nextStr);
          }
        });
      });
    }

    saveState();
    renderExercises();
    renderProgressView();
    showToast(`Marca guardada: ${cleanWeight} kg (${sets}×${reps})`);
  }

  function formatDateEsShort(dateStr) {
    const [y, m, d] = String(dateStr).split("-").map(Number);
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short"
    }).format(new Date(y, (m || 1) - 1, d || 1));
  }

  function formatNumEs(num) {
    return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(num);
  }

  function renderProgressView() {
    if (!els.progressView || !els.progressStatsGrid) return;
    const logs = (state.sessionLogs || [])
      .filter((l) => l.exerciseKey === selectedProgressKey)
      .sort((a, b) => a.date.localeCompare(b.date));

    // Aggregate per date so the X axis has clean daily sessions
    const byDate = new Map();
    logs.forEach((l) => {
      if (!byDate.has(l.date)) {
        byDate.set(l.date, {
          date: l.date,
          maxWeight: l.weightKg,
          totalVolume: l.volume,
          sets: l.sets,
          reps: l.reps
        });
      } else {
        const cur = byDate.get(l.date);
        if (l.weightKg > cur.maxWeight) cur.maxWeight = l.weightKg;
        cur.totalVolume += l.volume;
      }
    });

    const points = Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date));

    // 1. Resumen rápido: PR, Último peso, Tendencia
    let prText = "—";
    let prSub = "Sin registros aún";
    let lastText = "—";
    let lastSub = "Registra tu primera sesión";
    let trendText = "Sin datos";
    let trendSub = "Necesitas al menos 2 sesiones";
    let trendCls = "";

    if (points.length > 0) {
      const prPoint = points.reduce((best, p) => (p.maxWeight >= best.maxWeight ? p : best), points[0]);
      prText = `${formatNumEs(prPoint.maxWeight)} kg`;
      prSub = `Logrado el ${formatDateEsShort(prPoint.date)}`;

      const lastPoint = points[points.length - 1];
      lastText = `${formatNumEs(lastPoint.maxWeight)} kg`;
      lastSub = `${formatDateEsShort(lastPoint.date)} · Vol: ${formatNumEs(lastPoint.totalVolume)} kg`;

      if (points.length >= 2) {
        const prevPoint = points[points.length - 2];
        const currVal = progressMetric === "volume" ? lastPoint.totalVolume : lastPoint.maxWeight;
        const prevVal = progressMetric === "volume" ? prevPoint.totalVolume : prevPoint.maxWeight;
        const diff = currVal - prevVal;
        const unit = "kg";
        if (diff > 0) {
          trendText = `↗ Subiendo (+${formatNumEs(diff)} ${unit})`;
          trendSub = `Respecto a ${formatDateEsShort(prevPoint.date)}`;
          trendCls = "trend-up";
        } else if (diff < 0) {
          trendText = `↘ Bajando (${formatNumEs(diff)} ${unit})`;
          trendSub = `Respecto a ${formatDateEsShort(prevPoint.date)}`;
          trendCls = "trend-down";
        } else {
          trendText = "→ Manteniendo";
          trendSub = `Igual que el ${formatDateEsShort(prevPoint.date)}`;
          trendCls = "trend-flat";
        }
      }
    }

    els.progressStatsGrid.innerHTML = `
      <div class="prog-stat-card is-pr">
        <span class="prog-stat-label">Mejor marca (PR)</span>
        <strong class="prog-stat-val">${escapeHtml(prText)}</strong>
        <span class="prog-stat-sub">${escapeHtml(prSub)}</span>
      </div>
      <div class="prog-stat-card">
        <span class="prog-stat-label">Último peso</span>
        <strong class="prog-stat-val">${escapeHtml(lastText)}</strong>
        <span class="prog-stat-sub">${escapeHtml(lastSub)}</span>
      </div>
      <div class="prog-stat-card ${trendCls}">
        <span class="prog-stat-label">Tendencia</span>
        <strong class="prog-stat-val">${escapeHtml(trendText)}</strong>
        <span class="prog-stat-sub">${escapeHtml(trendSub)}</span>
      </div>
    `;

    // 2. Gráfica de líneas
    const isVol = progressMetric === "volume";
    els.progressChartTitle.textContent = isVol
      ? "Evolución de volumen total (series × reps × peso)"
      : "Evolución de peso máximo levantado";
    els.progressChartSub.textContent = isVol
      ? "Eje X: fecha · Eje Y: volumen (kg)"
      : "Eje X: fecha · Eje Y: peso máximo (kg)";

    renderProgressLineChart(points, progressMetric);

    // 3. Lista de sesiones registradas
    const logsDesc = [...logs].reverse();
    els.progressSessionsCount.textContent = `${logsDesc.length} ${logsDesc.length === 1 ? "sesión" : "sesiones"}`;
    els.progressSessionsList.innerHTML = "";

    if (logsDesc.length === 0) {
      els.progressSessionsList.innerHTML = `
        <div class="progress-empty">Todavía no hay marcas registradas para este ejercicio. Anota el peso en tu rutina o añade una sesión arriba.</div>
      `;
      return;
    }

    logsDesc.forEach((log) => {
      const row = document.createElement("div");
      row.className = "progress-session-row";
      row.innerHTML = `
        <div class="prog-sess-info">
          <div class="prog-sess-top">
            <strong>${escapeHtml(formatNumEs(log.weightKg))} kg</strong>
            <span class="prog-sess-badge">${log.sets} × ${log.reps} · Vol ${escapeHtml(formatNumEs(log.volume))} kg</span>
          </div>
          <span class="prog-sess-date">${escapeHtml(formatDateEsShort(log.date))} · ${escapeHtml(log.date)}</span>
        </div>
        <button type="button" class="card-tool-btn prog-sess-del" aria-label="Eliminar sesión" title="Eliminar sesión">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>
      `;
      row.querySelector(".prog-sess-del").addEventListener("click", () => {
        if (!window.confirm("¿Eliminar esta sesión registrada?")) return;
        state.sessionLogs = state.sessionLogs.filter((x) => x.id !== log.id);
        saveState();
        renderProgressView();
        showToast("Sesión eliminada");
      });
      els.progressSessionsList.appendChild(row);
    });
  }

  function renderProgressLineChart(points, metric) {
    if (!els.progressChartContainer) return;
    if (points.length === 0) {
      els.progressChartContainer.innerHTML = `
        <div class="progress-empty">Registra al menos una sesión para dibujar la gráfica de evolución.</div>
      `;
      return;
    }

    const W = 620;
    const H = 250;
    const padL = 54;
    const padR = 22;
    const padT = 24;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const values = points.map((p) => (metric === "volume" ? p.totalVolume : p.maxWeight));
    let minV = Math.min(...values);
    let maxV = Math.max(...values);
    if (maxV === minV) {
      const pad = Math.max(2, maxV * 0.12);
      minV = Math.max(0, minV - pad);
      maxV = maxV + pad;
    } else {
      const pad = (maxV - minV) * 0.18;
      minV = Math.max(0, minV - pad);
      maxV = maxV + pad;
    }

    const parseTs = (d) => {
      const [y, m, day] = d.split("-").map(Number);
      return new Date(y, (m || 1) - 1, day || 1).getTime();
    };
    const minTs = parseTs(points[0].date);
    const maxTs = parseTs(points[points.length - 1].date);
    const spanTs = maxTs - minTs;

    const xFor = (i, dateStr) => {
      if (points.length === 1) return padL + plotW / 2;
      if (spanTs === 0) return padL + (i / (points.length - 1)) * plotW;
      return padL + ((parseTs(dateStr) - minTs) / spanTs) * plotW;
    };
    const yFor = (val) => padT + ((maxV - val) / (maxV - minV)) * plotH;

    let gridHtml = "";
    for (let i = 0; i <= 4; i++) {
      const ratio = i / 4;
      const y = padT + ratio * plotH;
      const val = maxV - ratio * (maxV - minV);
      const label = metric === "volume" ? Math.round(val) : Math.round(val * 10) / 10;
      gridHtml += `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" class="prog-grid-line" />
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="prog-axis-text">${escapeHtml(formatNumEs(label))}</text>
      `;
    }

    const coords = points.map((p, idx) => {
      const val = metric === "volume" ? p.totalVolume : p.maxWeight;
      return {
        x: xFor(idx, p.date),
        y: yFor(val),
        val,
        date: p.date,
        maxWeight: p.maxWeight,
        totalVolume: p.totalVolume
      };
    });

    const tickStep = Math.max(1, Math.ceil(coords.length / 5));
    const xLabelsHtml = coords
      .filter((_, idx) => idx === 0 || idx === coords.length - 1 || idx % tickStep === 0)
      .map(
        (c) =>
          `<text x="${c.x.toFixed(1)}" y="${H - 10}" text-anchor="middle" class="prog-axis-text">${escapeHtml(formatDateEsShort(c.date))}</text>`
      )
      .join("");

    const polyPts = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const areaPts =
      coords.length >= 2
        ? `${coords[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} ${polyPts} ${coords[coords.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)}`
        : "";

    const showNodeLabels = coords.length <= 8;
    const nodesHtml = coords
      .map(
        (c) => `
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="5.5" class="prog-line-dot">
          <title>${escapeHtml(formatDateEsShort(c.date))}: ${escapeHtml(formatNumEs(c.maxWeight))} kg máx. · Vol ${escapeHtml(formatNumEs(c.totalVolume))} kg</title>
        </circle>
        ${
          showNodeLabels
            ? `<text x="${c.x.toFixed(1)}" y="${(c.y - 11).toFixed(1)}" text-anchor="middle" class="prog-node-label">${escapeHtml(formatNumEs(c.val))}</text>`
            : ""
        }
      `
      )
      .join("");

    els.progressChartContainer.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="prog-svg-chart" role="img" aria-label="Gráfica de evolución de cargas">
        <defs>
          <linearGradient id="progAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        ${gridHtml}
        ${xLabelsHtml}
        ${areaPts ? `<polygon points="${areaPts}" fill="url(#progAreaGrad)" />` : ""}
        ${coords.length >= 2 ? `<polyline points="${polyPts}" class="prog-trend-line" />` : ""}
        ${nodesHtml}
      </svg>
    `;
  }

  function renderWeightHistoryHtml(exercise) {
    const hist = Array.isArray(exercise.weightHistory) ? exercise.weightHistory : [];
    if (hist.length === 0) return "";
    return `
      <div class="weight-history-bar">
        <span class="weight-history-label">Progreso:</span>
        ${hist
          .map(
            (entry, i) => `
          <span class="weight-history-chip${i === hist.length - 1 ? " latest" : ""}">
            ${escapeHtml(entry.value)}
            <span class="wh-date">(${escapeHtml(entry.date)})</span>
          </span>
        `
          )
          .join("<span>→</span>")}
      </div>
    `;
  }

  function compressImageFileToDataUrl(file, maxWidth = 640, quality = 0.8) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("read_error"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("img_error"));
        img.onload = () => {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(String(reader.result));
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  init();
})();
