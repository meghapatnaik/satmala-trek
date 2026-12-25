// Interactive route map. Day names, distances and notes come from the "Day by day" table in index.qmd.
{
const PLACES = [
 ['Waghambe',20.74312,73.96359,'Village, start of Days 1 and 2'],['Salher',20.72236,73.94546,'Days 1 and 2'],['Salota',20.72265,73.95337,'Day 2'],
 ['Saptashrungi Gad',20.3885,73.9105,'Start of Day 3'],['Markandeya',20.38497,73.92728,'Day 3'],['Jawlya',20.37458,73.95842,'Day 4'],
 ['Rawlya',20.37226,73.97143,'Day 5 passes below'],['Dhodap',20.38538,74.03092,'Day 5'],['Kanherwadi',20.36618,74.0256,'Village near Day 5'],
 ['Handa Dongar',20.37573,74.09476,'Day 6'],['Kanchana',20.37348,74.10931,'Day 6'],['Koldher',20.37917,74.17046,'Day 7'],
 ['Rajdher',20.38706,74.19379,'Day 8'],['Indrai',20.36053,74.20824,'Days 9 and 10'],
];
const COL = ['#c0392b','#d35400','#b7950b','#7d8c1a','#1e8449','#138d75','#1f77b4','#5b4bb7','#8e44ad','#b03a7a'];
const $ = id => document.getElementById(id);

// read the plan table
const rows = [...document.querySelectorAll('#tbl-days tbody tr')];
const INFO = {};
rows.forEach(r => {
  const c = [...r.cells].map(td => td.textContent.trim());
  const d = parseInt(c[0], 10);
  if (!d) return;
  INFO[d] = {from: c[1], to: c[2], km: c[3], up: c[4], t: c[5], note: c[6] || ''};
  r.tabIndex = 0; r.dataset.day = d; r.setAttribute('role', 'button');
});
const days = Object.keys(DAYS_PTS).map(Number);
const label = d => INFO[d] ? `Day ${d}: ${INFO[d].from} → ${INFO[d].to}` : `Day ${d}`;

const topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {maxZoom: 17, attribution: 'Map data © OpenStreetMap contributors, SRTM | Style © OpenTopoMap (CC BY-SA)'});
const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, attribution: '© OpenStreetMap contributors'});
const sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {maxZoom: 18, attribution: 'Imagery © Esri'});
const map = L.map('map', {layers: [topo], scrollWheelZoom: false});
L.control.layers({'Terrain': topo, 'Street map': osm, 'Satellite': sat}).addTo(map);
L.control.scale({imperial: false}).addTo(map);
const lines = {};
for (const d of days) {
  lines[d] = L.polyline(DAYS_PTS[d].map(p => [p[0], p[1]]), {color: COL[(d - 1) % COL.length], weight: 5, opacity: .9})
    .addTo(map).bindTooltip(label(d), {sticky: true}).on('click', () => show(d));
}
const pin = L.divIcon({className: 'fortpin', iconSize: [14, 14]});
for (const [n, la, lo, txt] of PLACES) L.marker([la, lo], {icon: pin, title: n}).addTo(map).bindPopup(`<b>${n}</b><br>${txt}`);
const all = L.featureGroup(Object.values(lines));

function profile(d) {
  const svg = $('prof'), W = svg.clientWidth || 600, H = 140, m = {l: 48, r: 8, t: 10, b: 22};
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  if (!d) { svg.innerHTML = ''; return; }
  const p = DAYS_PTS[d], dist = [0], r = Math.PI / 180;
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1], b = p[i];
    const h = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2;
    dist.push(dist[i - 1] + 2 * 6371 * Math.asin(Math.sqrt(h)));
  }
  const e = p.map(q => q[2]), lo = Math.floor((Math.min(...e) - 30) / 100) * 100, hi = Math.ceil((Math.max(...e) + 30) / 100) * 100, D = dist.at(-1);
  const X = v => m.l + v / D * (W - m.l - m.r), Y = v => H - m.b - (v - lo) / (hi - lo) * (H - m.t - m.b);
  const path = p.map((q, i) => `${i ? 'L' : 'M'}${X(dist[i]).toFixed(1)},${Y(q[2]).toFixed(1)}`).join('');
  const col = COL[(d - 1) % COL.length];
  svg.innerHTML = `<path d="${path}L${X(D)},${H - m.b}L${X(0)},${H - m.b}Z" fill="${col}" opacity=".18"/><path d="${path}" fill="none" stroke="${col}" stroke-width="2.5"/>` +
    [lo, Math.round((lo + hi) / 200) * 100, hi].map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" opacity=".15"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".7">${v} m</text>`).join('') +
    [0, D / 2, D].map(v => `<text x="${X(v)}" y="${H - 5}" text-anchor="${v === 0 ? 'start' : v === D ? 'end' : 'middle'}" font-size="12" fill="currentColor" opacity=".7">${v.toFixed(1)} km</text>`).join('');
}

let cur = 0;
function show(d) {
  cur = d;
  document.querySelectorAll('#daybtns button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.d === d)));
  for (const k in lines) lines[k].setStyle({opacity: !d || +k === d ? .95 : .25, weight: +k === d ? 7 : 5});
  if (d) {
    lines[d].bringToFront(); map.fitBounds(lines[d].getBounds(), {padding: [30, 30]});
    const x = INFO[d] || {};
    $('dtitle').textContent = label(d);
    $('dtext').textContent = [x.km && `${x.km} km`, x.up && `${x.up} m of climbing`, x.t && `about ${x.t} hours of walking`].filter(Boolean).join(', ') + (x.note ? `. ${x.note}` : '');
  } else {
    map.fitBounds(all.getBounds(), {padding: [20, 20]});
    $('dtitle').textContent = 'All ten days';
    $('dtext').textContent = 'Select a day to zoom in and see its height profile.';
  }
  profile(d);
}
$('daybtns').innerHTML = `<button data-d="0" aria-pressed="true">All</button>` +
  days.map(d => `<button data-d="${d}" aria-pressed="false" style="border-bottom:3px solid ${COL[(d - 1) % COL.length]}">${d}</button>`).join('');
$('daybtns').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.d); });
const goDay = r => { show(+r.dataset.day); $('map').scrollIntoView({behavior: 'smooth', block: 'center'}); };
const tbl = document.querySelector('#tbl-days');
if (tbl) {
  tbl.addEventListener('click', e => { const r = e.target.closest('tr[data-day]'); if (r) goDay(r); });
  tbl.addEventListener('keydown', e => { const r = e.target.closest('tr[data-day]'); if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); goDay(r); } });
}
const profObs = new ResizeObserver(() => profile(cur)); profObs.observe($('prof'));
show(0);
}
