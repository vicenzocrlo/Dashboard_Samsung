"use strict";

const devices = [
  { id: 1, name: 'Galaxy S24 Ultra', model: 'SM-S928B', category: 'smartphone', status: 'Online', battery: 87.2, cpu: 12.4, memory: 45.8, uptime: '14d 06h' },
  { id: 2, name: 'Galaxy S23', model: 'SM-S911B', category: 'smartphone', status: 'Online', battery: 62.1, cpu: 38.2, memory: 65.4, uptime: '07d 03h' },
  { id: 3, name: 'Galaxy Watch 6', model: 'SM-R935F', category: 'wearable', status: 'Online', battery: 45.0, cpu: 8.1, memory: 28.5, uptime: '02d 18h' },
  { id: 4, name: 'Galaxy Watch Classic', model: 'SM-R960', category: 'wearable', status: 'Manutenção', battery: 10.5, cpu: 5.0, memory: 22.1, uptime: '00d 00h' },
  { id: 5, name: 'Galaxy Tab S9', model: 'SM-X710', category: 'tablet', status: 'Online', battery: 91.8, cpu: 15.6, memory: 42.0, uptime: '21d 02h' },
  { id: 6, name: 'Galaxy Tab S8+', model: 'SM-X806B', category: 'tablet', status: 'Offline', battery: 0, cpu: 0, memory: 0, uptime: '00d 00h' },
  { id: 7, name: 'Samsung Neo QLED', model: 'QN90C 55"', category: 'tv', status: 'Online', battery: 100, cpu: 5.4, memory: 31.2, uptime: '60d 00h' },
  { id: 8, name: 'Samsung Frame TV', model: 'LS03B 65"', category: 'tv', status: 'Manutenção', battery: 100, cpu: 52.8, memory: 78.4, uptime: '00d 04h' },
  { id: 9, name: 'Galaxy Buds2 Pro', model: 'SM-R510N', category: 'audio', status: 'Online', battery: 73.2, cpu: 3.5, memory: 15.9, uptime: '05d 12h' },
  { id: 10, name: 'Galaxy Z Fold 5', model: 'SM-F946B', category: 'smartphone', status: 'Online', battery: 55.4, cpu: 31.7, memory: 60.2, uptime: '09d 07h' },
  { id: 11, name: 'Galaxy Z Flip 5', model: 'SM-F731B', category: 'smartphone', status: 'Offline', battery: 0, cpu: 0, memory: 0, uptime: '00d 00h' },
  { id: 12, name: 'Galaxy Book3 Pro', model: 'NP960XFG', category: 'laptop', status: 'Online', battery: 80.5, cpu: 27.3, memory: 51.9, uptime: '03d 10h' },
];

const STATUSES = ['Online', 'Online', 'Online', 'Offline', 'Manutenção'];
let searchTerm = '';
let filterStatus = 'Todos';

const elements = {
  clock: document.getElementById('clockDisplay'),
  grid: document.getElementById('deviceGrid'),
  empty: document.getElementById('emptyState'),
  emptyTerm: document.getElementById('emptyTerm'),
  refreshBtn: document.getElementById('refreshBtn'),
  searchInput: document.getElementById('searchInput'),
  filters: document.querySelectorAll('.filter-btn'),
  stats: {
    total: document.getElementById('statTotal'),
    online: document.getElementById('statOnline'),
    offline: document.getElementById('statOffline'),
    maint: document.getElementById('statMaint')
  }
};

/** Helpers de UI */
const getStatusColor = (val, type) => {
  if (type === 'battery') return val > 50 ? '#00e5a0' : val > 20 ? '#ffb800' : '#ff3b5c';
  if (type === 'cpu') return val < 40 ? '#4f6ef7' : val < 75 ? '#ffb800' : '#ff3b5c';
  return 'var(--text-dim)';
};

/** Lógica de Relógio */
function updateClock() {
  if (!elements.clock) return;
  elements.clock.textContent = new Date().toLocaleTimeString('pt-BR', { hour12: false });
}

