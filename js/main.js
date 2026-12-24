(() => {
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav-links]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  let toast = document.getElementById('pf-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'pf-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  let tId;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(tId);
    tId = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  // Homepage Goal Recommender
  const goalOut = document.getElementById('goal-output');
  if (goalOut) {
    const GOALS = {
      cut: { title: 'Metabolic Shred (8 Weeks)', split: '4x HIIT + 2x Full-Body Strength', cals: '−400 kcal/day deficit · High Protein', coach: 'Coach Vikram · Turf & Conditioning Zone' },
      bulk: { title: 'Hypertrophy Forge (12 Weeks)', split: '5x Push-Pull-Legs Progressive Overload', cals: '+250 kcal lean surplus · 1.8g/kg Protein', coach: 'Coach Arjun · Olympic Lifting Arena' },
      athletic: { title: 'Hybrid Engine & Mobility', split: '3x Compound Strength + 2x Boxing / Mobility', cals: 'Maintenance Fuel · Hydration Focus', coach: 'Coach Rhea · Functional Performance Lab' },
    };
    function renderGoal(key) {
      const g = GOALS[key];
      if (!g) return;
      goalOut.innerHTML = `
        <strong style="font-family:var(--font-display);font-size:1.15rem;color:#fb923c;">${g.title}</strong>
        <p style="font-size:0.86rem;color:#d4d4d8;margin-top:6px;"><strong>Weekly Split:</strong> ${g.split}</p>
        <p style="font-size:0.84rem;color:#a1a1aa;margin-top:4px;"><strong>Nutrition:</strong> ${g.cals}</p>
        <p style="font-size:0.82rem;color:#84cc16;margin-top:8px;font-weight:600;">${g.coach}</p>
      `;
    }
    document.querySelectorAll('[data-goal]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-goal]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      renderGoal(b.getAttribute('data-goal'));
    }));
    renderGoal('cut');
  }

  // Programs Weekly Schedule Filter + Reserve Toggle
  const schedList = document.getElementById('schedule-list');
  if (schedList) {
    const CLASSES = [
      { id: 'c1', day: 'Mon', time: '06:30 AM', name: 'Barbell Strength Foundations', cat: 'Strength', coach: 'Arjun Rawat', spots: 4, dur: '60 min' },
      { id: 'c2', day: 'Mon', time: '06:00 PM', name: 'Metcon Turf HIIT 45', cat: 'HIIT', coach: 'Vikram Singh', spots: 6, dur: '45 min' },
      { id: 'c3', day: 'Tue', time: '07:00 AM', name: 'Athletic Mobility & Flow', cat: 'Mobility', coach: 'Rhea Kapoor', spots: 8, dur: '50 min' },
      { id: 'c4', day: 'Tue', time: '07:00 PM', name: 'Boxing Conditioning & Bag Work', cat: 'Boxing', coach: 'Kabir Khan', spots: 3, dur: '55 min' },
      { id: 'c5', day: 'Wed', time: '06:30 AM', name: 'Upper/Lower Hypertrophy Lab', cat: 'Strength', coach: 'Arjun Rawat', spots: 5, dur: '60 min' },
      { id: 'c6', day: 'Thu', time: '06:30 PM', name: 'Sled & Kettlebell Engine', cat: 'HIIT', coach: 'Vikram Singh', spots: 7, dur: '45 min' },
      { id: 'c7', day: 'Fri', time: '07:00 PM', name: 'Fight Fit Boxing Circuit', cat: 'Boxing', coach: 'Kabir Khan', spots: 5, dur: '55 min' },
      { id: 'c8', day: 'Sat', time: '08:30 AM', name: 'Saturday Team Turf Burn', cat: 'HIIT', coach: 'Vikram & Rhea', spots: 9, dur: '60 min' },
      { id: 'c9', day: 'Sun', time: '09:00 AM', name: 'Deep Stretch & Recovery Yoga', cat: 'Mobility', coach: 'Rhea Kapoor', spots: 11, dur: '60 min' },
    ];
    let fDay = 'All';
    let fCat = 'All';
    const booked = new Set();

    function renderSched() {
      const items = CLASSES.filter((c) => (fDay === 'All' || c.day === fDay) && (fCat === 'All' || c.cat === fCat));
      if (!items.length) {
        schedList.innerHTML = '<div class="class-row"><p style="color:var(--ink-muted);">No sessions on this filter—switch day or workout type.</p></div>';
        return;
      }
      schedList.innerHTML = items.map((c) => {
        const isBooked = booked.has(c.id);
        return `
          <div class="class-row">
            <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
              <div>
                <span class="tag tag-orange">${c.day}</span>
                <div class="class-time" style="margin-top:4px;">${c.time}</div>
              </div>
              <div>
                <strong style="font-size:1.04rem;display:block;">${c.name}</strong>
                <span style="font-size:0.84rem;color:var(--ink-muted);">${c.cat} · ${c.dur} · Coach ${c.coach} · ${isBooked ? c.spots - 1 : c.spots} spots left</span>
              </div>
            </div>
            <button type="button" class="btn btn-sm ${isBooked ? 'btn-dark' : 'btn-primary'}" data-book="${c.id}">
              ${isBooked ? 'Spot Reserved ✓' : 'Reserve Spot'}
            </button>
          </div>
        `;
      }).join('');
    }

    schedList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-book]');
      if (!btn) return;
      const id = btn.getAttribute('data-book');
      if (booked.has(id)) { booked.delete(id); showToast('Reservation released'); }
      else { booked.add(id); showToast('Class spot reserved for your trial!'); }
      renderSched();
    });
    document.querySelectorAll('[data-day]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-day]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active'); fDay = b.getAttribute('data-day'); renderSched();
    }));
    document.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-cat]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active'); fCat = b.getAttribute('data-cat'); renderSched();
    }));
    renderSched();
  }

  // Pricing Billing Toggle + Free 3-Day Trial Pass
  const billingBtns = document.querySelectorAll('[data-billing]');
  if (billingBtns.length) {
    const RATES = {
      monthly:   { starter: 1999, pro: 3299, elite: 5999, note: 'Billed monthly · Cancel anytime' },
      quarterly: { starter: 1699, pro: 2799, elite: 5199, note: 'Billed quarterly · Save 15%' },
      annual:    { starter: 1399, pro: 2299, elite: 4299, note: 'Billed annually · Save 30% + Free InBody Scan' },
    };
    function updateBilling(cycle) {
      const r = RATES[cycle];
      document.getElementById('p-starter').textContent = `₹${r.starter.toLocaleString('en-IN')}`;
      document.getElementById('p-pro').textContent = `₹${r.pro.toLocaleString('en-IN')}`;
      document.getElementById('p-elite').textContent = `₹${r.elite.toLocaleString('en-IN')}`;
      document.querySelectorAll('[data-billing-note]').forEach((el) => { el.textContent = r.note; });
    }
    billingBtns.forEach((b) => b.addEventListener('click', () => {
      billingBtns.forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      updateBilling(b.getAttribute('data-billing'));
    }));
    updateBilling('quarterly');
  }

  const trialForm = document.getElementById('trial-form');
  if (trialForm) {
    let passCopy = '';
    trialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('tr-name').value.trim();
      const goal = document.getElementById('tr-goal').value;
      const slot = document.getElementById('tr-slot').value;
      const code = 'PF-PASS-' + Math.floor(1000 + Math.random() * 9000);
      document.getElementById('tr-code').textContent = code;
      document.getElementById('tr-details').innerHTML = `
        <strong>Member:</strong> ${name}<br>
        <strong>Focus:</strong> ${goal} · <strong>Preferred Slot:</strong> ${slot}<br>
        <strong>Access:</strong> 3 Consecutive Days Full Gym + 1 Group HIIT/Boxing Class + Free InBody Scan
      `;
      passCopy = `Power Fitness 3-Day Free Trial Pass\nCode: ${code}\nName: ${name}\nGoal: ${goal}\nSlot: ${slot}\nClub: Vibhuti Khand Athletic Hub, Lucknow`;
      document.getElementById('tr-pass').classList.add('show');
      showToast(`3-Day Pass ${code} activated!`);
    });
    document.getElementById('copy-tr-btn')?.addEventListener('click', () => {
      if (passCopy) navigator.clipboard?.writeText(passCopy).then(() => showToast('Trial pass copied!'));
    });
  }

  // BMI, BMR, TDEE & Macro Calculator
  const bmiForm = document.getElementById('bmi-form');
  if (bmiForm) {
    function computeFitness() {
      const gender = document.getElementById('f-gender').value;
      const age = Math.max(14, Math.min(85, Number(document.getElementById('f-age').value) || 24));
      const heightCm = Math.max(120, Math.min(230, Number(document.getElementById('f-height').value) || 174));
      const weightKg = Math.max(35, Math.min(200, Number(document.getElementById('f-weight').value) || 70));
      const activity = Number(document.getElementById('f-activity').value) || 1.55;
      const goal = document.getElementById('f-goal').value;

      const hM = heightCm / 100;
      const bmi = weightKg / (hM * hM);
      let cat = 'Healthy Range', rec = 'Hypertrophy Forge or Hybrid Engine';
      if (bmi < 18.5) { cat = 'Underweight'; rec = 'Hypertrophy Forge (Lean Surplus)'; }
      else if (bmi >= 25 && bmi < 30) { cat = 'Overweight'; rec = 'Metabolic Shred (HIIT + Strength)'; }
      else if (bmi >= 30) { cat = 'High BMI Zone'; rec = 'Guided Fat-Loss & Low-Impact Strength'; }

      // Mifflin-St Jeor BMR
      const bmr = Math.round(10 * weightKg + 6.25 * heightCm - 5 * age + (gender === 'male' ? 5 : -161));
      const tdee = Math.round(bmr * activity);
      const targetCals = goal === 'cut' ? Math.max(1300, tdee - 450) : goal === 'bulk' ? tdee + 300 : tdee;
      const proteinG = Math.round(weightKg * (goal === 'cut' ? 2.0 : 1.8));
      const fatG = Math.round((targetCals * 0.25) / 9);
      const carbsG = Math.max(60, Math.round((targetCals - proteinG * 4 - fatG * 9) / 4));

      document.getElementById('res-bmi').textContent = bmi.toFixed(1);
      document.getElementById('res-cat').textContent = cat;
      const pct = Math.max(4, Math.min(96, ((bmi - 15) / 22) * 100));
      document.getElementById('bmi-needle').style.left = `${pct}%`;

      document.getElementById('res-bmr').textContent = `${bmr.toLocaleString('en-IN')} kcal`;
      document.getElementById('res-tdee').textContent = `${tdee.toLocaleString('en-IN')} kcal`;
      document.getElementById('res-target').textContent = `${targetCals.toLocaleString('en-IN')} kcal / day`;
      document.getElementById('m-protein').textContent = `${proteinG}g`;
      document.getElementById('m-carbs').textContent = `${carbsG}g`;
      document.getElementById('m-fat').textContent = `${fatG}g`;
      document.getElementById('res-rec').textContent = `Recommended Club Track: ${rec}`;
    }

    bmiForm.addEventListener('submit', (e) => { e.preventDefault(); computeFitness(); showToast('Metrics updated!'); });
    bmiForm.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', computeFitness));
    computeFitness();
  }
})();
