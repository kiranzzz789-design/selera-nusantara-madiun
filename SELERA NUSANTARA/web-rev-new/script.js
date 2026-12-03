/* ====== PENGATURAN ====== */
const WA_NUMBER = "6288985053299";
const RESTO = "Restoran Selera Nusantara";
const FREE_SHIP_MIN = 100000;
const SHIP_FEE = 10000;

const VOUCHERS = {
  NUSANTARA10: { pct: 10, min: 0, label: "Diskon 10%" },
  KELUARGA15: { pct: 15, min: 150000, label: "Diskon 15% (min. Rp150.000)" },
};

/* ====== DATA MENU ====== */
const MENU = [
  { id:1, name:"Nasi Goreng Spesial", cat:"Nusantara", price:35000, e:"🍛", img:"images/Indonesia Fried Rice.jpeg", desc:"Nasi goreng bumbu rempah, telur, ayam, dan acar.", pop:1 },
  { id:2, name:"Sate Ayam Madura", cat:"Nusantara", price:32000, e:"🍢", img:"images/Formula Sate Ayam Madura.jpeg", desc:"10 tusuk sate dengan bumbu kacang dan lontong.", pop:1 },
  { id:3, name:"Rendang Sapi", cat:"Nusantara", price:48000, e:"🥘", img:"images/Indonesian Beef Rendang.jpeg", desc:"Daging sapi empuk dimasak santan dan rempah.", pop:1 },
  { id:4, name:"Soto Ayam", cat:"Nusantara", price:28000, e:"🍲", img:"images/Soto Ayam.jpeg", desc:"Kuah kuning gurih dengan suwiran ayam dan telur." },

  { id:5, name:"Kwetiau Siram Seafood", cat:"Chinese", price:38000, e:"🍜", img:"images/kwetiau.jpeg", desc:"Kwetiau goreng dengan saus kental dan seafood." },
  { id:6, name:"Dimsum Mix", cat:"Chinese", price:30000, e:"🥟", img:"images/dimsum.jpeg", desc:"Siomay, hakau, dan bakpao isi ayam udang." },
  { id:7, name:"Ayam Kungpao", cat:"Chinese", price:42000, e:"🍗", img:"images/ayam.jpeg", desc:"Ayam tumis kacang mede dengan saus pedas manis." },

  { id:8, name:"Beef Steak Tenderloin", cat:"Western", price:85000, e:"🥩", img:"images/tenderloin.jpeg", desc:"Steak sapi dengan saus lada hitam dan kentang.", pop:1 },
  { id:9, name:"Spaghetti Carbonara", cat:"Western", price:45000, e:"🍝", img:"images/spaghetti2.jpeg", desc:"Pasta saus krim, keju, dan smoked beef." },
  { id:10, name:"Chicken Burger", cat:"Western", price:38000, e:"🍔", img:"images/burger.jpeg", desc:"Burger ayam crispy dengan sayur segar." },

  { id:11, name:"Salmon Sushi Roll", cat:"Japanese", price:55000, e:"🍣", img:"images/sushi.jpeg", desc:"8 potong sushi roll salmon dan alpukat.", pop:1 },
  { id:12, name:"Chicken Katsu Curry", cat:"Japanese", price:46000, e:"🍛", img:"images/chicken katsu.jpeg", desc:"Ayam katsu renyah dengan kari Jepang." },
  { id:13, name:"Ramen Shoyu", cat:"Japanese", price:48000, e:"🍜", img:"images/ramen shoyu.jpeg", desc:"Mie ramen kuah shoyu, chashu, dan telur." },

  { id:14, name:"Udang Saus Padang", cat:"Seafood", price:58000, e:"🦐", img:"images/udang siram.jpeg", desc:"Udang segar dengan saus padang pedas manis." },
  { id:15, name:"Cumi Goreng Tepung", cat:"Seafood", price:45000, e:"🦑", img:"images/cumi goreng.jpeg", desc:"Cumi renyah dengan saus tartar." },
  { id:16, name:"Ikan Kakap Bakar", cat:"Seafood", price:68000, e:"🐟", img:"images/Ikan Bakar.jpeg", desc:"Kakap bakar bumbu kecap dengan sambal dabu-dabu.", pop:1 },

  { id:17, name:"Tahu Crispy", cat:"Camilan", price:18000, e:"🧆", img:"images/tahu walik.jpeg", desc:"Tahu goreng tepung renyah dengan sambal." },
  { id:18, name:"Kentang Goreng", cat:"Camilan", price:22000, e:"🍟", img:"images/kentang.jpeg", desc:"French fries gurih dengan saus pilihan." },
  { id:19, name:"Pisang Goreng Keju", cat:"Camilan", price:20000, e:"🍌", img:"images/pisang.jpeg", desc:"Pisang goreng dengan keju dan coklat leleh." },

  { id:20, name:"Es Krim Sundae", cat:"Dessert", price:25000, e:"🍨", img:"images/ice cream sundae.jpeg", desc:"Tiga rasa es krim dengan topping coklat." },
  { id:21, name:"Pancake Madu", cat:"Dessert", price:28000, e:"🥞", img:"images/pancake.jpeg", desc:"Pancake lembut, madu, dan buah segar.", pop:1 },
  { id:22, name:"Puding Coklat", cat:"Dessert", price:22000, e:"🍮", img:"images/pudding coklat.jpeg", desc:"Puding coklat lembut dengan vla vanila." },

  { id:23, name:"Es Teh Manis", cat:"Minuman", price:8000, e:"🧋", img:"images/es teh.jpeg", desc:"Teh segar dingin, manisnya pas." },
  { id:24, name:"Jus Alpukat", cat:"Minuman", price:22000, e:"🥑", img:"images/avocado juice.jpeg", desc:"Alpukat segar dengan susu coklat." },
  { id:25, name:"Es Kopi Susu", cat:"Minuman", price:20000, e:"☕", img:"images/Home Cafe Vibes_ Es Kopi Susu Gula Aren Legit & Segar.jpeg", desc:"Kopi arabika, susu, dan gula aren." },
  { id:26, name:"Lemon Tea", cat:"Minuman", price:15000, e:"🍋", img:"images/lemon tea.jpeg", desc:"Teh lemon segar, cocok dinikmati dingin." },
];

