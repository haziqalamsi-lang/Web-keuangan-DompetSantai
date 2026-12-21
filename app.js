/**
 * @file app.js
 * @description Core client-side modular architecture for DompetSantai.
 * Follows Single Responsibility Principle (SRP) with isolated modules:
 * - UtilsModule: Formatting, dates, and ID generation
 * - IconModule: Lucide-inspired SVG line icons engine
 * - PrivacyModule: Value masking (Rp ••••••)
 * - PinLockModule: Visibility change & tab-switch authentication
 * - ClockModule: Real-time WIB clock ticker
 * - SoundModule: Web Audio API synthesis engine
 * - ThemeModule: Dark mode toggle & state management
 * - StorageModule: Persistence layer & account mutator
 * - AccountModule: Multi-account management
 * - TransferModule: Inter-account fund transfers
 * - BackupModule: JSON export/import data sovereignty
 * - CalculatorModule: Embedded arithmetic evaluation
 * - TransactionDetailModule: Entry inspection & time-correction
 * - CalendarModule: Interactive date ledger
 * - ChartModule: Visual data hierarchy (Chart.js)
 * - UIModule: View coordinator & event delegator
 */

// =========================================================
// 1. ICON ENGINE (Lucide-inspired SVG line icons)
// =========================================================
const ICONS = {
  'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  'calendar': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  'bar-chart-2': '<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>',
  'receipt': '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h4"/>',
  'calculator': '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  'landmark': '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
  'smartphone': '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  'coins': '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
  'briefcase': '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  'arrow-left-right': '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'unlock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
  'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  'volume-2': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  'volume-1': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  'volume-x': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
  'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'maximize-2': '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'undo-2': '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
  'delete': '<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/>'
};

/**
 * Returns SVG markup for a given icon identifier.
 * @param {string} name - Name of the icon key.
 * @param {number} [size=16] - Dimensions in pixels.
 * @returns {string} SVG HTML markup.
 */
function iconSvg(name, size = 16) {
  const inner = ICONS[name] || ICONS['wallet'];
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

/**
 * Hydrates all static elements marked with [data-icon].
 */
function hydrateStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = iconSvg(el.getAttribute('data-icon'));
  });
}

const LEGACY_ICON_MAP = {
  '💵': 'wallet', '🏦': 'landmark', '💳': 'credit-card',
  '📱': 'smartphone', '🪙': 'coins', '💰': 'wallet',
  '💎': 'briefcase', '🏠': 'home'
};

/**
 * Resolves an account icon token into a Lucide-compatible key.
 * @param {string} iconVal - Icon token or legacy emoji.
 * @returns {string} Valid Lucide icon key.
 */
function resolveAccIcon(iconVal) {
  if (ICONS[iconVal]) return iconVal;
  return LEGACY_ICON_MAP[iconVal] || 'wallet';
}

/**
 * Strips legacy emoji characters from a string label.
 * @param {string} str - Raw input label.
 * @returns {string} Sanitized string.
 */
function cleanAccountLabel(str) {
  if (!str) return '';
  return str.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();
}

// =========================================================
// 2. CONSTANTS & CONFIGURATION
// =========================================================
const CATEGORIES = ['Makanan', 'Transportasi', 'Belanja', 'Tagihan', 'Lainnya'];
const CATEGORY_META = {
  'Makanan':      { color: '#15803D', dot: 'bg-emerald-700', quickItems: ['Es Kopi', 'Makan Siang', 'Sarapan', 'Jajan', 'Air Minum'] },
  'Transportasi': { color: '#52525B', dot: 'bg-zinc-600',    quickItems: ['Parkir', 'Bensin', 'Ojek Online', 'Tol'] },
  'Belanja':      { color: '#A16207', dot: 'bg-amber-700',   quickItems: ['Minimarket', 'Kebutuhan Harian', 'Pakaian', 'Skincare'] },
  'Tagihan':      { color: '#B91C1C', dot: 'bg-red-700',     quickItems: ['Token Listrik', 'Pulsa dan Kuota', 'WiFi', 'Air PDAM'] },
  'Lainnya':      { color: '#71717A', dot: 'bg-zinc-500',    quickItems: ['Sedekah', 'Hadiah', 'Obat', 'Lainnya'] }
};
const ACCOUNT_ICONS = ['wallet', 'landmark', 'credit-card', 'smartphone', 'coins', 'briefcase', 'home'];
const MONTHS_INDO = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

// =========================================================
// 3. UTILITIES MODULE
// =========================================================
const Utils = {
  /**
   * Formats a number into Indonesian Rupiah currency string.
   * @param {number} num - Raw amount.
   * @returns {string} Formatted IDR string.
   */
  formatRp(num) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num || 0);
  },

  /**
   * Compacts large numbers into 'rb' and 'jt' notation.
   * @param {number} val - Raw amount.
   * @returns {string} Compacted string.
   */
  formatCompactRp(val) {
    const abs = Math.abs(val), sign = val < 0 ? '-' : '';
    if (abs >= 1000000) return sign + (abs / 1000000).toFixed(abs % 1000000 === 0 ? 0 : 1).replace('.', ',') + 'jt';
    if (abs >= 1000) return sign + (abs / 1000).toFixed(abs % 1000 === 0 ? 0 : 1).replace('.', ',') + 'rb';
    return String(val);
  },

  /**
   * Returns current date in ISO YYYY-MM-DD format (Asia/Jakarta).
   * @returns {string} ISO Date.
   */
  todayISO() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());
  },

  /**
   * Offsets an ISO date by a specified number of days.
   * @param {string} isoDate - Base date (YYYY-MM-DD).
   * @param {number} delta - Day offset.
   * @returns {string} Target date (YYYY-MM-DD).
   */
  addDaysISO(isoDate, delta) {
    const [y, m, d] = isoDate.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d + delta)).toISOString().split('T')[0];
  },

  /**
   * Returns current hour and minute in 2-digit format (WIB).
   * @returns {{hh: string, mm: string}}
   */
  nowHourMinuteWIB() {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()).split(':');
    return { hh: (parts[0] === '24' ? '00' : parts[0]).padStart(2, '0'), mm: (parts[1] || '00').padStart(2, '0') };
  },

  /**
   * Returns array of the last 7 dates with localized labels.
   * @returns {Array<{iso: string, label: string}>}
   */
  getLast7Days() {
    const today = this.todayISO(), days = [];
    for (let i = 6; i >= 0; i--) {
      const iso = this.addDaysISO(today, -i), [, m, d] = iso.split('-');
      days.push({ iso, label: i === 0 ? 'Hari ini' : `${parseInt(d, 10)} ${MONTHS_SHORT[parseInt(m, 10) - 1]}` });
    }
    return days;
  },

  /**
   * Formats ISO date into Indonesian short date.
   * @param {string} iso - YYYY-MM-DD.
   * @returns {string} e.g., '16 Des 2026'.
   */
  formatDateIndo(iso) {
    if (!iso) return '-';
    const [y, m, d] = iso.split('-');
    return `${parseInt(d, 10)} ${MONTHS_SHORT[parseInt(m, 10) - 1]} ${y}`;
  },

  /**
   * Formats ISO date into full localized date with relative indicator.
   * @param {string} iso - YYYY-MM-DD.
   * @returns {string} e.g., 'Rabu, 16 Desember 2026 — Hari ini'.
   */
  formatFullDateWithRel(iso) {
    if (!iso) return '-';
    const [y, m, d] = iso.split('-').map(Number);
    const full = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)));
    const today = this.todayISO();
    if (iso === today) return `${full} — Hari ini`;
    if (iso === this.addDaysISO(today, 1)) return `${full} — Besok`;
    if (iso === this.addDaysISO(today, 2)) return `${full} — Lusa`;
    if (iso === this.addDaysISO(today, -1)) return `${full} — Kemarin`;
    return full;
  },

  /**
   * Generates a unique identifier.
   * @returns {string} Unique ID.
   */
  uid() {
    return (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  },

  /**
   * Escapes HTML entities to prevent XSS.
   * @param {string} text - Raw string.
   * @returns {string} Escaped string.
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
};

// =========================================================
// 4. PRIVACY MASKING MODULE
// =========================================================
const PrivacyModule = {
  KEY: 'dompetsantai_privacy',
  hidden: false,

  init() {
    this.hidden = localStorage.getItem(this.KEY) === 'hidden';
    this.syncIcons();
  },

  toggle() {
    SoundModule.playTap();
    this.hidden = !this.hidden;
    localStorage.setItem(this.KEY, this.hidden ? 'hidden' : 'visible');
    this.syncIcons();
    UIModule.renderApp();
  },

  syncIcons() {
    document.querySelectorAll('.privacy-eye-slot').forEach(el => {
      el.innerHTML = iconSvg(this.hidden ? 'eye-off' : 'eye');
    });
  },

  /**
   * Formats currency or returns masked placeholder.
   * @param {number} num - Numeric amount.
   * @returns {string}
   */
  rp(num) {
    return this.hidden ? 'Rp ••••••' : Utils.formatRp(num);
  },

  /**
   * Formats compact figure or returns masked placeholder.
   * @param {number} num - Numeric amount.
   * @returns {string}
   */
  compact(num) {
    return this.hidden ? '••••' : Utils.formatCompactRp(num);
  }
};

