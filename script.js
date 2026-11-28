/* ===== Datos ===== */
// Imágenes opcionales: si pones img/<id>.jpg junto a index.html, se muestran; si no, se ve el emblema.
const ANIMES = [
  {id:"titan",fx:"fx-titan",a:"#5a3b2e",b:"#1d2b3a",em:"🗡️",name:"Attack on Titan",genre:"Acción · Drama · Fantasía oscura",
   chars:["Eren","Mikasa","Armin","Levi"],
   syn:"La humanidad vive tras enormes murallas, amenazada por los titanes. Eren, Mikasa y Armin crecen entre la guerra, el miedo y el deseo de libertad. Entre tanta oscuridad brillan la lealtad, la protección y el sacrificio por quienes se quiere.",
   quote:"Aun si el mundo fuera tan duro como las murallas, buscaría la forma de volver a ti."},
  {id:"demon",fx:"fx-demon",a:"#0f5a4a",b:"#3a0f1f",em:"🌊",name:"Demon Slayer",genre:"Acción · Fantasía · Histórico",
   chars:["Tanjiro","Nezuko","Zenitsu","Inosuke"],
   syn:"Tanjiro se vuelve cazador de demonios para curar a su hermana Nezuko. Su camino está lleno de combates, pero también de ternura, familia y compasión incluso hacia sus enemigos.",
   quote:"Como Tanjiro cuida a Nezuko, así quisiera cuidar tu sonrisa."},
  {id:"solo",fx:"fx-solo",a:"#3a1470",b:"#07051a",em:"👑",name:"Solo Leveling",genre:"Acción · Fantasía · Aventura",
   chars:["Sung Jin-Woo","Cha Hae-In","Igris","Sung Jin-Ah"],
   syn:"En un mundo con portales y mazmorras, Sung Jin-Woo es el cazador más débil, hasta que obtiene el poder de subir de nivel sin límite. Lo mueve proteger a su familia y superarse cada día.",
   quote:"Subiría de nivel mil veces, solo para ser alguien digno de verte sonreír."},
  {id:"clover",fx:"fx-clover",a:"#1d5a2e",b:"#1a1440",em:"☘️",name:"Black Clover",genre:"Acción · Magia · Comedia",
   chars:["Asta","Yuno","Noelle","Yami y los Toros Negros"],
   syn:"Asta nace sin magia en un mundo donde todos la tienen, pero jamás se rinde. Junto a su rival-amigo Yuno y los Toros Negros demuestra que la perseverancia y la amistad abren cualquier puerta.",
   quote:"Contigo aprendí que rendirse nunca fue una opción cuando algo importa."},
  {id:"sins",fx:"fx-sins",a:"#8a5a12",b:"#3a1040",em:"🐉",name:"Nanatsu no Taizai",genre:"Aventura · Fantasía · Romance",
   chars:["Meliodas","Elizabeth","Ban","Diane","King"],
   syn:"Los Siete Pecados Capitales, caballeros temidos, se reúnen para salvar el reino. En el centro está el amor entre Meliodas y la princesa Elizabeth, que atraviesa el tiempo y las pruebas.",
   quote:"Si el amor de Meliodas y Elizabeth cruzó el tiempo, el cariño bonito también encuentra su camino."},
  {id:"flor",fx:"fx-flor",a:"#d46a9a",b:"#5c3d8f",em:"🌸",name:"La nobleza de las flores",genre:"Romance · Comedia · Vida escolar",
   chars:["Rintaro Tsumugi","Kaoruko Waguri"],
   syn:"Rintaro, de un instituto con fama de rudo, conoce a Kaoruko, de una academia de élite, en la pastelería de su familia. Entre pasteles y charlas sencillas nace un cariño sincero que desafía los prejuicios.",
   quote:"Hay personas que hacen florecer cualquier lugar solo con estar."},
  {id:"jjk",fx:"fx-jjk",a:"#12306a",b:"#2a0a3a",em:"🌀",name:"Jujutsu Kaisen",genre:"Acción · Sobrenatural · Drama",
   chars:["Yuji","Megumi","Nobara","Gojo"],
   syn:"Yuji Itadori entra al mundo de los hechiceros al tragar un objeto maldito. Allí se forma un vínculo fuerte con Megumi, Nobara y Gojo, basado en cuidarse y no dejar a nadie atrás.",
   quote:"No hace falta energía maldita para saber que contigo todo pesa menos."}
];
const SCENES = [
  {id:"meliodas",em:"🐷💞",a:"#ffb347",b:"#8a2be2",t:"Meliodas y Elizabeth",q:"Te encontraría en cada vida, en cada historia."},
  {id:"rintaro",em:"🌸🍰",a:"#ffd1e3",b:"#c77dff",t:"Rintaro y Kaoruko",q:"El cariño sincero florece en los lugares más simples."},
  {id:"tanjiro",em:"🎋💗",a:"#1f8a70",b:"#ff7eb6",t:"Tanjiro y Nezuko",q:"Proteger a quien quieres es la forma más pura de amar."},
  {id:"mikasa",em:"🧣💞",a:"#c0392b",b:"#2a1250",t:"Mikasa y Eren",q:"Algunos lazos se llevan puestos en el corazón."},
  {id:"asta",em:"☘️💫",a:"#2e8b57",b:"#6a4cff",t:"Asta y Noelle",q:"Juntos, hasta lo imposible se vuelve posible."},
  {id:"yuji",em:"🌀✨",a:"#3a7bd5",b:"#ff7eb6",t:"Yuji, Megumi y Nobara",q:"Nadie se queda atrás cuando hay alguien que te espera."}
];
const MESSAGES = [
  "Si tuviera que elegir mi universo favorito, elegiría uno donde pudiera coincidir contigo.",
  "Entre tantos personajes y tantas historias, hay alguien que merece ser protagonista de una historia muy bonita: tú.",
  "No necesito poderes de anime para demostrarte que eres alguien especial.",
  "Si el mundo fuera tan complicado como el de Attack on Titan, aun así buscaría la manera de encontrarme contigo.",
  "Como en Solo Leveling, cada día quiero subir de nivel, pero esta vez para ser alguien que merezca verte sonreír.",
  "Hay flores que hacen bonito un jardín y personas que hacen bonito el mundo. Tú eres una de ellas.",
  "Mi historia favorita no está en ningún anime, pero me encantaría que tuviera muchos capítulos contigo."
];
const LOVE = ["Cabe todo el cariño del mundo… y aún sobra.","Tu sonrisa es mi escena favorita.","Eres especial, Karrol. Nunca lo olvides. ❤️"];

