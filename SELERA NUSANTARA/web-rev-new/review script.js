// Konfigurasi Supabase: isi URL project dan anon/public key milik project kamu.
const SUPABASE_URL = "ISI_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "ISI_SUPABASE_ANON_PUBLIC_KEY";

const form = document.getElementById("publicReviewForm");
const nameInput = document.getElementById("publicReviewName");
const ratingInput = document.getElementById("publicReviewRating");
const messageInput = document.getElementById("publicReviewMessage");
const submitButton = document.getElementById("publicReviewSubmit");
const statusBox = document.getElementById("publicReviewStatus");
const list = document.getElementById("publicReviewList");
const count = document.getElementById("publicReviewCount");

const configured = SUPABASE_URL.startsWith("https://")
  && !SUPABASE_URL.includes("ISI_SUPABASE")
  && SUPABASE_ANON_KEY.length > 20
  && !SUPABASE_ANON_KEY.includes("ISI_SUPABASE");

let supabaseClient = null;


// Enam ulasan contoh yang sudah disiapkan untuk website.
const starterReviews = [
  { id: "sample-1", name: "Andi Pratama", rating: 5, message: "Makanannya enak dan memiliki banyak pilihan menu. Rasanya cocok di lidah, porsinya juga memuaskan. Pasti akan pesan lagi!", created_at: "2026-11-20T00:00:00Z" },
  { id: "sample-2", name: "Siti Rahmawati", rating: 5, message: "Tempatnya nyaman, bersih, dan cocok untuk makan bersama keluarga. Pelayanannya juga ramah dan cepat.", created_at: "2026-11-20T00:00:00Z" },
  { id: "sample-3", name: "Dimas Saputra", rating: 5, message: "Sangat terbantu dengan adanya layanan pesan antar. Proses pemesanan mudah dan makanan sampai dalam kondisi baik.", created_at: "2026-11-20T00:00:00Z" },
  { id: "sample-4", name: "Nadia Putri", rating: 5, message: "Pilihan menunya beragam, mulai dari makanan Nusantara sampai makanan modern. Harganya juga cukup terjangkau.", created_at: "2026-11-20T00:00:00Z" },
  { id: "sample-5", name: "Rizky Maulana", rating: 5, message: "Pengalaman makan di sini menyenangkan. Makanannya disajikan dengan baik, tempatnya nyaman, dan banyak pilihan yang bisa dicoba.", created_at: "2026-11-20T00:00:00Z" },
  { id: "sample-6", name: "Maya Anggraini", rating: 5, message: "Restoran yang cocok untuk berbagai kesempatan. Pilihan makanannya lengkap dan pelayanannya membuat pelanggan merasa nyaman.", created_at: "2026-11-20T00:00:00Z" }
];

function setStatus(message, isError = false) {
  statusBox.textContent = message;
  statusBox.classList.toggle("error", isError);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric", month: "short", year: "numeric"
  }).format(date);
}

function renderReviews(reviews) {
  const allReviews = [...starterReviews, ...reviews];
  count.textContent = `${allReviews.length} ulasan`;
  if (!allReviews.length) {
    list.innerHTML = '<p class="review-empty">Belum ada ulasan. Jadilah yang pertama berbagi pengalaman!</p>';
    return;
  }

  list.innerHTML = allReviews.map(review => {
    const rating = Math.max(1, Math.min(5, Number(review.rating) || 5));
    const stars = "★".repeat(rating) + "☆".repeat(5 - rating);
    return `
      <article class="public-review-card">
        <div class="public-review-card-head">
          <span class="public-review-stars" aria-label="Rating ${rating} dari 5">${stars}</span>
          <time class="public-review-date">${formatDate(review.created_at)}</time>
        </div>
        <h3>${escapeHTML(review.name)}</h3>
        <p>${escapeHTML(review.message)}</p>
      </article>`;
  }).join("");
}

async function loadReviews() {
  if (!supabaseClient) {
    renderReviews([]);
    count.textContent = "6 ulasan contoh · database belum terhubung";
    return;
  }

  const { data, error } = await supabaseClient
    .from("reviews")
    .select("id, name, rating, message, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    list.innerHTML = '<p class="review-empty">Ulasan belum dapat dimuat. Periksa pengaturan database Supabase.</p>';
    count.textContent = "Gagal memuat";
    console.error("Gagal mengambil ulasan:", error.message);
    return;
  }
  renderReviews(data || []);
}

if (configured) {
  import("https://esm.sh/@supabase/supabase-js@2")
    .then(({ createClient }) => {
      supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      loadReviews();
    })
    .catch(error => {
      console.error(error);
      list.innerHTML = '<p class="review-empty">Koneksi database gagal dimuat. Coba muat ulang halaman.</p>';
      count.textContent = "Koneksi gagal";
    });
} else {
  loadReviews();
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!supabaseClient) {
    setStatus("Database belum dihubungkan. Lengkapi konfigurasi Supabase terlebih dahulu.", true);
    return;
  }

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();
  const rating = Number(ratingInput.value);

  if (!name || !message || name.length > 60 || message.length > 1000 || rating < 1 || rating > 5) {
    setStatus("Periksa kembali nama, rating, dan ulasan kamu.", true);
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Mengirim...";
  setStatus("");

  const { error } = await supabaseClient.from("reviews").insert({
    name,
    rating,
    message
  });

  submitButton.disabled = false;
  submitButton.innerHTML = 'Kirim Ulasan <span>→</span>';

  if (error) {
    console.error("Gagal mengirim ulasan:", error.message);
    setStatus("Ulasan belum berhasil dikirim. Coba lagi sebentar, ya.", true);
    return;
  }

  form.reset();
  setStatus("Terima kasih! Ulasan kamu berhasil dipublikasikan.");
  await loadReviews();
});