MENU.forEach(m => {
  m.rating = (4.4 + ((m.id * 7) % 6) / 10).toFixed(1);
  m.sold = 60 + (m.id * 53) % 420;
});

const CATS = [...new Set(MENU.map(m => m.cat))];

const CAT_EMOJI = {
  Nusantara:"🍛",
  Chinese:"🥟",
  Western:"🥩",
  Japanese:"🍣",
  Seafood:"🦐",
  Camilan:"🍟",
  Dessert:"🍨",
  Minuman:"🧋"
};

/* Hapus gambar yang gagal dimuat, supaya emoji cadangan tampil */
document.addEventListener("error", e => {
  if (e.target.matches && e.target.matches(".thumb img")) {
    e.target.remove();
  }
}, true);

/* ====== UTIL ====== */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");
const find = id => MENU.find(m => m.id === Number(id));

const esc = s => String(s).replace(/[&<>"']/g, c => ({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#39;"
}[c]));

const openWA = text =>
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("show"), 1800);
}

function load(k, def) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? def;
  } catch(e) {
    return def;
  }
}

function store(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch(e) {}
}

/* ====== STATE ====== */
let cart = load("sn_cart", {});
let wish = load("sn_wish", []);
let voucher = load("sn_voucher", "");

const filter = {
  cat:"Semua",
  q:"",
  sort:"default",
  price:"all"
};

/* ====== KARTU PRODUK ====== */
function card(m) {
  return `<article class="card" data-open="${m.id}">
    ${m.pop ? '<span class="tag">Terlaris</span>' : ''}
    <button class="heart ${wish.includes(m.id)?"on":""}" data-wish="${m.id}" aria-label="Wishlist">♥</button>
    <div class="thumb" data-e="${m.e}">
      <img src="${m.img}" alt="${esc(m.name)}" loading="lazy" kosongkan>
    </div>
    <div class="c-body">
      <span class="cat">${m.cat}</span>
      <h3>${esc(m.name)}</h3>
      <div class="meta"><i>★</i> ${m.rating} • Terjual ${m.sold}</div>
      <div class="price">${rp(m.price)}</div>
      <button class="add" data-add="${m.id}">+ Keranjang</button>
    </div>
  </article>`;
}

