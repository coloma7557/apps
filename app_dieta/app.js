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

    // Navegación inferior
    tabMenuBtn: document.getElementById("tabMenuBtn"),
    tabShoppingBtn: document.getElementById("tabShoppingBtn"),
    shoppingRemainingBadge: document.getElementById("shoppingRemainingBadge"),

    // Toast
    toast: document.getElementById("toast")
  };

  function init() {
    applyTheme(state.theme);
    renderGreeting();
    bindEvents();
    renderAll();
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          theme: parsed.theme === "dark" ? "dark" : "light",
          checkedShopping:
            parsed.checkedShopping && typeof parsed.checkedShopping === "object"
              ? parsed.checkedShopping
              : {},
          customShoppingItems: Array.isArray(parsed.customShoppingItems)
            ? parsed.customShoppingItems
            : [],
          mealOverrides:
            parsed.mealOverrides && typeof parsed.mealOverrides === "object"
              ? parsed.mealOverrides
              : {}
        };
      }
      const prevRaw = localStorage.getItem(PREV_KEY);
      if (prevRaw) {
        const prev = JSON.parse(prevRaw);
        return {
          theme: prev.theme === "dark" ? "dark" : "light",
          checkedShopping: {},
          customShoppingItems: Array.isArray(prev.customShoppingItems)
            ? prev.customShoppingItems
            : [],
          mealOverrides: {}
        };
      }
      const legacyRaw = localStorage.getItem(LEGACY_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        return {
          theme: "light",
          checkedShopping:
            legacy.checkedShopping && typeof legacy.checkedShopping === "object"
              ? legacy.checkedShopping
              : {},
          customShoppingItems: [],
          mealOverrides: {}
        };
      }
      return {
        theme: "light",
        checkedShopping: {},
        customShoppingItems: [],
        mealOverrides: {}
      };
    } catch {
      return {
        theme: "light",
        checkedShopping: {},
        customShoppingItems: [],
        mealOverrides: {}
      };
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

  function getEffectiveMeal(baseMeal) {
    const ov = state.mealOverrides[baseMeal.id];
    if (!ov) return baseMeal;
    return {
      ...baseMeal,
      summary: ov.summary || baseMeal.summary,
      personalNote: ov.personalNote || "",
      dishes: Array.isArray(ov.dishes) && ov.dishes.length > 0 ? ov.dishes : baseMeal.dishes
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
    renderViewVisibility();
    renderDayTabs();
    renderMenuView();
    renderShoppingView();
    renderShoppingBadge();
  }

  function renderViewVisibility() {
    const isMenu = activeView === "menu";
    els.menuView.hidden = !isMenu;
    els.shoppingView.hidden = isMenu;
    els.dayNav.hidden = !isMenu;
    els.goTodayBtn.hidden = !isMenu;

    els.tabMenuBtn.classList.toggle("active", isMenu);
    els.tabShoppingBtn.classList.toggle("active", !isMenu);
    els.tabMenuBtn.setAttribute("aria-current", isMenu ? "page" : "false");
    els.tabShoppingBtn.setAttribute("aria-current", !isMenu ? "page" : "false");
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

    els.dayBadges.innerHTML = `
      ${isToday ? `<span class="banner-chip">Hoy</span>` : ""}
      <span class="banner-chip">${escapeHtml(DIET_DATA.planName || `Plan de ${DIET_DATA.userName}`)}</span>
    `;
    els.dayTitle.textContent = isToday ? `${day.name} — Menú de hoy` : `Menú del ${day.name}`;

    if (els.dayMacrosCard) {
      if (day.macros) {
        els.dayMacrosCard.hidden = false;
        els.dayMacrosCard.innerHTML = `
          <div class="macros-grid">
            <div class="macro-pill macro-kcal">
              <span class="macro-label">Calorías</span>
              <strong class="macro-value">${escapeHtml(day.macros.kcal)}</strong>
            </div>
            <div class="macro-pill macro-p">
              <span class="macro-label">Proteína (P)</span>
              <strong class="macro-value">${escapeHtml(day.macros.protein)}</strong>
            </div>
            <div class="macro-pill macro-c">
              <span class="macro-label">Carbos (C)</span>
              <strong class="macro-value">${escapeHtml(day.macros.carbs)}</strong>
            </div>
            <div class="macro-pill macro-g">
              <span class="macro-label">Grasas (G)</span>
              <strong class="macro-value">${escapeHtml(day.macros.fat)}</strong>
            </div>
          </div>
          <p class="macros-note">* Valores diarios aproximados (P: Proteína · C: Carbohidratos · G: Grasas)</p>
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
              <li class="ingredient-row">
                <span class="ingredient-name">${escapeHtml(ing.name)}</span>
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
    const meal = getEffectiveMeal(baseMeal);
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

    els.wakeLockBtn.addEventListener("click", toggleWakeLock);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && wakeLockDesired && !wakeLockSentinel) {
        acquireWakeLock();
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

    [els.tabMenuBtn, els.tabShoppingBtn].forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        activeView = tabBtn.dataset.view === "shopping" ? "shopping" : "menu";
        renderViewVisibility();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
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
