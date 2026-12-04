/* XYZ Brochure Studio: All images are created here as SVG vectors. No photo or image file is required. */
(() => {
  'use strict';

  const X = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));

  const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

  /* Hero: Two students studying together on a laptop */
  function hero() {
    return '<svg class="art-hero" viewBox="0 0 420 300" role="img" aria-label="Two students studying together on a laptop" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<radialGradient id="hgGlow" cx="50%" cy="62%" r="60%"><stop offset="0" stop-color="#7a3416"/><stop offset="1" stop-color="#0b0b0d" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="hgLid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6e8ec"/><stop offset="1" stop-color="#b7bcc4"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="210" cy="175" rx="206" ry="140" fill="url(#hgGlow)"/>' +

      /* Tool chips */
      '<g font-family="ui-monospace,Menlo,Consolas,monospace" font-size="15" font-weight="700" fill="#f78d52" text-anchor="middle">' +
        '<rect x="22" y="48" width="68" height="30" rx="15" fill="rgba(242,107,33,.12)" stroke="#f26b21" stroke-width="1.5"/><text x="56" y="68">&lt;/&gt;</text>' +
        '<rect x="328" y="30" width="72" height="30" rx="15" fill="rgba(242,107,33,.12)" stroke="#f26b21" stroke-width="1.5"/><text x="364" y="50">{ }</text>' +
        '<rect x="344" y="92" width="58" height="30" rx="15" fill="rgba(242,107,33,.12)" stroke="#f26b21" stroke-width="1.5"/><text x="373" y="112">SQL</text>' +
        '<rect x="34" y="100" width="50" height="30" rx="15" fill="rgba(242,107,33,.12)" stroke="#f26b21" stroke-width="1.5"/><text x="59" y="120">Py</text>' +
      '</g>' +

      '<g fill="#f26b21"><circle cx="190" cy="40" r="3"/><circle cx="238" cy="22" r="2"/><circle cx="116" cy="40" r="2"/><circle cx="296" cy="64" r="2.5"/></g>' +

      /* Student 1 (wearing a yellow sweater) */
      '<path d="M104 160C98 116 130 106 144 108C178 108 186 140 180 182C184 212 186 236 178 256L100 256C94 226 112 200 104 160Z" fill="#241512"/>' +
      '<path d="M70 300C70 236 100 206 140 206C180 206 206 236 206 300Z" fill="#f2b531"/>' +
      '<path d="M104 172C98 200 100 230 106 248L124 248C120 222 120 196 122 176Z" fill="#241512"/>' +
      '<path d="M176 172C182 200 180 230 174 248L156 248C160 222 160 196 158 176Z" fill="#241512"/>' +
      '<rect x="130" y="184" width="20" height="28" rx="9" fill="#b87550"/>' +
      '<ellipse cx="140" cy="165" rx="30" ry="34" fill="#c98a62"/>' +
      '<path d="M108 158C114 122 152 112 174 154C152 140 128 142 108 168Z" fill="#241512"/>' +
      '<circle cx="129" cy="168" r="2.3" fill="#2a1a14"/><circle cx="151" cy="168" r="2.3" fill="#2a1a14"/>' +
      '<path d="M128 181Q140 192 152 181Q140 186 128 181Z" fill="#fff"/>' +
      '<circle cx="122" cy="178" r="5" fill="#e07a5f" opacity=".35"/><circle cx="158" cy="178" r="5" fill="#e07a5f" opacity=".35"/>' +

      /* Student 2 (wearing a green shirt and glasses) */
      '<path d="M215 300C215 238 245 208 290 208C335 208 362 238 362 300Z" fill="#3f8574"/>' +
      '<path d="M272 208L290 242L308 208Z" fill="#fff"/>' +
      '<rect x="280" y="186" width="20" height="28" rx="9" fill="#a9704b"/>' +
      '<ellipse cx="290" cy="168" rx="30" ry="34" fill="#b67b55"/>' +
      '<path d="M260 176C262 206 280 216 290 216C300 216 318 206 320 176C314 194 304 198 290 198C276 198 266 194 260 176Z" fill="#1a1210"/>' +
      '<path d="M257 166C250 118 285 108 296 110C326 112 331 140 324 166C320 146 308 134 290 134C272 134 262 146 257 166Z" fill="#14100e"/>' +
      '<circle cx="279" cy="170" r="9" fill="none" stroke="#111" stroke-width="2.4"/><circle cx="301" cy="170" r="9" fill="none" stroke="#111" stroke-width="2.4"/><path d="M288 170H292" stroke="#111" stroke-width="2.4"/>' +
      '<circle cx="279" cy="170" r="2.2" fill="#111"/><circle cx="301" cy="170" r="2.2" fill="#111"/>' +
      '<path d="M277 186Q290 200 303 186Q290 191 277 186Z" fill="#fff"/>' +

      /* Laptop (viewed from the back) */
      '<path d="M124 268L134 226Q135 222 140 222L280 222Q285 222 286 226L296 268Z" fill="url(#hgLid)"/>' +
      '<circle cx="210" cy="246" r="6" fill="#f5f6f8"/>' +
      '<rect x="104" y="266" width="212" height="9" rx="4.5" fill="#a9aeb6"/>' +

      /* Books */
      '<rect x="326" y="256" width="86" height="13" rx="2" fill="#f26b21"/><rect x="332" y="243" width="76" height="13" rx="2" fill="#fff"/><rect x="324" y="230" width="82" height="13" rx="2" fill="#f8a15f"/>' +
      '</svg>';
  }

  /* Smooth curve: A Bezier path passing smoothly through the points */
  function smooth(p) {
    let d = 'M' + p[0][0] + ' ' + p[0][1];

    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i],
        b = p[i],
        c = p[i + 1],
        e = p[i + 2] || c;

      d += ' C' +
        (b[0] + (c[0] - a[0]) / 6).toFixed(1) + ' ' +
        (b[1] + (c[1] - a[1]) / 6).toFixed(1) + ',' +
        (c[0] - (e[0] - b[0]) / 6).toFixed(1) + ' ' +
        (c[1] - (e[1] - b[1]) / 6).toFixed(1) + ',' +
        c[0] + ' ' + c[1];
    }

    return d;
  }

  /* Mountain journey: Each module is represented by a pin. items = [{name, label}] */
  function wrap2(s) {
    if (s.length <= 20) return [s];

    const w = s.split(' ');
    let best = [s, ''];
    let diff = 1e9;

    for (let i = 1; i < w.length; i++) {
      const a = w.slice(0, i).join(' '),
        b = w.slice(i).join(' ');

      if (Math.abs(a.length - b.length) < diff) {
        diff = Math.abs(a.length - b.length);
        best = [a, b];
      }
    }

    return best[1] ? [cut(best[0], 22), cut(best[1], 22)] : [cut(s, 22)];
  }

  function mountain(items, peakLabel) {
    const n = items.length;
    const top = 150,
      bot = 392;
    const pts = [];

    items.forEach((_, j) => {
      pts.push([
        j % 2 === 0 ? 250 : 282,
        n > 1 ? bot - (bot - top) * j / (n - 1) : bot
      ]);
    });

    const route = [[160, 454]].concat(pts, [[250, 72]]);
    let labels = '';

    items.forEach((it, j) => {
      const [x, y] = pts[j];
      const lines = wrap2(it.name);

      const longest = Math.max.apply(
        null,
        lines.map(l => l.length).concat([it.label.length * 0.85])
      );

      const w = Math.min(216, longest * 9.2 + 28);
      const ly = 22 + (lines.length - 1) * 20 + 21;
      const h = ly + 13;

      const bx = j % 2 === 0 ? x - 18 - w : x + 18;
      const by = y - h / 2;

      labels += '<g><rect x="' + bx + '" y="' + by + '" width="' + w + '" height="' + h + '" rx="11" fill="#fff" opacity=".97"/>' +
        lines.map((l, k) =>
          '<text x="' + (bx + 14) + '" y="' + (by + 22 + k * 20) + '" font-size="16" font-weight="800" fill="#17171b">' + X(l) + '</text>'
        ).join('') +
        '<text x="' + (bx + 14) + '" y="' + (by + ly) + '" font-size="13" font-weight="700" fill="#d9540f">' + X(it.label) + '</text></g>' +
        '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#f26b21" stroke="#fff" stroke-width="3"/>' +
        '<text x="' + x + '" y="' + (y + 5) + '" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">' + (j + 1) + '</text>';
    });

    const pl = cut(peakLabel, 22);
    const pw = Math.min(216, pl.length * 9.6 + 28);

    return '<svg class="art-mountain" viewBox="0 0 520 470" role="img" aria-label="Course journey: ' + n + ' milestones leading to a job" xmlns="http://www.w3.org/2000/svg" font-family="Mulish,system-ui,sans-serif">' +
      '<defs>' +
        '<linearGradient id="mgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfeaf6"/><stop offset="1" stop-color="#f6f9fc"/></linearGradient>' +
        '<linearGradient id="mgRock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d8db3"/><stop offset="1" stop-color="#a9bfd8"/></linearGradient>' +
        '<linearGradient id="mgMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient>' +
      '</defs>' +

      '<rect width="520" height="470" fill="url(#mgSky)"/>' +
      '<polygon points="0,470 0,330 70,262 130,300 190,206 262,300 262,470" fill="#c7d7e8" opacity=".7"/>' +
      '<polygon points="520,470 520,300 460,244 412,290 362,232 320,470" fill="#bccfe2" opacity=".8"/>' +
      '<polygon points="40,470 160,252 215,162 250,70 292,150 352,240 480,470" fill="url(#mgRock)"/>' +
      '<polygon points="250,70 292,150 352,240 480,470 350,470 314,334 272,204" fill="#0b2a47" opacity=".25"/>' +
      '<polygon points="250,70 215,162 234,150 250,178 268,150 292,150" fill="#fff"/>' +
      '<rect y="350" width="520" height="120" fill="url(#mgMist)"/>' +

      '<path d="' + smooth(route) + '" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".55"/>' +
      '<path d="' + smooth(route) + '" fill="none" stroke="#14141a" stroke-width="4" stroke-linecap="round"/>' +

      labels +

      '<g><rect x="280" y="30" width="' + pw + '" height="40" rx="11" fill="#fff"/>' +
        '<text x="' + (280 + 14) + '" y="56" font-size="16" font-weight="800" fill="#17171b">' + X(pl) + '</text>' +
        '<path d="M250 70C236 58 232 50 232 44a18 18 0 0 1 36 0C268 50 264 58 250 70Z" fill="#f26b21" stroke="#fff" stroke-width="3"/>' +
        '<rect x="241" y="38" width="18" height="12" rx="2" fill="#fff"/><rect x="246" y="35" width="8" height="4" rx="1" fill="#fff"/></g>' +

      '<g transform="translate(440 432)"><circle cx="24" cy="-34" r="7" fill="#e5533d"/><path d="M14 -26h20l-3 34h-14z" fill="#e5533d"/><circle cx="24" cy="-46" r="6" fill="#d9a07a"/><path d="M38 -22l8 44" stroke="#2a2a30" stroke-width="2.5" stroke-linecap="round"/></g>' +
      '</svg>';
  }

  /* Admission staircase: Four steps */
  function stairs() {
    let s = '';

    for (let i = 0; i < 4; i++) {
      const x = 14 + i * 74;
      const h = 46 + i * 46;
      const y = 232 - h;

      s += '<rect x="' + x + '" y="' + y + '" width="74" height="' + h + '" fill="url(#stgBody)"/>' +
        '<rect x="' + x + '" y="' + y + '" width="74" height="12" fill="url(#stgTop)"/>' +
        '<rect x="' + (x + 14) + '" y="' + (y + 26) + '" width="38" height="20" rx="5" fill="#f26b21"/>' +
        '<text x="' + (x + 33) + '" y="' + (y + 41) + '" font-size="13" font-weight="800" fill="#fff" text-anchor="middle" font-family="Oswald,sans-serif">0' + (i + 1) + '</text>';
    }

    return '<svg class="art-stairs" viewBox="0 0 320 250" role="img" aria-label="Four steps of the admission process" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<linearGradient id="stgTop" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f26b21"/><stop offset="1" stop-color="#f9a574"/></linearGradient>' +
        '<linearGradient id="stgBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece4df"/></linearGradient>' +
      '</defs>' +

      '<ellipse cx="160" cy="236" rx="152" ry="8" fill="#000" opacity=".1"/>' +
      s +

      '<path d="M273 46C259 34 255 26 255 20a18 18 0 0 1 36 0C291 26 287 34 273 46Z" fill="#f26b21"/>' +
      '<rect x="264" y="14" width="18" height="12" rx="2" fill="#fff"/><rect x="269" y="11" width="8" height="4" rx="1" fill="#fff"/>' +
      '</svg>';
  }

  window.XYZArt = { hero, mountain, stairs };
})();