/* ====== BERANDA ====== */
function renderHome() {
  $("#catRow").innerHTML = CATS.map(c =>
    `<button class="cat-tile" data-cat="${c}">
      <span>${CAT_EMOJI[c]||"🍽️"}</span>
      <b>${c}</b>
    </button>`
  ).join("");

  $("#bestGrid").innerHTML = MENU.filter(m => m.pop).slice(0,8).map(card).join("");
  $("#homeGrid").innerHTML = MENU.filter(m => !m.pop).slice(0,8).map(card).join("");
}

/* ====== KATALOG MENU ====== */
function renderCatList() {
  const all = [
    ["Semua", MENU.length],
    ...CATS.map(c => [c, MENU.filter(m => m.cat === c).length])
  ];

  $("#catList").innerHTML = all.map(([c,n]) =>
    `<button data-cat="${c}" class="${filter.cat===c?"active":""}">
      <span>${c}</span>
      <small>${n}</small>
    </button>`
  ).join("");
}

function renderMenu() {
  const q = filter.q.trim().toLowerCase();

  let list = MENU.filter(m => {
    if(filter.cat !== "Semua" && m.cat !== filter.cat) return false;

    if(q && !(m.name + m.cat + m.desc).toLowerCase().includes(q)) return false;

    if(filter.price === "low" && m.price >= 25000) return false;

    if(filter.price === "mid" && (m.price < 25000 || m.price > 50000)) return false;

    if(filter.price === "high" && m.price <= 50000) return false;

    return true;
  });

  const sorters = {
    best: (a,b) => b.sold - a.sold,
    rating: (a,b) => b.rating - a.rating,
    low: (a,b) => a.price - b.price,
    high: (a,b) => b.price - a.price,
    az: (a,b) => a.name.localeCompare(b.name)
  };

  if(sorters[filter.sort]) list.sort(sorters[filter.sort]);

  $("#menuGrid").innerHTML = list.map(card).join("");
  $("#empty").hidden = list.length > 0;

  $("#resultInfo").textContent =
    `Menampilkan ${list.length} menu` +
    (filter.cat !== "Semua" ? ` • ${filter.cat}` : "") +
    (q ? ` • "${filter.q}"` : "");

  renderCatList();
}

function goMenu() {
  if(location.hash !== "#menu") {
    location.hash = "#menu";
  } else {
    renderMenu();
  }
}

$("#sortSelect").onchange = e => {
  filter.sort = e.target.value;
  renderMenu();
};

$("#priceFilter").onchange = e => {
  filter.price = e.target.value;
  renderMenu();
};

$("#resetFilter").onclick = () => {
  Object.assign(filter, {
    cat:"Semua",
    q:"",
    sort:"default",
    price:"all"
  });

  $("#globalSearch").value = "";
  $("#sortSelect").value = "default";
  $("#priceFilter").value = "all";

  renderMenu();
};

$("#globalSearch").addEventListener("input", e => {
  filter.q = e.target.value;

  if(location.hash !== "#menu") {
    location.hash = "#menu";
  } else {
    renderMenu();
  }
});

$("#searchBtn").onclick = () => {
  filter.q = $("#globalSearch").value;
  goMenu();
};

/* ====== KERANJANG ====== */
const saveCart = () => store("sn_cart", cart);

const subtotal = () =>
  Object.entries(cart).reduce((s,[id,q]) => s + q * find(id).price, 0);

function calc() {
  const sub = subtotal();
  const v = VOUCHERS[voucher];

  const disc = v && sub >= v.min ? sub * v.pct / 100 : 0;
  const isDelivery = $("#oType").value === "Pesan antar";

  const ship = isDelivery && sub > 0 && (sub - disc) < FREE_SHIP_MIN
    ? SHIP_FEE
    : 0;

  return {
    sub,
    disc,
    ship,
    total:sub - disc + ship,
    isDelivery
  };
}

