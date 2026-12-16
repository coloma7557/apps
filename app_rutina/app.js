(() => {
  const STORAGE_KEY = "rutina_semanal_state_v1";

  // Estado principal de la aplicación
  let state = loadState();
  let selectedDayId = getTodayDayId();
  let activeFilter = "all";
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
    dayTabs: document.getElementById("dayTabs"),
    dayHero: document.getElementById("dayHero"),
    dayBadges: document.getElementById("dayBadges"),
    dayTitle: document.getElementById("dayTitle"),
    daySubtitle: document.getElementById("daySubtitle"),
    addExerciseBtn: document.getElementById("addExerciseBtn"),
    filterBar: document.getElementById("filterBar"),
    coreReminder: document.getElementById("coreReminder"),
    coreReminderText: document.getElementById("coreReminderText"),
    exerciseList: document.getElementById("exerciseList"),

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
    renderTodayDate();
    bindEvents();
    renderAll();
    updateTimerUI();
  }

  function cloneDefaultDays() {
    return JSON.parse(JSON.stringify(DEFAULT_ROUTINE.days));
  }

  function createFreshState() {
    return {
      version: DEFAULT_ROUTINE.version,
      theme: "light",
      themeMigratedV2: true,
      soundEnabled: true,
      days: cloneDefaultDays()
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createFreshState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.days) || parsed.days.length !== 7) {
        return createFreshState();
      }
      const needsThemeUpgrade = !parsed.themeMigratedV2;
      const migrated = {
        version: DEFAULT_ROUTINE.version,
        theme: needsThemeUpgrade ? "light" : parsed.theme === "dark" ? "dark" : "light",
        themeMigratedV2: true,
        soundEnabled: parsed.soundEnabled !== false,
        days: parsed.days
      };
      const seqUpdated = migrateExerciseSequences(migrated.days);
      if (seqUpdated || needsThemeUpgrade) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        } catch {
          // Se guardará en la siguiente edición
        }
      }
      return migrated;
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
    renderDayTabs();
    renderDayHero();
    renderCoreReminder();
    renderExercises();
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

    card.innerHTML = `
      <div class="exercise-card-top">
        <div class="exercise-heading">
          <div class="exercise-title-row">
            <h3 class="exercise-name">${escapeHtml(exercise.name)}</h3>
            <span class="muscle-badge muscle-${group.color}">${escapeHtml(group.label)}</span>
          </div>

          <div class="exercise-meta-row">
            <span class="meta-chip">${escapeHtml(exercise.setsReps || "3 series")}</span>
            <button type="button" class="rest-chip-btn" title="Iniciar temporizador con este descanso">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="13" r="8"/>
                <path d="M12 9v4l2.5 1.5"/>
                <path d="M9 2h6"/>
              </svg>
              Descanso ${escapeHtml(exercise.restLabel || `${exercise.restSeconds || 60}s`)}
            </button>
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
        <label class="inline-field">
          <span class="inline-field-label">Peso</span>
          <input type="text" class="inline-input weight-input" value="${escapeAttr(exercise.weight || "")}" placeholder="Añadir peso..." />
        </label>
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
      if (changed) {
        saveState();
        historySlot.innerHTML = renderWeightHistoryHtml(exercise);
        weightBeforeFocus = (exercise.weight || "").trim();
        showToast("Peso guardado en tu historial");
      }
    });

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
    const dateStamp = new Date().toISOString().slice(0, 10);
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
          soundEnabled: parsed.soundEnabled !== false,
          days: parsed.days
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

    // Sincronizar temporizador al volver a la pestaña en iPhone
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && timer.running) {
        tickTimer();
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
