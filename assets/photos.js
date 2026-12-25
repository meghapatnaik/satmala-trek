// Fort photos, in walking order.
// To add a photo: put the .jpg in photos/, add a line to CREDITS, and add its file name to the fort in FORTS.
const CREDITS = {
 // file: [caption, photographer, licence, Wikimedia Commons file name (or a full link)]
 'salher_01.jpg':['Salher','Bhushan Kotakar','CC BY-SA 3.0','Salher_Fort.jpg'],
 'salher_02.jpg':['Summit and temple, seen from Salota','Shirishghan','CC BY-SA 4.0','Salher_fort_-_Parshuram_temple_at_the_summit-_as_seen_from_Fort_Salota.jpg'],
 'salher_03.jpg':['Salher cliffs','Sushrut.bhore','CC BY-SA 4.0','Salher_Fort_KADA.jpg'],
 'salher_04.jpg':['Ganga and Yamuna rock-cut water tanks','Krushnapsaindane','CC BY 4.0','Ganga_and_Yamuna_water_tanks_at_Salher_Fort_Maharashtra_01.jpg'],
 'salher_05.jpg':['View from the top','Sushrut.bhore','CC BY-SA 4.0','Salher_fort_Top_View.jpg'],
 'salher_06.jpg':['Passage between rock walls','Ccmarathe','CC BY-SA 3.0','Salher_Fort1.jpg'],
 'salher_07.jpg':['Stone gateway','Ccmarathe','CC BY-SA 3.0','Salher_Fort2.jpg'],
 'salher_08.jpg':['Water pond on the plateau','Ccmarathe','CC BY-SA 3.0','Salher_Fort3.jpg'],
 'salota_01.jpg':['Salota','Ccmarathe','CC BY-SA 4.0','Salotafort.JPG'],
 'saptashrungi_01.jpg':['Saptashrungi Gad','Pawardharmesh031','CC BY-SA 4.0','Shree_Saptashrungi_Gad.jpg'],
 'markandeya_01.jpg':['Markandeya mountain','Андрей Коваль','CC BY 3.0','Markandeya_mountain_-_panoramio.jpg'],
 'dhodap_01.jpg':['Dhodap, seen from Saptashrungi','Андрей Коваль','CC BY 3.0','Dhodap_Fort_from_Saptashrungi_-_panoramio.jpg'],
 'dhodap_03.jpg':["Dhodap's summit pinnacle",'प्रसाद साळवे','CC BY-SA 4.0','Dhodap01.jpg'],
 'dhodap_04.jpg':['View from Dhodap','Sushrut.bhore','CC BY-SA 4.0','View_from_Dhodap_Fort.jpg'],
 'dhodap_06.jpg':['Dhodap, seen from Hatti','Bhushan Kotakar','CC BY-SA 3.0','View_of_Dhodap_from_Hatti.jpg'],
 'rajdher_01.jpg':['Rajdher','Ccmarathe','CC BY-SA 4.0','Rajdher_Fort.jpg'],
 'rajdher_02.jpg':['Rock-cut caves','Ccmarathe','CC BY-SA 4.0','Rajdher2.jpg'],
 'rajdher_03.jpg':['View from Rajdher','Ccmarathe','CC BY-SA 4.0','Rajdher3.jpg'],
 'rajdher_04.jpg':['Rock-cut steps','Ccmarathe','CC BY-SA 4.0','Rajdher4.jpg'],
 'rajdher_05.jpg':['Climbing up to Rajdher','Ccmarathe','CC BY-SA 4.0','Rajdher5.jpg'],
 'rajdher_06.jpg':['Water tank','Ccmarathe','CC BY-SA 4.0','Rajdher6.jpg'],
 'indrai_01.jpg':['Indrai','Ccmarathe','CC BY-SA 4.0','Indrai_Fort.jpg'],
 'indrai_02.jpg':['Rock-cut caves','Ccmarathe','CC BY-SA 4.0','Indrai2.jpg'],
 'indrai_03.jpg':['Row of cave openings','Ccmarathe','CC BY-SA 4.0','Indrai3.jpg'],
 'indrai_04.jpg':['Carved rock face','Ccmarathe','CC BY-SA 4.0','Indrai4.jpg'],
 'indrai_05.jpg':['Rock-cut passage','Ccmarathe','CC BY-SA 4.0','Indrai5.jpg'],
 'indrai_06.jpg':['Caves on the plateau','Ccmarathe','CC BY-SA 4.0','Indrai6.jpg'],
 'indrai_07.jpg':['Water tank on top','Ccmarathe','CC BY-SA 4.0','Indrai7.jpg'],
 'indrai_08.jpg':['On the plateau','Ccmarathe','CC BY-SA 4.0','Indrai8.jpg'],
};
const FORTS = [
 // [name, when you reach it, photo files]
 ['Salher','Days 1 and 2',['salher_01.jpg','salher_03.jpg','salher_04.jpg','salher_05.jpg','salher_06.jpg','salher_07.jpg','salher_08.jpg']],
 ['Salota','Day 2',['salota_01.jpg']],
 ['Saptashrungi Gad','Day 3 start',['saptashrungi_01.jpg']],
 ['Markandeya','Day 3',['markandeya_01.jpg']],
 ['Jawlya','Day 4',[]],
 ['Rawlya','Day 5',[]],
 ['Dhodap','Day 5',['dhodap_01.jpg','dhodap_03.jpg','dhodap_04.jpg','dhodap_06.jpg']],
 ['Handa Dongar','Day 6',[]],
 ['Kanchana','Day 6',[]],
 ['Koldher','Day 7',[]],
 ['Rajdher','Day 8',['rajdher_01.jpg','rajdher_02.jpg','rajdher_03.jpg','rajdher_04.jpg','rajdher_05.jpg','rajdher_06.jpg']],
 ['Indrai','Days 9 and 10',['indrai_01.jpg','indrai_02.jpg','indrai_03.jpg','indrai_04.jpg','indrai_05.jpg','indrai_06.jpg','indrai_07.jpg','indrai_08.jpg']],
];

