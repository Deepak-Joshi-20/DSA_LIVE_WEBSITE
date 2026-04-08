/**
 * DSA LOG PANEL  — Real-time DSA operation visualizer
 * Shows teacher exactly which data structure ran, what happened, and why
 */

const LogPanel = {
  activeFilter: 'ALL',
  panel: null,

  init() {
    // Inject panel HTML
    const html = `
      <div class="dsa-log-panel" id="dsaLogPanel">
        <div class="log-hdr">
          <div class="log-hdr-left">
            <div>
              <div class="log-title">⚡ DSA Live Log</div>
              <div class="log-subtitle">Real-time data structure operations</div>
            </div>
          </div>
          <button class="log-close" onclick="LogPanel.toggle()">✕</button>
        </div>
        <div class="log-filters" id="logFilters">
          <button class="log-filter active" onclick="LogPanel.filter('ALL')">ALL</button>
          <button class="log-filter" onclick="LogPanel.filter('LinkedList')">LinkedList</button>
          <button class="log-filter" onclick="LogPanel.filter('Stack')">Stack</button>
          <button class="log-filter" onclick="LogPanel.filter('MergeSort')">MergeSort</button>
          <button class="log-filter" onclick="LogPanel.filter('RecursiveSearch')">Recursion</button>
          <button class="log-filter" onclick="LogPanel.filter('BinarySearch')">BinSearch</button>
          <button class="log-filter" onclick="LogPanel.filter('BubbleSort')">BubbleSort</button>
        </div>
        <div class="log-body" id="logBody">
          <div class="log-empty">No operations yet.<br>Perform any action to see live DSA logs.</div>
        </div>
        <div class="log-clear">
          <button class="btn btn-sm btn-danger" onclick="LogPanel.clear()" style="flex:1">🗑 Clear</button>
          <button class="btn btn-sm btn-success" onclick="LogPanel.export()" style="flex:1">📋 Copy</button>
        </div>
      </div>
      <button class="log-toggle-btn" id="logToggleBtn" onclick="LogPanel.toggle()">
        ⚡ DSA Log <span class="log-count" id="logCount">0</span>
      </button>`;

    const div = document.createElement('div');
    div.innerHTML = html;
    document.body.appendChild(div);
    this.panel = document.getElementById('dsaLogPanel');

    // Subscribe to DSA engine logs
    DSALogger.onLog(() => this.render());
    this.render(); // initial render
  },

  toggle() {
    this.panel.classList.toggle('open');
  },

  open() { this.panel.classList.add('open'); },

  filter(name) {
    this.activeFilter = name;
    document.querySelectorAll('.log-filter').forEach(b => {
      b.classList.toggle('active', b.textContent === name);
    });
    this.render();
  },

  render() {
    const body = document.getElementById('logBody');
    const count = document.getElementById('logCount');
    if (!body) return;

    const logs = DSALogger.getLogs();
    const filtered = this.activeFilter === 'ALL'
      ? logs
      : logs.filter(l => l.structure === this.activeFilter);

    if (count) count.textContent = logs.length;

    if (filtered.length === 0) {
      body.innerHTML = `<div class="log-empty">No ${this.activeFilter === 'ALL' ? '' : this.activeFilter + ' '}operations yet.</div>`;
      return;
    }

    body.innerHTML = filtered.map(entry => `
      <div class="log-entry ${entry.structure}">
        <div class="log-tag ${entry.structure}">${entry.structure}</div>
        <div class="log-msg">${entry.message}</div>
        <div class="log-time">${entry.time}</div>
      </div>
    `).join('');
  },

  clear() {
    DSALogger.clear();
    this.render();
  },

  export() {
    const text = DSALogger.getLogs()
      .map(l => `[${l.time}] [${l.structure}] ${l.message}`)
      .join('\n');
    navigator.clipboard.writeText(text).then(() => {
      const btn = event.target;
      btn.textContent = '✅ Copied!';
      setTimeout(() => btn.textContent = '📋 Copy', 1500);
    });
  }
};

// Auto-init when DOM ready (only on dashboard pages)
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.dash-wrap')) {
    LogPanel.init();
  }
  // Navbar scroll
  window.addEventListener('scroll', () => {
    document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 40);
  });
});

// Mobile sidebar
function toggleSidebar() {
  document.querySelector('.sidebar')?.classList.toggle('open');
}
function toggleMenu() {
  document.getElementById('navLinks')?.classList.toggle('open');
  document.getElementById('navCta')?.classList.toggle('open');
}
