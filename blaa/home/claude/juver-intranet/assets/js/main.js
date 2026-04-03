// ─── SIDEBAR TOGGLE ───
(function () {
  const toggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (toggle) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('open');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    });
  }

  // Mark active nav link
  const links = document.querySelectorAll('.sidebar-nav a');
  const currentPath = window.location.pathname.split('/').pop();
  links.forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

// ─── LIVE CLOCK ───
function updateClock() {
  const el = document.getElementById('live-clock');
  if (!el) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  el.textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();

// ─── GREETING ───
function setGreeting() {
  const el = document.getElementById('greeting-text');
  if (!el) return;
  const hour = new Date().getHours();
  let greeting = '¡Buenos días';
  if (hour >= 14 && hour < 20) greeting = '¡Buenas tardes';
  else if (hour >= 20 || hour < 6) greeting = '¡Buenas noches';
  el.textContent = greeting + ', Bea Cuevas!';
}
setGreeting();

// ─── FICHAJE ───
(function () {
  const btn = document.getElementById('fichar-btn');
  const timerEl = document.getElementById('fichar-timer');
  if (!btn || !timerEl) return;

  let isWorking = false;
  let startTime = null;
  let elapsed = 0;
  let interval = null;

  btn.addEventListener('click', () => {
    if (!isWorking) {
      isWorking = true;
      startTime = Date.now() - elapsed;
      btn.textContent = 'Parar';
      btn.style.background = '#ef4444';
      interval = setInterval(() => {
        elapsed = Date.now() - startTime;
        const totalSeconds = Math.floor(elapsed / 1000);
        const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
        const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
        const s = String(totalSeconds % 60).padStart(2, '0');
        timerEl.textContent = `${h}:${m}:${s}`;
      }, 1000);
    } else {
      isWorking = false;
      clearInterval(interval);
      btn.textContent = 'Fichar';
      btn.style.background = '';
    }
  });
})();

// ─── CALENDAR ───
(function () {
  const calEl = document.getElementById('mini-calendar');
  if (!calEl) return;

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const dayNames = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

  function renderCalendar(y, m) {
    const firstDay = new Date(y, m, 1).getDay(); // 0=Sun
    const adjustedFirst = (firstDay === 0) ? 6 : firstDay - 1; // Mon first
    const daysInMonth = new Date(y, m + 1, 0).getDate();

    let html = `<div class="cal-header">
      <button onclick="prevMonth()" class="cal-nav">&#8249;</button>
      <span>${monthNames[m]} ${y}</span>
      <button onclick="nextMonth()" class="cal-nav">&#8250;</button>
    </div>
    <div class="cal-grid">`;

    dayNames.forEach(d => { html += `<div class="cal-day-name">${d}</div>`; });

    for (let i = 0; i < adjustedFirst; i++) {
      html += `<div class="cal-cell empty"></div>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = (d === today.getDate() && m === today.getMonth() && y === today.getFullYear());
      html += `<div class="cal-cell${isToday ? ' today' : ''}">${d}</div>`;
    }

    html += `</div>`;
    calEl.innerHTML = html;
  }

  let currentYear = year;
  let currentMonth = month;

  window.prevMonth = function () {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar(currentYear, currentMonth);
  };
  window.nextMonth = function () {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderCalendar(currentYear, currentMonth);
  };

  renderCalendar(currentYear, currentMonth);
})();

// ─── LUCIDE ICONS ───
if (typeof lucide !== 'undefined') lucide.createIcons();
