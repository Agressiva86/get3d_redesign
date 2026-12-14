(() => {
  const grid = document.querySelector("[data-category-listing]");
  if (!grid) return;

  const sortSelects = [...document.querySelectorAll("[data-category-sort]")];
  const pageSizeSelects = [...document.querySelectorAll("[data-category-pagesize]")];
  const pagesNavs = [...document.querySelectorAll("[data-category-pages]")];
  const rangeFromEls = [...document.querySelectorAll("[data-range-from]")];
  const rangeToEls = [...document.querySelectorAll("[data-range-to]")];
  const totalEls = [...document.querySelectorAll("[data-category-total]")];
  const filterForm = document.querySelector("[data-category-filters-form]");
  const clearBtn = document.querySelector("[data-category-filters-clear]");
  const moreBtn = document.querySelector("[data-category-filters-more]");
  const extraWrap = document.querySelector("[data-category-filters-extra]");
  const live = document.querySelector("[data-category-live]");
  const tokenGroups = ["stock", "badges", "tech", "material", "resin", "comm", "multi", "filament"];

  const parseItem = (el) => ({
    el,
    tier: Number(el.dataset.tier || "0"),
    name: el.dataset.name || "",
    price: Number(el.dataset.price || "0"),
    manufacturer: el.dataset.manufacturer || "",
    priority: Number(el.dataset.priority || "0"),
    filterTokens: new Set(
      (el.dataset.filters || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    ),
  });

  const items = () => [...grid.querySelectorAll("[data-listing-item]")].map(parseItem);
  const collator = new Intl.Collator("pl");
  let sortKey = "default";
  let pageSize = Number(pageSizeSelects[0]?.value || 24);
  let page = 1;
  let applyFromStart = () => {};

  const bindRange = (root) => {
    const bounds = {
      min: Number(root.dataset.rangeMin || "0"),
      max: Number(root.dataset.rangeMax || "0"),
    };
    const key = root.dataset.rangeKey || "";
    const minEl = root.querySelector('[data-range="min"]');
    const maxEl = root.querySelector('[data-range="max"]');
    const minInput = root.querySelector('[data-range-input="min"]');
    const maxInput = root.querySelector('[data-range-input="max"]');

    const current = () => {
      const min = Number(minEl?.value ?? bounds.min);
      const max = Number(maxEl?.value ?? bounds.max);
      return { min: Math.min(min, max), max: Math.max(min, max) };
    };

    const updateTrack = () => {
      if (bounds.max === bounds.min) {
        root.style.setProperty("--range-from", "0%");
        root.style.setProperty("--range-to", "100%");
        return;
      }
      const { min, max } = current();
      const span = bounds.max - bounds.min;
      root.style.setProperty("--range-from", `${((min - bounds.min) / span) * 100}%`);
      root.style.setProperty("--range-to", `${((max - bounds.min) / span) * 100}%`);
    };

    const syncInputs = () => {
      const { min, max } = current();
      if (minInput) minInput.value = String(min);
      if (maxInput) maxInput.value = String(max);
      updateTrack();
      root.classList.toggle("is-changed", min !== bounds.min || max !== bounds.max);
    };

    const isMoved = () => {
      const { min, max } = current();
      return min !== bounds.min || max !== bounds.max;
    };

    const itemValue = (item) => {
      if (key === "price") return item.price;
      const raw = item.el.dataset[key];
      if (raw === undefined || raw === "") return null;
      const val = Number(raw);
      return Number.isNaN(val) ? null : val;
    };

    const matches = (item) => {
      const { min, max } = current();
      const val = itemValue(item);
      if (val === null) return key === "price" ? false : !isMoved();
      return val >= min && val <= max;
    };

    const clampPair = () => {
      if (!minEl || !maxEl) return;
      let min = Number(minEl.value);
      let max = Number(maxEl.value);
      if (min > max) minEl.value = String(max);
    };

    const commitNumberRange = () => {
      if (!minEl || !maxEl || !minInput || !maxInput) return;
      let min = Number(minInput.value);
      let max = Number(maxInput.value);
      if (Number.isNaN(min)) min = bounds.min;
      if (Number.isNaN(max)) max = bounds.max;
      min = Math.min(Math.max(min, bounds.min), bounds.max);
      max = Math.min(Math.max(max, bounds.min), bounds.max);
      if (min > max) [min, max] = [max, min];
      minEl.value = String(min);
      maxEl.value = String(max);
      syncInputs();
      applyFromStart();
    };

    minEl?.addEventListener("input", () => {
      clampPair();
      syncInputs();
      applyFromStart();
    });
    maxEl?.addEventListener("input", () => {
      clampPair();
      syncInputs();
      applyFromStart();
    });
    minInput?.addEventListener("change", commitNumberRange);
    maxInput?.addEventListener("change", commitNumberRange);

    const reset = () => {
      if (minEl) minEl.value = String(bounds.min);
      if (maxEl) maxEl.value = String(bounds.max);
      syncInputs();
    };

    syncInputs();
    return { matches, isMoved, reset };
  };

  const ranges = [...document.querySelectorAll("[data-spec-range]")].map(bindRange);

  const checkedInGroup = (groupId) => {
    if (!filterForm) return [];
    return [...filterForm.querySelectorAll(`input[data-filter-group="${groupId}"]:checked`)].map(
      (input) => input.value,
    );
  };

  const hasActiveFilters = () => {
    const rangeMoved = ranges.some((range) => range.isMoved());
    const boxes = filterForm
      ? [...filterForm.querySelectorAll('input[type="checkbox"]:checked')].length
      : 0;
    return rangeMoved || boxes > 0;
  };

  const itemMatchesFilters = (item) => {
    if (ranges.some((range) => !range.matches(item))) return false;

    const brands = checkedInGroup("brand");
    if (brands.length) {
      const brandId = `brand-${item.manufacturer}`;
      if (!brands.includes(brandId)) return false;
    }

    return tokenGroups.every((groupId) => {
      const selected = checkedInGroup(groupId);
      if (!selected.length) return true;
      return selected.some((id) => item.filterTokens.has(id));
    });
  };

  const compareInTier = (a, b) => {
    switch (sortKey) {
      case "name-asc":
        return collator.compare(a.name, b.name);
      case "name-desc":
        return collator.compare(b.name, a.name);
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "newest":
        return b.priority - a.priority || collator.compare(a.name, b.name);
      case "default":
      default:
        return b.priority - a.priority || collator.compare(a.name, b.name);
    }
  };

  const pageList = (totalPages, current) => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = new Set([1, totalPages, current, current - 1, current + 1]);
    if (current <= 3) [2, 3, 4].forEach((n) => pages.add(n));
    if (current >= totalPages - 2) [totalPages - 1, totalPages - 2, totalPages - 3].forEach((n) => pages.add(n));
    return [...pages].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
  };

  const fillPagesNav = (pagesNav, totalPages, scrollToGrid) => {
    const makeBtn = (label, target, opts = {}) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-listing-page";
      btn.textContent = label;
      if (opts.current) {
        btn.classList.add("is-current");
        btn.setAttribute("aria-current", "page");
      }
      if (opts.disabled) btn.disabled = true;
      if (!opts.disabled && !opts.current) {
        btn.addEventListener("click", () => {
          page = target;
          apply();
          if (scrollToGrid) {
            grid.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }
      return btn;
    };

    pagesNav.replaceChildren();
    pagesNav.append(makeBtn("‹", page - 1, { disabled: page <= 1 }));
    let last = 0;
    pageList(totalPages, page).forEach((n) => {
      if (last && n - last > 1) {
        const dots = document.createElement("span");
        dots.className = "category-listing-page is-current";
        dots.textContent = "…";
        dots.style.boxShadow = "none";
        dots.style.border = "0";
        dots.setAttribute("aria-hidden", "true");
        pagesNav.append(dots);
      }
      pagesNav.append(makeBtn(String(n), n, { current: n === page }));
      last = n;
    });
    pagesNav.append(makeBtn("›", page + 1, { disabled: page >= totalPages }));
  };

  const renderPager = (total, from, to, totalPages) => {
    rangeFromEls.forEach((el) => {
      el.textContent = String(from);
    });
    rangeToEls.forEach((el) => {
      el.textContent = String(to);
    });
    totalEls.forEach((el) => {
      el.textContent = String(total);
    });
    pagesNavs.forEach((pagesNav, index) => {
      fillPagesNav(pagesNav, totalPages, index > 0);
    });
  };

  const apply = () => {
    const all = items();
    const visible = all.filter(itemMatchesFilters);

    visible.sort((a, b) => {
      const tierDiff = a.tier - b.tier;
      if (tierDiff !== 0) return tierDiff;
      return compareInTier(a, b);
    });

    visible.forEach((item) => grid.appendChild(item.el));

    const total = visible.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize) || 1);
    if (page > totalPages) page = totalPages;
    const start = total ? (page - 1) * pageSize : 0;
    const end = Math.min(start + pageSize, total);
    const pageItems = new Set(visible.slice(start, end));

    all.forEach((item) => {
      item.el.hidden = !pageItems.has(item);
    });

    renderPager(total, total ? start + 1 : 0, end, totalPages);
    if (live) live.textContent = `Wyświetlono ${end - start} z ${total} produktów.`;
    if (clearBtn) clearBtn.hidden = !hasActiveFilters();
  };

  sortSelects.forEach((sortSelect) => {
    sortSelect.addEventListener("change", () => {
      sortKey = sortSelect.value || "default";
      sortSelects.forEach((el) => {
        el.value = sortKey;
      });
      page = 1;
      apply();
    });
  });

  pageSizeSelects.forEach((pageSizeSelect) => {
    pageSizeSelect.addEventListener("change", () => {
      pageSize = Number(pageSizeSelect.value) || 24;
      pageSizeSelects.forEach((el) => {
        el.value = String(pageSize);
      });
      page = 1;
      apply();
    });
  });

  applyFromStart = () => {
    page = 1;
    apply();
  };

  filterForm?.addEventListener("change", applyFromStart);

  moreBtn?.addEventListener("click", () => {
    const expanded = moreBtn.getAttribute("aria-expanded") === "true";
    moreBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
    moreBtn.textContent = expanded ? "Więcej filtrów" : "Mniej filtrów";
    if (extraWrap) extraWrap.hidden = expanded;
  });

  filterForm?.querySelectorAll("[data-filter-search]").forEach((input) => {
    const group = input.closest("[data-filter-group]");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      group?.querySelectorAll("[data-filter-option]").forEach((li) => {
        const label = (li.getAttribute("data-filter-option") || "").toLowerCase();
        li.style.display = !q || label.includes(q) ? "" : "none";
      });
    });
  });

  filterForm?.querySelectorAll("[data-filter-more-opts]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.closest("[data-filter-group]");
      group?.classList.add("is-expanded");
      btn.hidden = true;
    });
  });

  clearBtn?.addEventListener("click", () => {
    if (!filterForm) return;
    filterForm.querySelectorAll('input[type="checkbox"]').forEach((input) => {
      input.checked = false;
    });
    ranges.forEach((range) => range.reset());
    applyFromStart();
  });

  apply();
})();