const $ = s => document.querySelector(s);
const fx = $("#fx");

/* ===== Utilidades de partículas ===== */
function particle(txt, x, y, cls = "", dist = 80, dur = 3 + Math.random() * 2) {
  const p = document.createElement("span");
  p.className = "p " + cls; p.textContent = txt;
  p.style.cssText = `left:${x}px;top:${y}px;font-size:${14 + Math.random() * 20}px;--x:${(Math.random() - .5) * dist * 2}px;--d:${dur}s`;
  fx.appendChild(p); setTimeout(() => p.remove(), dur * 1000);
}
const hearts = (x, y, n = 6) => { for (let i = 0; i < n; i++) particle(["❤️","💗","💖","💕"][i % 4], x, y); };
// Portadas reales consultadas desde AniList; si el servicio no responde, queda el emblema de respaldo.
const imgTag = id => `<img data-anime="${id}" alt="" loading="lazy" onerror="this.remove()">`;

/* ===== Estrellas (canvas) ===== */
const cv = $("#stars"), ctx = cv.getContext("2d"); let stars = [];
function resize() {
  cv.width = innerWidth; cv.height = innerHeight;
  stars = Array.from({length: Math.min(140, innerWidth / 8)}, () => ({x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.6 + .3, o: Math.random() * 6}));
}
function draw(t) {
  ctx.clearRect(0, 0, cv.width, cv.height);
  stars.forEach(s => { ctx.globalAlpha = .35 + .65 * Math.abs(Math.sin(t / 1200 + s.o)); ctx.fillStyle = "#ffe6f2"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); });
  requestAnimationFrame(draw);
}
addEventListener("resize", resize); resize(); requestAnimationFrame(draw);

/* ===== Portada ===== */
$("#enter").onclick = e => {
  hearts(e.clientX, e.clientY, 14);
  $("#intro").classList.add("out");
  setTimeout(() => { $("#intro").hidden = true; $("#main").hidden = false; scrollTo(0, 0); observe(); }, 800);
};

/* ===== Animes ===== */
$("#animeList").innerHTML = ANIMES.map(a => `
  <article class="card ${a.fx}" style="--a:${a.a};--b:${a.b}">
    <div class="stage"><span class="em">${a.em}</span>${imgTag(a.id)}</div>
    <div><h3>${a.name}</h3><p class="tag">${a.genre}</p><p>${a.syn}</p>
      <div class="chips">${a.chars.map(c => `<span>${c}</span>`).join("")}</div>
      <q>${a.quote}</q></div>
  </article>`).join("");
async function loadAnimeCovers() {
  const query = `query ($search: String) { Media(search: $search, type: ANIME) { coverImage { extraLarge large } } }`;
  await Promise.all(ANIMES.map(async anime => {
    try {
      const response = await fetch("https://graphql.anilist.co", {method:"POST", headers:{"Content-Type":"application/json","Accept":"application/json"}, body:JSON.stringify({query,variables:{search:anime.name}})});
      if (!response.ok) return;
      const data = await response.json(), url = data.data?.Media?.coverImage?.extraLarge || data.data?.Media?.coverImage?.large;
      if (url) document.querySelectorAll(`img[data-anime="${anime.id}"]`).forEach(img => { img.src = url; img.alt = `Portada de ${anime.name}`; });
    } catch (_) { /* El diseño conserva sus emblemas si no hay conexión. */ }
  }));
}
loadAnimeCovers();
function observe() {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("show"), io.unobserve(e.target))), {threshold: .15});
  document.querySelectorAll(".card").forEach(c => io.observe(c));
}