// =========================================================
// 5. PIN LOCK MODULE (Tab-switch authentication)
// =========================================================
const PinLockModule = {
  CONFIG_KEY: 'dompetsantai_pin_config_v1',
  config: { enabled: false, pin: '', lockOnTabSwitch: true, lockOnStart: true },
  entered: '',
  isLocked: false,
  isPickingFile: false,

  init() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.CONFIG_KEY) || 'null');
      if (saved) this.config = { ...this.config, ...saved };
    } catch {}

    this.syncBadges();

    if (this.config.enabled && this.config.pin && this.config.lockOnStart) {
      this.lock(true);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        if (this.config.enabled && this.config.pin && this.config.lockOnTabSwitch && !this.isPickingFile) {
          this.lock(true);
        }
      } else if (document.visibilityState === 'visible') {
        this.isPickingFile = false;
      }
    });
  },

  markFilePicker() {
    this.isPickingFile = true;
    setTimeout(() => { this.isPickingFile = false; }, 15000);
  },

  saveConfig() {
    localStorage.setItem(this.CONFIG_KEY, JSON.stringify(this.config));
    this.syncBadges();
  },

  syncBadges() {
    const active = Boolean(this.config.enabled && this.config.pin);
    document.querySelectorAll('.pin-icon-slot').forEach(el => {
      el.innerHTML = iconSvg(active ? 'lock' : 'unlock');
    });
    const hText = document.getElementById('headerPinText');
    const sBadge = document.getElementById('sidebarPinBadge');
    if (hText) hText.textContent = active ? 'PIN aktif' : 'PIN';
    if (sBadge) sBadge.textContent = active ? 'Aktif' : 'Nonaktif';
  },

  lock(silent = false) {
    if (!this.config.enabled || !this.config.pin) return;
    if (!silent) SoundModule.playTap();
    this.isLocked = true;
    this.entered = '';
    document.getElementById('pinLockError').classList.add('hidden');
    this.renderDots();
    document.getElementById('pinLockOverlay').classList.remove('hidden');
  },

  unlock() {
    this.isLocked = false;
    this.entered = '';
    SoundModule.playSuccess();
    document.getElementById('pinLockOverlay').classList.add('hidden');
  },

  renderDots() {
    const len = (this.config.pin || '1234').length;
    let html = '';
    for (let i = 0; i < len; i++) {
      const filled = i < this.entered.length;
      html += `<span class="w-3 h-3 rounded-full border transition-colors ${filled ? 'bg-emerald-700 border-emerald-700 dark:bg-emerald-400 dark:border-emerald-400' : 'border-zinc-300 dark:border-zinc-600'}"></span>`;
    }
    document.getElementById('pinLockDots').innerHTML = html;
  },

  pressDigit(d) {
    if (!this.isLocked) return;
    const targetLen = this.config.pin.length;
    if (this.entered.length >= targetLen) return;
    SoundModule.playTap();
    this.entered += d;
    document.getElementById('pinLockError').classList.add('hidden');
    this.renderDots();

    if (this.entered.length === targetLen) {
      if (this.entered === this.config.pin) {
        setTimeout(() => this.unlock(), 120);
      } else {
        SoundModule.playDelete();
        const dots = document.getElementById('pinLockDots');
        dots.classList.remove('animate-shake');
        void dots.offsetWidth;
        dots.classList.add('animate-shake');
        document.getElementById('pinLockError').classList.remove('hidden');
        setTimeout(() => { this.entered = ''; this.renderDots(); }, 400);
      }
    }
  },

  backspace() {
    if (!this.isLocked || this.entered.length === 0) return;
    SoundModule.playTap();
    this.entered = this.entered.slice(0, -1);
    this.renderDots();
  },

  clearInput() {
    if (!this.isLocked) return;
    SoundModule.playTap();
    this.entered = '';
    document.getElementById('pinLockError').classList.add('hidden');
    this.renderDots();
  },

  forgotPin() {
    const answer = prompt('Ketik RESET untuk menghapus kunci PIN (data rekening dan riwayat tetap tersimpan):');
    if (answer && answer.trim().toUpperCase() === 'RESET') {
      this.config.enabled = false;
      this.config.pin = '';
      this.saveConfig();
      this.isLocked = false;
      document.getElementById('pinLockOverlay').classList.add('hidden');
      UIModule.showStatus('Kunci PIN telah dihapus');
    }
  },

  openSetupModal() {
    SoundModule.playTap();
    const isActive = Boolean(this.config.enabled && this.config.pin);
    document.getElementById('pinStatusLabel').textContent = isActive ? 'Aktif' : 'Nonaktif';
    document.getElementById('oldPinWrap').classList.toggle('hidden', !isActive);
    document.getElementById('btnLockNow').classList.toggle('hidden', !isActive);
    document.getElementById('btnDisablePin').classList.toggle('hidden', !isActive);
    document.getElementById('newPinLabel').textContent = isActive ? 'PIN baru (kosongkan jika hanya ubah opsi)' : 'PIN baru (4–6 digit)';
    document.getElementById('oldPinInput').value = '';
    document.getElementById('newPinInput').value = '';
    document.getElementById('chkLockOnTab').checked = this.config.lockOnTabSwitch;
    document.getElementById('chkLockOnStart').checked = this.config.lockOnStart;
    document.getElementById('pinSetupError').classList.add('hidden');
    document.getElementById('pinSetupModal').classList.remove('hidden');
  },

  closeSetupModal() {
    document.getElementById('pinSetupModal').classList.add('hidden');
  },

  showSetupError(msg) {
    const el = document.getElementById('pinSetupError');
    el.textContent = msg;
    el.classList.remove('hidden');
  },

  saveSetup(e) {
    e.preventDefault();
    const isActive = Boolean(this.config.enabled && this.config.pin);
    const oldPin = document.getElementById('oldPinInput').value.trim();
    const newPin = document.getElementById('newPinInput').value.trim();

    if (isActive && oldPin !== this.config.pin) {
      return this.showSetupError('PIN saat ini tidak sesuai');
    }
    if (newPin) {
      if (!/^\d{4,6}$/.test(newPin)) {
        return this.showSetupError('PIN harus berupa 4 sampai 6 digit angka');
      }
      this.config.pin = newPin;
    } else if (!isActive) {
      return this.showSetupError('Masukkan PIN baru 4–6 digit angka');
    }

    this.config.enabled = true;
    this.config.lockOnTabSwitch = document.getElementById('chkLockOnTab').checked;
    this.config.lockOnStart = document.getElementById('chkLockOnStart').checked;
    this.saveConfig();
    SoundModule.playSuccess();
    this.closeSetupModal();
    UIModule.showStatus('Kunci PIN diaktifkan');
  },

  lockFromSettings() {
    this.closeSetupModal();
    this.lock(false);
  },

  disablePin() {
    const oldPin = document.getElementById('oldPinInput').value.trim();
    if (oldPin !== this.config.pin) {
      return this.showSetupError('Masukkan PIN saat ini untuk mematikan kunci');
    }
    this.config.enabled = false;
    this.config.pin = '';
    this.saveConfig();
    SoundModule.playDelete();
    this.closeSetupModal();
    UIModule.showStatus('Kunci PIN dimatikan');
  }
};

// =========================================================
// 6. CLOCK & WIB TICKER MODULE
// =========================================================
const ClockModule = {
  init() {
    this.tick();
    setInterval(() => this.tick(), 1000);
  },
  tick() {
    const now = new Date();
    const timeStr = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now).replace(/\./g, ':');
    const dateStr = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(now);
    const periodStr = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', month: 'long', year: 'numeric' }).format(now);

    const headerLabel = document.getElementById('headerPeriodLabel');
    if (headerLabel) headerLabel.textContent = periodStr;

    document.getElementById('wibDateMini').textContent = dateStr;
    document.getElementById('wibTimeText').textContent = `${timeStr} WIB`;
    document.getElementById('wibDateMobile').textContent = dateStr;
    document.getElementById('wibTimeMobile').textContent = `${timeStr} WIB`;
  }
};

