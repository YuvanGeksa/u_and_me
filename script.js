// ===== ISI WEBSITE: cukup edit bagian data ini. Teks [kurung] = placeholder. =====
const profileData = ["assets/images/profile/person-01.jpg", "assets/images/profile/person-02.jpg"];
const wrappedData = [
  { title: "Hal kecil yang aku suka darimu", text: "Hal kecil yang paling aku suka justru sering kali tidak mencolok. Cara kamu bercerita, cara kamu menanggapi sesuatu, atau sekadar hadir dengan versi dirimu sendiri. Hal-hal sederhana itu membuatku merasa beruntung bisa mengenalmu." },
  { title: "Kenangan favorit", text: "Kenangan favoritku bukan harus satu tanggal atau satu kejadian besar. Justru kumpulan momen sederhana saat kita saling berbagi cerita dan memberi ruang satu sama lain yang ingin kusimpan. Mungkin tidak semuanya sempurna, tetapi semuanya punya tempat kecil di ingatanku." },
  { title: "Percakapan berkesan", text: "Aku suka percakapan yang membuat kita bisa menjadi diri sendiri. Tidak harus selalu membahas hal penting atau punya jawaban untuk semuanya. Kadang, obrolan sederhana pun cukup untuk membuat hari terasa lebih hangat." },
  { title: "Lagu yang bermakna", text: "Ada lagu yang terasa seperti latar untuk sebuah masa. Dua lagu di halaman ini kupilih untuk menemani suasana cerita kita, seperti potongan soundtrack kecil dari bulan Desember yang ingin kusimpan." },
  { title: "Artwork favorit", text: "Aku suka melihat sesuatu yang dibuat dengan perasaan. Karya tidak harus sempurna untuk punya arti; kadang yang membuatnya berharga adalah bagian diri seseorang yang ikut tertinggal di dalamnya. Aku senang bisa mengenal sisi kreatifmu." },
  { title: "Momen penting", text: "Bagiku, momen penting tidak selalu datang dengan tanggal yang mudah diingat. Kadang yang paling berarti adalah saat kita menyadari bahwa seseorang telah menjadi bagian dari hari-hari kita. Aku ingin menghargai setiap langkah kecil yang membawa kita sampai di sini." },
  { title: "Yang membuat ini berarti", text: "Aku membuat halaman ini bukan untuk menggambarkan hubungan yang sempurna. Aku hanya ingin menyusun rasa terima kasih, hal-hal yang kusukai, harapan, dan permintaan maaf menjadi sesuatu yang bisa kamu baca kapan saja. Semoga kamu merasakan ketulusan di balik setiap bagiannya." }
];
const galleryData = {
  yours: [{ image: "assets/images/gallery/artwork-01.jpg", title: "Karya yang Ingin Kusimpan", creator: "aira", date: "2026-07-03", appreciation: "Aku suka bahwa karya ini adalah salah satu cara kamu menuangkan isi pikiranmu. Aku mungkin tidak tahu seluruh proses di baliknya, tetapi aku senang bisa melihat sedikit dari dunia yang kamu ciptakan.", description: "Satu potongan kecil dari sisi kreatifmu yang ingin kuberi tempat di halaman ini." }],
  mine: [{ image: "assets/images/gallery/artwork-02.jpg", title: "Sebuah Karya Kecil Dariku", creator: "yopandelrey", date: "2025-06-13", appreciation: "Aku tidak ingin menebak bagaimana kamu menilai karya ini. Aku hanya ingin membagikannya sebagai bagian kecil dari diriku, dengan harapan kamu bisa melihat niat dan cerita yang kutitipkan di dalamnya.", description: "Sebuah karya yang kusertakan di sini sebagai bagian kecil dari cerita yang ingin kubagikan kepadamu." }]
};
const memoriesData = [
  { image: "assets/images/memories/memory-01.jpg", date: "2026-12-25", title: "Yang Sederhana, Tetapi Berarti.", description: "Tidak semua kenangan harus memiliki cerita besar di baliknya. Ada hal-hal sederhana yang terkadang justru paling ingin kusimpan. Aku ingin mengingat bahwa kebahagiaan bisa hadir dari sesuatu yang kecil.", note: "Semoga hal-hal sederhana seperti ini selalu punya tempat di antara cerita kita." },
  { image: "assets/images/memories/memory-02.jpg", date: "2026-12-25", title: "Cerita di Balik Hari Biasa.", description: "Hari yang terlihat biasa pun bisa terasa berbeda ketika ada seseorang yang ingin kita ajak berbagi cerita. Bagiku, kebersamaan tidak harus selalu direncanakan menjadi sesuatu yang istimewa.", note: "Aku ingin tetap menghargai momen-momen kecil, bahkan ketika dunia sedang terasa sibuk." },
  { image: "assets/images/memories/memory-03.jpg", date: "2026-12-25", title: "Halaman yang Masih Berlanjut.", description: "Cerita kita tidak harus berhenti pada apa yang sudah tersimpan. Masih ada banyak halaman yang belum ditulis, banyak hal yang belum diketahui, dan banyak kesempatan untuk saling mengenal lebih jauh.", note: "Tidak perlu terburu-buru. Aku ingin setiap halaman berikutnya diisi dengan ketulusan." }
];
const chaptersData = [
  { title: "Things I Appreciate About You", text: `Aku menghargai banyak hal dari dirimu, termasuk hal-hal yang mungkin tidak pernah kamu anggap istimewa. Aku suka caramu menjadi dirimu sendiri, caramu bercerita, dan caramu membawa warna ke dalam hari-hari yang mungkin terasa biasa.

Kamu tidak perlu selalu menjadi seseorang yang sempurna agar bisa dihargai. Kamu tetap layak mendapatkan perhatian dan kebaikan bahkan pada hari ketika kamu merasa sedang tidak baik-baik saja.

Terima kasih karena sudah menjadi dirimu sendiri.` },
  { title: "Things I Never Told You", text: `Ada beberapa hal yang kadang sulit kusampaikan secara langsung. Salah satunya adalah betapa aku menghargai kesempatan untuk mengenalmu lebih jauh.

Mungkin aku tidak selalu pandai menyusun kata-kata atau menunjukkan perasaan dengan cara yang tepat. Namun, ada banyak hal kecil yang sebenarnya ingin kusampaikan: bahwa aku senang mendengar ceritamu, aku peduli dengan apa yang kamu rasakan, dan aku berharap kamu selalu punya ruang untuk menjadi dirimu sendiri.

Melalui halaman ini, aku ingin menyampaikan sedikit dari hal-hal yang selama ini kusimpan.` },
  { title: "My Favorite Things About Us", text: `Salah satu hal yang kusukai adalah ketika kita bisa berbagi cerita tanpa harus membuat semuanya terasa istimewa.

Aku suka gagasan bahwa hubungan tidak hanya dibangun dari momen besar, tetapi juga dari percakapan sederhana, perhatian kecil, dan usaha untuk saling memahami.

Aku tidak ingin membuat semuanya terlihat sempurna. Aku hanya ingin menghargai hal-hal baik yang tumbuh dari kebersamaan kita.` },
  { title: "Why You Matter to Me", text: `Kamu berarti bagiku bukan karena kamu harus melakukan sesuatu untuk membuktikannya. Aku menghargai dirimu sebagai seseorang yang punya pikiran, perasaan, mimpi, dan perjalanan hidup sendiri.

Aku ingin bisa menjadi seseorang yang juga menghargai bagian-bagian tersebut. Seseorang yang mau mendengarkan, belajar memahami, dan tidak menganggap perasaanmu sebagai sesuatu yang sepele.

Terima kasih karena telah menjadi bagian dari cerita yang begitu ingin kusimpan.` },
  { title: "Things I Hope We Can Experience Together", text: `Aku berharap masih ada banyak hal sederhana yang bisa kita alami bersama. Mencoba sesuatu yang baru, berbagi cerita tentang hari masing-masing, menikmati suasana yang tenang, atau sekadar menemukan alasan untuk tersenyum di tengah hari yang melelahkan.

Aku tidak ingin menjadikan harapan sebagai janji yang terdengar terlalu besar. Aku lebih suka membiarkan semuanya tumbuh melalui waktu, usaha, dan cara kita memperlakukan satu sama lain.

Semoga masih ada banyak cerita baik yang bisa kita tulis bersama.` }
];
const apologyData = {
  "opening": "Ada satu bagian yang juga ingin kusampaikan dengan jujur. Di balik semua kata manis dan hal baik yang kutulis di halaman ini, aku tahu bahwa aku masih seseorang yang sedang belajar memahami banyak hal. Karena itu, ada beberapa hal yang ingin kusampaikan dari hati.",
  "mistakes": "Aku tidak selalu sempurna dalam menyampaikan sesuatu. Bisa saja ada saat ketika aku terlalu cepat bicara, kurang peka, atau belum benar-benar mendengarkan. Untuk bagian-bagian itu, aku minta maaf. Aku tidak ingin selalu merasa bahwa niat baikku sudah cukup, karena cara seseorang menerima perlakuan kita juga penting.",
  "realized": "Aku mulai menyadari bahwa hubungan yang baik bukan tentang siapa yang paling benar atau siapa yang paling banyak berusaha. Hubungan juga membutuhkan kesediaan untuk mendengarkan, memahami sudut pandang yang berbeda, dan mengakui ketika ada sesuatu yang perlu diperbaiki.",
  "improve": "Aku ingin belajar menjadi lebih sabar, lebih peka, dan lebih baik dalam berkomunikasi. Aku ingin membiasakan diri untuk mendengarkan sebelum menjawab dan memahami perasaanmu tanpa buru-buru membela diri.",
  "meaning": "Kamu berarti untukku, dan karena itu caraku memperlakukanmu juga penting bagiku.",
  "closing": "Kamu tidak harus langsung menjawab atau memaafkan. Ambil waktu yang kamu perlukan. Terima kasih sudah membaca."
};
const messagesData = [
  { title: "I'm proud of you.", content: "Aku bangga padamu, bukan hanya saat kamu berhasil, tetapi juga saat kamu masih mencoba." },
  { title: "You matter.", content: "Kamu berarti. Perasaan, cerita, dan hal-hal yang kamu pedulikan layak didengar." },
  { title: "Thank you for being here.", content: "Terima kasih sudah hadir dan berbagi sebagian ceritamu denganku." },
  { title: "I appreciate the little things.", content: "Aku menghargai hal-hal kecil darimu, termasuk yang mungkin tidak kamu sadari." },
  { title: "Please take care of yourself.", content: "Jaga dirimu, ya. Istirahat saat lelah, dan jangan terlalu keras pada dirimu sendiri." }
];
const musicData = [
  { title: "Merry Christmas, Please Don't Call", artist: "Bleachers", src: "assets/audio/opening-song.mp3", cover: "" },
  { title: "2112", artist: "Reality Club", src: "assets/audio/closing-song.mp3", cover: "" }
];
const finalLetterData = {"body": "Kalau kamu sudah sampai di halaman ini, terima kasih sudah membacanya pelan-pelan. Aku tidak punya kata yang sempurna, hanya yang jujur. Semoga Desembermu hangat, dan semoga kamu selalu merasa dihargai.", "signature": "Dari aku, untuk kamu.", "closing": "Selamat Natal."};

