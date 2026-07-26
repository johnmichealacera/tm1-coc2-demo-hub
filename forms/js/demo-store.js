window.DemoStore = (function () {
  const PREFIX = "tm1-coc1:";

  function key(id) {
    return PREFIX + id;
  }

  function get(id) {
    try {
      const raw = localStorage.getItem(key(id));
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function set(id, value) {
    localStorage.setItem(key(id), JSON.stringify(value));
    window.dispatchEvent(
      new CustomEvent("demostore:save", { detail: { id, at: Date.now() } })
    );
  }

  function remove(id) {
    localStorage.removeItem(key(id));
  }

  function clearAll() {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  }

  function exportAll() {
    const data = {};
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => {
        data[k.slice(PREFIX.length)] = JSON.parse(localStorage.getItem(k));
      });
    return data;
  }

  function importAll(data) {
    Object.entries(data || {}).forEach(([id, value]) => set(id, value));
  }

  function bindInputs(formId, root = document) {
    const saved = get(formId) || {};
    const fields = root.querySelectorAll(
      "input[type=text], input[type=date], input[type=time], input[type=number], input[type=email], input:not([type]), textarea, select"
    );

    fields.forEach((el, i) => {
      if (el.dataset.nopersist === "1") return;
      const fid = el.dataset.persistId || `f${i}-${el.name || el.id || el.className}`;
      if (saved[fid] != null) {
        if (el.type === "checkbox" || el.type === "radio") {
          el.checked = !!saved[fid];
        } else {
          el.value = saved[fid];
        }
      }
      const persist = () => {
        const next = get(formId) || {};
        if (el.type === "checkbox" || el.type === "radio") {
          next[fid] = el.checked;
        } else {
          next[fid] = el.value;
        }
        set(formId, next);
      };
      el.addEventListener("input", persist);
      el.addEventListener("change", persist);
    });
  }

  return { get, set, remove, clearAll, exportAll, importAll, bindInputs, PREFIX };
})();
