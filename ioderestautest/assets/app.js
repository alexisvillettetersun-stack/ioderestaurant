document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  // Populate times on reservation page
  const timeSelect = document.getElementById('time');
  if (timeSelect) {
    const slots = buildTimeSlots();
    slots.forEach(s => {
      const opt = document.createElement('option'); opt.value = s; opt.textContent = s;
      timeSelect.appendChild(opt);
    });
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0]; if (dateInput) dateInput.min = today;
  }

  // Form UX: show status
  const form = document.getElementById('reservation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      const status = document.getElementById('reservation-status');
      status.textContent = 'Envoi en cours…';
      // Let browser submit normally; server redirects to thank-you
    });
  }
});

function buildTimeSlots() {
  const ranges = [{start:'12:00', end:'14:00'},{start:'19:30', end:'22:30'}];
  const step = 15;
  const out = [];
  for (const r of ranges) {
    let cur = toMinutes(r.start);
    const end = toMinutes(r.end);
    while (cur <= end) { out.push(toHH(cur)); cur += step; }
  }
  return out;
}
function toMinutes(h){ const [hh,mm]=h.split(':').map(Number); return hh*60+mm; }
function toHH(m){ const hh=String(Math.floor(m/60)).padStart(2,'0'); const mm=String(m%60).padStart(2,'0'); return `${hh}:${mm}`; }
