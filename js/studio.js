/* Small helper for the interactive service pages.
   HTML is complete without it. It re-fills data-text, data-bind and data-if when state changes. */
class StudioPage {
  setState(next) {
    Object.assign(this.state, next);
    this.update();
  }
  mount() {
    document.querySelectorAll('[data-click]').forEach((el) =>
      el.addEventListener('click', () => this.read(el.dataset.click)()));
    document.querySelectorAll('[data-input]').forEach((el) => {
      el.addEventListener('input', (e) => this.read(el.dataset.input)(e));
      if (el.value) this.read(el.dataset.input)({ target: el });
    });
  }
  read(path, vals = this.renderVals()) {
    return path.trim().split('.').reduce((o, key) => o[key], vals);
  }
  update() {
    const vals = this.renderVals();
    const fill = (t) => t.replace(/\{\{([^}]+)\}\}/g, (m, path) => this.read(path, vals));
    document.querySelectorAll('[data-text]').forEach((el) => {
      const text = fill(el.dataset.text);
      if (el.textContent === text) return;
      el.textContent = text;
      const pop = el.closest('.pop');
      if (pop) { pop.style.animation = 'none'; pop.getBoundingClientRect(); pop.style.animation = ''; }
    });
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const map = JSON.parse(el.dataset.bind);
      for (const name in map) el.setAttribute(name, fill(map[name]));
    });
    document.querySelectorAll('[data-if]').forEach((el) => {
      el.style.display = this.read(el.dataset.if, vals) ? '' : 'none';
    });
  }
}
