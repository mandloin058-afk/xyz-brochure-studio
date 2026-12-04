
/* XYZ Brochure Studio: reads the form and generates the brochure. */
(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  const KEY = 'xyz-brochure-studio-v2';
  const SETTINGS = ['coach', 'tagline', 'phone', 'address', 'hours', 'hold', 'counsellor'];
  const STUDENT = ['name', 'wa', 'course', 'duration', 'fee', 'discount', 'timing', 'mode', 'start'];

  /* ---------- Icons ---------- */
  const ICON = {
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    trend: '<path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 13l2 2 4-4"/>'
  };

  const ic = (n, cls = '') =>
    '<svg class="ic ' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>';

  /* ---------- Helpers ---------- */
  const rupee = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const fmtDate = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const fmtLong = d => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const addMonths = (d, n) => { const x = new Date(d); x.setMonth(x.getMonth() + n); return x; };
  const toISO = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parseISO = iso => { if (!iso) return null; const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };

  function fmtTime(min) {
    let h = Math.floor(min / 60) % 24;
    const m = min % 60;
    const ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + String(m).padStart(2, '0') + ' ' + ap;
  }

  function nextMonday() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return addDays(d, ((8 - d.getDay()) % 7) || 7);
  }

  const nice = n => n.trim().replace(/\s+/g, ' ').replace(/(^|\s)(\p{Ll})/gu, (m, a, b) => a + b.toUpperCase());

  function waNumber(text) {
    const d = String(text || '').replace(/\D/g, '');
    if (d.length === 10) return '91' + d;
    if (d.length === 12 && d.startsWith('91')) return d;
    if (d.length === 11 && d.startsWith('0')) return '91' + d.slice(1);
    return '';
  }

  function parseMonths(text, fallback) {
    const m = String(text).match(/(\d+(?:\.\d+)?)/);
    if (!m) return fallback;
    let n = parseFloat(m[1]);
    const t = String(text).toLowerCase();
    if (/week/.test(t)) n /= 4.345;
    else if (/day/.test(t)) n /= 30;
    return Math.max(0.5, n);
  }

  function hash(str) {
    let h = 2166136261 >>> 0;
    for (const ch of str) {
      h ^= ch.codePointAt(0);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 1;
  }

  function barcode(seed) {
    let x = hash(seed);
    let pos = 0;
    let rects = '';
    const rnd = () => {
      x ^= x << 13;
      x >>>= 0;
      x ^= x >>> 17;
      x ^= x << 5;
      x >>>= 0;
      return x;
    };

    for (let i = 0; i < 34; i++) {
      const w = 1 + (rnd() % 3);
      if (i % 2 === 0) rects += '<rect x="' + pos + '" y="0" width="' + w + '" height="40"/>';
      pos += w;
    }

    return '<svg class="bars" viewBox="0 0 ' + pos + ' 40" preserveAspectRatio="none" aria-hidden="true">' + rects + '</svg>';
  }

  /* ---------- State ---------- */
  const state = { plan: 0, open: new Set(['m0']), docs: new Set() };
  let printing = false;

  /* ---------- Form setup ---------- */
  function fillSelect(id, items) {
    $(id).innerHTML = items.map(([v, t]) =>
      '<option value="' + esc(v) + '">' + esc(t) + '</option>'
    ).join('');
  }

  fillSelect('course', Object.keys(COURSES).map(k => [k, COURSES[k].name]));
  fillSelect('timing', TIMINGS.map((t, i) => [i, t.label]));
  fillSelect('mode', MODES.map(m => [m, m]));
  $('timing').value = '1';

  function applyCourseDefaults() {
    const c = COURSES[$('course').value];
    $('duration').value = c.months + ' months';
    $('fee').value = c.fee;
  }

  applyCourseDefaults();
  $('start').value = toISO(nextMonday());
  $('today').textContent = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  $('coach').value = INSTITUTE.name;
  $('tagline').value = INSTITUTE.tagline;
  $('phone').value = INSTITUTE.phone;
  $('address').value = INSTITUTE.address;
  $('hours').value = INSTITUTE.hours;
  $('hold').value = INSTITUTE.holdDays;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); }
    catch (e) { return {}; }
  }

  function save(patch) {
    try {
      localStorage.setItem(KEY, JSON.stringify(Object.assign(load(), patch)));
    } catch (e) {
      /* Local storage is unavailable */
    }
  }

  const stored = load();
  SETTINGS.forEach(k => {
    if (stored.settings && typeof stored.settings[k] === 'string') {
      $(k).value = stored.settings[k];
    }
  });

  $('pdfBtn').innerHTML = ic('file') + 'Save PDF';
  $('copyBtn').innerHTML = ic('copy') + 'Copy Message';
  $('waBtn').innerHTML = ic('chat') + 'Send via WhatsApp';
  $('newBtn').innerHTML = ic('plus') + 'New Student';

  /* Hide the print button in embedded previews because the print dialog is unavailable there. */
  if (window.top !== window.self) $('pdfBtn').hidden = true;

  /* ---------- Read form into one object ---------- */
  function read() {
    const v = id => $(id).value;
    const c = COURSES[v('course')];
    const dur = v('duration').trim();

    return {
      name: nice(v('name')),
      wa: v('wa').trim(),
      key: v('course'),
      course: c,
      duration: dur || c.months + ' months',
      months: parseMonths(dur, c.months),
      fee: Math.max(0, Number(v('fee')) || 0),
      discount: Math.max(0, Number(v('discount')) || 0),
      timing: TIMINGS[Number(v('timing'))] || TIMINGS[1],
      mode: v('mode'),
      start: parseISO(v('start')),
      counsellor: v('counsellor').trim(),
      coach: v('coach').trim() || 'XYZ Coaching',
      tagline: v('tagline').trim(),
      phone: v('phone').trim(),
      address: v('address').trim(),
      hours: v('hours').trim(),
      hold: Math.max(0, parseInt(v('hold'), 10) || 0)
    };
  }

  const netFee = s => Math.max(0, s.fee - s.discount);
  const coachTxt = s => s.coach;

  /* ---------- Fee plans ---------- */
  function planLines(s, n) {
    const net = netFee(s);
    const each = Math.round(net / n);
    const out = [];

    for (let i = 0; i < n; i++) {
      const amt = i === n - 1 ? net - each * (n - 1) : each;
      let when;

      if (i === 0) when = n === 1 ? 'On admission' : 'On admission (1st)';
      else when = s.start ? fmtDate(addMonths(s.start, i)) : (i + 1) + 'rd installment';

      out.push([when, amt]);
    }
    return out;
  }

  function feeHTML(s) {
    const net = netFee(s);
    const names = ['Full payment', '2 installments', '3 installments'];
    const counts = [1, 2, 3];
    const lines = planLines(s, counts[state.plan]);

    const was = s.discount > 0 && s.fee > 0
      ? '<p class="was"><s>' + rupee(s.fee) + '</s><span class="save">' + rupee(Math.min(s.discount, s.fee)) + ' discount</span></p>'
      : '';

    return '<div class="fee-top"><span class="fee-label">Course fee</span>' +
      '<p class="amt">' + (s.fee > 0 ? rupee(net) : 'Contact the counsellor') + '</p>' + was + '</div>' +
      (s.fee > 0
        ? '<div class="plans" role="radiogroup" aria-label="Payment plan">' +
          names.map((n, i) => '<button type="button" class="plan" role="radio" data-plan="' + i + '" aria-checked="' + (i === state.plan) + '">' + n + '</button>').join('') +
          '</div>' +
          '<ul class="pay">' + lines.map(l => '<li><span>' + esc(l[0]) + '</span><b>' + rupee(l[1]) + '</b></li>').join('') + '</ul>'
        : '') +
      '<p class="fee-note">Please confirm the final fee and dates with the counsellor at the time of admission.</p>';
  }

  /* ---------- Brochure sections ---------- */
  function moduleRanges(s, c) {
    const total = c.modules.reduce((a, m) => a + m.w, 0);
    const useWeeks = s.months <= 3;
    const span = useWeeks ? Math.max(2, Math.round(s.months * 4.345)) : s.months;
    const unit = useWeeks ? 'Week' : 'Month';
    let cum = 0;

    return {
      unit,
      span,
      list: c.modules.map(m => {
        const a = (cum / total) * span;
        cum += m.w;
        const b = (cum / total) * span;
        const from = Math.floor(a + 0.0001) + 1;
        const to = Math.max(from, Math.ceil(b - 0.0001));

        return {
          from,
          to,
          left: (a / span) * 100,
          width: ((b - a) / span) * 100,
          label: unit + ' ' + (from === to ? from : from + ' to ' + to)
        };
      })
    };
  }

  /* ---------- Hero and admission pass ---------- */
  function heroHTML(s, animate) {
    const c = s.course;
    const words = c.name.toUpperCase().split(/\s+/);
    const last = words.pop();

    return '<section class="hero' + (animate ? ' enter' : '') + '" aria-label="Course">' +
      '<p class="eyebrow"><span class="logo"><i>' + esc((s.coach[0] || 'X').toUpperCase()) + '</i>' + esc(s.coach) + '</span></p>' +
      '<h2 class="h-title">' + (words.length ? '<span>' + esc(words.join(' ')) + '</span>' : '') + '<em>' + esc(last) + '</em></h2>' +
      '<p class="h-sub">' + esc(s.duration) + ' course &middot; ' + esc(c.level) + '</p>' +
      '<i class="rule" aria-hidden="true"></i>' +
      '<div class="hero-art">' + XYZArt.hero() + '</div>' +
      '<div class="hero-bar">' +
        '<div><small>Duration</small><b>' + esc(s.duration) + '</b></div>' +
        '<div><small>Level</small><b>' + esc(c.level) + '</b></div>' +
        '<div><small>Course code</small><b>' + esc(c.code) + '</b></div>' +
      '</div>' +
    '</section>';
  }

  function passHTML(s, animate) {
    const c = s.course;
    const d = new Date();
    const yymmdd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const initials = (s.coach.split(/\s+/)[0] || 'XYZ').toUpperCase().slice(0, 4);
    const stu3 = s.name.replace(/[^\p{L}]/gu, '').slice(0, 3).toUpperCase() || 'STU';
    const passNo = initials + '-' + yymmdd + '-' + stu3;
    const mon = s.start ? s.start.toLocaleDateString('en-US', { month: 'short' }).toUpperCase() + String(s.start.getFullYear()).slice(2) : 'NEW';
    const batchCode = c.code + '-' + mon;
    const nm = s.name || 'Enter name';
    const cls = 'stu' + (!s.name ? ' empty' : '') + (nm.length > 16 ? ' long' : nm.length > 10 ? ' mid' : '');
    const holdTill = s.hold > 0 ? addDays(d, s.hold).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '';

    const meta = [];
    meta.push(['Batch timing', s.timing.label]);
    meta.push(['Start date', s.start ? fmtLong(s.start) : 'To be announced soon']);
    meta.push(['Mode', s.mode]);
    meta.push([s.counsellor ? 'Counsellor' : 'Duration', s.counsellor || s.duration]);

    return '<div class="pass-wrap"><section class="pass' + (animate ? ' enter' : '') + '" aria-label="Admission pass">' +
      '<div class="pass-main">' +
        '<div class="pass-top"><span class="coach">' + esc(coachTxt(s)) + '</span><span class="tag">Admission Pass</span></div>' +
        '<p class="hello">Welcome,</p>' +
        '<h2 class="' + cls + '">' + esc(nm) + '</h2>' +
        '<p class="pcourse">' + esc(c.name) + '</p>' +
        '<dl class="pmeta">' + meta.map(m => '<div><dt>' + m[0] + '</dt><dd>' + esc(m[1]) + '</dd></div>').join('') + '</dl>' +
      '</div>' +
      '<div class="stub"><i class="notch t"></i><i class="notch b"></i>' +
        '<div class="sinfo"><span class="code">' + esc(batchCode) + '</span><small>Batch code</small><small>Pass ' + esc(passNo) + '</small></div>' +
        barcode(passNo + c.name) +
        (holdTill ? '<div class="stamp"><div><b>Seat reserved</b>' + esc(holdTill) + '</div></div>' : '<div></div>') +
      '</div>' +
    '</section></div>';
  }

  /* ---------- Course at a glance ---------- */
  function factsHTML(s) {
    const c = s.course;
    const rows = [
      ['Duration', s.duration, 'clock'],
      ['Mode', s.mode, 'laptop'],
      ['Batch timing', s.timing.label, 'clock'],
      ['Batch starts', s.start ? fmtLong(s.start) : 'To be announced soon', 'calendar'],
      ['Level', c.level, 'trend'],
      ['Who is this for?', c.forWho, 'users']
    ];

    return '<section class="sec"><div class="sec-head"><h3>' + esc(c.name) + ', <b>at a glance</b></h3></div>' +
      '<div class="blackcard"><p>' + esc(c.blurb) + '</p></div></section>' +
      '<section class="stats"><div class="tiles">' +
        rows.map(r => '<div class="tile"><span class="ti">' + ic(r[2]) + '</span><div><b>' + esc(r[1]) + '</b><small>' + r[0] + '</small></div></div>').join('') +
      '</div></section>' +
      '<section class="sec"><div class="sec-head"><h3>Course <b>fee</b></h3></div>' +
        '<div class="fee" id="feeBox">' + feeHTML(s) + '</div></section>';
  }

  /* ---------- Syllabus timeline and table ---------- */
  function syllabusHTML(s) {
    const c = s.course;
    const r = moduleRanges(s, c);
    const ticks = Array.from({ length: Math.min(r.span, 12) }, (_, i) =>
      '<span>' + (r.unit === 'Month' ? 'M' : 'W') + (i + 1) + '</span>'
    ).join('');

    const peak = c.roles && c.roles[0] ? c.roles[0][0] : 'Job ready';

    const mods = c.modules.map((m, i) => {
      const k = 'm' + i;
      const g = r.list[i];

      return '<details class="mod" data-k="' + k + '"' + (state.open.has(k) ? ' open' : '') + '>' +
        '<summary><span class="mnum">' + (i + 1) + '</span>' +
          '<span class="mname"><b>' + esc(m.t) + '</b><small>' + g.label + '</small></span>' +
          '<span class="mbar" aria-hidden="true"><i style="left:' + g.left.toFixed(1) + '%;width:' + g.width.toFixed(1) + '%"></i></span>' + ic('chev', 'chev') + '</summary>' +
        '<ul class="topics">' + m.topics.map(t => '<li>' + ic('check') + '<span>' + esc(t) + '</span></li>').join('') + '</ul></details>';
    }).join('');

    return '<section class="sec"><div class="sec-head"><h3>What will you learn, <b>' + esc(s.name || 'you') + '?</b></h3>' +
      '<p>' + c.modules.length + ' modules covered in ' + esc(s.duration) + '. The timeline below shows when each module will be covered. Open a module to view its topics.</p></div>' +
      '<div class="mountain">' + XYZArt.mountain(c.modules.map((m, i) => ({ name: m.t, label: r.list[i].label })), peak) + '</div>' +
      '<div class="thead" aria-hidden="true"><span></span><span>Module</span><div class="scale-t">' + ticks + '</div><span></span></div>' +
      '<div class="mods">' + mods + '</div></section>';
  }

  /* ---------- Daily schedule ---------- */
  function dayHTML(s) {
    let t = s.timing.start;
    const segs = DAY_PLAN.map(p => {
      const a = t;
      t += p.minutes;
      return { p, a, b: t };
    });

    const total = DAY_PLAN.reduce((a, p) => a + p.minutes, 0);

    return '<section class="sec"><div class="sec-head"><h3>A day <b>at a glance</b></h3>' +
      '<p>Schedule for the ' + esc(s.timing.label) + ' batch. These activities are covered in ' + total + ' minutes.</p></div>' +
      '<div class="notes">' + segs.map(x => '<div class="note ' + x.p.key + '"><i class="pin"></i><span class="time">' + fmtTime(x.a) + ' to ' + fmtTime(x.b) + '</span>' +
        '<b>' + esc(x.p.name) + '</b><p>' + esc(x.p.note) + '</p><em>' + x.p.minutes + 'm</em></div>').join('') + '</div>' +
      '<div class="daybar" role="img" aria-label="Daily schedule">' +
        segs.map(x => '<div class="seg ' + x.p.key + '" style="flex:' + x.p.minutes + '">' + x.p.minutes + 'm</div>').join('') + '</div></section>';
  }

  function careerHTML(s) {
    const c = s.course;

    return '<section class="sec"><div class="sec-head"><h3>After the course, <b>what comes next?</b></h3><p>Explore potential job roles and the tools you will learn.</p></div>' +
      '<div class="two"><div><h4 class="sub">Job Roles</h4><div>' +
        c.roles.map(r => '<div class="role"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>').join('') + '</div>' +
        '<p class="fine">These are estimated entry-level salary ranges. They may vary depending on the company, city, and skill level.</p></div>' +
      '<div class="toolbox"><h4 class="sub">Tools and Skills</h4><div class="chips">' +
        c.tools.map(t => '<span class="chip">' + esc(t) + '</span>').join('') + '</div></div></div>' +
      '<div class="project"><b>' + ic('clipboard') + 'Your Final Project</b><span>' + esc(c.project) + '</span></div></section>';
  }

  function whyHTML(s) {
    return '<section class="sec"><div class="sec-head"><h3>Why choose <b>' + esc(s.coach) + '?</b></h3></div><ul class="why">' +
      WHY.map(w => '<li><span class="ico">' + ic(w.icon) + '</span><b>' + esc(w.t) + '</b><p>' + esc(w.d) + '</p></li>').join('') + '</ul></section>';
  }

  function admissionHTML(s) {
    const hold = s.hold > 0
      ? 'Your seat will remain reserved until ' + fmtDate(addDays(new Date(), s.hold)) + '.'
      : 'Please contact the counsellor to reserve your seat.';

    const steps = [
      ['Meet the counsellor', 'Confirm the course, batch, and fee. You can attend a demo class first.'],
      ['Submit the documents', 'Refer to the checklist on the right.'],
      ['Pay the first installment', hold],
      ['Join the batch', (s.start ? fmtLong(s.start) : 'Batch date') + ' — classes begin.']
    ];

    return '<section class="sec"><div class="sec-head"><h3>How to <b>Enroll</b></h3><p>Complete these four steps to secure your seat.</p></div>' +
      '<div class="stairs">' + XYZArt.stairs() + '</div>' +
      '<div class="two"><ol class="steps">' +
        steps.map((x, i) => '<li><span class="n">' + (i + 1) + '</span><div><b>' + x[0] + '</b><p>' + esc(x[1]) + '</p></div></li>').join('') + '</ol>' +
      '<div><h4 class="sub">Documents to Bring</h4><div class="docs">' +
        DOCS.map((d, i) => '<label><input type="checkbox" data-doc="' + i + '"' + (state.docs.has(i) ? ' checked' : '') + '>' + esc(d) + '</label>').join('') +
        '<small>Check off each document as you collect it.</small></div></div></div></section>';
  }

  function faqHTML(s) {
    return '<section class="sec"><div class="sec-head"><h3>Frequently Asked <b>Questions</b></h3></div><div class="faq">' +
      FAQ.map((f, i) => '<details data-k="f' + i + '"' + (state.open.has('f' + i) ? ' open' : '') + '><summary>' + esc(f[0]) + ic('chev', 'chev') + '</summary><p>' + esc(f[1].replace('{coach}', s.coach)) + '</p></details>').join('') +
      '</div></section>';
  }

  function waLink(s) {
    const num = waNumber(s.phone);
    const text = 'Hello, my name is ' + (s.name || '') + '. I would like to enroll in ' + s.course.name + '.';
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(text);
  }

  function contactHTML(s) {
    const href = waLink(s);

    return '<section class="contact"><h3>' + esc((s.name ? s.name + ', ' : '') + 'secure your seat') + '</h3>' +
      '<p class="lede">' + esc(s.tagline ? s.tagline + '. ' : '') + 'If you have any questions, call or message us on WhatsApp.</p>' +
      (s.phone ? '<p class="big">' + esc(s.phone) + '</p>' : '') +
      '<div class="cinfo">' +
        (s.address ? '<p>' + ic('pin') + '<span>' + esc(s.address) + '</span></p>' : '') +
        (s.hours ? '<p>' + ic('clock') + '<span>' + esc(s.hours) + '</span></p>' : '') +
        (s.counsellor ? '<p>' + ic('users') + '<span>Your counsellor: ' + esc(s.counsellor) + '</span></p>' : '') +
      '</div>' +
      '<div class="cta noprint"><a class="btn primary" href="' + href + '" target="_blank" rel="noopener">' + ic('chat') + 'Reserve Your Seat on WhatsApp</a>' +
      '</div></section>' +
      '<p class="foot">Please confirm the fee, dates, and batch details with the counsellor.</p>';
  }

  function ctaBarHTML(s) {
    return '<p>Ready to start your <b>' + esc(s.course.name) + '</b> journey?</p>' +
      '<a class="btn primary" href="' + waLink(s) + '" target="_blank" rel="noopener">Reserve Your Seat</a>';
  }

  /* ---------- Render ---------- */
  function render(animate) {
    const s = read();
    $('brandName').textContent = s.coach;
    $('mark').textContent = (s.coach[0] || 'X').toUpperCase();

    $('brochure').innerHTML =
      heroHTML(s, animate) +
      passHTML(s, animate) +
      factsHTML(s) +
      syllabusHTML(s) +
      dayHTML(s) +
      careerHTML(s) +
      whyHTML(s) +
      admissionHTML(s) +
      faqHTML(s) +
      contactHTML(s);

    $('ctaBar').innerHTML = ctaBarHTML(s);
    const msg = buildMessage(s);
    $('msgBox').value = msg;

    const num = waNumber(s.wa);
    $('waBtn').href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
  }

  function buildMessage(s) {
    const c = s.course;
    const net = netFee(s);

    const lines = [
      'Hello ' + (s.name || 'there') + ',',
      'Welcome to ' + s.coach + '! Here are the details of ' + c.name + ':',
      '',
      'Duration: ' + s.duration,
      'Batch: ' + s.timing.label + ' (' + s.mode + ')',
      'Start date: ' + (s.start ? fmtLong(s.start) : 'To be announced soon'),
      'Fee: ' + (s.fee > 0
        ? rupee(net) + (s.discount > 0 ? ' (after a discount of ' + rupee(s.discount) + ')' : '')
        : 'Please contact the counsellor')
    ];

    if (s.hold > 0) {
      lines.push('Your seat is reserved until ' + fmtDate(addDays(new Date(), s.hold)) + '.');
    }

    lines.push(
      '',
      s.phone ? 'For more information, call: ' + s.phone : 'For more information, please contact us.',
      s.counsellor ? '- ' + s.counsellor + ', ' + s.coach : '- ' + s.coach
    );

    return lines.join('\n');
  }

  /* ---------- Toast, validation, recent ---------- */
  let toastTimer;

  function toast(m) {
    const t = $('toast');
    t.textContent = m;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2800);
  }

  function needName() {
    const bad = !$('name').value.trim();
    $('name').setAttribute('aria-invalid', String(bad));
    $('nameErr').hidden = !bad;

    if (bad) {
      $('name').focus();
      toast('Please enter the student name.');
    }

    return !bad;
  }

  function renderRecent() {
    const list = (load().recent || []);
    const box = $('recent');
    box.hidden = list.length === 0;

    if (!list.length) return;

    box.innerHTML = '<p><span>Recent brochures</span><button type="button" class="clear" id="clearRecent">Clear</button></p><ul>' +
      list.map((r, i) =>
        '<li><button type="button" data-recent="' + i + '">' +
        esc(r.v.name) + '<small>' +
        esc(COURSES[r.v.course] ? COURSES[r.v.course].name : '') +
        '</small></button></li>'
      ).join('') + '</ul>';
  }

  function remember() {
    const v = {};
    STUDENT.forEach(k => { v[k] = $(k).value; });

    if (!v.name.trim()) return;

    const list = (load().recent || []).filter(r =>
      r.v.name.toLowerCase() !== v.name.toLowerCase() || r.v.course !== v.course
    );

    list.unshift({ v });
    save({ recent: list.slice(0, 6) });
    renderRecent();
  }

  function persistSettings() {
    const settings = {};
    SETTINGS.forEach(k => { settings[k] = $(k).value; });
    save({ settings });
  }

  /* ---------- Events ---------- */
  $('form').addEventListener('input', e => {
    if (SETTINGS.includes(e.target.id)) persistSettings();

    if (e.target.id === 'name' && e.target.value.trim()) {
      e.target.setAttribute('aria-invalid', 'false');
      $('nameErr').hidden = true;
    }

    render(false);
  });

  $('form').addEventListener('change', e => {
    if (e.target.id === 'course') {
      applyCourseDefaults();
      state.open = new Set(['m0']);
      render(true);
    } else if (e.target.id === 'name') {
      render(true);
    }
  });

  $('form').addEventListener('submit', e => e.preventDefault());

  $('brochure').addEventListener('click', e => {
    const b = e.target.closest('[data-plan]');
    if (!b) return;

    state.plan = Number(b.dataset.plan);
    $('feeBox').innerHTML = feeHTML(read());

    const again = $('feeBox').querySelector('[data-plan="' + state.plan + '"]');
    if (again) again.focus();
  });

  $('brochure').addEventListener('change', e => {
    if (e.target.dataset.doc === undefined) return;

    const i = Number(e.target.dataset.doc);
    e.target.checked ? state.docs.add(i) : state.docs.delete(i);
  });

  $('brochure').addEventListener('toggle', e => {
    const k = e.target.dataset && e.target.dataset.k;
    if (!k || printing) return;

    e.target.open ? state.open.add(k) : state.open.delete(k);
  }, true);

  $('seeBtn').addEventListener('click', () => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('brochure').scrollIntoView({
      behavior: calm ? 'auto' : 'smooth',
      block: 'start'
    });
  });

  $('newBtn').addEventListener('click', () => {
    $('name').value = '';
    $('wa').value = '';
    $('discount').value = '0';
    $('course').selectedIndex = 0;

    $('name').setAttribute('aria-invalid', 'false');
    $('nameErr').hidden = true;

    applyCourseDefaults();
    $('start').value = toISO(nextMonday());

    state.plan = 0;
    state.open = new Set(['m0']);
    state.docs = new Set();

    render(true);
    $('name').focus();
  });

  $('copyBtn').addEventListener('click', () => {
    if (!needName()) return;

    const text = $('msgBox').value;

    const fallback = () => {
      $('msgWrap').hidden = false;
      $('msgBox').focus();
      $('msgBox').select();
      toast('Unable to copy. The message has been selected; please copy it manually.');
    };

    remember();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => toast('Message copied successfully.'),
        fallback
      );
    } else {
      fallback();
    }
  });

  $('waBtn').addEventListener('click', e => {
    if (!needName()) {
      e.preventDefault();
      return;
    }

    remember();

    if (!waNumber($('wa').value)) {
      toast('No number entered. Please select a contact in WhatsApp.');
    }
  });

  $('pdfBtn').addEventListener('click', () => {
    if (needName()) {
      remember();
      window.print();
    }
  });

  $('recent').addEventListener('click', e => {
    if (e.target.id === 'clearRecent') {
      save({ recent: [] });
      renderRecent();
      return;
    }

    const b = e.target.closest('[data-recent]');
    if (!b) return;

    const r = (load().recent || [])[Number(b.dataset.recent)];
    if (!r) return;

    STUDENT.forEach(k => { $(k).value = r.v[k]; });

    state.plan = 0;
    state.open = new Set(['m0']);
    state.docs = new Set();

    render(true);
    toast(r.v.name + "'s brochure has been opened");
  });

  window.addEventListener('beforeprint', () => {
    printing = true;
    document.querySelectorAll('#brochure details').forEach(d => {
      d.open = true;
    });
  });

  window.addEventListener('afterprint', () => {
    render(false);
    setTimeout(() => { printing = false; }, 400);
  });

  renderRecent();
  render(true);
})();
