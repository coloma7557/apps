(() => {
  const STORAGE_KEY = "dieta_euge_state_v2";
  const LEGACY_KEY = "dieta_euge_state_v1";

  let state = loadState();
  let activeView = "menu"; // "menu" | "shopping"
  let selectedDayId = getTodayDayId();
  let expandedMealIds = new Set();
  let shoppingQuery = "";
  let toastTimeout = null;

  const MEAL_META = {
    Desayuno: {
      cls: "meal-desayuno",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`
    },
    Comida: {
      cls: "meal-comida",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
    },
    Merienda: {
      cls: "meal-merienda",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-3.2 1.44-5 1.44S9.22 5 7 5a4.91 4.91 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>`
    },
    Cena: {
      cls: "meal-cena",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`
    }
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
    mealsList: document.getElementById("mealsList"),

    // Vista compra
    shoppingView: document.getElementById("shoppingView"),
    resetShoppingBtn: document.getElementById("resetShoppingBtn"),
    shoppingProgressLabel: document.getElementById("shoppingProgressLabel"),
    shoppingProgressPercent: document.getElementById("shoppingProgressPercent"),
    shoppingProgressTrack: document.getElementById("shoppingProgressTrack"),
    shoppingProgressFill: document.getElementById("shoppingProgressFill"),
    shoppingSearchInput: document.getElementById("shoppingSearchInput"),
    shoppingCategories: document.getElementById("shoppingCategories"),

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
              : {}
        };
      }
      // Conserva los productos marcados de la compra si había versión anterior
      const legacyRaw = localStorage.getItem(LEGACY_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        return {
          theme: "light",
          checkedShopping:
            legacy.checkedShopping && typeof legacy.checkedShopping === "object"
              ? legacy.checkedShopping
              : {}
        };
      }
      return { theme: "light", checkedShopping: {} };
    } catch {
      return { theme: "light", checkedShopping: {} };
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
      <span class="banner-chip">Plan de ${escapeHtml(DIET_DATA.userName)}</span>
    `;
    els.dayTitle.textContent = isToday ? `${day.name} — Menú de hoy` : `Menú del ${day.name}`;

    els.mealsList.innerHTML = "";
    day.meals.forEach((meal) => {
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

      card.innerHTML = `
        <button type="button" class="meal-toggle-btn" aria-expanded="${isExpanded}">
          <div class="meal-icon-tile" aria-hidden="true">${meta.icon}</div>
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
          ${dishesHtml}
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

      els.mealsList.appendChild(card);
    });
  }

  // --- Lista de la compra ---
  function getAllShoppingItems() {
    return DIET_DATA.shoppingCategories.flatMap((cat) => cat.items);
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

    DIET_DATA.shoppingCategories.forEach((category) => {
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

      catCard.innerHTML = `
        <div class="shop-cat-head cat-${escapeAttr(category.color)}">
          <h3 class="shop-cat-title">${escapeHtml(category.name)}</h3>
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
          <span class="shop-item-amount">${escapeHtml(item.amount)}</span>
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

        listEl.appendChild(btn);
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

    els.resetShoppingBtn.addEventListener("click", () => {
      if (Object.keys(state.checkedShopping).length === 0) {
        showToast("La lista ya está limpia");
        return;
      }
      if (!window.confirm("¿Reiniciar toda la lista de la compra para una semana nueva?")) return;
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