// ===== MESIN WEBSITE =====
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const each = (list, fn) => list.map(fn).join("");
const fill = (id, html) => ($(`#${id} .body`).innerHTML = html);
const img = (src, alt) => `<img src="${src}" alt="${alt.replace(/"/g, "&quot;")}" loading="lazy">`;

document.addEventListener("error", e => {
  if (e.target.tagName === "IMG") e.target.replaceWith(Object.assign(document.createElement("div"), { className: "ph", textContent: "Foto menyusul" }));
}, true);

fill("wrapped", `<div class="pair">${each(profileData, p => img(p, "Foto profil"))}</div>` +
  each(wrappedData, (w, i) => `<article class="card" style="--i:${i}"><h3>${w.title}</h3><p class="hand">${w.text}</p></article>`));

const art = [...galleryData.yours, ...galleryData.mine];
const artTile = a => `<button type="button" class="tile tape" data-list="art" data-i="${art.indexOf(a)}">${img(a.image, a.title)}<b>${a.title}</b><small>oleh ${a.creator}</small></button>`;
fill("gallery", `<div><h3>My Favorite Creation of Yours</h3>${each(galleryData.yours, artTile)}</div><div><h3>Your Favorite Creation of Mine</h3>${each(galleryData.mine, artTile)}</div>`);