function renderCart() {
  const ids = Object.keys(cart);

  $("#cartBadge").textContent =
    Object.values(cart).reduce((a,b) => a+b, 0);

  $("#cartItems").innerHTML = ids.length
    ? ids.map(id => {
        const m = find(id);
        const q = cart[id];

        return `<div class="c-item">
          <div class="thumb" data-e="${m.e}">
            <img src="${m.img}" alt="">
          </div>
          <div class="c-info">
            <h4>${esc(m.name)}</h4>
            <small>${rp(m.price)} × ${q} = <b>${rp(m.price*q)}</b></small><br>
            <div class="qty">
              <button data-dec="${id}" aria-label="Kurangi">−</button>
              <span>${q}</span>
              <button data-inc="${id}" aria-label="Tambah">+</button>
            </div>
          </div>
          <button class="del" data-del="${id}" aria-label="Hapus">🗑️</button>
        </div>`;
      }).join("")
    : `<div class="c-empty">🛒<br>Keranjang masih kosong.<br>Yuk pilih menu favorit Anda!</div>`;

  const c = calc();

  $("#sSub").textContent = rp(c.sub);
  $("#sDisc").textContent = "-" + rp(c.disc);
  $("#sShip").textContent = c.isDelivery ? (c.ship ? rp(c.ship) : "Gratis") : "-";
  $("#sTotal").textContent = rp(c.total);

  saveCart();
}

function addItem(id, n = 1) {
  id = Number(id);
  cart[id] = (cart[id] || 0) + n;
  renderCart();
  toast("Ditambahkan ke keranjang ✓");
}

$("#oType").onchange = renderCart;

$("#clearCart").onclick = () => {
  cart = {};
  renderCart();
};

/* ====== VOUCHER ====== */
function setVoucherMsg(text, ok) {
  const el = $("#voucherMsg");
  el.textContent = text;
  el.className = "vmsg " + (ok ? "ok" : "err");
}

$("#applyVoucher").onclick = () => {
  const code = $("#voucherInput").value.trim().toUpperCase();

  if(!code) {
    voucher = "";
    store("sn_voucher", "");
    setVoucherMsg("", true);
    renderCart();
    return;
  }

  const v = VOUCHERS[code];

  if(!v) return setVoucherMsg("Kode voucher tidak valid.", false);

  if(subtotal() < v.min) {
    return setVoucherMsg(`Minimal belanja ${rp(v.min)} untuk voucher ini.`, false);
  }

  voucher = code;
  store("sn_voucher", code);

  setVoucherMsg("✓ " + v.label + " diterapkan", true);
  renderCart();
};

/* ====== WISHLIST ====== */
function toggleWish(id) {
  id = Number(id);

  wish = wish.includes(id)
    ? wish.filter(x => x !== id)
    : [...wish, id];

  store("sn_wish", wish);
  renderWish();
  refreshHearts();

  toast(wish.includes(id) ? "Disimpan ke wishlist ♥" : "Dihapus dari wishlist");
}

function refreshHearts() {
  $$("[data-wish]").forEach(b =>
    b.classList.toggle("on", wish.includes(Number(b.dataset.wish)))
  );
}

function renderWish() {
  $("#wishBadge").textContent = wish.length;

  $("#wishItems").innerHTML = wish.length
    ? wish.map(id => {
        const m = find(id);

        return `<div class="c-item">
          <div class="thumb" data-e="${m.e}">
            <img src="${m.img}" alt="">
          </div>
          <div class="c-info">
            <h4>${esc(m.name)}</h4>
            <small>${rp(m.price)}</small><br>
            <button class="add" style="width:auto;padding:6px 14px;margin-top:4px" data-add="${m.id}">
              + Keranjang
            </button>
          </div>
          <button class="del" data-wish="${m.id}" aria-label="Hapus">🗑️</button>
        </div>`;
      }).join("")
    : `<div class="c-empty">♥<br>Wishlist masih kosong.<br>Tekan ikon hati pada menu.</div>`;
}