/* ===== Galería + pantalla completa ===== */
const sceneAnime = {meliodas:"sins",rintaro:"flor",tanjiro:"demon",mikasa:"titan",asta:"clover",yuji:"jjk"};
const pic = (s, cls = "pic") => `<div class="${cls}" style="background:linear-gradient(135deg,${s.a},${s.b})">${s.em}${imgTag(sceneAnime[s.id] || s.id)}</div>`;
const sceneSearchLinks = s => {
  const query = encodeURIComponent(`${s.t} escena anime`);
  return `<div class="scene-links"><a href="https://www.tiktok.com/search?q=${query}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Ver clips en TikTok ↗</a><a href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Buscar en YouTube ↗</a></div>`;
};
$("#gallery").innerHTML = SCENES.map((s, i) => `
  <figure class="scene" data-i="${i}" tabindex="0">${pic(s)}<figcaption><b>${s.t}</b>${s.q}${sceneSearchLinks(s)}</figcaption></figure>`).join("");
function openScene(i, e) {
  const s = SCENES[i];
  $("#lbCard").innerHTML = pic(s) + `<p>${s.q}</p>`;
  $("#lightbox").hidden = false;
  if (e) hearts(e.clientX, e.clientY);
}
document.querySelectorAll(".scene").forEach(el => {
  el.onclick = e => openScene(el.dataset.i, e);
  el.onkeydown = e => e.key === "Enter" && openScene(el.dataset.i);
});
$("#lbCard").onclick = e => hearts(e.clientX, e.clientY, 8);
$("#lbClose").onclick = () => $("#lightbox").hidden = true;
$("#lightbox").onclick = e => e.target.id === "lightbox" && ($("#lightbox").hidden = true);
addEventListener("keydown", e => e.key === "Escape" && ($("#lightbox").hidden = true));

/* ===== Mensajes aleatorios (sin repetir el actual) ===== */
let last = 0;
$("#msgBtn").onclick = e => {
  let n; do { n = Math.floor(Math.random() * MESSAGES.length); } while (n === last); last = n;
  const m = $("#msg"); m.classList.add("fade");
  setTimeout(() => { m.textContent = MESSAGES[n]; m.classList.remove("fade"); }, 350);
  hearts(e.clientX, e.clientY, 5);
};

/* ===== Corazón y contador ===== */
let counting = false;
$("#bigHeart").onclick = e => {
  const h = e.currentTarget; h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop");
  const r = h.getBoundingClientRect();
  for (let i = 0; i < 24; i++) setTimeout(() => particle(i % 3 ? "💖" : "✨", r.left + r.width / 2, r.top + r.height / 2, "", 160), i * 40);
  $("#loveMsg").textContent = LOVE[Math.floor(Math.random() * LOVE.length)];
  if (counting) return; counting = true;
  let v = 0;
  const t = setInterval(() => {
    v += 2; $("#bar").style.width = v + "%"; $("#pct").textContent = v + "%";
    if (v >= 100) { clearInterval(t); counting = false; $("#pct").textContent = "100% ❤️"; }
  }, 30);
};

/* ===== Jardín ===== */
$("#bloom").onclick = () => {
  const g = $("#garden"), w = g.clientWidth;
  for (let i = 0; i < 36; i++) {
    const f = document.createElement("span"), size = 30 + Math.random() * 26, stem = 55 + Math.random() * 65;
    f.className = "flower";
    f.innerHTML = `<span class="bloom-head">${["🌷","🌸","🌼","🌺","🌹"][i % 5]}</span><span class="stem"></span>`;
    f.style.cssText = `left:${Math.random() * Math.max(0, w - 45)}px;width:${size}px;height:${size + stem}px;font-size:${size}px;--head:${size}px;animation-delay:${i * .08}s`;
    g.appendChild(f);
  }
  $("#gardenMsg").hidden = false;
  const r = g.getBoundingClientRect();
  for (let i = 0; i < 14; i++) setTimeout(() => particle("🌸", Math.random() * innerWidth, 0, "fall", 80, 5 + Math.random() * 3), i * 150);
};
// Pétalos cayendo suavemente mientras se está en la sección del jardín
setInterval(() => {
  const r = $("#jardin").getBoundingClientRect();
  if (r.top < innerHeight && r.bottom > 0) particle("🌸", Math.random() * innerWidth, 0, "fall", 60, 7);
}, 1600);

/* ===== Reiniciar aventura ===== */
$("#restart").onclick = () => {
  $("#main").hidden = true; $("#intro").hidden = false;
  requestAnimationFrame(() => $("#intro").classList.remove("out"));
  document.querySelectorAll(".card").forEach(c => c.classList.remove("show"));
  $("#garden").innerHTML = ""; $("#gardenMsg").hidden = true;
  $("#bar").style.width = "0"; $("#pct").textContent = "0%"; $("#loveMsg").textContent = "";
  scrollTo(0, 0);
};