{
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = p => /^https?:/.test(p) ? p : 'https://commons.wikimedia.org/wiki/File:' + encodeURI(p);
const fig = f => {
  const [cap, who, lic, page] = CREDITS[f] || [f, '', '', ''];
  const credit = page ? `<a href="${esc(link(page))}">${esc(who)}</a>` : esc(who);
  return `<figure><img loading="lazy" src="photos/${esc(f)}" alt="${esc(cap)}"><figcaption><b>${esc(cap)}</b><small>${credit}${lic ? ', ' + esc(lic) : ''}</small></figcaption></figure>`;
};
const box = document.getElementById('forts');
if (box) {
  box.innerHTML = FORTS.map(([n, d, p], i) => `<div class="fort" id="fort-${i}"><div class="top"><div><span class="d">${esc(d)}</span><h3>${esc(n)}</h3></div>
   ${p.length > 1 ? `<div class="nav-btns"><button data-f="${i}" data-dir="-1" aria-label="Previous photo of ${esc(n)}">&#8592;</button><button data-f="${i}" data-dir="1" aria-label="Next photo of ${esc(n)}">&#8594;</button></div>` : ''}</div>
   ${p.length ? `<div class="strip" tabindex="0" aria-label="Photos of ${esc(n)}">${p.map(fig).join('')}</div>` : '<p class="none">No photo yet.</p>'}</div>`).join('');
  const step = (s, dir) => s.scrollBy({left: dir * (s.querySelector('figure').offsetWidth + 14), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  box.addEventListener('click', e => { const b = e.target.closest('button[data-f]'); if (b) step(box.querySelector(`#fort-${b.dataset.f} .strip`), +b.dataset.dir); });
  box.addEventListener('keydown', e => { const s = e.target.closest('.strip'); if (s && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); step(s, e.key === 'ArrowRight' ? 1 : -1); } });
}
}