/* ====== MODAL DETAIL ====== */
let modalQty = 1;

function openModal(id) {
  const m = find(id);
  modalQty = 1;

  $("#modalBox").innerHTML = `
    <button class="m-close" data-closemodal aria-label="Tutup">✕</button>
    <div class="thumb" data-e="${m.e}">
      <img src="${m.img}" alt="${esc(m.name)}">
    </div>
    <div class="m-info">
      <span class="cat">${m.cat}</span>
      <h2>${esc(m.name)}</h2>
      <div class="meta"><i>★</i> ${m.rating} • Terjual ${m.sold}</div>
      <div class="m-price">${rp(m.price)}</div>
      <p>${esc(m.desc)}</p>
      <div class="m-row">
        <b>Jumlah</b>
        <div class="qty">
          <button data-mdec>−</button>
          <span id="mQty">1</span>
          <button data-minc>+</button>
        </div>
      </div>
      <div class="m-btns">
        <button class="btn btn-light" style="border:2px solid var(--line)" data-wish="${m.id}">
          ♥ Wishlist
        </button>
        <button class="btn" data-madd="${m.id}">
          Tambah • <span id="mTotal">${rp(m.price)}</span>
        </button>
      </div>
    </div>`;

  $("#modal").classList.add("show");
  $("#modal").dataset.id = m.id;
}

const closeModal = () => $("#modal").classList.remove("show");

function updateModalQty() {
  const m = find($("#modal").dataset.id);

  $("#mQty").textContent = modalQty;
  $("#mTotal").textContent = rp(m.price * modalQty);
}

/* ====== DRAWER ====== */
function openDrawer(id) {
  closeDrawers();
  $(id).classList.add("open");
  $("#overlay").classList.add("show");
}

function closeDrawers() {
  $$(".drawer").forEach(d => d.classList.remove("open"));
  $("#overlay").classList.remove("show");
}

$("#openCart").onclick = () => openDrawer("#cartDrawer");
$("#openWish").onclick = () => openDrawer("#wishDrawer");
$("#overlay").onclick = closeDrawers;

$$("[data-close]").forEach(b => b.onclick = closeDrawers);

$("#modal").addEventListener("click", e => {
  if(e.target.id === "modal") closeModal();
});

document.addEventListener("keydown", e => {
  if(e.key === "Escape") {
    closeModal();
    closeDrawers();
  }
});

/* ====== EVENT GLOBAL ====== */
document.addEventListener("click", e => {
  const t = e.target;
  let el;

  if((el = t.closest("[data-add]"))) {
    e.stopPropagation();
    return addItem(el.dataset.add);
  }

  if((el = t.closest("[data-wish]"))) {
    e.stopPropagation();
    return toggleWish(el.dataset.wish);
  }

  if((el = t.closest("[data-madd]"))) {
    addItem(el.dataset.madd, modalQty);
    closeModal();
    return openDrawer("#cartDrawer");
  }

  if(t.closest("[data-minc]")) {
    modalQty++;
    return updateModalQty();
  }

  if(t.closest("[data-mdec]")) {
    if(modalQty > 1) modalQty--;
    return updateModalQty();
  }

  if(t.closest("[data-closemodal]")) return closeModal();

  if((el = t.closest("[data-inc]"))) {
    cart[el.dataset.inc]++;
    return renderCart();
  }

  if((el = t.closest("[data-dec]"))) {
    const k = el.dataset.dec;
    if(--cart[k] <= 0) delete cart[k];
    return renderCart();
  }

  if((el = t.closest("[data-del]"))) {
    delete cart[el.dataset.del];
    return renderCart();
  }

  if((el = t.closest("[data-cat]"))) {
    filter.cat = el.dataset.cat;
    return goMenu();
  }

  if((el = t.closest("[data-open]"))) {
    return openModal(el.dataset.open);
  }
});