const layouts = ["tape", "postcard", "scrap tape"];
fill("memories", each(memoriesData, (m, i) => `<button type="button" class="tile ${layouts[i % 3]}" data-list="mem" data-i="${i}">${img(m.image, m.title)}<b>${m.title}</b>${m.date ? `<small>${m.date}</small>` : ""}</button>`));
fill("know", each(chaptersData, c => `<details name="bab" class="paper"><summary>${c.title}</summary><p>${c.text}</p></details>`));
fill("apology", `<article class="paper">${each(Object.values(apologyData), (t, i) => `<p style="--i:${i}">${t}</p>`)}</article>`);
fill("words", each(messagesData, (m, i) => `<button type="button" class="bubble" data-list="msg" data-i="${i}" style="--s:${108 + Math.random() * 40}px;--y:${Math.random() * 36}px;animation-delay:-${i}s">${m.title}</button>`));
fill("final", `<article class="paper">${each(Object.values(finalLetterData), (t, i) => `<p style="--i:${i}">${t}</p>`)}</article>`);

// Modal: galeri, kenangan, dan pesan
const lists = { art, mem: memoriesData, msg: messagesData };
const modal = $("#modal");
let current, index;
function show() {
  const item = lists[current][index];
  const lines = [item.creator && `oleh ${item.creator}`, item.date, item.description, item.appreciation, item.note, item.content];
  $("#mbody").innerHTML = (item.image ? img(item.image, item.title) : "") + `<h3 id="mtitle">${item.title}</h3>` +
    each(lines.filter(Boolean), t => `<p class="hand">${t}</p>`);
  if (current === "msg") $(`[data-list="msg"][data-i="${index}"]`).classList.add("read");
}
const step = d => { index = (index + d + lists[current].length) % lists[current].length; show(); };
document.addEventListener("click", e => {
  const button = e.target.closest("[data-list]");
  if (!button) return;
  current = button.dataset.list;
  index = Number(button.dataset.i);
  show();
  modal.showModal();
});
$("#mprev").onclick = () => step(-1);
$("#mnext").onclick = () => step(1);
$("#mclose").onclick = () => modal.close();
modal.onclick = e => e.target === modal && modal.close();
modal.onkeydown = e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); };