// =========================================================
// 7. SOUND SYNTHESIS MODULE (Web Audio API)
// =========================================================
const SoundModule = {
  ctx: null,
  compressor: null,
  volume: 1.0,
  lastPreviewTime: 0,

  init() {
    const saved = localStorage.getItem('dompetsantai_volume');
    if (saved !== null && !isNaN(parseFloat(saved))) {
      this.volume = Math.min(2.0, Math.max(0, parseFloat(saved)));
    }
    this.syncUI();
  },

  getContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-12, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(15, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(8, this.ctx.currentTime);
        this.compressor.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  },

  setVolume(percent, preview = false) {
    const pct = Math.min(200, Math.max(0, Math.round(Number(percent))));
    this.volume = pct / 100;
    localStorage.setItem('dompetsantai_volume', String(this.volume));
    this.syncUI();
    if (preview && this.volume > 0) {
      const now = Date.now();
      if (now - this.lastPreviewTime > 110) {
        this.lastPreviewTime = now;
        this.playTap();
      }
    }
  },

  syncUI() {
    const pct = Math.round(this.volume * 100);
    const iconName = pct === 0 ? 'volume-x' : pct <= 100 ? 'volume-1' : 'volume-2';
    document.getElementById('volumeIconSlot').innerHTML = iconSvg(iconName);
    document.getElementById('volumeBadgeText').textContent = `${pct}%`;
    document.getElementById('volumePopoverVal').textContent = `${pct}%`;
    document.getElementById('volumeSlider').value = pct;
  },

  playTone(freq, duration, type = 'sine', baseGain = 0.25, delay = 0) {
    if (this.volume <= 0.005) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime + delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(Math.min(1.0, Math.max(0.001, baseGain * this.volume)), startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.compressor || ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
  },

  playTap() { this.playTone(620, 0.06, 'sine', 0.22); },
  playSuccess() { this.playTone(784, 0.1, 'triangle', 0.32, 0); this.playTone(1046.5, 0.24, 'triangle', 0.38, 0.08); },
  playDelete() { this.playTone(320, 0.08, 'sine', 0.22, 0); this.playTone(210, 0.12, 'sine', 0.2, 0.06); }
};

// =========================================================
// 8. THEME MANAGEMENT MODULE
// =========================================================
const ThemeModule = {
  init() {
    const saved = localStorage.getItem('dompetsantai_theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.apply(saved ? saved === 'dark' : prefersDark);
  },
  isDark() {
    return document.documentElement.classList.contains('dark');
  },
  apply(dark) {
    document.documentElement.classList.toggle('dark', dark);
    document.getElementById('themeIconSlot').innerHTML = iconSvg(dark ? 'sun' : 'moon');
  },
  toggle() {
    SoundModule.playTap();
    const nextDark = !this.isDark();
    localStorage.setItem('dompetsantai_theme', nextDark ? 'dark' : 'light');
    this.apply(nextDark);
    UIModule.renderApp();
  }
};

// =========================================================
// 9. PERSISTENCE & STORAGE MODULE
// =========================================================
const StorageModule = {
  STORAGE_KEY: 'dompetsantai_app_data_v2',
  accounts: [],
  transactions: [],
  selectedExpenseAccId: 'harian',

  init() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.accounts = Array.isArray(parsed.accounts) && parsed.accounts.length > 0 ? parsed.accounts : this.defaultAccounts(0);
        this.transactions = Array.isArray(parsed.transactions) ? parsed.transactions : [];
      } else {
        this.migrateLegacyData();
      }
    } catch {
      this.accounts = this.defaultAccounts(500000);
      this.transactions = [];
    }
    if (!this.accounts.some(a => a.id === this.selectedExpenseAccId)) {
      this.selectedExpenseAccId = this.accounts[0]?.id || 'harian';
    }
  },

  defaultAccounts(harianBalance = 500000) {
    return [
      { id: 'harian', name: 'Saldo Harian', icon: 'wallet', balance: harianBalance },
      { id: 'tabungan', name: 'Tabungan', icon: 'landmark', balance: 0 }
    ];
  },

  migrateLegacyData() {
    let legacyTx = [], legacyBal = 500000, foundLegacy = false;
    try {
      const activeU = localStorage.getItem('dompetsantai_active_user_v1');
      const users = JSON.parse(localStorage.getItem('dompetsantai_users_v1') || '[]');
      const targetUsername = activeU || (users[0] && users[0].username) || null;

      if (targetUsername) {
        const uData = JSON.parse(localStorage.getItem(`dompetsantai_userdata_${targetUsername}`) || 'null');
        if (uData) {
          legacyTx = Array.isArray(uData.transactions) ? uData.transactions : [];
          legacyBal = Number(uData.walletBalance) || 0;
          foundLegacy = true;
        }
      }
      if (!foundLegacy) {
        const v1 = JSON.parse(localStorage.getItem('dompetsantai_transactions_v1') || '[]');
        if (Array.isArray(v1) && v1.length > 0) {
          legacyTx = v1;
          foundLegacy = true;
        }
      }
    } catch {}

    this.accounts = this.defaultAccounts(legacyBal);
    this.transactions = legacyTx.map(tx => ({
      ...tx,
      type: tx.type || 'expense',
      accountId: tx.accountId || 'harian',
      accountName: tx.accountName || 'Saldo Harian'
    }));
    this.save();
  },

  save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify({
      accounts: this.accounts,
      transactions: this.transactions
    }));
  },

  getAccount(id) {
    return this.accounts.find(a => a.id === id) || this.accounts[0];
  },

  getTotalBalance() {
    return this.accounts.reduce((s, a) => s + (Number(a.balance) || 0), 0);
  },

  getExpenses() {
    return this.transactions.filter(tx => tx.type !== 'transfer');
  },

  addExpenses(items, accountId) {
    const acc = this.getAccount(accountId || this.selectedExpenseAccId);
    if (!acc) return;
    let runningBal = Number(acc.balance) || 0;

    const enriched = items.map(tx => {
      const saldoSebelum = runningBal;
      const saldoSesudah = runningBal - tx.nominal;
      runningBal = saldoSesudah;
      return { ...tx, type: 'expense', accountId: acc.id, accountName: acc.name, saldoSebelum, saldoSesudah };
    });

    acc.balance = runningBal;
    this.transactions = [...enriched, ...this.transactions];
    this.save();

    if (enriched[0]?.tanggal) {
      CalendarModule.focusOnDate(enriched[0].tanggal);
    }
    UIModule.renderApp();
  },

  addTransfer({ fromId, toId, nominal, note, tanggal, waktu }) {
    const fromAcc = this.getAccount(fromId);
    const toAcc = this.getAccount(toId);
    if (!fromAcc || !toAcc || fromAcc.id === toAcc.id) return false;

    const fromBefore = Number(fromAcc.balance) || 0;
    const fromAfter = fromBefore - nominal;
    const toBefore = Number(toAcc.balance) || 0;
    const toAfter = toBefore + nominal;

    fromAcc.balance = fromAfter;
    toAcc.balance = toAfter;

    this.transactions = [{
      id: Utils.uid(),
      type: 'transfer',
      item: `Pindah saldo: ${fromAcc.name} ke ${toAcc.name}`,
      note: note || '',
      kategori: 'Pindah saldo',
      nominal,
      tanggal,
      waktu,
      fromId: fromAcc.id,
      fromName: fromAcc.name,
      toId: toAcc.id,
      toName: toAcc.name,
      fromBefore,
      fromAfter,
      toBefore,
      toAfter
    }, ...this.transactions];

    this.save();
    UIModule.renderApp();
    return true;
  },

  updateNote(id, newNote) {
    const idx = this.transactions.findIndex(tx => String(tx.id) === String(id));
    if (idx !== -1) {
      this.transactions[idx].note = newNote.trim();
      this.save();
      UIModule.renderApp();
    }
  },

  updateDateTime(id, newDate, newWaktu) {
    const idx = this.transactions.findIndex(tx => String(tx.id) === String(id));
    if (idx !== -1) {
      this.transactions[idx].tanggal = newDate;
      this.transactions[idx].waktu = newWaktu;
      this.save();
      if (this.transactions[idx].type !== 'transfer') {
        CalendarModule.focusOnDate(newDate);
      }
      UIModule.renderApp();
    }
  },

  remove(id) {
    const target = this.transactions.find(tx => String(tx.id) === String(id));
    if (!target) return;
    SoundModule.playDelete();

    if (target.type === 'transfer') {
      const fromAcc = this.accounts.find(a => a.id === target.fromId);
      const toAcc = this.accounts.find(a => a.id === target.toId);
      if (fromAcc) fromAcc.balance += target.nominal;
      if (toAcc) toAcc.balance -= target.nominal;
      this.transactions = this.transactions.filter(tx => String(tx.id) !== String(id));
      this.save();
      UIModule.renderApp();
      UIModule.showStatus(`Pindah saldo dibatalkan, ${Utils.formatRp(target.nominal)} dikembalikan`);
    } else {
      const acc = this.accounts.find(a => a.id === target.accountId) || this.accounts[0];
      if (acc) acc.balance += target.nominal;
      this.transactions = this.transactions.filter(tx => String(tx.id) !== String(id));
      this.save();
      UIModule.renderApp();
      UIModule.showStatus(`Catatan dihapus, ${Utils.formatRp(target.nominal)} dikembalikan ke ${acc ? acc.name : 'rekening'}`);
    }
  },

  clearAll() {
    if (this.transactions.length === 0) return;
    if (confirm('Hapus semua riwayat transaksi dan pindah saldo? Saldo rekening saat ini tetap dipertahankan.')) {
      SoundModule.playDelete();
      this.transactions = [];
      this.save();
      UIModule.renderApp();
    }
  }
};