/* ====== PESAN VIA WHATSAPP ====== */
$("#orderBtn").onclick = () => {
  if(!Object.keys(cart).length) {
    return toast("Keranjang masih kosong");
  }

  const name = $("#oName").value.trim();
  const addr = $("#oAddr").value.trim();
  const type = $("#oType").value;

  if(!name) {
    $("#oName").focus();
    return toast("Mohon isi nama Anda");
  }

  if(!addr) {
    $("#oAddr").focus();
    return toast(type === "Pesan antar"
      ? "Mohon isi alamat antar"
      : "Mohon isi nomor meja / keterangan");
  }

  const c = calc();

  const lines = Object.entries(cart).map(([id,q],i) => {
    const m = find(id);
    return `${i+1}. ${m.name} x${q} = ${rp(m.price*q)}`;
  });

  let msg = `Halo ${RESTO}, saya ingin memesan:\n\n*DAFTAR PESANAN*\n${lines.join("\n")}\n\n`;

  msg += `Subtotal: ${rp(c.sub)}\n`;

  if(c.disc) {
    msg += `Diskon (${voucher}): -${rp(c.disc)}\n`;
  }

  if(c.isDelivery) {
    msg += `Ongkir: ${c.ship ? rp(c.ship) : "Gratis"}\n`;
  }

  msg += `*TOTAL: ${rp(c.total)}*\n\n`;
  msg += `Nama: ${name}\n`;
  msg += `No. HP: ${$("#oPhone").value.trim() || "-"}\n`;
  msg += `Jenis pesanan: ${type}\n`;
  msg += `Meja/Alamat: ${addr}\n`;
  msg += `Pembayaran: ${$("#oPay").value}\n`;
  msg += `Catatan: ${$("#oNote").value.trim() || "-"}\n\nTerima kasih.`;

  openWA(msg);
};

const quickWA = () =>
  Object.keys(cart).length
    ? openDrawer("#cartDrawer")
    : openWA(`Halo ${RESTO}, saya ingin memesan / bertanya tentang menu.`);

$("#fab").onclick = quickWA;

$$(".wa-direct").forEach(a =>
  a.addEventListener("click", e => {
    e.preventDefault();
    quickWA();
  })
);

/* ====== FORM KONTAK ====== */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();

  openWA(`Halo ${RESTO},\n\nNama: ${$("#cName").value}\nNo. HP: ${$("#cPhone").value.trim() || "-"}\n\n${$("#cMsg").value}`);

  e.target.reset();
});

/* ====== SLIDER BANNER ====== */
(function() {
  const slides = $$(".slide");
  const dots = $("#dots");
  let i = 0;
  let timer;

  slides.forEach((_, n) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Slide " + (n+1));

    b.onclick = () => {
      go(n);
      reset();
    };

    dots.appendChild(b);
  });

  function go(n) {
    i = n;

    slides.forEach((s,k) =>
      s.classList.toggle("active", k === i)
    );

    [...dots.children].forEach((d,k) =>
      d.classList.toggle("on", k === i)
    );
  }

  function reset() {
    clearInterval(timer);
    timer = setInterval(() => go((i+1) % slides.length), 5000);
  }

  go(0);
  reset();
})();

/* ====== NAVIGASI HALAMAN ====== */
const PAGES = [
  "beranda",
  "menu",
  "tentang",
  "fasilitas",
  "layanan",
  "faq",
  "ulasan",
  "kontak"
];

function showPage() {
  let p = location.hash.replace("#", "");

  if(!PAGES.includes(p)) p = "beranda";

  $$(".page").forEach(s =>
    s.classList.toggle("active", s.id === "page-" + p)
  );

  $$("#nav a").forEach(a =>
    a.classList.toggle("active", a.dataset.link === p)
  );

  $("#nav").classList.remove("open");

  if(p === "menu") renderMenu();

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
}

window.addEventListener("hashchange", showPage);

$("#burger").onclick = () =>
  $("#nav").classList.toggle("open");

/* ====== INIT ====== */
$("#year").textContent = new Date().getFullYear();

if(voucher) {
  $("#voucherInput").value = voucher;
  setVoucherMsg("✓ " + VOUCHERS[voucher].label + " diterapkan", true);
}

renderHome();
renderCatList();
renderCart();
renderWish();
showPage();