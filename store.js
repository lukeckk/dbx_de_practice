// Wrong-answer storage shared by index.html and review.html.
// Data lives only in this browser's localStorage: { v: 1, items: { [questionId]: { count, last } } }
(function () {
  const KEY = 'dbx-de-practice:review:v1';
  let memory = { v: 1, items: {} };
  let persistent = true;

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { v: 1, items: {} };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.items !== 'object' || parsed.items === null) return { v: 1, items: {} };
      return { v: 1, items: parsed.items };
    } catch (e) {
      persistent = false;
      return memory;
    }
  }

  function write(state) {
    memory = state;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      persistent = false;
    }
  }

  const ReviewStore = {
    isPersistent() {
      read();
      return persistent;
    },
    ids() {
      return Object.keys(read().items);
    },
    count() {
      return this.ids().length;
    },
    get(id) {
      return read().items[id] || null;
    },
    // Called when a question is answered incorrectly.
    addWrong(id) {
      const state = read();
      const prev = state.items[id];
      state.items[id] = { count: (prev ? prev.count : 0) + 1, last: new Date().toISOString() };
      write(state);
    },
    remove(id) {
      const state = read();
      delete state.items[id];
      write(state);
    },
    clear() {
      write({ v: 1, items: {} });
    },
    exportJson() {
      return JSON.stringify({ app: 'dbx-de-practice', ...read() }, null, 2);
    },
    // Merge an exported file. Only ids in `validIds` (a Set) are accepted. Returns how many were added/updated.
    importJson(text, validIds) {
      const parsed = JSON.parse(text);
      const incoming = parsed && typeof parsed.items === 'object' && parsed.items ? parsed.items : null;
      if (!incoming) throw new Error('This file is not a wrong-answers export.');
      const state = read();
      let merged = 0;
      for (const [id, entry] of Object.entries(incoming)) {
        if (validIds && !validIds.has(id)) continue;
        const count = Number.isFinite(entry && entry.count) && entry.count > 0 ? Math.floor(entry.count) : 1;
        const last = entry && typeof entry.last === 'string' ? entry.last : new Date().toISOString();
        const prev = state.items[id];
        state.items[id] = prev
          ? { count: Math.max(prev.count, count), last: prev.last > last ? prev.last : last }
          : { count, last };
        merged++;
      }
      write(state);
      return merged;
    },
  };

  window.ReviewStore = ReviewStore;
})();