// =========================================================
// 10. MULTI-ACCOUNT MODULE
// =========================================================
const AccountModule = {
  selectedIcon: 'credit-card',
  editMode: 'topup',
  editAccId: null,

  openAddModal() {
    SoundModule.playTap();
    this.selectedIcon = 'credit-card';
    document.getElementById('accModalTitle').textContent = 'Tambah rekening baru';
    document.getElementById('addAccountForm').classList.remove('hidden');
    document.getElementById('editBalanceForm').classList.add('hidden');
    document.getElementById('newAccName').value = '';
    document.getElementById('newAccBalance').value = '0';
    this.renderIconPicker();
    document.getElementById('accountModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('newAccName').focus(), 50);
  },

  renderIconPicker() {
    document.getElementById('accIconPicker').innerHTML = ACCOUNT_ICONS.map(ic =>
      `<button type="button" onclick="AccountModule.pickIcon('${ic}')" class="w-9 h-9 rounded-lg shrink-0 border flex items-center justify-center transition-colors ${ic === this.selectedIcon ? 'border-emerald-700 bg-emerald-700/10 text-emerald-700 dark:text-emerald-400' : 'border-zinc-900/10 dark:border-white/10 bg-[#F6F5F2] dark:bg-[#222225] text-zinc-600 dark:text-zinc-300'}">${iconSvg(ic)}</button>`
    ).join('');
  },

  pickIcon(ic) {
    SoundModule.playTap();
    this.selectedIcon = ic;
    this.renderIconPicker();
  },

  handleAddAccount(e) {
    e.preventDefault();
    const name = document.getElementById('newAccName').value.trim();
    const balance = Math.max(0, Math.round(Number(document.getElementById('newAccBalance').value) || 0));
    if (!name) return;

    StorageModule.accounts.push({ id: 'rek_' + Date.now().toString(36), name, icon: this.selectedIcon, balance });
    StorageModule.save();
    SoundModule.playSuccess();
    this.closeModal();
    UIModule.renderApp();
    UIModule.showStatus(`Rekening ${name} ditambahkan`);
  },

  openBalanceModal(accId, mode = 'topup') {
    const acc = StorageModule.getAccount(accId);
    if (!acc) return;
    SoundModule.playTap();
    this.editAccId = acc.id;
    this.editMode = mode;
    const isTopup = mode === 'topup';

    document.getElementById('accModalTitle').textContent = isTopup ? `Isi saldo ${acc.name}` : `Atur saldo ${acc.name}`;
    document.getElementById('addAccountForm').classList.add('hidden');
    document.getElementById('editBalanceForm').classList.remove('hidden');
    document.getElementById('accEditNameLabel').textContent = acc.name;
    document.getElementById('accEditCurrentVal').textContent = PrivacyModule.rp(acc.balance);
    document.getElementById('accBalanceLabel').textContent = isTopup ? 'Nominal tambahan (Rp)' : 'Saldo baru (Rp)';
    document.getElementById('accBalanceSubmitBtn').textContent = isTopup ? 'Tambah saldo' : 'Simpan saldo';
    document.getElementById('accBalanceInput').value = isTopup ? '' : Math.max(0, acc.balance);
    document.getElementById('accountModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('accBalanceInput').focus(), 50);
  },

  fillQuick(amount) {
    SoundModule.playTap();
    const input = document.getElementById('accBalanceInput');
    input.value = this.editMode === 'topup' ? (Number(input.value) || 0) + amount : amount;
  },

  handleSaveBalance(e) {
    e.preventDefault();
    const acc = StorageModule.getAccount(this.editAccId);
    if (!acc) return;
    const val = Math.max(0, Math.round(Number(document.getElementById('accBalanceInput').value) || 0));

    if (this.editMode === 'topup') {
      if (val <= 0) return;
      acc.balance += val;
      UIModule.showStatus(`+${Utils.formatRp(val)} ditambahkan ke ${acc.name}`);
    } else {
      acc.balance = val;
      UIModule.showStatus(`Saldo ${acc.name} diperbarui`);
    }

    StorageModule.save();
    SoundModule.playSuccess();
    this.closeModal();
    UIModule.renderApp();
  },

  deleteAccount(accId) {
    if (StorageModule.accounts.length <= 1) return;
    const acc = StorageModule.getAccount(accId);
    if (!acc) return;
    if (confirm(`Hapus rekening ${acc.name}?`)) {
      SoundModule.playDelete();
      StorageModule.accounts = StorageModule.accounts.filter(a => a.id !== accId);
      if (StorageModule.selectedExpenseAccId === accId) {
        StorageModule.selectedExpenseAccId = StorageModule.accounts[0].id;
      }
      StorageModule.save();
      UIModule.renderApp();
    }
  },

  closeModal() {
    document.getElementById('accountModal').classList.add('hidden');
  }
};

// =========================================================
// 11. FUND TRANSFER MODULE
// =========================================================
const TransferModule = {
  openModal() {
    if (StorageModule.accounts.length < 2) {
      UIModule.showStatus('Tambahkan minimal dua rekening terlebih dahulu');
      AccountModule.openAddModal();
      return;
    }
    SoundModule.playTap();
    const fromSel = document.getElementById('transferFromSelect');
    const toSel = document.getElementById('transferToSelect');
    fromSel.innerHTML = '';
    toSel.innerHTML = '';

    StorageModule.accounts.forEach(acc => {
      const optText = `${acc.name} (${PrivacyModule.rp(acc.balance)})`;
      fromSel.add(new Option(optText, acc.id));
      toSel.add(new Option(optText, acc.id));
    });

    fromSel.selectedIndex = 0;
    toSel.selectedIndex = 1;
    document.getElementById('transferAmountInput').value = '';
    document.getElementById('transferNoteInput').value = '';
    document.getElementById('transferErrorMsg').classList.add('hidden');
    document.getElementById('transferModal').classList.remove('hidden');
  },

  closeModal() {
    document.getElementById('transferModal').classList.add('hidden');
  },

  fillQuick(amount) {
    SoundModule.playTap();
    document.getElementById('transferAmountInput').value = amount;
  },

  fillAllFromSource() {
    SoundModule.playTap();
    const acc = StorageModule.getAccount(document.getElementById('transferFromSelect').value);
    document.getElementById('transferAmountInput').value = Math.max(0, acc ? acc.balance : 0);
  },

  handleSubmit(e) {
    e.preventDefault();
    const fromId = document.getElementById('transferFromSelect').value;
    const toId = document.getElementById('transferToSelect').value;
    const nominal = Math.round(Number(document.getElementById('transferAmountInput').value) || 0);
    const note = document.getElementById('transferNoteInput').value.trim();
    const errEl = document.getElementById('transferErrorMsg');

    if (fromId === toId) {
      errEl.textContent = 'Rekening asal dan tujuan harus berbeda';
      errEl.classList.remove('hidden');
      return;
    }
    if (nominal <= 0) {
      errEl.textContent = 'Nominal harus lebih dari Rp 0';
      errEl.classList.remove('hidden');
      return;
    }

    StorageModule.addTransfer({
      fromId,
      toId,
      nominal,
      note,
      tanggal: document.getElementById('txDateInput').value || Utils.todayISO(),
      waktu: `${UIModule.getSelectedTimeWIB()} WIB`
    });

    SoundModule.playSuccess();
    this.closeModal();
    UIModule.showStatus(`Saldo sebesar ${Utils.formatRp(nominal)} dipindahkan`);
  }
};

// =========================================================
// 12. BACKUP & RESTORE MODULE (JSON)
// =========================================================
const BackupModule = {
  openModal() {
    SoundModule.playTap();
    document.getElementById('backupSummaryText').textContent =
      `${StorageModule.accounts.length} rekening, ${StorageModule.transactions.length} catatan, total ${PrivacyModule.rp(StorageModule.getTotalBalance())}`;
    document.getElementById('backupModal').classList.remove('hidden');
  },

  closeModal() {
    document.getElementById('backupModal').classList.add('hidden');
  },

  downloadBackup() {
    SoundModule.playSuccess();
    const payload = {
      app: 'DompetSantai',
      version: 3,
      exportedAtWIB: `${Utils.todayISO()} ${UIModule.getSelectedTimeWIB()} WIB`,
      accounts: StorageModule.accounts,
      transactions: StorageModule.transactions,
      settings: {
        theme: localStorage.getItem('dompetsantai_theme') || 'light',
        volume: localStorage.getItem('dompetsantai_volume') || '1'
      }
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DompetSantai-Backup-${Utils.todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    UIModule.showStatus('Berkas cadangan berhasil diunduh');
  },

  handleRestoreFile(e) {
    PinLockModule.isPickingFile = false;
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed.accounts) || !Array.isArray(parsed.transactions)) {
          throw new Error('Format salah');
        }
        if (!confirm(`Muat ${parsed.accounts.length} rekening dan ${parsed.transactions.length} catatan dari berkas ini?`)) {
          e.target.value = '';
          return;
        }

        StorageModule.accounts = parsed.accounts;
        StorageModule.transactions = parsed.transactions;
        StorageModule.selectedExpenseAccId = parsed.accounts[0]?.id || 'harian';
        StorageModule.save();

        if (parsed.settings && parsed.settings.volume !== undefined) {
          SoundModule.setVolume(Number(parsed.settings.volume) * 100, false);
        }

        SoundModule.playSuccess();
        this.closeModal();
        UIModule.renderApp();
        UIModule.showStatus(`${parsed.transactions.length} catatan berhasil dipulihkan`);
      } catch {
        SoundModule.playDelete();
        alert('Berkas cadangan tidak valid.');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  }
};

// =========================================================
// 13. CALCULATOR MODULE
// =========================================================
const CalculatorModule = {
  expr: '',
  lastResult: 0,

  open() {
    SoundModule.playTap();
    document.getElementById('calculatorModal').classList.remove('hidden');
    this.updateUI();
  },

  close() {
    document.getElementById('calculatorModal').classList.add('hidden');
  },

  isOpen() {
    return !document.getElementById('calculatorModal').classList.contains('hidden');
  },

  press(val) {
    SoundModule.playTap();
    if (this.expr === 'Error') this.expr = '';
    const ops = ['+', '-', '*', '/'], lastChar = this.expr.slice(-1);

    if (ops.includes(val) && (this.expr === '' || ops.includes(lastChar))) {
      if (this.expr !== '' && ops.includes(lastChar)) {
        this.expr = this.expr.slice(0, -1) + val;
      }
      this.updateUI();
      return;
    }
    this.expr += val;
    this.updateUI();
  },

  clear() {
    SoundModule.playTap();
    this.expr = '';
    this.lastResult = 0;
    this.updateUI();
  },

  backspace() {
    SoundModule.playTap();
    this.expr = this.expr === 'Error' ? '' : this.expr.slice(0, -1);
    this.updateUI();
  },

  percent() {
    SoundModule.playTap();
    const cur = this.safeEval(this.expr);
    if (cur !== null) {
      this.expr = String(cur / 100);
      this.updateUI();
    }
  },

  safeEval(raw) {
    if (!raw) return 0;
    const clean = raw.replace(/[^0-9+\-*/.]/g, '');
    if (!clean || /[+\-*/.]$/.test(clean)) return null;
    try {
      const val = Function(`"use strict"; return (${clean})`)();
      return (typeof val === 'number' && isFinite(val)) ? val : null;
    } catch {
      return null;
    }
  },

  evaluate() {
    SoundModule.playTap();
    const val = this.safeEval(this.expr);
    if (val === null) {
      this.expr = 'Error';
      this.lastResult = 0;
    } else {
      const rounded = Math.round(val * 100) / 100;
      document.getElementById('calcExpr').textContent = `${this.expr.replace(/\*/g, '×').replace(/\//g, '÷')} =`;
      this.expr = String(rounded);
      this.lastResult = rounded;
    }
    this.updateUI(true);
  },

  updateUI(skipExprLabel = false) {
    if (!skipExprLabel) {
      document.getElementById('calcExpr').textContent = (this.expr || '0').replace(/\*/g, '×').replace(/\//g, '÷');
    }
    document.getElementById('calcDisplay').textContent = this.expr || '0';
    const previewVal = this.safeEval(this.expr);
    const finalVal = previewVal !== null ? Math.max(0, Math.round(previewVal)) : 0;
    this.lastResult = finalVal;
    document.getElementById('calcRpPreview').textContent = Utils.formatRp(finalVal);
  },

  applyToExpense() {
    const val = this.safeEval(this.expr);
    const amount = val !== null ? Math.max(0, Math.round(val)) : Math.max(0, Math.round(this.lastResult));
    if (amount <= 0) {
      SoundModule.playDelete();
      return;
    }
    this.close();
    UIModule.switchView('beranda');
    UIModule.switchInputMode('rupiah');
    MoneyInputModule.currentAmount = amount;
    MoneyInputModule.history = [amount];
    MoneyInputModule.updateDisplay();
    SoundModule.playSuccess();
    UIModule.showStatus(`Nominal ${Utils.formatRp(amount)} dimasukkan ke input`);
    document.getElementById('section-input').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
};

// =========================================================
// 14. TRANSACTION DETAIL MODULE
// =========================================================
const TransactionDetailModule = {
  activeId: null,

  initSelects() {
    const hEl = document.getElementById('detailEditHour');
    const mEl = document.getElementById('detailEditMinute');
    if (hEl.options.length === 0) {
      for (let i = 0; i < 24; i++) hEl.add(new Option(String(i).padStart(2, '0'), String(i).padStart(2, '0')));
      for (let i = 0; i < 60; i++) mEl.add(new Option(String(i).padStart(2, '0'), String(i).padStart(2, '0')));
    }
  },

  open(id) {
    this.initSelects();
    const tx = StorageModule.transactions.find(t => String(t.id) === String(id));
    if (!tx) return;
    SoundModule.playTap();
    this.activeId = id;
    const isTransfer = tx.type === 'transfer';

    document.getElementById('detailIcon').innerHTML = iconSvg(isTransfer ? 'arrow-left-right' : 'receipt');
    document.getElementById('detailTitle').textContent = cleanAccountLabel(tx.item);

    if (isTransfer) {
      document.getElementById('detailCategoryBadge').textContent = 'Pindah saldo antar rekening';
      document.getElementById('detailAmountLabel').textContent = 'Nominal dipindah';
      document.getElementById('detailAmount').textContent = PrivacyModule.rp(tx.nominal);
    } else {
      const accClean = cleanAccountLabel(tx.accountName || '');
      document.getElementById('detailCategoryBadge').textContent = accClean ? `${tx.kategori} — ${accClean}` : tx.kategori;
      document.getElementById('detailAmountLabel').textContent = 'Nominal pengeluaran';
      document.getElementById('detailAmount').textContent = `- ${PrivacyModule.rp(tx.nominal)}`;
    }

    document.getElementById('detailDate').textContent = Utils.formatFullDateWithRel(tx.tanggal);
    document.getElementById('detailTime').textContent = tx.waktu || '-';
    document.getElementById('detailTimeEditForm').classList.add('hidden');
    document.getElementById('detailEditDate').value = tx.tanggal || Utils.todayISO();

    const matchTime = (tx.waktu || '').match(/(\d{2}):(\d{2})/);
    if (matchTime) {
      document.getElementById('detailEditHour').value = matchTime[1];
      document.getElementById('detailEditMinute').value = matchTime[2];
    } else {
      const nowHM = Utils.nowHourMinuteWIB();
      document.getElementById('detailEditHour').value = nowHM.hh;
      document.getElementById('detailEditMinute').value = nowHM.mm;
    }

    const flowEl = document.getElementById('detailWalletFlow');
    if (isTransfer) {
      flowEl.innerHTML = `<div class="space-y-1.5"><div class="flex items-center justify-between"><span class="text-zinc-600 dark:text-zinc-300">Asal: ${Utils.escapeHtml(cleanAccountLabel(tx.fromName || '-'))}</span><span class="font-num text-zinc-900 dark:text-zinc-100">${PrivacyModule.rp(tx.fromBefore)} → ${PrivacyModule.rp(tx.fromAfter)}</span></div><div class="flex items-center justify-between pt-1.5 border-t border-zinc-900/10 dark:border-white/10"><span class="text-zinc-600 dark:text-zinc-300">Tujuan: ${Utils.escapeHtml(cleanAccountLabel(tx.toName || '-'))}</span><span class="font-num text-emerald-700 dark:text-emerald-400">${PrivacyModule.rp(tx.toBefore)} → ${PrivacyModule.rp(tx.toAfter)}</span></div></div>`;
    } else if (typeof tx.saldoSebelum === 'number' && typeof tx.saldoSesudah === 'number') {
      flowEl.innerHTML = `<div class="flex items-center justify-between"><span class="text-zinc-500">Rekening</span><span class="font-medium text-zinc-800 dark:text-zinc-200">${Utils.escapeHtml(cleanAccountLabel(tx.accountName || 'Saldo Harian'))}</span></div><div class="flex items-center justify-between"><span class="text-zinc-500">Saldo sebelum</span><span class="font-num text-zinc-800 dark:text-zinc-200">${PrivacyModule.rp(tx.saldoSebelum)}</span></div><div class="flex items-center justify-between"><span class="text-zinc-500">Berkurang</span><span class="font-num text-red-600 dark:text-red-400">- ${PrivacyModule.rp(tx.nominal)}</span></div><div class="flex items-center justify-between pt-1.5 border-t border-zinc-900/10 dark:border-white/10"><span class="font-medium text-zinc-800 dark:text-zinc-200">Saldo sesudah</span><span class="font-num font-medium text-emerald-700 dark:text-emerald-400">${PrivacyModule.rp(tx.saldoSesudah)}</span></div>`;
    } else {
      flowEl.innerHTML = `<p class="text-zinc-500">Alur perubahan saldo terekam otomatis untuk catatan baru</p>`;
    }

    const noteText = (tx.note || '').trim();
    const noteView = document.getElementById('detailNoteView');
    noteView.textContent = noteText || 'Tidak ada catatan tambahan';
    noteView.classList.toggle('text-zinc-400', !noteText);
    document.getElementById('detailNoteEditForm').classList.add('hidden');
    noteView.classList.remove('hidden');
    document.getElementById('detailNoteInput').value = noteText;
    document.getElementById('txDetailModal').classList.remove('hidden');
  },

  toggleEditTime() {
    SoundModule.playTap();
    document.getElementById('detailTimeEditForm').classList.toggle('hidden');
  },

  saveDateTime(e) {
    e.preventDefault();
    if (!this.activeId) return;
    StorageModule.updateDateTime(
      this.activeId,
      document.getElementById('detailEditDate').value,
      `${document.getElementById('detailEditHour').value}:${document.getElementById('detailEditMinute').value} WIB`
    );
    SoundModule.playSuccess();
    this.open(this.activeId);
  },

  toggleEditNote() {
    SoundModule.playTap();
    document.getElementById('detailNoteView').classList.toggle('hidden');
    const form = document.getElementById('detailNoteEditForm');
    form.classList.toggle('hidden');
    if (!form.classList.contains('hidden')) {
      document.getElementById('detailNoteInput').focus();
    }
  },

  saveNote(e) {
    e.preventDefault();
    if (!this.activeId) return;
    StorageModule.updateNote(this.activeId, document.getElementById('detailNoteInput').value);
    SoundModule.playSuccess();
    this.open(this.activeId);
  },

  deleteCurrent() {
    if (!this.activeId) return;
    const id = this.activeId;
    this.close();
    StorageModule.remove(id);
  },

  close() {
    this.activeId = null;
    document.getElementById('txDetailModal').classList.add('hidden');
  }
};

// =========================================================
// 15. CALENDAR MODULE
// =========================================================
const CalendarModule = {
  viewYear: 2026,
  viewMonth: 11,
  selectedISO: '',

  init() {
    const t = Utils.todayISO().split('-').map(Number);
    this.viewYear = t[0];
    this.viewMonth = t[1] - 1;
    this.selectedISO = Utils.todayISO();
  },

  focusOnDate(iso) {
    if (!iso) return;
    const p = iso.split('-').map(Number);
    this.viewYear = p[0];
    this.viewMonth = p[1] - 1;
    this.selectedISO = iso;
  },

  changeMonth(delta) {
    SoundModule.playTap();
    const dt = new Date(Date.UTC(this.viewYear, this.viewMonth + delta, 1));
    this.viewYear = dt.getUTCFullYear();
    this.viewMonth = dt.getUTCMonth();
    this.render();
  },

  goToToday() {
    SoundModule.playTap();
    this.init();
    this.render();
  },

  selectDate(iso) {
    SoundModule.playTap();
    this.selectedISO = iso;
    this.render();
  },

  useSelectedDateForInput() {
    SoundModule.playTap();
    document.getElementById('txDateInput').value = this.selectedISO;
    UIModule.switchView('beranda');
    document.getElementById('section-input').scrollIntoView({ behavior: 'smooth', block: 'center' });
    UIModule.showStatus(`Tanggal disetel ke ${Utils.formatFullDateWithRel(this.selectedISO)}`);
  },

  render() {
    const grid = document.getElementById('calendarGrid');
    if (!grid) return;
    const year = this.viewYear;
    const month = this.viewMonth;
    const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
    document.getElementById('calMonthTitle').textContent = `${MONTHS_INDO[month]} ${year}`;

    const expenses = StorageModule.getExpenses();
    const monthTotal = expenses.filter(tx => tx.tanggal && tx.tanggal.startsWith(monthPrefix)).reduce((s, tx) => s + tx.nominal, 0);
    document.getElementById('calMonthTotal').textContent = PrivacyModule.rp(monthTotal);

    const dayTotals = {};
    expenses.forEach(tx => {
      if (tx.tanggal && tx.tanggal.startsWith(monthPrefix)) {
        dayTotals[tx.tanggal] = (dayTotals[tx.tanggal] || 0) + tx.nominal;
      }
    });

    const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const today = Utils.todayISO();
    let cellsHtml = '';

    for (let i = 0; i < firstDay; i++) {
      cellsHtml += `<div class="h-14 sm:h-16 rounded-lg"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${monthPrefix}-${String(day).padStart(2, '0')}`;
      const totalDay = dayTotals[iso] || 0;
      const isToday = iso === today;
      const isSelected = iso === this.selectedISO;

      let cellCls = 'bg-[#F6F5F2] dark:bg-[#222225] border-zinc-900/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-700/60';
      if (isSelected) {
        cellCls = 'bg-emerald-700 border-emerald-700 text-white';
      } else if (isToday) {
        cellCls = 'bg-white dark:bg-[#1A1A1C] border-emerald-700 dark:border-emerald-400 text-zinc-900 dark:text-zinc-100';
      }

      cellsHtml += `<button type="button" onclick="CalendarModule.selectDate('${iso}')" class="h-14 sm:h-16 rounded-lg border p-1.5 flex flex-col items-center justify-between transition-colors ${cellCls}"><span class="font-num text-xs font-medium self-start">${day}</span>${totalDay > 0 ? `<span class="font-num text-[10px] truncate max-w-full ${isSelected ? 'text-white/90' : 'text-zinc-500 dark:text-zinc-400'}">${PrivacyModule.compact(totalDay)}</span>` : `<span class="text-[10px] opacity-20">-</span>`}</button>`;
    }
    grid.innerHTML = cellsHtml;

    document.getElementById('calSelectedDateLabel').textContent = Utils.formatFullDateWithRel(this.selectedISO);
    const dayTxs = expenses.filter(tx => tx.tanggal === this.selectedISO);
    document.getElementById('calSelectedTotal').textContent = PrivacyModule.rp(dayTxs.reduce((s, tx) => s + tx.nominal, 0));

    const listEl = document.getElementById('calSelectedTxList');
    if (dayTxs.length === 0) {
      listEl.innerHTML = `<div class="py-8 text-center text-zinc-400 text-xs">Tidak ada pengeluaran pada tanggal ini</div>`;
    } else {
      listEl.innerHTML = dayTxs.map(tx => {
        const meta = CATEGORY_META[tx.kategori] || CATEGORY_META['Lainnya'];
        return `<div onclick="TransactionDetailModule.open('${tx.id}')" class="cursor-pointer flex items-center justify-between gap-3 p-3 rounded-lg bg-[#F6F5F2] dark:bg-[#222225] hover:bg-zinc-200/60 dark:hover:bg-zinc-700/60 border border-zinc-900/10 dark:border-white/10 transition-colors"><div class="flex items-center gap-2.5 min-w-0"><span class="w-2 h-2 rounded-full shrink-0 ${meta.dot}"></span><div class="min-w-0"><p class="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">${Utils.escapeHtml(tx.item)}</p><p class="font-num text-[11px] text-zinc-500 truncate">${tx.waktu || '-'}</p></div></div><span class="font-num text-xs font-medium text-zinc-900 dark:text-zinc-100 shrink-0">${PrivacyModule.rp(tx.nominal)}</span></div>`;
      }).join('');
    }
  }
};

// =========================================================
// 16. MONEY INPUT MODULE (Cash denominations)
// =========================================================
const MoneyInputModule = {
  currentAmount: 0,
  history: [],
  selectedCategory: 'Makanan',

  init() {
    this.renderCategories();
    this.renderQuickItems();
    this.updateDisplay();
  },

  addBill(amount) {
    SoundModule.playTap();
    this.currentAmount += amount;
    this.history.push(amount);
    this.updateDisplay();
  },

  undoLastBill() {
    if (this.history.length === 0) return;
    SoundModule.playTap();
    this.currentAmount = Math.max(0, this.currentAmount - this.history.pop());
    this.updateDisplay();
  },

  resetAmount() {
    if (this.currentAmount === 0) return;
    SoundModule.playTap();
    this.currentAmount = 0;
    this.history = [];
    this.updateDisplay();
  },

  updateDisplay() {
    document.getElementById('rupiahDisplay').textContent = Utils.formatRp(this.currentAmount);
  },

  selectCategory(cat) {
    SoundModule.playTap();
    this.selectedCategory = cat;
    this.renderCategories();
    this.renderQuickItems();
  },

  selectQuickItem(name) {
    SoundModule.playTap();
    document.getElementById('optionalItemName').value = name;
  },

  renderCategories() {
    document.getElementById('categorySelector').innerHTML = CATEGORIES.map(cat => {
      const meta = CATEGORY_META[cat];
      const active = cat === this.selectedCategory;
      return `<button type="button" onclick="MoneyInputModule.selectCategory('${cat}')" class="shrink-0 h-8 px-3 rounded-lg text-xs font-medium border transition-colors flex items-center gap-2 ${active ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-zinc-900 dark:border-zinc-100' : 'bg-[#F6F5F2] dark:bg-[#222225] text-zinc-700 dark:text-zinc-300 border-zinc-900/10 dark:border-white/10'}"><span class="w-2 h-2 rounded-full ${active ? 'bg-emerald-400 dark:bg-emerald-700' : meta.dot}"></span><span>${cat}</span></button>`;
    }).join('');
  },

  renderQuickItems() {
    const items = CATEGORY_META[this.selectedCategory]?.quickItems || [];
    document.getElementById('quickLabelContainer').innerHTML = `<span class="text-xs text-zinc-400 shrink-0">Saran</span>` +
      items.map(name => `<button type="button" onclick="MoneyInputModule.selectQuickItem('${name}')" class="shrink-0 h-7 px-2.5 rounded-md bg-[#F3F1EC] dark:bg-[#222225] hover:bg-zinc-200/70 text-xs text-zinc-600 dark:text-zinc-300 transition-colors">${name}</button>`).join('');
  },

  submit() {
    if (this.currentAmount <= 0) {
      UIModule.showStatus('Pilih pecahan nominal terlebih dahulu', true);
      return;
    }
    const customName = document.getElementById('optionalItemName').value.trim();
    const itemNote = document.getElementById('optionalItemNote').value.trim();
    const itemName = customName || `Pengeluaran ${this.selectedCategory}`;
    const chosenDate = document.getElementById('txDateInput').value || Utils.todayISO();
    const chosenTime = UIModule.getSelectedTimeWIB();
    const acc = StorageModule.getAccount(StorageModule.selectedExpenseAccId);

    StorageModule.addExpenses([{
      id: Utils.uid(),
      item: itemName,
      note: itemNote,
      kategori: this.selectedCategory,
      nominal: this.currentAmount,
      tanggal: chosenDate,
      waktu: `${chosenTime} WIB`
    }], acc.id);

    SoundModule.playSuccess();
    UIModule.showStatus(`Tersimpan pada ${acc.name} (${chosenTime} WIB)`);
    this.currentAmount = 0;
    this.history = [];
    document.getElementById('optionalItemName').value = '';
    document.getElementById('optionalItemNote').value = '';
    this.updateDisplay();
  }
};

// =========================================================
// 17. LOCAL NATURAL TEXT PARSER MODULE
// =========================================================
const LocalTextModule = {
  fill(text) {
    SoundModule.playTap();
    document.getElementById('smartInput').value = text;
    document.getElementById('smartInput').focus();
  },

  parse(text, noteText = '') {
    const chosenDate = document.getElementById('txDateInput').value || Utils.todayISO();
    const timeWIB = `${UIModule.getSelectedTimeWIB()} WIB`;
    const parts = text.split(/,|\bdan\b|\+|;|\n/gi).map(p => p.trim()).filter(Boolean);
    const results = [];

    for (const part of parts) {
      const match = part.match(/(?:rp\.?\s*)?(\d+(?:[.,]\d+)?)\s*(jt|juta|rb|ribu|k)?\b/i);
      if (!match) continue;

      const unit = (match[2] || '').toLowerCase();
      let amount = 0;
      if (unit === 'jt' || unit === 'juta') amount = parseFloat(match[1].replace(',', '.')) * 1000000;
      else if (unit === 'rb' || unit === 'ribu' || unit === 'k') amount = parseFloat(match[1].replace(',', '.')) * 1000;
      else amount = parseInt(match[1].replace(/[.,]/g, ''), 10);
      if (!amount || amount <= 0) continue;

      let itemName = part.replace(match[0], '').replace(/^(beli|bayar|buat|untuk|ongkos)\s+/i, '').trim();
      itemName = itemName ? itemName.charAt(0).toUpperCase() + itemName.slice(1) : 'Pengeluaran';

      const lower = part.toLowerCase();
      let kategori = 'Lainnya';
      if (/(kopi|makan|nasi|mie|bakso|ayam|soto|jajan|minum|es|teh|roti|snack|sarapan|cafe|warteg|boba)/.test(lower)) kategori = 'Makanan';
      else if (/(parkir|bensin|bbm|ojek|gojek|grab|maxim|tol|kereta|krl|mrt|bus|taksi)/.test(lower)) kategori = 'Transportasi';
      else if (/(beli|baju|celana|sepatu|tas|skincare|sabun|shopee|tokped|indomaret|alfamart|belanja)/.test(lower)) kategori = 'Belanja';
      else if (/(listrik|token|pln|air|pdam|wifi|internet|pulsa|kuota|paket|kos|sewa|cicilan|bpjs|tagihan)/.test(lower)) kategori = 'Tagihan';

      results.push({ id: Utils.uid(), item: itemName, note: noteText, kategori, nominal: Math.round(amount), tanggal: chosenDate, waktu: timeWIB });
    }
    return results;
  },

  handleSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('smartInput');
    const noteInput = document.getElementById('smartInputNote');
    const parsed = this.parse(input.value.trim(), noteInput.value.trim());

    if (parsed.length === 0) {
      UIModule.showStatus('Nominal tidak terbaca', true);
      return;
    }
    StorageModule.addExpenses(parsed, StorageModule.selectedExpenseAccId);
    SoundModule.playSuccess();
    input.value = '';
    noteInput.value = '';
    UIModule.showStatus(`${parsed.length} catatan tersimpan`);
  }
};

// =========================================================
// 18. DATA VISUALIZATION MODULE (Chart.js Hierarchy)
// =========================================================
const ChartModule = {
  instances: { doughnut: null, barCat: null, barDaily: null },
  fsInstance: null,
  fsType: null,
  order: ['barDaily', 'barCat', 'doughnut'],
  metaTitles: {
    barDaily: { title: 'Tren pengeluaran 7 hari terakhir', sub: 'Grafik batang harian (WIB)' },
    barCat:   { title: 'Nominal per kategori', sub: 'Perbandingan antar kategori' },
    doughnut: { title: 'Porsi kategori', sub: 'Distribusi pengeluaran' }
  },

  destroyAll() {
    Object.keys(this.instances).forEach(k => {
      if (this.instances[k]) {
        this.instances[k].destroy();
        this.instances[k] = null;
      }
    });
  },

  resizeAll() {
    Object.values(this.instances).forEach(inst => {
      if (inst) inst.resize();
    });
  },

  createChart(canvas, type, expenses, isFullscreen = false) {
    const catTotals = {};
    CATEGORIES.forEach(c => catTotals[c] = 0);
    expenses.forEach(tx => {
      catTotals[CATEGORIES.includes(tx.kategori) ? tx.kategori : 'Lainnya'] += tx.nominal;
    });

    const isDark = ThemeModule.isDark();
    const borderColor = isDark ? '#1A1A1C' : '#ffffff';
    const tickColor = isDark ? '#A1A1AA' : '#71717A';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.07)' : 'rgba(24, 24, 27, 0.07)';
    const neutralBar = isDark ? '#3F3F46' : '#D4D4D8';
    const accentColor = '#15803D';
    const fontSize = isFullscreen ? 12 : 11;
    const formatTick = v => PrivacyModule.hidden ? '••' : Utils.formatCompactRp(v);

    if (type === 'doughnut') {
      const activeCats = CATEGORIES.filter(c => catTotals[c] > 0);
      const maxVal = Math.max(...activeCats.map(c => catTotals[c]));
      const neutralShades = isDark ? ['#52525B', '#3F3F46', '#27272A', '#71717A'] : ['#A1A1AA', '#D4D4D8', '#E4E4E7', '#71717A'];
      let shadeIdx = 0;
      const colors = activeCats.map(c => catTotals[c] === maxVal ? accentColor : neutralShades[shadeIdx++ % neutralShades.length]);

      return new Chart(canvas, {
        type: 'doughnut',
        data: {
          labels: activeCats,
          datasets: [{ data: activeCats.map(c => catTotals[c]), backgroundColor: colors, borderWidth: 2, borderColor, hoverOffset: 4 }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '68%',
          plugins: {
            legend: { display: isFullscreen, position: 'bottom', labels: { color: tickColor, padding: 16, font: { size: 12, family: 'DM Sans' } } },
            tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${PrivacyModule.rp(ctx.raw)}` } }
          }
        }
      });
    }

    if (type === 'barCat') {
      const maxCat = Math.max(...CATEGORIES.map(c => catTotals[c]));
      return new Chart(canvas, {
        type: 'bar',
        data: {
          labels: CATEGORIES,
          datasets: [{
            label: 'Pengeluaran',
            data: CATEGORIES.map(c => catTotals[c]),
            backgroundColor: CATEGORIES.map(c => catTotals[c] > 0 && catTotals[c] === maxCat ? accentColor : neutralBar),
            borderRadius: 6,
            borderSkipped: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: ctx => ` ${PrivacyModule.rp(ctx.raw)}` } }
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: tickColor, font: { size: fontSize, family: 'DM Sans' } } },
            y: {
              beginAtZero: true,
              grid: { color: gridColor },
              border: { display: false },
              ticks: { color: tickColor, font: { size: fontSize, family: 'JetBrains Mono' }, callback: formatTick }
            }
          }
        }
      });
    }

    // Default: 'barDaily' (Primary prominent chart)
    const last7 = Utils.getLast7Days();
    return new Chart(canvas, {
      type: 'bar',
      data: {
        labels: last7.map(d => d.label),
        datasets: [{
          label: 'Harian',
          data: last7.map(day => expenses.filter(tx => tx.tanggal === day.iso).reduce((s, tx) => s + tx.nominal, 0)),
          backgroundColor: last7.map((_, idx) => idx === 6 ? accentColor : neutralBar),
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => ` ${PrivacyModule.rp(ctx.raw)}` } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: tickColor, font: { size: fontSize, family: 'DM Sans' } } },
          y: {
            beginAtZero: true,
            grid: { color: gridColor },
            border: { display: false },
            ticks: { color: tickColor, font: { size: fontSize, family: 'JetBrains Mono' }, callback: formatTick }
          }
        }
      }
    });
  },

  renderAll(expenses) {
    this.destroyAll();
    const grandTotal = expenses.reduce((sum, tx) => sum + tx.nominal, 0);
    const hasData = grandTotal > 0;

    document.querySelectorAll('.empty-chart-state').forEach(el => el.classList.toggle('hidden', hasData));
    ['chartDoughnut', 'chartBarCategory', 'chartBarDaily'].forEach(id => {
      document.getElementById(id).classList.toggle('hidden', !hasData);
    });

    const breakdownEl = document.getElementById('categoryBreakdown');
    if (!hasData) {
      breakdownEl.innerHTML = '';
      return;
    }

    this.instances.barDaily = this.createChart(document.getElementById('chartBarDaily'), 'barDaily', expenses, false);
    this.instances.barCat   = this.createChart(document.getElementById('chartBarCategory'), 'barCat', expenses, false);
    this.instances.doughnut = this.createChart(document.getElementById('chartDoughnut'), 'doughnut', expenses, false);

    const catTotals = {};
    CATEGORIES.forEach(c => catTotals[c] = 0);
    expenses.forEach(tx => {
      catTotals[CATEGORIES.includes(tx.kategori) ? tx.kategori : 'Lainnya'] += tx.nominal;
    });
    const sorted = CATEGORIES.filter(c => catTotals[c] > 0).sort((a, b) => catTotals[b] - catTotals[a]);

    breakdownEl.innerHTML = sorted.map((cat, idx) => {
      const val = catTotals[cat];
      const pct = Math.round((val / grandTotal) * 100);
      return `
        <div class="space-y-1">
          <div class="flex items-center justify-between text-xs">
            <span class="font-medium text-zinc-700 dark:text-zinc-300">${cat}</span>
            <span class="font-num text-zinc-600 dark:text-zinc-400">${PrivacyModule.rp(val)} · ${PrivacyModule.hidden ? '••%' : pct + '%'}</span>
          </div>
          <div class="h-1.5 w-full rounded-full bg-[#F3F1EC] dark:bg-[#222225] overflow-hidden">
            <div class="h-full rounded-full ${idx === 0 ? 'bg-emerald-700 dark:bg-emerald-500' : 'bg-zinc-400 dark:bg-zinc-600'}" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');

    if (this.fsType && !document.getElementById('chartFullscreenModal').classList.contains('hidden')) {
      this.renderFullscreenChart();
    }
  },

  openFullscreen(type) {
    SoundModule.playTap();
    this.fsType = type;
    document.getElementById('chartFullscreenModal').classList.remove('hidden');
    this.renderFullscreenChart();
  },

  navigateFullscreen(dir) {
    SoundModule.playTap();
    this.fsType = this.order[(this.order.indexOf(this.fsType) + dir + this.order.length) % this.order.length];
    this.renderFullscreenChart();
  },

  renderFullscreenChart() {
    if (this.fsInstance) {
      this.fsInstance.destroy();
      this.fsInstance = null;
    }
    const info = this.metaTitles[this.fsType];
    document.getElementById('fsChartTitle').textContent = info.title;
    document.getElementById('fsChartSubtitle').textContent = info.sub;

    const expenses = StorageModule.getExpenses();
    const grandTotal = expenses.reduce((s, tx) => s + tx.nominal, 0);
    const canvas = document.getElementById('fullscreenChartCanvas');
    const empty = document.getElementById('fsEmptyState');

    canvas.classList.toggle('hidden', grandTotal === 0);
    empty.classList.toggle('hidden', grandTotal > 0);

    if (grandTotal > 0) {
      this.fsInstance = this.createChart(canvas, this.fsType, expenses, true);
    }
    document.getElementById('fsChartFooter').innerHTML =
      `<span>Total pengeluaran <strong class="font-num font-medium text-zinc-900 dark:text-zinc-100">${PrivacyModule.rp(grandTotal)}</strong></span><span><strong class="font-num font-medium text-zinc-900 dark:text-zinc-100">${expenses.length}</strong> transaksi</span>`;
  },

  closeFullscreen() {
    SoundModule.playTap();
    if (this.fsInstance) {
      this.fsInstance.destroy();
      this.fsInstance = null;
    }
    this.fsType = null;
    document.getElementById('chartFullscreenModal').classList.add('hidden');
  }
};

// =========================================================
// 19. MAIN UI CONTROLLER & EVENT DELEGATOR
// =========================================================
const UIModule = {
  activeView: 'beranda',
  viewTitles: {
    beranda: 'Beranda',
    kalender: 'Kalender',
    grafik: 'Analitik',
    riwayat: 'Riwayat'
  },

  initDateAndTimeInput() {
    document.getElementById('txDateInput').value = Utils.todayISO();
    const hSel = document.getElementById('txHourSelect');
    const mSel = document.getElementById('txMinuteSelect');
    hSel.innerHTML = '';
    mSel.innerHTML = '';
    for (let i = 0; i < 24; i++) hSel.add(new Option(String(i).padStart(2, '0'), String(i).padStart(2, '0')));
    for (let i = 0; i < 60; i++) mSel.add(new Option(String(i).padStart(2, '0'), String(i).padStart(2, '0')));
    const nowHM = Utils.nowHourMinuteWIB();
    hSel.value = nowHM.hh;
    mSel.value = nowHM.mm;
  },

  getSelectedTimeWIB() {
    return `${document.getElementById('txHourSelect').value || '00'}:${document.getElementById('txMinuteSelect').value || '00'}`;
  },

  setPresetTime(hh, mm) {
    SoundModule.playTap();
    document.getElementById('txHourSelect').value = hh;
    document.getElementById('txMinuteSelect').value = mm;
    this.showStatus(`Jam diatur ke ${hh}:${mm} WIB`);
  },

  shiftTimeHours(delta) {
    SoundModule.playTap();
    const hEl = document.getElementById('txHourSelect');
    hEl.value = String((parseInt(hEl.value, 10) + delta + 24) % 24).padStart(2, '0');
    this.showStatus(`Jam diatur ke ${this.getSelectedTimeWIB()} WIB`);
  },

  resetTimeToNow() {
    SoundModule.playTap();
    const nowHM = Utils.nowHourMinuteWIB();
    document.getElementById('txHourSelect').value = nowHM.hh;
    document.getElementById('txMinuteSelect').value = nowHM.mm;
    this.showStatus(`Jam dikembalikan ke ${nowHM.hh}:${nowHM.mm} WIB`);
  },

  setInputDateOffset(delta) {
    SoundModule.playTap();
    const targetISO = Utils.addDaysISO(Utils.todayISO(), delta);
    document.getElementById('txDateInput').value = targetISO;
    CalendarModule.focusOnDate(targetISO);
    CalendarModule.render();
    this.showStatus(`Tanggal disetel ke ${Utils.formatFullDateWithRel(targetISO)}`);
  },

  onDatePickerChange() {
    const v = document.getElementById('txDateInput').value;
    if (v) {
      CalendarModule.focusOnDate(v);
      CalendarModule.render();
    }
  },

  openSidebar() {
    SoundModule.playTap();
    document.getElementById('leftSidebar').classList.remove('-translate-x-full');
    document.getElementById('sidebarBackdrop').classList.remove('hidden');
  },

  closeSidebar() {
    document.getElementById('leftSidebar').classList.add('-translate-x-full');
    document.getElementById('sidebarBackdrop').classList.add('hidden');
  },

  switchView(view) {
    SoundModule.playTap();
    this.activeView = view;
    this.closeSidebar();

    document.getElementById('pageHeaderTitle').textContent = this.viewTitles[view] || 'DompetSantai';

    // Toggle tampilan dengan transisi fade halus
    ['beranda', 'input', 'kalender', 'grafik', 'riwayat'].forEach(id => {
      const el = document.getElementById(`section-${id}`);
      if (!el) return;
      el.classList.remove('menu-fade-enter');
    });

    const isBeranda = view === 'beranda';
    document.getElementById('section-beranda').classList.toggle('hidden', !isBeranda);
    document.getElementById('section-input').classList.toggle('hidden', !isBeranda);
    document.getElementById('section-kalender').classList.toggle('hidden', view !== 'kalender');
    document.getElementById('section-grafik').classList.toggle('hidden', view !== 'grafik');
    document.getElementById('section-riwayat').classList.toggle('hidden', view !== 'riwayat' && !isBeranda);

    const activeContainer = document.getElementById(`section-${view}`);
    if (activeContainer) {
      void activeContainer.offsetWidth; // trigger reflow
      activeContainer.classList.add('menu-fade-enter');
    }

    ['beranda', 'kalender', 'grafik', 'riwayat'].forEach(v => {
      const sideBtn = document.getElementById(`side-${v}`);
      const mobBtn = document.getElementById(`mob-${v}`);
      const isAct = v === view;

      if (sideBtn) {
        sideBtn.className = `side-nav-btn w-full h-9 px-2.5 rounded-lg text-sm font-medium flex items-center gap-2.5 transition-colors ${
          isAct
            ? 'bg-[#F3F1EC] dark:bg-[#222225] text-zinc-900 dark:text-zinc-100'
            : 'text-zinc-600 dark:text-zinc-400 hover:bg-[#F6F5F2] dark:hover:bg-[#222225]/60'
        }`;
      }
      if (mobBtn) {
        mobBtn.className = `mob-nav-btn flex flex-col items-center gap-1 ${
          isAct ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-zinc-400'
        }`;
      }
    });

    if (view === 'grafik') setTimeout(() => ChartModule.renderAll(StorageModule.getExpenses()), 20);
    if (view === 'kalender') CalendarModule.render();
  },

  togglePopover(id, event) {
    if (event) event.stopPropagation();
    SoundModule.playTap();
    const target = document.getElementById(id);
    const isHidden = target.classList.contains('hidden');
    this.closePopovers();
    if (isHidden) target.classList.remove('hidden');
  },

  closePopovers() {
    document.getElementById('volumePopover')?.classList.add('hidden');
  },

  switchInputMode(mode) {
    SoundModule.playTap();
    const isRupiah = mode === 'rupiah';
    document.getElementById('modeRupiahBox').classList.toggle('hidden', !isRupiah);
    document.getElementById('modeKetikBox').classList.toggle('hidden', isRupiah);

    const btnR = document.getElementById('tabModeRupiah');
    const btnK = document.getElementById('tabModeKetik');

    if (isRupiah) {
      btnR.className = 'h-8 px-3 rounded-md text-xs font-medium bg-white dark:bg-[#1A1A1C] text-zinc-900 dark:text-zinc-100 transition-colors';
      btnK.className = 'h-8 px-3 rounded-md text-xs font-medium text-zinc-500 dark:text-zinc-400 transition-colors';
    } else {
      btnK.className = 'h-8 px-3 rounded-md text-xs font-medium bg-white dark:bg-[#1A1A1C] text-zinc-900 dark:text-zinc-100 transition-colors';
      btnR.className = 'h-8 px-3 rounded-md text-xs font-medium text-zinc-500 dark:text-zinc-400 transition-colors';
    }
  },

  showStatus(message, isError = false) {
    const el = document.getElementById('statusMsg');
    el.textContent = message;
    el.className = `text-xs px-3 py-2 rounded-lg border menu-fade-enter ${
      isError
        ? 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-900'
        : 'bg-[#F6F5F2] dark:bg-[#222225] text-zinc-700 dark:text-zinc-200 border-zinc-900/10 dark:border-white/10'
    }`;
    el.classList.remove('hidden');
    setTimeout(() => el.classList.add('hidden'), 3500);
  },

  selectExpenseAccount(accId) {
    SoundModule.playTap();
    StorageModule.selectedExpenseAccId = accId;
    this.renderAccounts();
  },

  renderAccounts() {
    const accs = StorageModule.accounts;
    const totalAll = StorageModule.getTotalBalance();

    document.getElementById('totalAllBalanceDisplay').textContent = PrivacyModule.rp(totalAll);
    document.getElementById('sidebarTotalWalletVal').textContent = PrivacyModule.rp(totalAll);
    document.getElementById('accountCountBadge').textContent = `${accs.length} rek`;

    document.getElementById('sidebarAccountsMini').innerHTML = accs.slice(0, 4).map(a => `
      <div class="flex items-center justify-between gap-2 text-zinc-600 dark:text-zinc-300">
        <span class="truncate">${Utils.escapeHtml(cleanAccountLabel(a.name))}</span>
        <span class="font-num font-medium shrink-0">${PrivacyModule.compact(a.balance)}</span>
      </div>
    `).join('');

    document.getElementById('accountsGrid').innerHTML = accs.map(acc => {
      const canDelete = accs.length > 1;
      const icName = resolveAccIcon(acc.icon);
      return `
        <div class="rounded-xl p-4 border border-zinc-900/10 dark:border-white/10 bg-[#F6F5F2] dark:bg-[#222225] flex flex-col justify-between gap-4">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-9 h-9 rounded-lg bg-white dark:bg-[#1A1A1C] border border-zinc-900/10 dark:border-white/10 flex items-center justify-center text-zinc-600 dark:text-zinc-300 shrink-0">${iconSvg(icName)}</span>
              <div class="min-w-0">
                <p class="text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">${Utils.escapeHtml(cleanAccountLabel(acc.name))}</p>
                <p class="font-num text-base font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5">${PrivacyModule.rp(acc.balance)}</p>
              </div>
            </div>
            ${canDelete ? `<button type="button" onclick="AccountModule.deleteAccount('${acc.id}')" title="Hapus rekening" class="w-7 h-7 rounded-md flex items-center justify-center text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">${iconSvg('x', 14)}</button>` : ''}
          </div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="AccountModule.openBalanceModal('${acc.id}', 'topup')" class="flex-1 h-8 rounded-lg bg-white dark:bg-[#1A1A1C] border border-zinc-900/10 dark:border-white/10 hover:border-zinc-900/20 text-xs font-medium text-zinc-800 dark:text-zinc-100 transition-colors">Isi saldo</button>
            <button type="button" onclick="AccountModule.openBalanceModal('${acc.id}', 'set')" class="flex-1 h-8 rounded-lg bg-white dark:bg-[#1A1A1C] border border-zinc-900/10 dark:border-white/10 hover:border-zinc-900/20 text-xs font-medium text-zinc-600 dark:text-zinc-300 transition-colors">Atur</button>
          </div>
        </div>
      `;
    }).join('');

    document.getElementById('expenseAccountSelector').innerHTML = accs.map(acc => {
      const active = acc.id === StorageModule.selectedExpenseAccId;
      const icName = resolveAccIcon(acc.icon);
      return `<button type="button" onclick="UIModule.selectExpenseAccount('${acc.id}')" class="shrink-0 h-8 px-3 rounded-lg text-xs font-medium border transition-colors flex items-center gap-2 ${active ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-zinc-900 dark:border-zinc-100' : 'bg-[#F6F5F2] dark:bg-[#222225] text-zinc-700 dark:text-zinc-300 border-zinc-900/10 dark:border-white/10'}">${iconSvg(icName, 14)}<span>${Utils.escapeHtml(cleanAccountLabel(acc.name))}</span><span class="font-num opacity-70">${PrivacyModule.compact(acc.balance)}</span></button>`;
    }).join('');
  },

  renderApp() {
    const allList = StorageModule.transactions;
    const expenses = StorageModule.getExpenses();
    const today = Utils.todayISO();
    const currentMonthPrefix = today.slice(0, 7);
    const [curY, curM] = currentMonthPrefix.split('-').map(Number);

    document.getElementById('todayDateLabel').textContent = Utils.formatDateIndo(today);
    document.getElementById('monthNameLabel').textContent = `${MONTHS_INDO[curM - 1]} ${curY}`;

    this.renderAccounts();

    const monthTxs = expenses.filter(tx => tx.tanggal && tx.tanggal.startsWith(currentMonthPrefix));
    const monthTotal = monthTxs.reduce((s, tx) => s + tx.nominal, 0);
    const todayTotal = expenses.filter(tx => tx.tanggal === today).reduce((s, tx) => s + tx.nominal, 0);
    const total = expenses.reduce((s, tx) => s + tx.nominal, 0);

    document.getElementById('monthAmount').textContent = PrivacyModule.rp(monthTotal);
    document.getElementById('monthCountBadge').textContent = `${monthTxs.length} tx`;
    document.getElementById('todayAmount').textContent = PrivacyModule.rp(todayTotal);
    document.getElementById('totalAmount').textContent = PrivacyModule.rp(total);
    document.getElementById('txCountBadge').textContent = `${expenses.length} tx`;

    const catTotals = {};
    CATEGORIES.forEach(c => catTotals[c] = 0);
    expenses.forEach(tx => {
      catTotals[CATEGORIES.includes(tx.kategori) ? tx.kategori : 'Lainnya'] += tx.nominal;
    });

    if (total > 0) {
      const topCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];
      document.getElementById('topCategoryHint').textContent = `Terbesar di ${topCat[0]} (${PrivacyModule.hidden ? '••%' : Math.round((topCat[1] / total) * 100) + '%'})`;
    } else {
      document.getElementById('topCategoryHint').textContent = 'Belum ada pengeluaran';
    }

    CalendarModule.render();
    ChartModule.renderAll(expenses);
    this.renderTransactions(allList);
  },

  renderTransactions(list) {
    const listEl = document.getElementById('transactionList');
    const filter = document.getElementById('filterCategory').value;
    let filtered = list.slice();

    if (filter === 'EXPENSE_ONLY') filtered = filtered.filter(tx => tx.type !== 'transfer');
    else if (filter === 'TRANSFER_ONLY') filtered = filtered.filter(tx => tx.type === 'transfer');
    else if (filter !== 'Semua') filtered = filtered.filter(tx => tx.type !== 'transfer' && tx.kategori === filter);

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="py-10 text-center text-zinc-400 text-xs">Belum ada catatan pada filter ini</div>`;
      return;
    }

    filtered.sort((a, b) => {
      const cmpDate = (b.tanggal || '').localeCompare(a.tanggal || '');
      return cmpDate !== 0 ? cmpDate : (b.waktu || '').localeCompare(a.waktu || '');
    });

    const groups = {};
    filtered.forEach(tx => {
      const d = tx.tanggal || 'Tanpa tanggal';
      if (!groups[d]) groups[d] = [];
      groups[d].push(tx);
    });

    listEl.innerHTML = Object.entries(groups).map(([dateKey, items]) => {
      const dayExpenseSum = items.filter(t => t.type !== 'transfer').reduce((s, tx) => s + tx.nominal, 0);
      const dateHeader = dateKey === 'Tanpa tanggal' ? dateKey : Utils.formatFullDateWithRel(dateKey);
      const itemsHtml = items.map(tx => {
        if (tx.type === 'transfer') {
          return `
            <div onclick="TransactionDetailModule.open('${tx.id}')" class="cursor-pointer flex items-center justify-between gap-3 px-3 py-3 rounded-xl border border-zinc-900/10 dark:border-white/10 bg-[#F6F5F2] dark:bg-[#222225] hover:bg-zinc-200/50 dark:hover:bg-zinc-800 transition-colors">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-8 h-8 rounded-lg bg-white dark:bg-[#1A1A1C] border border-zinc-900/10 dark:border-white/10 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">${iconSvg('arrow-left-right', 15)}</div>
                <div class="min-w-0">
                  <p class="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">${Utils.escapeHtml(cleanAccountLabel(tx.item))}</p>
                  <p class="font-num text-xs text-zinc-500 mt-0.5 truncate">
                    Pindah saldo${tx.waktu ? ' · ' + tx.waktu : ''}${tx.note ? ' · ' + Utils.escapeHtml(tx.note) : ''}
                  </p>
                </div>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <span class="font-num text-sm font-medium text-emerald-700 dark:text-emerald-400">${PrivacyModule.rp(tx.nominal)}</span>
                <button onclick="event.stopPropagation(); StorageModule.remove('${tx.id}')" title="Batalkan" class="w-7 h-7 rounded-md text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center justify-center transition-colors">${iconSvg('x', 14)}</button>
              </div>
            </div>
          `;
        }

        const meta = CATEGORY_META[tx.kategori] || CATEGORY_META['Lainnya'];
        const hasFlow = typeof tx.saldoSebelum === 'number' && typeof tx.saldoSesudah === 'number';
        const accClean = cleanAccountLabel(tx.accountName || '');

        return `
          <div onclick="TransactionDetailModule.open('${tx.id}')" class="cursor-pointer flex items-center justify-between gap-3 px-3 py-3 rounded-xl border border-zinc-900/10 dark:border-white/10 bg-[#F6F5F2] dark:bg-[#222225] hover:bg-zinc-200/50 dark:hover:bg-zinc-800 transition-colors">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-8 h-8 rounded-lg bg-white dark:bg-[#1A1A1C] border border-zinc-900/10 dark:border-white/10 flex items-center justify-center shrink-0">
                <span class="w-2 h-2 rounded-full ${meta.dot}"></span>
              </div>
              <div class="min-w-0">
                <p class="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">${Utils.escapeHtml(tx.item)}</p>
                <p class="text-xs text-zinc-500 mt-0.5 truncate">
                  ${tx.kategori}${accClean ? ' · ' + Utils.escapeHtml(accClean) : ''}${tx.waktu ? ' · <span class="font-num">' + tx.waktu + '</span>' : ''}${tx.note ? ' · ' + Utils.escapeHtml(tx.note) : ''}
                </p>
                ${hasFlow ? `<p class="font-num text-[11px] text-zinc-400 mt-0.5">${PrivacyModule.compact(tx.saldoSebelum)} → ${PrivacyModule.compact(tx.saldoSesudah)}</p>` : ''}
              </div>
            </div>
            <div class="flex items-center gap-3 shrink-0">
              <span class="font-num text-sm font-medium text-zinc-900 dark:text-zinc-100">${PrivacyModule.rp(tx.nominal)}</span>
              <button onclick="event.stopPropagation(); StorageModule.remove('${tx.id}')" title="Hapus" class="w-7 h-7 rounded-md text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center justify-center transition-colors">${iconSvg('x', 14)}</button>
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-zinc-900/10 dark:border-white/10">
            <span class="text-xs font-medium text-zinc-600 dark:text-zinc-300">${dateHeader}</span>
            <span class="font-num text-xs text-zinc-500">${dayExpenseSum > 0 ? PrivacyModule.rp(dayExpenseSum) : ''}</span>
          </div>
          <div class="space-y-2">${itemsHtml}</div>
        </div>
      `;
    }).join('');
  }
};

// =========================================================
// 20. GLOBAL EVENT LISTENERS
// =========================================================
document.addEventListener('click', () => UIModule.closePopovers());

document.addEventListener('keydown', e => {
  if (PinLockModule.isLocked) {
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      PinLockModule.pressDigit(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      PinLockModule.backspace();
    }
    return;
  }

  if (CalculatorModule.isOpen()) {
    if (/^[0-9+\-*/.]$/.test(e.key)) {
      e.preventDefault();
      CalculatorModule.press(e.key);
      return;
    }
    if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      CalculatorModule.evaluate();
      return;
    }
    if (e.key === 'Backspace') {
      e.preventDefault();
      CalculatorModule.backspace();
      return;
    }
  }

  if (e.key === 'Escape') {
    UIModule.closePopovers();
    UIModule.closeSidebar();
    ChartModule.closeFullscreen();
    AccountModule.closeModal();
    TransferModule.closeModal();
    BackupModule.closeModal();
    TransactionDetailModule.close();
    CalculatorModule.close();
    PinLockModule.closeSetupModal();
  }
});

window.addEventListener('resize', () => {
  if (UIModule.activeView === 'grafik') {
    ChartModule.resizeAll();
  }
});

// =========================================================
// 21. APPLICATION BOOTSTRAPPER
// =========================================================
hydrateStaticIcons();
ThemeModule.init();
SoundModule.init();
PrivacyModule.init();
StorageModule.init();
CalendarModule.init();
UIModule.initDateAndTimeInput();
MoneyInputModule.init();
ClockModule.init();
UIModule.renderApp();
UIModule.switchView('beranda');
PinLockModule.init();