// Musik: satu objek audio untuk seluruh halaman
const audio = new Audio();
audio.preload = "none";
audio.volume = 0.8;
let track = 0;
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function load(i) {
  track = (i + musicData.length) % musicData.length;
  const t = musicData[track];
  audio.src = t.src;
  $("#track").textContent = t.title;
  $("#artist").textContent = t.artist;
  $("#cover").innerHTML = t.cover ? img(t.cover, t.title) : "";
  $("#seek").value = 0;
  $("#time").textContent = "0:00";
}
const play = () => audio.play().catch(() => audio.onpause?.());
const skip = d => { load(track + d); play(); };
$("#play").onclick = () => (audio.paused ? play() : audio.pause());
$("#prev").onclick = () => skip(-1);
$("#next").onclick = () => skip(1);
audio.onplay = audio.onpause = () => {
  $("#play").textContent = audio.paused ? "Play" : "Pause";
  $("#toggle").classList.toggle("spin", !audio.paused);
};
audio.onerror = () => {
  $("#artist").textContent = "File MP3 belum ada";
  $("#play").textContent = "Play";
  $("#toggle").classList.remove("spin");
};
audio.loop = true; // lagu hanya berganti di bagian Final atau lewat tombol
audio.ontimeupdate = () => {
  $("#seek").value = (audio.currentTime / audio.duration) * 100 || 0;
  $("#time").textContent = clock(audio.currentTime);
};
$("#seek").oninput = e => audio.duration && (audio.currentTime = (e.target.value / 100) * audio.duration);
$("#vol").oninput = e => (audio.volume = e.target.value);
$("#toggle").onclick = () => {
  const panel = $("#panel");
  panel.inert = !panel.inert;
  $("#toggle").setAttribute("aria-expanded", !panel.inert);
};
load(0);

// Opening, navigasi, reveal, dan salju
const root = document.documentElement;
const intro = $("#intro");
let opened = false, peek = false;

// Selalu mulai dari Intro dan terkunci sampai segel diketuk
const jump = top => scrollTo({ top, behavior: "instant" });
history.scrollRestoration = "manual";
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
jump(0);
root.classList.add("locked");
document.addEventListener("click", e => {
  if (!opened && e.target.closest('a[href^="#"]')) e.preventDefault();
});

// Scroll halus 1,8 detik ke Wrapped; berhenti jika pengunjung mengambil alih
function glide() {
  const from = scrollY;
  const to = from + $("#wrapped").getBoundingClientRect().top - (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0);
  if (calm) return jump(to);
  let start, stopped;
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(t => addEventListener(t, () => (stopped = true), { once: true, passive: true }));
  requestAnimationFrame(function frame(now) {
    if (stopped) return;
    const p = Math.min((now - (start ??= now)) / 1800, 1);
    jump(from + (to - from) * (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2));
    if (p < 1) requestAnimationFrame(frame);
  });
}

