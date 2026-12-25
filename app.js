const hours = [
  ['5:00', 172, 'Hmla a ticho. Dobré na krajinu, keď ešte všetci spia.', 'Kamenné mólo v rannej hmle'],
  ['8:00', 128, 'Mäkké ranné svetlo. Dobré na rodiny s malými deťmi.', 'Jazero s trstinou a horami v rannom svetle'],
  ['12:00', 54, 'Ostré slnko a silné farby. Dobré na mestá a oblohu.', 'Skalnatý vrch pod modrou oblohou s oblakmi'],
  ['18:00', 177, 'Nízke teplé slnko. Najlepší čas na portréty a páry.', 'Turista s batohom v horskej doline v zlatom svetle'],
  ['20:00', 195, 'Zapínajú sa lampy. Dobré na večerné prechádzky mestom.', 'Ulička so svetelnými reťazami pri západe slnka'],
  ['23:00', 84, 'Tma a svetlá mesta. Treba statív a trochu trpezlivosti.', 'Osvetlený most v noci']
];
const shots = [
  [70, 'Alej stromov v hmle'], [11, 'Rieka v rannom opare'], [109, 'Slnečné lúče v tráve pri strome'],
  [200, 'Ryšavá kosmatá krava na lúke'], [85, 'Traktor s balíkmi slamy na poli'],
  [133, 'Dve staré autá pred žltými bránami'], [65, 'Žena s dlhými vlasmi v protisvetle'],
  [173, 'Postava v poli pri západe slnka'], [110, 'Oranžová obloha nad lúkou'],
  [83, 'Tmavý les po západe slnka'], [122, 'Nočné mesto pri rieke'], [120, 'Hviezdna obloha nad plotom']
];
const $ = id => document.getElementById(id);
const stage = $('stage'), slider = $('hour'), pick = $('pick');
const layers = hours.map(([, id, , alt], i) => {
  if (i === 3) return stage.firstElementChild;
  const im = new Image(); im.src = `img/${id}.jpg`; im.alt = alt; stage.append(im); return im;
});
function setHour(i) {
  document.body.dataset.hour = i;
  slider.value = i; slider.setAttribute('aria-valuetext', hours[i][0]);
  layers.forEach((l, n) => { l.classList.toggle('on', n === i); l.setAttribute('aria-hidden', n !== i); });
  $('note').textContent = hours[i][2]; pick.selectedIndex = i;
}
slider.addEventListener('input', () => setHour(+slider.value));
const start = new URLSearchParams(location.search).get('h');
setHour(/^[0-5]$/.test(start) ? +start : 3);

requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));

const box = $('box'); let at = 0;
function show(i) {
  at = (i + shots.length) % shots.length;
  const im = box.querySelector('img'); im.src = `img/${shots[at][0]}.jpg`; im.alt = shots[at][1];
}
shots.forEach(([id, alt], i) => {
  const b = document.createElement('button'); b.type = 'button';
  const im = new Image(); im.src = `img/${id}-s.jpg`; im.alt = alt; b.append(im);
  b.onclick = () => { show(i); box.showModal(); }; $('grid').append(b);
});
box.onclick = e => { if (e.target.dataset.d) show(at + +e.target.dataset.d); else if ('x' in e.target.dataset) box.close(); };
box.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
$('form').onsubmit = e => { e.preventDefault(); $('sent').textContent = 'Toto je ukážka, správa sa nikam neodoslala.'; };
