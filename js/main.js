(() => {
  const toggle = document.querySelector('[data-mobile-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  let status = document.getElementById('pf-status');
  if (!status) {
    status = document.createElement('div');
    status.id = 'pf-status';
    status.className = 'status-bar';
    status.setAttribute('role', 'status');
    document.body.appendChild(status);
  }
  let tId;
  function notify(msg) {
    status.textContent = msg;
    status.classList.add('show');
    clearTimeout(tId);
    tId = setTimeout(() => status.classList.remove('show'), 2400);
  }

  // Homepage Training Split Selector
  const splitOut = document.getElementById('split-out');
  if (splitOut) {
    const SPLITS = {
      cut: { title: 'Metabolic Conditioning (8 Weeks)', freq: '4x Turf Conditioning + 2x Full-Body Barbell', target: '400 kcal daily deficit, 1.9 g/kg protein', lead: 'Coach Vikram Singh, Conditioning Floor' },
      strength: { title: 'Barbell Hypertrophy (12 Weeks)', freq: '5x Upper/Lower + Push-Pull Progressive Overload', target: '250 kcal lean surplus, 1.8 g/kg protein', lead: 'Coach Arjun Rawat, Strength Arena' },
      engine: { title: 'Hybrid Strength & Combat', freq: '3x Compound Lifting + 2x Boxing / Mobility', target: 'Maintenance calories with electrolyte tracking', lead: 'Coach Rhea Kapoor, Performance Lab' },
    };
    function showSplit(k) {
      const s = SPLITS[k];
      if (!s) return;
      splitOut.innerHTML = `
        <h3 class="h-sub" style="margin-top:16px;">${s.title}</h3>
        <dl style="margin-top:16px;display:grid;gap:8px;font-size:14px;">
          <div><dt class="mono" style="font-size:11px;color:var(--ink-3);">WEEKLY SPLIT</dt><dd>${s.freq}</dd></div>
          <div><dt class="mono" style="font-size:11px;color:var(--ink-3);">NUTRITION GUIDE</dt><dd>${s.target}</dd></div>
          <div><dt class="mono" style="font-size:11px;color:var(--ink-3);">LEAD COACH</dt><dd>${s.lead}</dd></div>
        </dl>
      `;
    }
    document.querySelectorAll('[data-split]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-split]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      showSplit(b.getAttribute('data-split'));
    }));
    showSplit('strength');
  }

  // Timetable on Programs page
  const ttEl = document.getElementById('club-timetable');
  if (ttEl) {
    const SESSIONS = [
      { id: 's1', day: 'Mon', time: '06:30', title: 'Barbell Strength Foundations', cat: 'Strength', coach: 'Arjun Rawat', dur: '60 min', spots: 4 },
      { id: 's2', day: 'Mon', time: '18:00', title: 'Turf Conditioning 45', cat: 'HIIT', coach: 'Vikram Singh', dur: '45 min', spots: 6 },
      { id: 's3', day: 'Tue', time: '07:00', title: 'Joint Mobility & Floor Flow', cat: 'Mobility', coach: 'Rhea Kapoor', dur: '50 min', spots: 8 },
      { id: 's4', day: 'Tue', time: '19:00', title: 'Heavy Bag & Footwork', cat: 'Boxing', coach: 'Kabir Khan', dur: '55 min', spots: 3 },
      { id: 's5', day: 'Wed', time: '06:30', title: 'Upper/Lower Hypertrophy Block', cat: 'Strength', coach: 'Arjun Rawat', dur: '60 min', spots: 5 },
      { id: 's6', day: 'Thu', time: '18:30', title: 'Prowler Sled & Kettlebell Circuit', cat: 'HIIT', coach: 'Vikram Singh', dur: '45 min', spots: 7 },
      { id: 's7', day: 'Fri', time: '19:00', title: 'Boxing Conditioning Intervals', cat: 'Boxing', coach: 'Kabir Khan', dur: '55 min', spots: 5 },
      { id: 's8', day: 'Sat', time: '08:30', title: 'Saturday Partner Turf Session', cat: 'HIIT', coach: 'Vikram Singh', dur: '60 min', spots: 9 },
      { id: 's9', day: 'Sun', time: '09:00', title: 'Recovery Stretch & Breathwork', cat: 'Mobility', coach: 'Rhea Kapoor', dur: '60 min', spots: 11 },
    ];
    let fDay = 'All';
    let fCat = 'All';
    const reserved = new Set();

    function renderTT() {
      const list = SESSIONS.filter((s) => (fDay === 'All' || s.day === fDay) && (fCat === 'All' || s.cat === fCat));
      if (!list.length) {
        ttEl.innerHTML = '<div class="tt-row"><span class="muted">No scheduled classes match this filter.</span></div>';
        return;
      }
      ttEl.innerHTML = list.map((s) => {
        const isRes = reserved.has(s.id);
        return `
          <div class="tt-row">
            <div class="mono"><strong>${s.day}</strong> ${s.time}</div>
            <div>
              <strong>${s.title}</strong>
              <div class="muted" style="font-size:13px;">${s.cat} · ${s.dur} · Coach ${s.coach}</div>
            </div>
            <div class="mono" style="font-size:12px;">${isRes ? s.spots - 1 : s.spots} spots open</div>
            <button type="button" class="btn btn-sm ${isRes ? 'btn-red' : 'btn-line'}" data-res="${s.id}">
              ${isRes ? 'Reserved' : 'Reserve spot'}
            </button>
          </div>
        `;
      }).join('');
    }

    ttEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-res]');
      if (!btn) return;
      const id = btn.getAttribute('data-res');
      if (reserved.has(id)) { reserved.delete(id); notify('Spot released.'); }
      else { reserved.add(id); notify('Class spot reserved.'); }
      renderTT();
    });
    document.querySelectorAll('[data-day]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-day]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active'); fDay = b.getAttribute('data-day'); renderTT();
    }));
    document.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-cat]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active'); fCat = b.getAttribute('data-cat'); renderTT();
    }));
    renderTT();
  }

  // Membership Billing Cycle + 3-Day Pass
  const cycleBtns = document.querySelectorAll('[data-cycle]');
  if (cycleBtns.length) {
    const RATES = {
      monthly:   { a: 1999, b: 3299, c: 5999, note: 'Billed monthly, 30-day notice' },
      quarterly: { a: 1699, b: 2799, c: 5199, note: 'Billed quarterly (15% lower)' },
      annual:    { a: 1399, b: 2299, c: 4299, note: 'Billed annually (30% lower)' },
    };
    function setCycle(c) {
      const r = RATES[c];
      document.getElementById('rate-a').textContent = `INR ${r.a.toLocaleString('en-IN')}`;
      document.getElementById('rate-b').textContent = `INR ${r.b.toLocaleString('en-IN')}`;
      document.getElementById('rate-c').textContent = `INR ${r.c.toLocaleString('en-IN')}`;
      document.querySelectorAll('[data-cycle-note]').forEach((el) => { el.textContent = r.note; });
    }
    cycleBtns.forEach((b) => b.addEventListener('click', () => {
      cycleBtns.forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      setCycle(b.getAttribute('data-cycle'));
    }));
    setCycle('quarterly');
  }

  const passForm = document.getElementById('pass-form');
  if (passForm) {
    let slipStr = '';
    passForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('p-name').value.trim();
      const focus = document.getElementById('p-focus').value;
      const windowSlot = document.getElementById('p-window').value;
      const code = 'PF-' + Math.floor(1000 + Math.random() * 9000);
      document.getElementById('pass-code').textContent = code;
      document.getElementById('pass-body').innerHTML = `
        <strong>Guest:</strong> ${name}<br>
        <strong>Training Focus:</strong> ${focus}<br>
        <strong>Preferred Floor Hours:</strong> ${windowSlot}<br>
        <strong>Includes:</strong> 3 consecutive days full floor access, 1 group class and 1 InBody scan
      `;
      slipStr = `Power Fitness 3-Day Trial Pass\nCode: ${code}\nGuest: ${name}\nFocus: ${focus}\nHours: ${windowSlot}\nSummit Tower Ground, Vibhuti Khand, Lucknow`;
      document.getElementById('pass-slip').classList.add('show');
      notify(`Pass ${code} issued.`);
    });
    document.getElementById('copy-pass')?.addEventListener('click', () => {
      if (slipStr) navigator.clipboard?.writeText(slipStr).then(() => notify('Pass copied to clipboard.'));
    });
  }

  // BMI, BMR & Macro Worksheet
  const macroForm = document.getElementById('macro-form');
  if (macroForm) {
    function compute() {
      const sex = document.getElementById('m-sex').value;
      const age = Math.max(14, Math.min(85, Number(document.getElementById('m-age').value) || 24));
      const hCm = Math.max(120, Math.min(230, Number(document.getElementById('m-height').value) || 175));
      const wKg = Math.max(35, Math.min(200, Number(document.getElementById('m-weight').value) || 72));
      const act = Number(document.getElementById('m-act').value) || 1.55;
      const goal = document.getElementById('m-goal').value;

      const hM = hCm / 100;
      const bmi = wKg / (hM * hM);
      let band = 'Healthy Range', track = 'Barbell Hypertrophy or Hybrid Strength';
      if (bmi < 18.5) { band = 'Underweight'; track = 'Barbell Hypertrophy (Lean Surplus)'; }
      else if (bmi >= 25 && bmi < 30) { band = 'Above Standard Range'; track = 'Metabolic Conditioning (Turf + Lifting)'; }
      else if (bmi >= 30) { band = 'High BMI Range'; track = 'Coached Conditioning and Low-Impact Strength'; }

      const bmr = Math.round(10 * wKg + 6.25 * hCm - 5 * age + (sex === 'male' ? 5 : -161));
      const tdee = Math.round(bmr * act);
      const target = goal === 'cut' ? Math.max(1300, tdee - 450) : goal === 'bulk' ? tdee + 300 : tdee;
      const protein = Math.round(wKg * (goal === 'cut' ? 2.0 : 1.8));
      const fat = Math.round((target * 0.25) / 9);
      const carbs = Math.max(60, Math.round((target - protein * 4 - fat * 9) / 4));

      document.getElementById('out-bmi').textContent = bmi.toFixed(1);
      document.getElementById('out-band').textContent = band;
      document.getElementById('bmi-mark').style.left = `${Math.max(4, Math.min(96, ((bmi - 15) / 22) * 100))}%`;
      document.getElementById('out-bmr').textContent = `${bmr.toLocaleString('en-IN')} kcal`;
      document.getElementById('out-tdee').textContent = `${tdee.toLocaleString('en-IN')} kcal`;
      document.getElementById('out-target').textContent = `${target.toLocaleString('en-IN')} kcal / day`;
      document.getElementById('out-pro').textContent = `${protein}g`;
      document.getElementById('out-carb').textContent = `${carbs}g`;
      document.getElementById('out-fat').textContent = `${fat}g`;
      document.getElementById('out-track').textContent = `Suggested track: ${track}`;
    }
    macroForm.addEventListener('submit', (e) => { e.preventDefault(); compute(); notify('Worksheet updated.'); });
    macroForm.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', compute));
    compute();
  }
})();