$(".seal").onclick = () => {
  if (opened) return;
  opened = true;
  intro.classList.add("open");
  $(".letter").textContent = "untuk kamu aira";
  if (track !== 0) load(0);
  play(); // langsung di dalam klik agar diizinkan browser
  setTimeout(() => {
    root.classList.remove("locked");
    glide();
    // perlihatkan judul lagu 4 detik, setelah judul intro selesai tampil
    if ($("#panel").inert) {
      $("#toggle").click();
      peek = true;
      setTimeout(() => peek && !$("#panel").inert && $("#toggle").click(), 4000);
    }
  }, 3400); // animasi amplop dan judul selesai sekitar 2,8 detik
};
$("#player").addEventListener("pointerdown", () => (peek = false));

// Lagu penutup: berganti sekali saja saat masuk Final
if ("IntersectionObserver" in window) {
  const finale = new IntersectionObserver(list => {
    if (!opened || !list.some(e => e.isIntersecting)) return;
    finale.disconnect();
    if (track === 1) return;
    const paused = audio.paused && audio.currentTime > 0; // dijeda sendiri oleh pengunjung
    load(1);
    if (!paused) play();
  }, { rootMargin: "0px 0px -40% 0px" });
  finale.observe($("#final"));
}

const sections = $$("section");
const names = ["Intro", "Wrapped", "Gallery", "Memories", "Know", "Apology", "Words", "Final"];
$("nav").innerHTML = each(sections, (s, i) => `<a href="#${s.id}" >${names[i]}</a>`);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window) {
  if (!calm) {
    const reveal = new IntersectionObserver(list => list.filter(e => e.isIntersecting).forEach((e, k) => {
      const el = e.target;
      el.style.transitionDelay = `${k * 110}ms`;
      el.classList.add("in");
      reveal.unobserve(el);
      setTimeout(() => (el.style.transitionDelay = ""), 1800 + k * 110);
    }), { rootMargin: "0px 0px -6% 0px" });
    $$("section:not(#intro) h2, .body h3:not(.card h3), .pair, .card, .tile, details, #apology .paper, #apology p, .bubble, #final .paper, #final p, blockquote").forEach(el => { el.classList.add("rv"); reveal.observe(el); });

    // Cadangan: yang sudah ada di layar tetap ditampilkan walau observer gagal
    const sweep = () => $$(".rv:not(.in)").forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.height && r.top < innerHeight * 0.9 && r.bottom > 0) el.classList.add("in");
    });
    let wait = 0;
    addEventListener("scroll", () => { wait ||= setTimeout(() => { wait = 0; sweep(); }, 500); }, { passive: true });
  }
  const spy = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    $$("nav a").forEach(a => {
      const on = a.hash === `#${e.target.id}`;
      a.classList.toggle("on", on);
      if (on) { a.setAttribute("aria-current", "true"); $("nav").scrollTo({ left: a.offsetLeft - $("nav").clientWidth / 2 + a.offsetWidth / 2 }); }
      else a.removeAttribute("aria-current");
    });
  }), { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));
}

// Header solid dan tombol kembali ke atas
const onScroll = () => {
  $("header").classList.toggle("solid", scrollY > 20);
  $("#up").classList.toggle("show", scrollY > innerHeight * 0.8);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Magnetic, spotlight, dan tilt: hanya untuk mouse/trackpad
if (!calm && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  $$(".btn, #play, #up").forEach(b => {
    b.classList.add("magnet");
    b.onpointermove = e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    };
    b.onpointerleave = () => (b.style.translate = "");
  });
  $$(".card, .tile, details").forEach(c => {
    let frame;
    c.classList.add("spot");
    if (c.tagName !== "DETAILS") c.insertAdjacentHTML("beforeend", '<i class="glow" aria-hidden="true"></i>');
    c.addEventListener("pointermove", e => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        c.style.setProperty("--mx", `${x}px`);
        c.style.setProperty("--my", `${y}px`);
        if (c.tagName === "DETAILS") return;
        c.style.setProperty("--rx", `${(0.5 - y / r.height) * 7}deg`);
        c.style.setProperty("--ry", `${(x / r.width - 0.5) * 7}deg`);
      });
    });
    c.addEventListener("pointerleave", () => { cancelAnimationFrame(frame); c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); });
  });
}

for (let i = 0; i < 18; i++) {
  const flake = document.createElement("i");
  flake.style.cssText = `left:${Math.random() * 100}%;scale:${0.5 + Math.random() * 0.7};animation-duration:${9 + Math.random() * 9}s;animation-delay:-${Math.random() * 18}s`;
  $("#snow").append(flake);
}
