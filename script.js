// Пряме посилання на останній реліз Vela.exe у GitHub Releases:
const PUBLIC_DOWNLOAD_URL = 'https://github.com/Maksimes-doctom/vela-browser/releases/latest/download/Vela.exe';

// Оновлення посилань завантаження
document.querySelectorAll('.download-link').forEach((link) => {
  if (link.hasAttribute('download')) {
    link.setAttribute('href', PUBLIC_DOWNLOAD_URL);
  }
});

// Інтерактивне прев'ю вкладок
const mockTabs = document.querySelectorAll('.mock-tab');
const mockScreens = {
  newtab: document.getElementById('mock-screen-newtab'),
  settings: document.getElementById('mock-screen-settings'),
};
const mockUrl = document.querySelector('#mock-url span');

mockTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.mock;
    mockTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    Object.entries(mockScreens).forEach(([k, el]) => {
      if (el) el.classList.toggle('active', k === key);
    });
    if (mockUrl) {
      mockUrl.textContent = key === 'settings' ? 'vela://settings' : 'Пошук у Google або введіть адресу';
    }
  });
});

// Перемикач кольору акценту прямо у прев'ю
function hexToSoftRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

document.querySelectorAll('.mock-swatch').forEach((btn) => {
  btn.addEventListener('click', () => {
    const color = btn.dataset.accent;
    document.querySelectorAll('.mock-swatch').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.documentElement.style.setProperty('--accent', color);
    document.documentElement.style.setProperty('--accent-soft', hexToSoftRgba(color, 0.2));
  });
});

// Інтерактивний поповер профілю у прев'ю
const mockProfileBtn = document.getElementById('mock-profile-btn');
const mockPopover = document.getElementById('mock-popover');
if (mockProfileBtn && mockPopover) {
  mockProfileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mockPopover.classList.toggle('open');
  });
  document.addEventListener('click', () => {
    mockPopover.classList.remove('open');
  });
}

// Актуальний час у прев'ю
const mockClock = document.getElementById('mock-clock');
if (mockClock) {
  const update = () => {
    const now = new Date();
    mockClock.textContent =
      String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  };
  update();
  setInterval(update, 30000);
}
