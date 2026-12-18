(() => {
  const STORAGE_KEY = "dieta_euge_state_v3";
  const PREV_KEY = "dieta_euge_state_v2";
  const LEGACY_KEY = "dieta_euge_state_v1";

  let state = loadState();
  let activeView = "menu"; // "menu" | "shopping"
  let selectedDayId = getTodayDayId();
  let expandedMealIds = new Set();
  let shoppingQuery = "";
  let toastTimeout = null;

  // Screen Wake Lock (evita que se apague la pantalla al cocinar)
  let wakeLockSentinel = null;
  let wakeLockDesired = false;

  const MEAL_META = {
    Comida: { cls: "meal-comida" },
    Merienda: { cls: "meal-merienda" },
    Cena: { cls: "meal-cena" }
  };

  const SHOP_CAT_ICONS = {
    extra: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    lacteos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8"/><path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2"/></svg>`,
    proteinas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C5.7 8.89 3.6 7.4 2 7c.5 2 1 3.3 1 5s-.5 3-1 5c1.6-.4 3.7-1.89 5-3.67"/></svg>`,
    frutas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-3.2 1.44-5 1.44S9.22 5 7 5a4.91 4.91 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>`,
    verduras: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    cereales: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22 16 8"/><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/></svg>`,
    despensa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="m16.24 7.76 2.83-2.83"/><circle cx="12" cy="14" r="5"/></svg>`
  };

  const els = {
    greetingDateLabel: document.getElementById("greetingDateLabel"),
    goTodayBtn: document.getElementById("goTodayBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    dayNav: document.getElementById("dayNav"),
    dayTabs: document.getElementById("dayTabs"),

    // Vista menú
    menuView: document.getElementById("menuView"),
    dayBadges: document.getElementById("dayBadges"),
    dayTitle: document.getElementById("dayTitle"),
    creatineBtn: document.getElementById("creatineBtn"),
    creatineLabel: document.getElementById("creatineLabel"),
    wakeLockBtn: document.getElementById("wakeLockBtn"),
    wakeLockLabel: document.getElementById("wakeLockLabel"),
    dayMacrosCard: document.getElementById("dayMacrosCard"),
    mealsList: document.getElementById("mealsList"),

    // Vista compra
    shoppingView: document.getElementById("shoppingView"),
    resetShoppingBtn: document.getElementById("resetShoppingBtn"),
    shoppingProgressLabel: document.getElementById("shoppingProgressLabel"),
    shoppingProgressPercent: document.getElementById("shoppingProgressPercent"),
    shoppingProgressTrack: document.getElementById("shoppingProgressTrack"),
    shoppingProgressFill: document.getElementById("shoppingProgressFill"),
    shoppingSearchInput: document.getElementById("shoppingSearchInput"),
    addExtraForm: document.getElementById("addExtraForm"),
    extraItemNameInput: document.getElementById("extraItemNameInput"),
    extraItemAmountInput: document.getElementById("extraItemAmountInput"),
    shoppingCategories: document.getElementById("shoppingCategories"),

    // Modal editor de comida
    mealEditorBackdrop: document.getElementById("mealEditorBackdrop"),
    mealEditorTitle: document.getElementById("mealEditorTitle"),
    closeMealEditorBtn: document.getElementById("closeMealEditorBtn"),
    cancelMealEditorBtn: document.getElementById("cancelMealEditorBtn"),
    restoreMealDefaultBtn: document.getElementById("restoreMealDefaultBtn"),
    mealEditorForm: document.getElementById("mealEditorForm"),
    editMealId: document.getElementById("editMealId"),
    editMealSummary: document.getElementById("editMealSummary"),
    editMealPersonalNote: document.getElementById("editMealPersonalNote"),
    editorDishesContainer: document.getElementById("editorDishesContainer"),

    // Vista seguimiento de peso
    weightView: document.getElementById("weightView"),
    goalPhaseBadge: document.getElementById("goalPhaseBadge"),
    goalPhaseSelect: document.getElementById("goalPhaseSelect"),
    goalTargetWeightInput: document.getElementById("goalTargetWeightInput"),
    goalProgressContainer: document.getElementById("goalProgressContainer"),
    goalReachedAlert: document.getElementById("goalReachedAlert"),
    weightForm: document.getElementById("weightForm"),
    weightFormTitle: document.getElementById("weightFormTitle"),
    editWeightId: document.getElementById("editWeightId"),
    cancelWeightEditBtn: document.getElementById("cancelWeightEditBtn"),
    weightInput: document.getElementById("weightInput"),
    weightDateInput: document.getElementById("weightDateInput"),
    saveWeightBtn: document.getElementById("saveWeightBtn"),
    weightSummaryCard: document.getElementById("weightSummaryCard"),
    weightRecommendationCard: document.getElementById("weightRecommendationCard"),
    dietAdjustmentCard: document.getElementById("dietAdjustmentCard"),
    weightChartContainer: document.getElementById("weightChartContainer"),
    weightHistoryCount: document.getElementById("weightHistoryCount"),
    weightHistoryList: document.getElementById("weightHistoryList"),
    exportDietBackupBtn: document.getElementById("exportDietBackupBtn"),
    importDietBackupInput: document.getElementById("importDietBackupInput"),

    // Navegación inferior
    tabMenuBtn: document.getElementById("tabMenuBtn"),
    tabShoppingBtn: document.getElementById("tabShoppingBtn"),
    tabWeightBtn: document.getElementById("tabWeightBtn"),
    shoppingRemainingBadge: document.getElementById("shoppingRemainingBadge"),

    // Toast
    toast: document.getElementById("toast")
  };

  function init() {
    applyTheme(state.theme);
    renderGreeting();
    resetWeightForm();
    bindEvents();
    renderAll();
  }

  function sanitizeWeightGoal(rawGoal) {
    const validPhases = ["definicion", "mantenimiento", "volumen"];
    const phase = rawGoal && validPhases.includes(rawGoal.phase) ? rawGoal.phase : "definicion";
    const tw =
      rawGoal && rawGoal.targetWeight !== null && rawGoal.targetWeight !== undefined && rawGoal.targetWeight !== "" &&
      Number.isFinite(Number(rawGoal.targetWeight)) && Number(rawGoal.targetWeight) > 0
        ? Math.round(Number(rawGoal.targetWeight) * 10) / 10
        : null;
    return { phase, targetWeight: tw };
  }

  function sanitizeWeekAdjustments(rawMap) {
    if (!rawMap || typeof rawMap !== "object") return {};
    const out = {};
    Object.keys(rawMap).forEach((k) => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k)) {
        const val = Number(rawMap[k]);
        if (Number.isFinite(val)) out[k] = Math.max(-1, Math.min(1, Math.trunc(val)));
      }
    });
    return out;
  }

  function sanitizeWeightLogs(list) {
    if (!Array.isArray(list)) return [];
    return list
      .filter(
        (item) =>
          item &&
          typeof item.date === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
          Number.isFinite(Number(item.weight)) &&
          Number(item.weight) > 0
      )
      .map((item) => ({
        id: String(item.id || `wt-${item.date}-${Math.random().toString(36).slice(2, 7)}`),
        date: item.date,
        weight: Math.round(Number(item.weight) * 100) / 100
      }));
  }

  function sanitizeCreatineDate(val) {
    return typeof val === "string" && /^\d{4}-\d{2}-\d{2}$/.test(val) ? val : "";
  }

  function sanitizeDietState(rawObj) {
    const src = rawObj && typeof rawObj === "object" && !Array.isArray(rawObj) ? rawObj : {};
    return {
      theme: src.theme === "dark" ? "dark" : "light",
      checkedShopping:
        src.checkedShopping && typeof src.checkedShopping === "object" && !Array.isArray(src.checkedShopping)
          ? src.checkedShopping
          : {},
      customShoppingItems: Array.isArray(src.customShoppingItems)
        ? src.customShoppingItems.filter((it) => it && typeof it.name === "string")
        : [],
      mealOverrides:
        src.mealOverrides && typeof src.mealOverrides === "object" && !Array.isArray(src.mealOverrides)
          ? src.mealOverrides
          : {},
      weightLogs: sanitizeWeightLogs(src.weightLogs),
      weightGoal: sanitizeWeightGoal(src.weightGoal),
      autoAdjustDiet: src.autoAdjustDiet !== false,
      appliedWeekAdjustments: sanitizeWeekAdjustments(src.appliedWeekAdjustments),
      manualAdjustmentOffset: Number.isFinite(Number(src.manualAdjustmentOffset))
        ? Math.max(-4, Math.min(4, Math.trunc(Number(src.manualAdjustmentOffset))))
        : 0,
      creatineLastDate: sanitizeCreatineDate(src.creatineLastDate)
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return sanitizeDietState(JSON.parse(raw));
      }
      const prevRaw = localStorage.getItem(PREV_KEY);
      if (prevRaw) {
        const prev = JSON.parse(prevRaw);
        return sanitizeDietState({
          theme: prev.theme,
          customShoppingItems: prev.customShoppingItems,
          weightLogs: prev.weightLogs,
          weightGoal: prev.weightGoal
        });
      }
      const legacyRaw = localStorage.getItem(LEGACY_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        return sanitizeDietState({
          checkedShopping: legacy.checkedShopping
        });
      }
      return sanitizeDietState(null);
    } catch {
      return sanitizeDietState(null);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("No se pudo guardar en el navegador.");
    }
  }

  function getTodayDayId() {
    const jsDay = new Date().getDay();
    const found = DIET_DATA.days.find((d) => d.dayIndex === jsDay);
    return found ? found.id : "lunes";
  }

  function getSelectedDay() {
    return DIET_DATA.days.find((d) => d.id === selectedDayId) || DIET_DATA.days[0];
  }

  // --- Ajuste dinámico de gramos de la dieta según evolución de peso ---
  const CARB_ADJUST_RULES = {
    Comida: {
      "espagueti": { step: 15, min: 25, max: 130, kcalPerG: 3.5, pPerG: 0.12, cPerG: 0.72, fPerG: 0.015 },
      "arroz basmati crudo": { step: 10, min: 20, max: 90, kcalPerG: 3.5, pPerG: 0.08, cPerG: 0.78, fPerG: 0.005 },
      "arroz blanco para microondas": { step: 30, min: 30, max: 210, kcalPerG: 1.4, pPerG: 0.03, cPerG: 0.30, fPerG: 0.005 },
      "boniato": { step: 35, min: 50, max: 260, kcalPerG: 0.86, pPerG: 0.016, cPerG: 0.20, fPerG: 0.001 },
      "patata": { step: 50, min: 80, max: 380, kcalPerG: 0.77, pPerG: 0.02, cPerG: 0.17, fPerG: 0.001 }
    },
    Cena: {
      "boniato": { step: 35, min: 30, max: 240, kcalPerG: 0.86, pPerG: 0.016, cPerG: 0.20, fPerG: 0.001 },
      "pan blanco": { step: 20, min: 40, max: 150, kcalPerG: 2.65, pPerG: 0.085, cPerG: 0.52, fPerG: 0.015 },
      "fajita integral": { step: 40, min: 40, max: 160, unitG: 40, unitSingular: "unidad", unitPlural: "unidades", kcalPerG: 2.9, pPerG: 0.08, cPerG: 0.48, fPerG: 0.06 }
    }
  };

  function getEffectiveAdjustmentLevel() {
    let autoSum = 0;
    if (state.autoAdjustDiet) {
      Object.values(state.appliedWeekAdjustments || {}).forEach((v) => {
        autoSum += Number(v) || 0;
      });
    }
    const raw = autoSum + (Number(state.manualAdjustmentOffset) || 0);
    return Math.max(-3, Math.min(4, raw));
  }

  function syncAutoDietAdjustment() {
    if (!state.autoAdjustDiet) return;
    if (!state.appliedWeekAdjustments || typeof state.appliedWeekAdjustments !== "object") {
      state.appliedWeekAdjustments = {};
    }
    const { thisWeek, prevWeek } = computeWeeklyWeightStats(state.weightLogs);
    const goal = state.weightGoal || { phase: "definicion", targetWeight: null };

    if (!thisWeek || thisWeek.count < 3) {
      if (thisWeek && thisWeek.weekKey) {
        delete state.appliedWeekAdjustments[thisWeek.weekKey];
      }
      return;
    }

    if (!prevWeek || prevWeek.avgWeight === null) {
      state.appliedWeekAdjustments[thisWeek.weekKey] = 0;
      return;
    }

    const rec = getWeightRecommendation(thisWeek, prevWeek, goal);
    let weekDelta = 0;

    if (goal.phase === "definicion") {
      if (goal.targetWeight !== null && thisWeek.avgWeight <= goal.targetWeight) {
        weekDelta = 0;
      } else if (rec.status === "slow") {
        weekDelta = -1;
      } else if (rec.status === "fast") {
        weekDelta = 1;
      }
    } else if (goal.phase === "mantenimiento") {
      if (rec.status === "slow") weekDelta = -1;
      else if (rec.status === "fast") weekDelta = 1;
    } else if (goal.phase === "volumen") {
      if (goal.targetWeight !== null && thisWeek.avgWeight >= goal.targetWeight) {
        weekDelta = 0;
      } else if (rec.status === "slow") {
        weekDelta = 1;
      } else if (rec.status === "fast") {
        weekDelta = -1;
      }
    }

    state.appliedWeekAdjustments[thisWeek.weekKey] = weekDelta;
  }

  function parseLeadingGrams(amountStr) {
    const m = String(amountStr || "").trim().match(/^([\d.,]+)\s*g\b/i);
    if (!m) return null;
    return parseFloat(m[1].replace(",", ".")) || 0;
  }

  function adjustIngredientForLevel(mealType, ing, level) {
    if (!level) return ing;
    const key = normalizeText(ing.name);
    const baseG = parseLeadingGrams(ing.amount);
    if (baseG === null) return ing;

    // 1. Merienda: tortitas de maíz (7 g por unidad, base 21 g = 3 uds)
    if (mealType === "Merienda" && key === "tortitas de maiz") {
      const units = Math.max(0, Math.min(7, 3 + level));
      const newG = units * 7;
      if (newG === baseG) return ing;
      const newAmount =
        units === 0
          ? "0 g (omitidas por ajuste)"
          : `${newG} g (${units} ${units === 1 ? "unidad" : "unidades"})`;
      return {
        ...ing,
        amount: newAmount,
        baseAmount: ing.amount,
        isAdjusted: true,
        _deltaG: newG - baseG,
        _macroPerG: { kcal: 3.85, p: 0.08, c: 0.81, f: 0.03 }
      };
    }

    // 2. Cena: chocolate negro (>85%) se omite cuando hay recorte (level <= -1)
    if (mealType === "Cena" && key.includes("chocolate negro")) {
      if (level <= -1) {
        return {
          ...ing,
          amount: "0 g (omitida por ajuste)",
          baseAmount: ing.amount,
          isAdjusted: true,
          _deltaG: -baseG,
          _macroPerG: { kcal: 5.5, p: 0.1, c: 0.2, f: 0.45 }
        };
      }
      return ing;
    }

    // 3. Comida: carbohidrato principal
    if (mealType === "Comida" && CARB_ADJUST_RULES.Comida[key]) {
      const rule = CARB_ADJUST_RULES.Comida[key];
      const newG = Math.max(rule.min, Math.min(rule.max, Math.round(baseG + level * rule.step)));
      if (newG === baseG) return ing;
      const paren = ing.amount.match(/\([^)]+\)/);
      const suffix = paren && key !== "arroz blanco para microondas" ? ` ${paren[0]}` : "";
      return {
        ...ing,
        amount: `${newG} g${suffix}`,
        baseAmount: ing.amount,
        isAdjusted: true,
        _deltaG: newG - baseG,
        _macroPerG: { kcal: rule.kcalPerG, p: rule.pPerG, c: rule.cPerG, f: rule.fPerG }
      };
    }

    // 4. Cena: carbohidrato de cena (se ajusta en level >= +1 o level <= -2)
    if (mealType === "Cena" && CARB_ADJUST_RULES.Cena[key]) {
      const cenaSteps = level >= 1 ? level : level + 1;
      if (cenaSteps === 0) return ing;
      const rule = CARB_ADJUST_RULES.Cena[key];
      const newG = Math.max(rule.min, Math.min(rule.max, Math.round(baseG + cenaSteps * rule.step)));
      if (newG === baseG) return ing;
      let newAmount = `${newG} g`;
      if (rule.unitG) {
        const u = Math.max(1, Math.round(newG / rule.unitG));
        newAmount = `${newG} g (${u} ${u === 1 ? rule.unitSingular : rule.unitPlural})`;
      }
      return {
        ...ing,
        amount: newAmount,
        baseAmount: ing.amount,
        isAdjusted: true,
        _deltaG: newG - baseG,
        _macroPerG: { kcal: rule.kcalPerG, p: rule.pPerG, c: rule.cPerG, f: rule.fPerG }
      };
    }

    return ing;
  }

  function getEffectiveMeal(baseMeal, options = {}) {
    const includeAdjustment = options.includeAdjustment !== false;
    const ov = state.mealOverrides[baseMeal.id];
    const meal = ov
      ? {
          ...baseMeal,
          summary: ov.summary || baseMeal.summary,
          personalNote: ov.personalNote || "",
          dishes: Array.isArray(ov.dishes) && ov.dishes.length > 0 ? ov.dishes : baseMeal.dishes
        }
      : baseMeal;

    const level = includeAdjustment && !ov ? getEffectiveAdjustmentLevel() : 0;
    if (!level) return meal;

    return {
      ...meal,
      adjustmentLevel: level,
      dishes: (meal.dishes || []).map((dish) => ({
        ...dish,
        ingredients: (dish.ingredients || []).map((ing) =>
          adjustIngredientForLevel(meal.type, ing, level)
        )
      }))
    };
  }

  function parseNumericFromLabel(str) {
    const m = String(str || "").replace(/\./g, "").match(/([\d.,]+)/);
    return m ? parseFloat(m[1].replace(",", ".")) || 0 : 0;
  }

  function getAdjustedDayMacros(day) {
    if (!day || !day.macros) return null;
    const level = getEffectiveAdjustmentLevel();
    if (!level) return { ...day.macros, deltaKcal: 0 };

    let dKcal = 0;
    let dP = 0;
    let dC = 0;
    let dF = 0;
    (day.meals || []).forEach((baseMeal) => {
      const eff = getEffectiveMeal(baseMeal);
      (eff.dishes || []).forEach((dish) => {
        (dish.ingredients || []).forEach((ing) => {
          if (ing.isAdjusted && ing._deltaG && ing._macroPerG) {
            dKcal += ing._deltaG * ing._macroPerG.kcal;
            dP += ing._deltaG * ing._macroPerG.p;
            dC += ing._deltaG * ing._macroPerG.c;
            dF += ing._deltaG * ing._macroPerG.f;
          }
        });
      });
    });

    const baseKcal = parseNumericFromLabel(day.macros.kcal);
    const baseP = parseNumericFromLabel(day.macros.protein);
    const baseC = parseNumericFromLabel(day.macros.carbs);
    const baseF = parseNumericFromLabel(day.macros.fat);

    const round5 = (n) => Math.round(n / 5) * 5;
    const newKcal = round5(baseKcal + dKcal);
    const newP = Math.round(baseP + dP);
    const newC = Math.round(baseC + dC);
    const newF = Math.round(baseF + dF);

    return {
      kcal: `~${new Intl.NumberFormat("es-ES").format(newKcal)} kcal`,
      protein: `${newP} g`,
      carbs: `${newC} g`,
      fat: `${newF} g`,
      deltaKcal: round5(dKcal)
    };
  }

  function getEffectiveDays() {
    return DIET_DATA.days.map((day) => ({
      ...day,
      meals: day.meals.map((meal) => getEffectiveMeal(meal))
    }));
  }

  function getComputedShoppingCategories() {
    if (typeof DIET_DATA.buildShoppingCategories === "function") {
      return DIET_DATA.buildShoppingCategories(getEffectiveDays());
    }
    return DIET_DATA.shoppingCategories || [];
  }
  function findBaseMealById(mealId) {
    for (const day of DIET_DATA.days) {
      const found = day.meals.find((m) => m.id === mealId);
      if (found) return found;
    }
    return null;
  }

  function renderGreeting() {
    const now = new Date();
    const hour = now.getHours();
    let salutation = "Buenas noches";
    if (hour >= 6 && hour < 13) salutation = "Buenos días";
    else if (hour >= 13 && hour < 20) salutation = "Buenas tardes";

    const dateStr = new Intl.DateTimeFormat("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "short"
    }).format(now);

    els.greetingDateLabel.textContent = `${salutation}, ${DIET_DATA.userName} · ${dateStr}`;
  }

  function renderAll() {
    syncAutoDietAdjustment();
    updateCreatineUI();
    renderViewVisibility();
    renderDayTabs();
    renderMenuView();
    renderShoppingView();
    renderShoppingBadge();
    renderWeightView();
  }

  function renderViewVisibility() {
    const isMenu = activeView === "menu";
    const isShopping = activeView === "shopping";
    const isWeight = activeView === "weight";

    els.menuView.hidden = !isMenu;
    els.shoppingView.hidden = !isShopping;
    if (els.weightView) els.weightView.hidden = !isWeight;
    els.dayNav.hidden = !isMenu;
    els.goTodayBtn.hidden = !isMenu;

    const tabs = [
      { btn: els.tabMenuBtn, active: isMenu },
      { btn: els.tabShoppingBtn, active: isShopping },
      { btn: els.tabWeightBtn, active: isWeight }
    ];
    tabs.forEach(({ btn, active }) => {
      if (!btn) return;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-current", active ? "page" : "false");
    });
  }

  function renderDayTabs() {
    const todayId = getTodayDayId();
    els.dayTabs.innerHTML = "";

    DIET_DATA.days.forEach((day) => {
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
        ${isToday ? `<span class="day-tab-dot" aria-hidden="true"></span>` : ""}
      `;

      btn.addEventListener("click", () => {
        selectedDayId = day.id;
        renderDayTabs();
        renderMenuView();
      });

      els.dayTabs.appendChild(btn);
    });
  }

  function renderMenuView() {
    const day = getSelectedDay();
    const isToday = day.id === getTodayDayId();

    const adjLevel = getEffectiveAdjustmentLevel();
    const adjMacros = getAdjustedDayMacros(day);
    const adjChipHtml =
      adjLevel !== 0 && adjMacros && adjMacros.deltaKcal !== 0
        ? `<span class="banner-chip banner-chip-adjust">Ajuste ${adjMacros.deltaKcal > 0 ? "+" : ""}${adjMacros.deltaKcal} kcal/día</span>`
        : "";

    els.dayBadges.innerHTML = `
      ${isToday ? `<span class="banner-chip">Hoy</span>` : ""}
      <span class="banner-chip">${escapeHtml(DIET_DATA.planName || `Plan de ${DIET_DATA.userName}`)}</span>
      ${adjChipHtml}
    `;
    els.dayTitle.textContent = isToday ? `${day.name} — Menú de hoy` : `Menú del ${day.name}`;

    if (els.dayMacrosCard) {
      if (adjMacros) {
        els.dayMacrosCard.hidden = false;
        els.dayMacrosCard.innerHTML = `
          <div class="macros-grid">
            <div class="macro-pill macro-kcal">
              <span class="macro-label">Calorías</span>
              <strong class="macro-value">${escapeHtml(adjMacros.kcal)}</strong>
            </div>
            <div class="macro-pill macro-p">
              <span class="macro-label">Proteína (P)</span>
              <strong class="macro-value">${escapeHtml(adjMacros.protein)}</strong>
            </div>
            <div class="macro-pill macro-c">
              <span class="macro-label">Carbos (C)</span>
              <strong class="macro-value">${escapeHtml(adjMacros.carbs)}</strong>
            </div>
            <div class="macro-pill macro-g">
              <span class="macro-label">Grasas (G)</span>
              <strong class="macro-value">${escapeHtml(adjMacros.fat)}</strong>
            </div>
          </div>
          <p class="macros-note">* Valores diarios aproximados${adjMacros.deltaKcal !== 0 ? ` (incluye ajuste automático de ${adjMacros.deltaKcal > 0 ? "+" : ""}${adjMacros.deltaKcal} kcal/día)` : " (P: Proteína · C: Carbohidratos · G: Grasas)"}</p>
        `;
      } else {
        els.dayMacrosCard.hidden = true;
        els.dayMacrosCard.innerHTML = "";
      }
    }

    els.mealsList.innerHTML = "";
    day.meals.forEach((baseMeal) => {
      const meal = getEffectiveMeal(baseMeal);
      const meta = MEAL_META[meal.type] || MEAL_META.Comida;
      const isExpanded = expandedMealIds.has(meal.id);

      const card = document.createElement("article");
      card.className = `meal-card ${meta.cls}`;
      if (isExpanded) card.classList.add("expanded");

      const dishesHtml = meal.dishes
        .map((dish) => {
          const ingredientsHtml = (dish.ingredients || [])
            .map(
              (ing) => `
              <li class="ingredient-row${ing.isAdjusted ? " is-adjusted" : ""}">
                <span class="ingredient-name">
                  ${escapeHtml(ing.name)}
                  ${ing.isAdjusted ? `<span class="ing-base-tag">Base: ${escapeHtml(ing.baseAmount)}</span>` : ""}
                </span>
                <span class="ingredient-amount">${escapeHtml(ing.amount)}</span>
              </li>
            `
            )
            .join("");

          const stepsHtml =
            dish.steps && dish.steps.length > 0
              ? `
              <div>
                <div class="section-micro-label">Preparación</div>
                <ol class="recipe-steps">
                  ${dish.steps
                    .map(
                      (step, i) => `
                    <li class="recipe-step">
                      <span class="step-num">${i + 1}</span>
                      <span>${escapeHtml(step)}</span>
                    </li>
                  `
                    )
                    .join("")}
                </ol>
              </div>
            `
              : "";

          const noteHtml = dish.note
            ? `<div class="dish-note"><strong>Nota:</strong> ${escapeHtml(dish.note)}</div>`
            : "";

          return `
            <div class="dish-block">
              <h4 class="dish-title">${escapeHtml(dish.name)}</h4>
              <div>
                <div class="section-micro-label">Ingredientes</div>
                <ul class="ingredients-list">${ingredientsHtml}</ul>
              </div>
              ${stepsHtml}
              ${noteHtml}
            </div>
          `;
        })
        .join("");

      const thumbHtml = meal.image
        ? `
          <div class="meal-thumb-wrap">
            <img class="meal-thumb-img" src="${escapeAttr(meal.image)}" alt="${escapeAttr(meal.summary)}" loading="lazy" />
          </div>
        `
        : "";

      const heroMediaHtml = meal.image
        ? `
          <div class="meal-hero-media">
            <img src="${escapeAttr(meal.image)}" alt="${escapeAttr(meal.summary)}" loading="lazy" />
          </div>
        `
        : "";

      const personalNoteHtml = meal.personalNote
        ? `<div class="personal-note-banner">Nota de ${escapeHtml(DIET_DATA.userName)}: ${escapeHtml(meal.personalNote)}</div>`
        : "";

      card.innerHTML = `
        <button type="button" class="meal-toggle-btn" aria-expanded="${isExpanded}">
          ${thumbHtml}
          <div class="meal-toggle-main">
            <div class="meal-meta-line">
              <span class="meal-type-tag">${escapeHtml(meal.type)}</span>
              <span class="meal-time-pill">${escapeHtml(meal.time)}</span>
            </div>
            <p class="meal-summary">${escapeHtml(meal.summary)}</p>
          </div>
          <span class="meal-chevron" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </span>
        </button>

        <div class="meal-body" ${isExpanded ? "" : "hidden"}>
          ${heroMediaHtml}
          ${personalNoteHtml}
          ${dishesHtml}
          <div class="meal-body-footer">
            <button type="button" class="btn-edit-meal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>
              </svg>
              Editar plato / nota
            </button>
          </div>
        </div>
      `;

      card.querySelector(".meal-toggle-btn").addEventListener("click", () => {
        if (expandedMealIds.has(meal.id)) {
          expandedMealIds.delete(meal.id);
        } else {
          expandedMealIds.add(meal.id);
        }
        renderMenuView();
      });

      card.querySelector(".btn-edit-meal").addEventListener("click", () => {
        openMealEditor(baseMeal);
      });

      els.mealsList.appendChild(card);
    });
  }

  // --- Editor de comidas / notas personales ---
  function openMealEditor(baseMeal) {
    const meal = getEffectiveMeal(baseMeal, { includeAdjustment: false });
    const hasOverride = Boolean(state.mealOverrides[baseMeal.id]);

    els.mealEditorTitle.textContent = `Editar ${meal.type} (${meal.time})`;
    els.editMealId.value = baseMeal.id;
    els.editMealSummary.value = meal.summary || "";
    els.editMealPersonalNote.value = meal.personalNote || "";
    els.restoreMealDefaultBtn.hidden = !hasOverride;

    els.editorDishesContainer.innerHTML = "";
    meal.dishes.forEach((dish, idx) => {
      const ingLines = (dish.ingredients || [])
        .map((ing) => (ing.amount ? `${ing.name}: ${ing.amount}` : ing.name))
        .join("\n");
      const stepLines = (dish.steps || []).join("\n");

      const box = document.createElement("div");
      box.className = "editor-dish-card";
      box.dataset.dishIndex = String(idx);
      box.innerHTML = `
        <div class="form-field">
          <label>Plato ${idx + 1}</label>
          <input type="text" class="ed-dish-name" value="${escapeAttr(dish.name)}" required />
        </div>
        <div class="form-field">
          <label>Ingredientes <span class="editor-dish-hint">(uno por línea: Nombre: cantidad)</span></label>
          <textarea class="ed-dish-ings" rows="${Math.max(2, Math.min(6, (dish.ingredients || []).length))}">${escapeHtml(ingLines)}</textarea>
        </div>
        <div class="form-field">
          <label>Pasos de preparación <span class="editor-dish-hint">(un paso por línea)</span></label>
          <textarea class="ed-dish-steps" rows="${Math.max(2, Math.min(5, (dish.steps || []).length || 2))}">${escapeHtml(stepLines)}</textarea>
        </div>
      `;
      els.editorDishesContainer.appendChild(box);
    });

    els.mealEditorBackdrop.hidden = false;
  }

  function closeMealEditor() {
    els.mealEditorBackdrop.hidden = true;
  }

  function handleSaveMealEdit(e) {
    e.preventDefault();
    const mealId = els.editMealId.value;
    const baseMeal = findBaseMealById(mealId);
    if (!baseMeal) return;

    const dishCards = Array.from(els.editorDishesContainer.querySelectorAll(".editor-dish-card"));
    const updatedDishes = dishCards.map((card, idx) => {
      const origDish = baseMeal.dishes[idx] || {};
      const name = card.querySelector(".ed-dish-name").value.trim() || origDish.name || `Plato ${idx + 1}`;
      const ingText = card.querySelector(".ed-dish-ings").value;
      const stepsText = card.querySelector(".ed-dish-steps").value;

      const ingredients = ingText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const sep = line.indexOf(":");
          if (sep === -1) return { name: line, amount: "" };
          return {
            name: line.slice(0, sep).trim(),
            amount: line.slice(sep + 1).trim()
          };
        });

      const steps = stepsText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

      return {
        name,
        ingredients,
        steps,
        ...(origDish.note ? { note: origDish.note } : {})
      };
    });

    state.mealOverrides[mealId] = {
      summary: els.editMealSummary.value.trim() || baseMeal.summary,
      personalNote: els.editMealPersonalNote.value.trim(),
      dishes: updatedDishes
    };

    saveState();
    closeMealEditor();
    renderMenuView();
    renderShoppingView();
    renderShoppingBadge();
    showToast("Comida actualizada en tu dispositivo");
  }

  function handleRestoreMealDefault() {
    const mealId = els.editMealId.value;
    if (!mealId || !state.mealOverrides[mealId]) return;
    if (!window.confirm("¿Volver a la receta original del plan para esta comida?")) return;
    delete state.mealOverrides[mealId];
    saveState();
    closeMealEditor();
    renderMenuView();
    renderShoppingView();
    renderShoppingBadge();
    showToast("Comida original restaurada");
  }

  // --- Screen Wake Lock (Modo Cocinando) ---
  async function toggleWakeLock() {
    if (wakeLockDesired) {
      wakeLockDesired = false;
      await releaseWakeLock();
      updateWakeLockUI();
      showToast("Modo pantalla activa desactivado");
      return;
    }

    if (!("wakeLock" in navigator)) {
      showToast("Tu navegador no permite bloquear el apagado de pantalla");
      return;
    }

    wakeLockDesired = true;
    const ok = await acquireWakeLock();
    if (!ok) {
      wakeLockDesired = false;
      showToast("No se pudo activar la pantalla fija");
    } else {
      showToast("Pantalla activa mientras cocinas");
    }
    updateWakeLockUI();
  }

  async function acquireWakeLock() {
    try {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockSentinel.addEventListener("release", () => {
        wakeLockSentinel = null;
        if (!wakeLockDesired) updateWakeLockUI();
      });
      return true;
    } catch {
      wakeLockSentinel = null;
      return false;
    }
  }

  async function releaseWakeLock() {
    try {
      if (wakeLockSentinel) {
        await wakeLockSentinel.release();
      }
    } catch {
      // ignore
    } finally {
      wakeLockSentinel = null;
    }
  }

  function updateWakeLockUI() {
    const active = Boolean(wakeLockDesired);
    els.wakeLockBtn.classList.toggle("active", active);
    els.wakeLockBtn.setAttribute("aria-pressed", String(active));
    els.wakeLockLabel.textContent = active ? "Pantalla fija" : "Cocinando";
  }

  // --- Lista de la compra (con productos extra) ---
  function getAllShoppingCategoriesWithExtras() {
    const categories = [];
    if (state.customShoppingItems.length > 0) {
      categories.push({
        id: "extra",
        name: "Mis extras",
        color: "extra",
        isExtra: true,
        items: state.customShoppingItems
      });
    }
    return [...categories, ...getComputedShoppingCategories()];
  }

  function getAllShoppingItems() {
    return [
      ...state.customShoppingItems,
      ...getComputedShoppingCategories().flatMap((cat) => cat.items)
    ];
  }

  function renderShoppingBadge() {
    const allItems = getAllShoppingItems();
    const checkedCount = allItems.filter((item) => Boolean(state.checkedShopping[item.id])).length;
    const remaining = allItems.length - checkedCount;
    els.shoppingRemainingBadge.textContent = String(remaining);
    els.shoppingRemainingBadge.classList.toggle("all-done", remaining === 0);
  }

  function renderShoppingView() {
    const allItems = getAllShoppingItems();
    const total = allItems.length;
    const checkedCount = allItems.filter((item) => Boolean(state.checkedShopping[item.id])).length;
    const pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;

    els.shoppingProgressLabel.textContent = `${checkedCount} de ${total} productos marcados`;
    els.shoppingProgressPercent.textContent = `${pct}%`;
    els.shoppingProgressTrack.setAttribute("aria-valuenow", String(pct));
    els.shoppingProgressFill.style.width = `${pct}%`;

    const normQuery = normalizeText(shoppingQuery);
    els.shoppingCategories.innerHTML = "";
    let visibleCategories = 0;

    getAllShoppingCategoriesWithExtras().forEach((category) => {
      const matching = category.items.filter((item) => {
        if (!normQuery) return true;
        return (
          normalizeText(item.name).includes(normQuery) ||
          normalizeText(item.amount).includes(normQuery) ||
          normalizeText(category.name).includes(normQuery)
        );
      });

      if (matching.length === 0) return;
      visibleCategories++;

      const unchecked = matching.filter((item) => !state.checkedShopping[item.id]);
      const checked = matching.filter((item) => Boolean(state.checkedShopping[item.id]));
      const ordered = [...unchecked, ...checked];

      const catCard = document.createElement("section");
      catCard.className = "shop-category-card";

      const catIcon = SHOP_CAT_ICONS[category.id] || "";
      catCard.innerHTML = `
        <div class="shop-cat-head cat-${escapeAttr(category.color)}">
          <h3 class="shop-cat-title">
            ${catIcon ? `<span class="shop-cat-icon" aria-hidden="true">${catIcon}</span>` : ""}
            <span>${escapeHtml(category.name)}</span>
          </h3>
          <span class="shop-cat-count">${unchecked.length} pend. / ${matching.length}</span>
        </div>
        <div class="shop-items-list"></div>
      `;

      const listEl = catCard.querySelector(".shop-items-list");
      ordered.forEach((item) => {
        const isChecked = Boolean(state.checkedShopping[item.id]);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "shop-item-btn" + (isChecked ? " checked" : "");
        btn.setAttribute("aria-pressed", String(isChecked));

        btn.innerHTML = `
          <span class="shop-item-left">
            <span class="shop-checkbox" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </span>
            <span class="shop-item-name">${escapeHtml(item.name)}</span>
          </span>
          <span class="shop-item-amount">${escapeHtml(item.amount || "")}</span>
        `;

        btn.addEventListener("click", () => {
          if (state.checkedShopping[item.id]) {
            delete state.checkedShopping[item.id];
          } else {
            state.checkedShopping[item.id] = true;
          }
          saveState();
          renderShoppingView();
          renderShoppingBadge();
        });

        if (category.isExtra) {
          const wrap = document.createElement("div");
          wrap.className = "shop-item-row-extra";
          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "btn-del-extra";
          delBtn.setAttribute("aria-label", `Eliminar ${item.name}`);
          delBtn.title = "Eliminar producto extra";
          delBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
          delBtn.addEventListener("click", () => {
            state.customShoppingItems = state.customShoppingItems.filter((x) => x.id !== item.id);
            delete state.checkedShopping[item.id];
            saveState();
            renderShoppingView();
            renderShoppingBadge();
            showToast("Producto extra eliminado");
          });
          wrap.appendChild(btn);
          wrap.appendChild(delBtn);
          listEl.appendChild(wrap);
        } else {
          listEl.appendChild(btn);
        }
      });

      els.shoppingCategories.appendChild(catCard);
    });

    if (visibleCategories === 0) {
      els.shoppingCategories.innerHTML = `
        <div class="empty-search">
          No se encontró ningún producto para "${escapeHtml(shoppingQuery)}".
        </div>
      `;
    }
  }

  function handleAddExtraItem(e) {
    e.preventDefault();
    const name = els.extraItemNameInput.value.trim();
    if (!name) return;
    const amount = els.extraItemAmountInput.value.trim() || "1 ud";

    state.customShoppingItems.unshift({
      id: `extra-${Date.now()}`,
      name,
      amount
    });
    saveState();
    els.extraItemNameInput.value = "";
    els.extraItemAmountInput.value = "";
    renderShoppingView();
    renderShoppingBadge();
    showToast(`"${name}" añadido a tu compra`);
  }

  // --- Eventos ---
  function bindEvents() {
    els.goTodayBtn.addEventListener("click", () => {
      selectedDayId = getTodayDayId();
      renderDayTabs();
      renderMenuView();
      showToast(`Mostrando hoy (${getSelectedDay().name})`);
    });

    els.themeToggleBtn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme(state.theme);
      saveState();
    });

    if (els.creatineBtn) {
      els.creatineBtn.addEventListener("click", toggleCreatineToday);
    }
    els.wakeLockBtn.addEventListener("click", toggleWakeLock);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        updateCreatineUI();
        if (wakeLockDesired && !wakeLockSentinel) {
          acquireWakeLock();
        }
      }
    });

    els.resetShoppingBtn.addEventListener("click", () => {
      if (Object.keys(state.checkedShopping).length === 0) {
        showToast("La lista ya está limpia");
        return;
      }
      if (!window.confirm("¿Desmarcar todos los productos de la lista para empezar semana nueva?")) return;
      state.checkedShopping = {};
      saveState();
      renderShoppingView();
      renderShoppingBadge();
      showToast("Lista de la compra reiniciada");
    });

    els.shoppingSearchInput.addEventListener("input", (e) => {
      shoppingQuery = e.target.value;
      renderShoppingView();
    });

    els.addExtraForm.addEventListener("submit", handleAddExtraItem);

    // Seguimiento de peso y objetivo
    if (els.goalPhaseSelect) {
      els.goalPhaseSelect.addEventListener("change", () => {
        state.weightGoal.phase = sanitizeWeightGoal({ ...state.weightGoal, phase: els.goalPhaseSelect.value }).phase;
        refreshDietAfterWeightChange();
        showToast(`Fase cambiada a ${getPhaseLabel(state.weightGoal.phase)}`);
      });
    }
    if (els.goalTargetWeightInput) {
      els.goalTargetWeightInput.addEventListener("change", () => {
        const raw = String(els.goalTargetWeightInput.value).trim();
        if (!raw) {
          state.weightGoal.targetWeight = null;
          refreshDietAfterWeightChange();
          return;
        }
        const parsed = parseFloat(raw.replace(",", "."));
        if (!Number.isFinite(parsed) || parsed <= 0) {
          showToast("Introduce un peso objetivo válido en kg");
          els.goalTargetWeightInput.value = state.weightGoal.targetWeight !== null ? String(state.weightGoal.targetWeight) : "";
          return;
        }
        state.weightGoal.targetWeight = Math.round(parsed * 10) / 10;
        refreshDietAfterWeightChange();
        showToast(`Objetivo guardado: ${formatWeightVal(state.weightGoal.targetWeight, 1)} kg`);
      });
    }
    if (els.weightForm) {
      els.weightForm.addEventListener("submit", handleSaveWeightLog);
    }
    if (els.cancelWeightEditBtn) {
      els.cancelWeightEditBtn.addEventListener("click", resetWeightForm);
    }
    if (els.exportDietBackupBtn) {
      els.exportDietBackupBtn.addEventListener("click", exportDietBackup);
    }
    if (els.importDietBackupInput) {
      els.importDietBackupInput.addEventListener("change", handleImportDietBackup);
    }

    // Modal editor
    els.mealEditorForm.addEventListener("submit", handleSaveMealEdit);
    els.closeMealEditorBtn.addEventListener("click", closeMealEditor);
    els.cancelMealEditorBtn.addEventListener("click", closeMealEditor);
    els.restoreMealDefaultBtn.addEventListener("click", handleRestoreMealDefault);
    els.mealEditorBackdrop.addEventListener("click", (e) => {
      if (e.target === els.mealEditorBackdrop) closeMealEditor();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.mealEditorBackdrop.hidden) {
        closeMealEditor();
      }
    });

    [els.tabMenuBtn, els.tabShoppingBtn, els.tabWeightBtn].forEach((tabBtn) => {
      if (!tabBtn) return;
      tabBtn.addEventListener("click", () => {
        const view = tabBtn.dataset.view;
        activeView = view === "shopping" || view === "weight" ? view : "menu";
        renderViewVisibility();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  // --- Seguimiento de Peso y Ajuste ---
  function getLocalTodayDateStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function parseLocalDate(dateStr) {
    const [y, m, d] = String(dateStr).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function formatDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function shiftDateKey(dateStr, deltaDays) {
    const dt = parseLocalDate(dateStr);
    dt.setDate(dt.getDate() + deltaDays);
    return formatDateKey(dt);
  }

  function getWeekStartKey(dateStr) {
    const dt = parseLocalDate(dateStr);
    const offsetFromMonday = (dt.getDay() + 6) % 7;
    dt.setDate(dt.getDate() - offsetFromMonday);
    return formatDateKey(dt);
  }

  function formatShortDateEs(dateStr) {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short"
    }).format(parseLocalDate(dateStr));
  }

  function formatFullDateEs(dateStr) {
    return new Intl.DateTimeFormat("es-ES", {
      weekday: "short",
      day: "numeric",
      month: "short"
    }).format(parseLocalDate(dateStr));
  }

  function formatWeightVal(num, decimals = 2) {
    return new Intl.NumberFormat("es-ES", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num);
  }

  function formatSignedVal(num, decimals = 2) {
    const sign = num > 0 ? "+" : num < 0 ? "-" : "";
    return `${sign}${formatWeightVal(Math.abs(num), decimals)}`;
  }

  function computeWeeklyWeightStats(logs) {
    const sortedAsc = [...logs].sort((a, b) => a.date.localeCompare(b.date));
    const weekMap = new Map();

    sortedAsc.forEach((entry) => {
      const wk = getWeekStartKey(entry.date);
      if (!weekMap.has(wk)) {
        weekMap.set(wk, {
          weekKey: wk,
          entries: []
        });
      }
      weekMap.get(wk).entries.push(entry);
    });

    const weeksAsc = Array.from(weekMap.values())
      .sort((a, b) => a.weekKey.localeCompare(b.weekKey))
      .map((wk) => {
        const sumW = wk.entries.reduce((acc, it) => acc + it.weight, 0);
        return {
          weekKey: wk.weekKey,
          entries: wk.entries,
          count: wk.entries.length,
          avgWeight: sumW / wk.entries.length
        };
      });

    const byKey = new Map(weeksAsc.map((w) => [w.weekKey, w]));
    const todayWeekKey = getWeekStartKey(getLocalTodayDateStr());
    const lastWeekKey = shiftDateKey(todayWeekKey, -7);

    const thisWeek = byKey.get(todayWeekKey) || {
      weekKey: todayWeekKey,
      entries: [],
      count: 0,
      avgWeight: null
    };

    let prevWeek = byKey.get(lastWeekKey) || null;
    let prevWeekLabel = "Media semana pasada";
    if (!prevWeek && thisWeek.count > 0) {
      const earlier = weeksAsc.filter((w) => w.weekKey < todayWeekKey);
      if (earlier.length > 0) {
        prevWeek = earlier[earlier.length - 1];
        prevWeekLabel = `Semana del ${formatShortDateEs(prevWeek.weekKey)}`;
      }
    }

    return {
      sortedAsc,
      weeksAsc,
      thisWeek,
      prevWeek,
      prevWeekLabel
    };
  }

  const PHASE_LABELS = {
    definicion: "Definición",
    mantenimiento: "Mantenimiento",
    volumen: "Volumen"
  };

  function getPhaseLabel(phase) {
    return PHASE_LABELS[phase] || "Definición";
  }

  function getWeightRecommendation(thisWeek, prevWeek, goal) {
    const phase = (goal && goal.phase) || "definicion";

    if (!thisWeek || thisWeek.count === 0 || !prevWeek || prevWeek.avgWeight === null) {
      const hasPrev = Boolean(prevWeek && prevWeek.avgWeight !== null);
      return {
        status: "neutral",
        badge: hasPrev ? `${getPhaseLabel(phase)} · Esperando pesajes` : `${getPhaseLabel(phase)} · Semana base`,
        title: hasPrev ? "Semana sin registros aún" : "Registrando semana base",
        message: hasPrev
          ? "Todavía no hay pesajes esta semana. Registra al menos 3 pesajes esta semana para compararla con la anterior y activar el ajuste automático."
          : "Registrando semana base. A partir de la próxima semana verás las recomendaciones de ajuste.",
        tip: "",
        pendingNote: ""
      };
    }

    const pendingNote =
      thisWeek.count < 3
        ? `Llevas ${thisWeek.count} de 3 pesajes esta semana. El ajuste automático de gramos se activará al alcanzar 3 pesajes para asegurar una media fiable.`
        : "";

    const diffKg = thisWeek.avgWeight - prevWeek.avgWeight;
    const diffPct = (diffKg / prevWeek.avgWeight) * 100; // negativo = baja, positivo = sube
    const lossPct = -diffPct;
    const gainPct = diffPct;

    if (phase === "mantenimiento") {
      if (diffPct >= -0.25 && diffPct <= 0.25) {
        return {
          status: "optimal",
          badge: "Mantenimiento · ±0,25% semanal",
          title: "Peso estable",
          message: "Variación dentro de ±0,25% semanal. Mantén las calorías actuales de tu dieta.",
          tip: "",
          pendingNote
        };
      }
      if (diffPct < -0.25) {
        return {
          status: "fast",
          badge: "Mantenimiento · Bajada > 0,25%",
          title: "Bajada en mantenimiento",
          message: "Has bajado más de un 0,25% semanal. Sube ~100 kcal/día para mantener tu peso estable.",
          tip: "Ejemplo: añade 20–30g de arroz/boniato/patata o suma 1–2 tortitas de maíz en la merienda.",
          pendingNote
        };
      }
      return {
        status: "slow",
        badge: "Mantenimiento · Subida > 0,25%",
        title: "Subida en mantenimiento",
        message: "Has subido más de un 0,25% semanal. Baja ~100 kcal/día para volver al equilibrio.",
        tip: "Ejemplo: quita 1–2 tortitas de maíz en la merienda o la onza de chocolate durante unos días.",
        pendingNote
      };
    }

    if (phase === "volumen") {
      if (gainPct > 0.6) {
        return {
          status: "fast",
          badge: "Volumen · Subida > 0,6%",
          title: "Subida demasiado rápida",
          message:
            "Estás subiendo más de un 0,6% semanal. Recorta ~100–150 kcal/día para evitar ganar grasa de más.",
          tip: "Ejemplo: modera ligeramente las raciones de pasta/arroz/boniato o aceites añadidos.",
          pendingNote
        };
      }
      if (gainPct >= 0.2) {
        return {
          status: "optimal",
          badge: "Volumen · Subida 0,2% – 0,5%",
          title: "Ritmo óptimo de volumen",
          message:
            "Subida controlada en el rango ideal (0,2% – 0,5% semanal). Mantén las calorías actuales.",
          tip: "",
          pendingNote
        };
      }
      return {
        status: "slow",
        badge: gainPct <= 0 ? "Volumen · Sin subida" : "Volumen · Subida < 0,2%",
        title: "Subida lenta o estancamiento",
        message:
          "Subida menor al 0,2% semanal o bajada de peso. Sube ~150–200 kcal/día para progresar en volumen.",
        tip: "Ejemplos: añade 30–40g de arroz/pasta/boniato en comidas o suma fruta/avena extra en la merienda.",
        pendingNote
      };
    }

    // Fase por defecto: Definición
    if (lossPct > 1.0) {
      return {
        status: "fast",
        badge: "Definición · Pérdida > 1,0%",
        title: "Pérdida demasiado rápida",
        message:
          "Estás bajando demasiado rápido (riesgo de perder masa muscular). Sube ~100–150 kcal/día.",
        tip: "Ejemplos: añade 20–30g de arroz/boniato/patata en la comida o suma 2 tortitas de maíz en la merienda.",
        pendingNote
      };
    }

    if (lossPct >= 0.3) {
      return {
        status: "optimal",
        badge: "Definición · Pérdida 0,3% – 0,9%",
        title: "Ritmo óptimo",
        message: "Ritmo perfecto de definición. Mantén las cantidades actuales de la dieta.",
        tip: "",
        pendingNote
      };
    }

    return {
      status: "slow",
      badge: diffKg >= 0 ? "Definición · Subida o mantenimiento" : "Definición · Pérdida < 0,3%",
      title: "Estancamiento / Pérdida lenta",
      message:
        "Pérdida lenta o estancamiento. Si esto se repite 2 semanas seguidas, recorta ~100–150 kcal/día.",
      tip: "Ejemplos: quita 1–2 tortitas de maíz de la merienda, reduce 20g de pasta/arroz/boniato en una comida o quita la onza de chocolate.",
      pendingNote
    };
  }

  function renderWeightGoalSection(sortedAsc, weeksAsc, thisWeek) {
    const goal = state.weightGoal || { phase: "definicion", targetWeight: null };
    if (els.goalPhaseSelect) els.goalPhaseSelect.value = goal.phase;
    if (els.goalTargetWeightInput && document.activeElement !== els.goalTargetWeightInput) {
      els.goalTargetWeightInput.value = goal.targetWeight !== null ? String(goal.targetWeight) : "";
    }
    if (els.goalPhaseBadge) {
      els.goalPhaseBadge.textContent = getPhaseLabel(goal.phase);
      els.goalPhaseBadge.className = `goal-phase-pill phase-${goal.phase}`;
    }

    if (!els.goalProgressContainer || !els.goalReachedAlert) return;

    if (goal.targetWeight === null) {
      els.goalProgressContainer.innerHTML = `
        <p class="goal-hint">Indica tu peso objetivo para ver la barra de progreso desde tu primer registro hasta la meta.</p>
      `;
      els.goalReachedAlert.hidden = true;
      els.goalReachedAlert.innerHTML = "";
      return;
    }

    if (sortedAsc.length === 0) {
      els.goalProgressContainer.innerHTML = `
        <p class="goal-hint">Meta fijada en <strong>${escapeHtml(formatWeightVal(goal.targetWeight, 1))} kg</strong>. Registra tu primer peso para calcular el progreso.</p>
      `;
      els.goalReachedAlert.hidden = true;
      els.goalReachedAlert.innerHTML = "";
      return;
    }

    const firstWeight = sortedAsc[0].weight;
    const latestWeight = sortedAsc[sortedAsc.length - 1].weight;
    const latestWeek = weeksAsc.length > 0 ? weeksAsc[weeksAsc.length - 1] : null;
    const refWeeklyAvg =
      thisWeek && thisWeek.avgWeight !== null
        ? thisWeek.avgWeight
        : latestWeek
        ? latestWeek.avgWeight
        : null;
    const currentDisplayWeight = refWeeklyAvg !== null ? refWeeklyAvg : latestWeight;

    let pct = 0;
    let statusLine = "";

    if (goal.phase === "mantenimiento") {
      const diffAbs = Math.abs(currentDisplayWeight - goal.targetWeight);
      pct = Math.max(0, Math.min(100, Math.round((1 - Math.min(diffAbs, 3) / 3) * 100)));
      statusLine =
        diffAbs <= 0.3
          ? `En rango exacto de mantenimiento (${formatWeightVal(currentDisplayWeight, 1)} kg)`
          : `A ${formatWeightVal(diffAbs, 1)} kg de tu peso de mantenimiento (${formatWeightVal(goal.targetWeight, 1)} kg)`;
    } else if (goal.phase === "volumen") {
      const totalGain = goal.targetWeight - firstWeight;
      const doneGain = currentDisplayWeight - firstWeight;
      const remaining = Math.max(0, goal.targetWeight - currentDisplayWeight);
      pct = totalGain <= 0 ? (currentDisplayWeight >= goal.targetWeight ? 100 : 0) : Math.max(0, Math.min(100, Math.round((doneGain / totalGain) * 100)));
      statusLine =
        remaining <= 0
          ? `Meta de volumen alcanzada (${formatWeightVal(currentDisplayWeight, 2)} kg)`
          : `Faltan ${formatWeightVal(remaining, 1)} kg para llegar a ${formatWeightVal(goal.targetWeight, 1)} kg`;
    } else {
      const totalLoss = firstWeight - goal.targetWeight;
      const doneLoss = firstWeight - currentDisplayWeight;
      const remaining = Math.max(0, currentDisplayWeight - goal.targetWeight);
      pct = totalLoss <= 0 ? (currentDisplayWeight <= goal.targetWeight ? 100 : 0) : Math.max(0, Math.min(100, Math.round((doneLoss / totalLoss) * 100)));
      statusLine =
        remaining <= 0
          ? `Meta de definición alcanzada (${formatWeightVal(currentDisplayWeight, 2)} kg)`
          : `Faltan ${formatWeightVal(remaining, 1)} kg para llegar a ${formatWeightVal(goal.targetWeight, 1)} kg`;
    }

    els.goalProgressContainer.innerHTML = `
      <div class="goal-progress-wrap">
        <div class="goal-progress-meta">
          <span>${escapeHtml(statusLine)}</span>
          <strong>${pct}%</strong>
        </div>
        <div class="goal-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
          <div class="goal-progress-fill phase-${escapeAttr(goal.phase)}" style="width: ${pct}%"></div>
        </div>
        <div class="goal-endpoints">
          <span>Inicio: ${escapeHtml(formatWeightVal(firstWeight, 1))} kg</span>
          <span>${refWeeklyAvg !== null ? "Media actual" : "Actual"}: ${escapeHtml(formatWeightVal(currentDisplayWeight, 1))} kg</span>
          <span>Meta: ${escapeHtml(formatWeightVal(goal.targetWeight, 1))} kg</span>
        </div>
      </div>
    `;

    // Extra: aviso de "¡Objetivo alcanzado!" si la media semanal alcanza o supera el peso objetivo
    const weeklyReached =
      refWeeklyAvg !== null &&
      ((goal.phase === "definicion" && refWeeklyAvg <= goal.targetWeight) ||
        (goal.phase === "volumen" && refWeeklyAvg >= goal.targetWeight));

    if (weeklyReached) {
      els.goalReachedAlert.hidden = false;
      els.goalReachedAlert.innerHTML = `
        <div class="goal-reached-body">
          <strong>¡Objetivo alcanzado!</strong>
          <span>Tu media semanal (${escapeHtml(formatWeightVal(refWeeklyAvg, 2))} kg) ya ha alcanzado tu peso meta (${escapeHtml(formatWeightVal(goal.targetWeight, 1))} kg). Te recomendamos cambiar la fase a Mantenimiento.</span>
        </div>
        <button type="button" class="btn-switch-maintenance" id="switchToMaintenanceBtn">Pasar a Mantenimiento</button>
      `;
      const btn = document.getElementById("switchToMaintenanceBtn");
      if (btn) {
        btn.addEventListener("click", () => {
          state.weightGoal.phase = "mantenimiento";
          refreshDietAfterWeightChange();
          showToast("¡Enhorabuena! Fase cambiada a Mantenimiento");
        });
      }
    } else {
      els.goalReachedAlert.hidden = true;
      els.goalReachedAlert.innerHTML = "";
    }
  }

  function resetWeightForm() {
    if (!els.weightForm) return;
    els.editWeightId.value = "";
    els.weightInput.value = "";
    els.weightDateInput.value = getLocalTodayDateStr();
    els.weightFormTitle.textContent = "Registrar pesaje";
    els.saveWeightBtn.textContent = "Guardar pesaje";
    els.cancelWeightEditBtn.hidden = true;
  }

  function handleSaveWeightLog(e) {
    e.preventDefault();
    const rawWeight = parseFloat(String(els.weightInput.value).replace(",", "."));
    const date = els.weightDateInput.value;

    if (!Number.isFinite(rawWeight) || rawWeight <= 0) {
      showToast("Introduce un peso válido en kg");
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      showToast("Selecciona una fecha válida");
      return;
    }

    const editId = els.editWeightId.value;
    const normalizedEntry = {
      id: editId || `wt-${Date.now()}`,
      date,
      weight: Math.round(rawWeight * 100) / 100
    };

    if (editId) {
      const conflictSameDate = state.weightLogs.find((x) => x.date === date && x.id !== editId);
      if (conflictSameDate) {
        const ok = window.confirm(
          `Ya tienes otro pesaje el ${formatShortDateEs(date)} (${formatWeightVal(conflictSameDate.weight, 1)} kg). ¿Quieres sobrescribirlo con ${formatWeightVal(normalizedEntry.weight, 1)} kg?`
        );
        if (!ok) return;
        conflictSameDate.weight = normalizedEntry.weight;
        state.weightLogs = state.weightLogs.filter((x) => x.id !== editId);
      } else {
        const idx = state.weightLogs.findIndex((x) => x.id === editId);
        if (idx !== -1) {
          state.weightLogs[idx] = normalizedEntry;
        } else {
          state.weightLogs.push(normalizedEntry);
        }
      }
      showToast("Pesaje actualizado");
    } else {
      const existingSameDate = state.weightLogs.find((x) => x.date === date);
      if (existingSameDate) {
        const ok = window.confirm(
          `Ya tienes un pesaje el ${formatShortDateEs(date)} (${formatWeightVal(existingSameDate.weight, 1)} kg). ¿Quieres sobrescribirlo con ${formatWeightVal(normalizedEntry.weight, 1)} kg?`
        );
        if (!ok) return;
        existingSameDate.weight = normalizedEntry.weight;
        showToast(`Pesaje actualizado (${formatWeightVal(normalizedEntry.weight, 1)} kg)`);
      } else {
        state.weightLogs.push(normalizedEntry);
        showToast(`Pesaje guardado (${formatWeightVal(normalizedEntry.weight, 1)} kg)`);
      }
    }

    resetWeightForm();
    refreshDietAfterWeightChange();
  }

  function startEditWeightLog(entry) {
    els.editWeightId.value = entry.id;
    els.weightInput.value = String(entry.weight);
    els.weightDateInput.value = entry.date;
    els.weightFormTitle.textContent = `Editar pesaje (${formatShortDateEs(entry.date)})`;
    els.saveWeightBtn.textContent = "Actualizar pesaje";
    els.cancelWeightEditBtn.hidden = false;
    els.weightForm.scrollIntoView({ behavior: "smooth", block: "center" });
    els.weightInput.focus();
  }

  function deleteWeightLog(entryId) {
    if (!window.confirm("¿Eliminar este registro de peso?")) return;
    state.weightLogs = state.weightLogs.filter((x) => x.id !== entryId);
    if (els.editWeightId.value === entryId) {
      resetWeightForm();
    }
    refreshDietAfterWeightChange();
    showToast("Registro eliminado");
  }

  function refreshDietAfterWeightChange() {
    syncAutoDietAdjustment();
    saveState();
    renderMenuView();
    renderShoppingView();
    renderShoppingBadge();
    renderWeightView();
  }

  function renderDietAdjustmentCard() {
    if (!els.dietAdjustmentCard) return;
    const level = getEffectiveAdjustmentLevel();
    const sampleDay = getSelectedDay();
    const sampleMacros = getAdjustedDayMacros(sampleDay);
    const deltaKcal = sampleMacros ? sampleMacros.deltaKcal : level * 125;

    let badgeText = "Dieta base (0 kcal)";
    let badgeCls = "adj-base";
    let detailText = "Estás siguiendo las cantidades exactas originales de tu plan semanal.";

    if (level < 0) {
      badgeText = `Recorte nivel ${level} (${deltaKcal} kcal/día)`;
      badgeCls = "adj-cut";
      const tortitas = Math.max(0, 3 + level);
      detailText = `Ajuste aplicado automáticamente en tus menús y lista de la compra: ${tortitas} tortitas en merienda, carbohidratos reducidos en comida${level <= -2 ? "/cena" : ""} y sin onza de chocolate en cena.`;
    } else if (level > 0) {
      badgeText = `Subida nivel +${level} (+${deltaKcal} kcal/día)`;
      badgeCls = "adj-gain";
      const tortitas = Math.min(7, 3 + level);
      detailText = `Ajuste aplicado automáticamente en tus menús y lista de la compra: ${tortitas} tortitas en merienda y más gramos de arroz/pasta/boniato/patata en comida y cena.`;
    }

    els.dietAdjustmentCard.innerHTML = `
      <div class="diet-adjust-head">
        <div>
          <span class="rec-kicker">Ajuste automático de cantidades</span>
          <h3 class="weight-card-title">Gramos de la dieta en tiempo real</h3>
        </div>
        <span class="diet-adjust-badge ${badgeCls}">${escapeHtml(badgeText)}</span>
      </div>

      <label class="adjust-toggle-row">
        <input type="checkbox" id="autoAdjustDietToggle" ${state.autoAdjustDiet ? "checked" : ""} />
        <span>Actualizar gramos automáticamente según mi peso y fase</span>
      </label>

      <p class="diet-adjust-desc">${escapeHtml(detailText)}</p>

      <div class="diet-adjust-controls">
        <button type="button" class="btn-adj-step" id="adjMinusBtn" ${level <= -3 ? "disabled" : ""}>− Recortar (~130 kcal)</button>
        <button type="button" class="btn-adj-reset" id="adjResetBtn" ${level === 0 ? "disabled" : ""}>Base (0)</button>
        <button type="button" class="btn-adj-step" id="adjPlusBtn" ${level >= 4 ? "disabled" : ""}>+ Subir (~130 kcal)</button>
      </div>
    `;

    const toggle = document.getElementById("autoAdjustDietToggle");
    if (toggle) {
      toggle.addEventListener("change", () => {
        state.autoAdjustDiet = toggle.checked;
        refreshDietAfterWeightChange();
        showToast(toggle.checked ? "Ajuste automático activado" : "Ajuste automático pausado");
      });
    }

    const minusBtn = document.getElementById("adjMinusBtn");
    const plusBtn = document.getElementById("adjPlusBtn");
    const resetBtn = document.getElementById("adjResetBtn");

    if (minusBtn) {
      minusBtn.addEventListener("click", () => {
        if (getEffectiveAdjustmentLevel() <= -3) return;
        state.manualAdjustmentOffset = (Number(state.manualAdjustmentOffset) || 0) - 1;
        refreshDietAfterWeightChange();
        showToast("Dieta ajustada a la baja (~130 kcal/día)");
      });
    }
    if (plusBtn) {
      plusBtn.addEventListener("click", () => {
        if (getEffectiveAdjustmentLevel() >= 4) return;
        state.manualAdjustmentOffset = (Number(state.manualAdjustmentOffset) || 0) + 1;
        refreshDietAfterWeightChange();
        showToast("Dieta ajustada al alza (~130 kcal/día)");
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.appliedWeekAdjustments = {};
        state.manualAdjustmentOffset = 0;
        if (state.autoAdjustDiet) {
          state.autoAdjustDiet = false;
        }
        saveState();
        renderMenuView();
        renderShoppingView();
        renderShoppingBadge();
        renderWeightView();
        showToast("Cantidades restauradas a la dieta base (0 kcal)");
      });
    }
  }

  function renderWeightView() {
    if (!els.weightView) return;

    const { sortedAsc, weeksAsc, thisWeek, prevWeek, prevWeekLabel } = computeWeeklyWeightStats(
      state.weightLogs
    );

    // 0. Configuración de objetivo y barra de progreso
    renderWeightGoalSection(sortedAsc, weeksAsc, thisWeek);

    // 1. Resumen semanal
    const thisAvgText =
      thisWeek.avgWeight !== null ? `${formatWeightVal(thisWeek.avgWeight, 2)} kg` : "—";
    const thisCount = thisWeek.count;
    const reliabilityText =
      thisCount >= 3
        ? `${thisCount} pesajes esta semana · Media fiable`
        : `${thisCount} ${thisCount === 1 ? "pesaje" : "pesajes"} esta semana · Mín. 3 para media fiable`;

    const prevAvgText =
      prevWeek && prevWeek.avgWeight !== null ? `${formatWeightVal(prevWeek.avgWeight, 2)} kg` : "—";
    const prevSubText =
      prevWeek
        ? `${prevWeek.count} ${prevWeek.count === 1 ? "pesaje" : "pesajes"} (${formatShortDateEs(prevWeek.weekKey)} – ${formatShortDateEs(shiftDateKey(prevWeek.weekKey, 6))})`
        : "Sin datos de la semana anterior";

    let diffMainText = "—";
    let diffPctText = "Necesitas 2 semanas para comparar";
    let diffCls = "";
    if (thisWeek.avgWeight !== null && prevWeek && prevWeek.avgWeight !== null) {
      const diffKg = thisWeek.avgWeight - prevWeek.avgWeight;
      const diffPct = (diffKg / prevWeek.avgWeight) * 100;
      const phase = (state.weightGoal && state.weightGoal.phase) || "definicion";
      diffMainText = `${formatSignedVal(diffKg, 2)} kg`;
      diffPctText = `${formatSignedVal(diffPct, 2)}% vs semana anterior`;

      if (phase === "volumen") {
        if (diffKg > 0) diffCls = "is-loss";
        else if (diffKg < 0) diffCls = "is-gain";
      } else if (phase === "mantenimiento") {
        diffCls = diffPct >= -0.25 && diffPct <= 0.25 ? "" : "is-gain";
      } else {
        if (diffKg < 0) diffCls = "is-loss";
        else if (diffKg > 0) diffCls = "is-gain";
      }
    }

    els.weightSummaryCard.innerHTML = `
      <div class="weight-stats-grid">
        <div class="weight-stat-box is-current">
          <span class="weight-stat-label">Media esta semana</span>
          <strong class="weight-stat-value">${escapeHtml(thisAvgText)}</strong>
          <span class="weight-stat-sub ${thisCount >= 3 ? "is-reliable" : "is-needs-more"}">${escapeHtml(reliabilityText)}</span>
        </div>
        <div class="weight-stat-box">
          <span class="weight-stat-label">${escapeHtml(prevWeekLabel)}</span>
          <strong class="weight-stat-value">${escapeHtml(prevAvgText)}</strong>
          <span class="weight-stat-sub">${escapeHtml(prevSubText)}</span>
        </div>
        <div class="weight-stat-box ${diffCls}">
          <span class="weight-stat-label">Diferencia semanal</span>
          <strong class="weight-stat-value">${escapeHtml(diffMainText)}</strong>
          <span class="weight-stat-sub">${escapeHtml(diffPctText)}</span>
        </div>
      </div>
    `;

    // 2. Motor de recomendación automática
    const rec = getWeightRecommendation(thisWeek, prevWeek, state.weightGoal);
    els.weightRecommendationCard.className = `weight-rec-card status-${rec.status}`;
    els.weightRecommendationCard.innerHTML = `
      <div class="rec-header">
        <span class="rec-badge">${escapeHtml(rec.badge)}</span>
        <span class="rec-kicker">Estado y Recomendación</span>
      </div>
      <h3 class="rec-title">${escapeHtml(rec.title)}</h3>
      <p class="rec-message">${escapeHtml(rec.message)}</p>
      ${rec.tip ? `<div class="rec-tip">${escapeHtml(rec.tip)}</div>` : ""}
      ${rec.pendingNote ? `<div class="rec-pending-note">${escapeHtml(rec.pendingNote)}</div>` : ""}
    `;

    // 2b. Tarjeta de ajuste dinámico de la dieta
    renderDietAdjustmentCard();

    // 3. Gráfica de evolución
    renderWeightChart(sortedAsc, weeksAsc);

    // 4. Historial reciente (más recientes primero)
    const logsDesc = [...sortedAsc].reverse();
    els.weightHistoryCount.textContent = `${logsDesc.length} ${logsDesc.length === 1 ? "registro" : "registros"}`;
    els.weightHistoryList.innerHTML = "";

    if (logsDesc.length === 0) {
      els.weightHistoryList.innerHTML = `
        <div class="weight-empty">Aún no hay pesajes registrados. Añade el primero arriba para empezar el seguimiento.</div>
      `;
      return;
    }

    logsDesc.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "weight-history-row";
      row.innerHTML = `
        <div class="weight-row-main">
          <div class="weight-row-top">
            <strong class="weight-row-kg">${escapeHtml(formatWeightVal(entry.weight, 1))} kg</strong>
          </div>
          <span class="weight-row-date">${escapeHtml(formatFullDateEs(entry.date))} · ${escapeHtml(entry.date)}</span>
        </div>
        <div class="weight-row-actions">
          <button type="button" class="btn-weight-icon btn-edit-wt" aria-label="Editar pesaje" title="Editar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
          </button>
          <button type="button" class="btn-weight-icon btn-del-wt" aria-label="Borrar pesaje" title="Borrar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
      `;

      row.querySelector(".btn-edit-wt").addEventListener("click", () => startEditWeightLog(entry));
      row.querySelector(".btn-del-wt").addEventListener("click", () => deleteWeightLog(entry.id));
      els.weightHistoryList.appendChild(row);
    });
  }

  function renderWeightChart(sortedAsc, weeksAsc) {
    if (!els.weightChartContainer) return;
    if (sortedAsc.length === 0) {
      els.weightChartContainer.innerHTML = `
        <div class="weight-empty">Registra tu primer peso para visualizar la gráfica de evolución.</div>
      `;
      return;
    }

    const W = 600;
    const H = 250;
    const padL = 48;
    const padR = 20;
    const padT = 22;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const targetWeight = state.weightGoal ? state.weightGoal.targetWeight : null;
    const allWeights = [
      ...sortedAsc.map((e) => e.weight),
      ...weeksAsc.map((w) => w.avgWeight),
      ...(targetWeight !== null ? [targetWeight] : [])
    ];
    let minW = Math.min(...allWeights);
    let maxW = Math.max(...allWeights);
    if (maxW - minW < 1) {
      minW -= 0.8;
      maxW += 0.8;
    } else {
      const padVal = (maxW - minW) * 0.18;
      minW -= padVal;
      maxW += padVal;
    }

    const minTs = parseLocalDate(sortedAsc[0].date).getTime();
    const maxTs = parseLocalDate(sortedAsc[sortedAsc.length - 1].date).getTime();
    const spanTs = maxTs - minTs;

    const xForTs = (ts) =>
      spanTs === 0 ? padL + plotW / 2 : padL + ((ts - minTs) / spanTs) * plotW;
    const yForW = (w) => padT + ((maxW - w) / (maxW - minW)) * plotH;

    // Gridlines (4 steps)
    let gridHtml = "";
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const ratio = i / steps;
      const y = padT + ratio * plotH;
      const val = maxW - ratio * (maxW - minW);
      gridHtml += `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" class="chart-grid-line" />
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="chart-axis-text">${escapeHtml(formatWeightVal(val, 1))}</text>
      `;
    }

    // X-axis labels (up to 5 ticks)
    let xLabelsHtml = "";
    if (sortedAsc.length === 1) {
      xLabelsHtml = `<text x="${(padL + plotW / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" class="chart-axis-text">${escapeHtml(formatShortDateEs(sortedAsc[0].date))}</text>`;
    } else {
      const tickCount = Math.min(5, sortedAsc.length);
      for (let i = 0; i < tickCount; i++) {
        const ts = minTs + (i / (tickCount - 1)) * spanTs;
        const x = xForTs(ts);
        const dtKey = formatDateKey(new Date(ts));
        xLabelsHtml += `<text x="${x.toFixed(1)}" y="${H - 10}" text-anchor="middle" class="chart-axis-text">${escapeHtml(formatShortDateEs(dtKey))}</text>`;
      }
    }

    // Daily discrete points
    const dailyDotsHtml = sortedAsc
      .map((entry) => {
        const x = xForTs(parseLocalDate(entry.date).getTime());
        const y = yForW(entry.weight);
        return `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" class="chart-daily-dot">
            <title>${escapeHtml(formatShortDateEs(entry.date))}: ${escapeHtml(formatWeightVal(entry.weight, 1))} kg</title>
          </circle>
        `;
      })
      .join("");

    // Weekly averages trend line
    const weekPoints = weeksAsc.map((wk) => {
      const tsValues = wk.entries.map((e) => parseLocalDate(e.date).getTime());
      const avgTs = tsValues.reduce((a, b) => a + b, 0) / tsValues.length;
      return {
        x: xForTs(avgTs),
        y: yForW(wk.avgWeight),
        avgWeight: wk.avgWeight,
        weekKey: wk.weekKey,
        count: wk.count
      };
    });

    const polyPoints = weekPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const showLabels = weekPoints.length <= 7;
    const weekNodesHtml = weekPoints
      .map(
        (p) => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6" class="chart-weekly-dot">
          <title>Semana ${escapeHtml(formatShortDateEs(p.weekKey))}: ${escapeHtml(formatWeightVal(p.avgWeight, 2))} kg (${p.count} pesajes)</title>
        </circle>
        ${
          showLabels
            ? `<text x="${p.x.toFixed(1)}" y="${(p.y - 11).toFixed(1)}" text-anchor="middle" class="chart-weekly-label">${escapeHtml(formatWeightVal(p.avgWeight, 1))}</text>`
            : ""
        }
      `
      )
      .join("");

    const goalLineHtml =
      targetWeight !== null
        ? (() => {
            const gy = yForW(targetWeight);
            return `
              <line x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - padR}" y2="${gy.toFixed(1)}" class="chart-goal-line" />
              <text x="${W - padR}" y="${(gy - 5).toFixed(1)}" text-anchor="end" class="chart-goal-label">Meta ${escapeHtml(formatWeightVal(targetWeight, 1))} kg</text>
            `;
          })()
        : "";

    els.weightChartContainer.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="weight-svg-chart" role="img" aria-label="Gráfica de evolución de peso diario y medias semanales">
        ${gridHtml}
        ${goalLineHtml}
        ${xLabelsHtml}
        ${dailyDotsHtml}
        ${weekPoints.length >= 2 ? `<polyline points="${polyPoints}" class="chart-weekly-line" />` : ""}
        ${weekNodesHtml}
      </svg>
    `;
  }

  function toggleCreatineToday() {
    const today = getLocalTodayDateStr();
    const taken = state.creatineLastDate === today;
    state.creatineLastDate = taken ? "" : today;
    saveState();
    updateCreatineUI();
    showToast(taken ? "Creatina de hoy desmarcada" : "Creatina de hoy marcada");
  }

  function updateCreatineUI() {
    if (!els.creatineBtn || !els.creatineLabel) return;
    const taken = state.creatineLastDate === getLocalTodayDateStr();
    els.creatineBtn.classList.toggle("active", taken);
    els.creatineBtn.setAttribute("aria-pressed", String(taken));
    els.creatineLabel.textContent = taken ? "Creatina ✓" : "Creatina";
  }

  function exportDietBackup() {
    const dateStamp = getLocalTodayDateStr();
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dieta-euge-backup-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Copia de seguridad descargada");
  }

  function handleImportDietBackup(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("Formato inválido");
        }
        const expectedKeys = [
          "weightLogs",
          "weightGoal",
          "checkedShopping",
          "mealOverrides",
          "customShoppingItems",
          "theme",
          "creatineLastDate"
        ];
        if (!expectedKeys.some((k) => k in parsed)) {
          throw new Error("Archivo incompatible");
        }
        state = sanitizeDietState(parsed);
        saveState();
        applyTheme(state.theme);
        resetWeightForm();
        renderAll();
        showToast("Copia de seguridad restaurada");
      } catch {
        showToast("El archivo no es una copia válida de la dieta");
      } finally {
        els.importDietBackupInput.value = "";
      }
    };
    reader.readAsText(file);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#12101c" : "#f97316");
    }
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      els.toast.hidden = true;
    }, 2300);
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