/** Lógica de Estatísticas */
function updateStats(visibleDevices) {
  if (!elements.stats.total) return;
  elements.stats.total.textContent = visibleDevices.length;
  elements.stats.online.textContent = visibleDevices.filter(d => d.status === 'Online').length;
  elements.stats.offline.textContent = visibleDevices.filter(d => d.status === 'Offline').length;
  if (elements.stats.maint) {
    elements.stats.maint.textContent = visibleDevices.filter(d => d.status === 'Manutenção').length;
  }
}

/** Renderização de Cards */
function createCardHTML(d) {
  const isOff = d.status === 'Offline';
  const batCol = isOff ? 'var(--text-dim)' : getStatusColor(d.battery, 'battery');
  const cpuCol = isOff ? 'var(--text-dim)' : getStatusColor(d.cpu, 'cpu');

  return `
    <div class="card-glow"></div>
    <div class="card-header">
      <div class="card-title-area">
        <div class="device-name">${d.name}</div>
        <div class="device-model">${d.model}</div>
      </div>
      <div class="status-badge">
        <div class="status-dot"></div>
        ${d.status}
      </div>
    </div>
    <div class="metrics">
      <div class="metric">
        <div class="metric-label">CPU</div>
        <div class="metric-value" style="color:${cpuCol}">${isOff ? '—' : d.cpu.toFixed(1) + '%'}</div>
      </div>
      <div class="metric">
        <div class="metric-label">Memória</div>
        <div class="metric-value" style="color:${cpuCol}">${isOff ? '—' : d.memory.toFixed(1) + '%'}</div>
      </div>
    </div>
    <div class="battery-wrap">
      <div class="battery-header">
        <span class="battery-label">Bateria</span>
        <span class="battery-pct" style="color:${batCol}">${isOff ? '—' : Math.round(d.battery) + '%'}</span>
      </div>
      <div class="battery-track">
        <div class="battery-fill" style="width:${d.battery}%; background:${batCol};"></div>
      </div>
    </div>
    <div class="card-footer">
      <span class="uptime-label">Uptime: ${d.uptime}</span>
    </div>
  `;
}

function render() {
  const visible = devices.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        d.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === 'Todos' || d.status === filterStatus;
    return matchSearch && matchStatus;
  });

  Array.from(elements.grid.children).forEach(el => el.id !== 'emptyState' && el.remove());

  if (visible.length === 0) {
    elements.empty.style.display = 'block';
    elements.emptyTerm.textContent = searchTerm || filterStatus;
  } else {
    elements.empty.style.display = 'none';
    visible.forEach((d, i) => {
      const card = document.createElement('div');
      card.className = `device-card ${d.status}`;
      card.style.animationDelay = `${i * 30}ms`;
      card.innerHTML = createCardHTML(d);
      elements.grid.appendChild(card);
    });
  }
  updateStats(visible);
}

function refreshTelemetry() {
  elements.refreshBtn?.classList.add('spinning');
  
  setTimeout(() => {
    devices.forEach(d => {
      d.status = STATUSES[Math.floor(Math.random() * STATUSES.length)];
      if (d.status === 'Offline') {
        d.battery = 0; d.cpu = 0; d.memory = 0; d.uptime = '0d 00h';
      } else {
        d.battery = parseFloat((Math.random() * (100 - 10) + 10).toFixed(1));
        d.cpu = parseFloat((Math.random() * (90 - 2) + 2).toFixed(1));
        d.memory = parseFloat((Math.random() * (85 - 15) + 15).toFixed(1));
        d.uptime = `${Math.floor(Math.random() * 30)}d ${Math.floor(Math.random() * 24)}h`;
      }
    });
    render();
    elements.refreshBtn?.classList.remove('spinning');
  }, 500);
}

/** Inicialização */
function init() {
  updateClock();
  setInterval(updateClock, 1000);

  elements.refreshBtn?.addEventListener('click', refreshTelemetry);
  elements.searchInput?.addEventListener('input', e => {
    searchTerm = e.target.value;
    render();
  });

  elements.filters.forEach(btn => {
    btn.addEventListener('click', () => {
      elements.filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterStatus = btn.dataset.filter || 'Todos';
      render();
    });
  });

  render();
}

document.addEventListener('DOMContentLoaded', init);