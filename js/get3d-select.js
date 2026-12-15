(() => {
  const SELECTOR = "select.get3d-select";

  const enhance = (native) => {
    if (native.closest(".get3d-select-wrap")?.classList.contains("is-enhanced")) return;

    const wrap = document.createElement("div");
    wrap.className = "get3d-select-wrap is-enhanced";
    if (native.classList.contains("get3d-select--sm")) wrap.classList.add("get3d-select--sm");

    const listId = `get3d-select-list-${Math.random().toString(36).slice(2, 9)}`;
    native.classList.add("get3d-select-native");
    native.setAttribute("tabindex", "-1");

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "get3d-select-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", listId);

    const labelId = native.id || `get3d-select-${Math.random().toString(36).slice(2, 9)}`;
    if (!native.id) native.id = labelId;

    const ariaLabel = native.getAttribute("aria-label");
    const labelledBy = native.getAttribute("aria-labelledby");
    if (ariaLabel) trigger.setAttribute("aria-label", ariaLabel);
    else if (labelledBy) trigger.setAttribute("aria-labelledby", labelledBy);
    else {
      const label = native.labels?.[0];
      if (label) {
        if (!label.id) label.id = `${labelId}-label`;
        trigger.setAttribute("aria-labelledby", label.id);
      }
    }

    const triggerLabel = document.createElement("span");
    triggerLabel.className = "get3d-select-trigger-label";

    const chevron = document.createElement("span");
    chevron.className = "get3d-select-trigger-chevron";
    chevron.setAttribute("aria-hidden", "true");
    trigger.append(triggerLabel, chevron);

    const list = document.createElement("ul");
    list.className = "get3d-select-list";
    list.id = listId;
    list.setAttribute("role", "listbox");
    list.setAttribute("tabindex", "-1");
    list.hidden = true;

    const parent = native.parentNode;
    parent.insertBefore(wrap, native);
    wrap.append(native, trigger, list);

    let activeIndex = Math.max(0, native.selectedIndex);

    const syncTrigger = () => {
      const opt = native.options[native.selectedIndex];
      triggerLabel.textContent = opt ? opt.textContent.trim() : "";
      trigger.disabled = native.disabled;
    };

    const syncWidths = () => {
      if (!native.options.length) return;

      const triggerStyle = getComputedStyle(trigger);
      const probe = document.createElement("span");
      probe.className = "get3d-select-trigger-label";
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText =
        "position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;white-space:nowrap;";
      probe.style.font = triggerStyle.font;
      wrap.append(probe);

      let maxLabel = 0;
      [...native.options].forEach((opt) => {
        probe.textContent = opt.textContent.trim();
        maxLabel = Math.max(maxLabel, probe.offsetWidth);
      });
      probe.remove();

      const padX =
        parseFloat(triggerStyle.paddingLeft) + parseFloat(triggerStyle.paddingRight);
      const chevronBlock = 16 + 8;
      const wrapMin = Math.ceil(maxLabel + padX + chevronBlock);
      wrap.style.minWidth = `${wrapMin}px`;

      const optionStyle = getComputedStyle(
        list.querySelector(".get3d-select-option") || trigger,
      );
      const optionPadX =
        parseFloat(optionStyle.paddingLeft) + parseFloat(optionStyle.paddingRight);
      const listPadX = 16;
      const listMin = Math.ceil(maxLabel + optionPadX + listPadX + 4);
      list.style.minWidth = `${Math.max(wrapMin, listMin)}px`;
    };

    const buildList = () => {
      list.innerHTML = "";
      [...native.options].forEach((opt, index) => {
        const item = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "get3d-select-option";
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(index === native.selectedIndex));
        btn.dataset.index = String(index);
        btn.textContent = opt.textContent.trim();
        if (opt.disabled) btn.disabled = true;
        item.append(btn);
        list.append(item);
      });
      activeIndex = native.selectedIndex;
      syncWidths();
    };

    const positionList = () => {
      list.classList.remove("is-flip");
      const rect = wrap.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const listHeight = Math.min(280, list.scrollHeight || 200);
      if (spaceBelow < listHeight && rect.top > listHeight) list.classList.add("is-flip");
    };

    const close = () => {
      wrap.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      list.hidden = true;
    };

    const open = () => {
      if (native.disabled) return;
      buildList();
      positionList();
      wrap.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      list.hidden = false;
      const selected = list.querySelector('[role="option"][aria-selected="true"]');
      selected?.focus({ preventScroll: true });
    };

    const pick = (index) => {
      if (index < 0 || index >= native.options.length) return;
      const opt = native.options[index];
      if (opt.disabled) return;
      native.selectedIndex = index;
      native.dispatchEvent(new Event("change", { bubbles: true }));
      native.dispatchEvent(new Event("input", { bubbles: true }));
      buildList();
      syncTrigger();
      close();
      trigger.focus();
    };

    buildList();
    syncTrigger();
    native.addEventListener("change", () => {
      syncTrigger();
      buildList();
    });

    trigger.addEventListener("click", () => {
      if (wrap.classList.contains("is-open")) close();
      else open();
    });

    list.addEventListener("click", (event) => {
      const btn = event.target.closest('[role="option"]');
      if (!btn) return;
      pick(Number(btn.dataset.index));
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === " ") {
        event.preventDefault();
        if (!wrap.classList.contains("is-open")) open();
        else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          const dir = event.key === "ArrowDown" ? 1 : -1;
          let next = activeIndex;
          do {
            next += dir;
            if (next < 0 || next >= native.options.length) break;
          } while (native.options[next]?.disabled);
          if (next >= 0 && next < native.options.length && !native.options[next].disabled) {
            activeIndex = next;
            list.querySelectorAll('[role="option"]').forEach((el, i) => {
              el.setAttribute("aria-selected", String(i === next));
              if (i === next) el.focus();
            });
          }
        }
      }
      if (event.key === "Enter") {
        event.preventDefault();
        if (wrap.classList.contains("is-open")) pick(activeIndex);
        else open();
      }
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    });

    list.addEventListener("keydown", (event) => {
      const options = [...list.querySelectorAll('[role="option"]:not(:disabled)')];
      const current = options.indexOf(document.activeElement);
      if (event.key === "ArrowDown" && current > -1) {
        event.preventDefault();
        options[Math.min(current + 1, options.length - 1)]?.focus();
      }
      if (event.key === "ArrowUp" && current > -1) {
        event.preventDefault();
        options[Math.max(current - 1, 0)]?.focus();
      }
      if (event.key === "Enter" || event.key === " ") {
        const btn = event.target.closest('[role="option"]');
        if (btn) {
          event.preventDefault();
          pick(Number(btn.dataset.index));
        }
      }
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        trigger.focus();
      }
      if (event.key === "Tab") close();
    });

    document.addEventListener("click", (event) => {
      if (!wrap.contains(event.target)) close();
    });

    window.addEventListener(
      "resize",
      () => {
        syncWidths();
        if (wrap.classList.contains("is-open")) positionList();
      },
      { passive: true },
    );

    if (document.fonts?.ready) {
      document.fonts.ready.then(syncWidths).catch(() => {});
    }
  };

  document.querySelectorAll(SELECTOR).forEach(enhance);
})();