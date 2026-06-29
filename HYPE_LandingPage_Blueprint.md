# BLUEPRINT — Landing Page HYPE Media Indonesia
### Spesifikasi lengkap untuk AI Agent (Claude Code / Cursor / v0)

> **Cara pakai dokumen ini:** Serahkan file ini utuh ke AI agent sebagai konteks build. Setiap section sudah berisi copy final (siap pakai, jangan dikarang ulang), instruksi layout, dan instruksi animasi. Bangun sesuai urutan section. Jangan menambah klaim/angka baru di luar yang tertulis di sini.

---

## 0. RINGKASAN PROYEK

**Apa:** Landing page konversi satu halaman (single-page) untuk HYPE Media Indonesia — agency TikTok GO (Official Partner resmi).

**Tujuan tunggal:** Menghasilkan leads dari pemilik/manajer merchant (F&B, hotel, tempat wisata) agar menghubungi via WhatsApp atau mengisi form. Setiap elemen halaman harus mengarah ke satu aksi ini.

**Target pembaca:** Pemilik/manajer merchant lokal yang outletnya sepi/stagnan, budget marketing tidak efisien, dan belum paham cara main di TikTok GO.

**Prinsip emas:** Halaman ini menjual *hasil* (outlet rame, penjualan naik), bukan *fitur*. Setiap kata harus balik ke "kursi terisi & kasir bunyi".

---

## 1. TECH STACK

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Komponen:** shadcn/ui
- **Animasi:** Framer Motion
- **Ikon:** lucide-react
- **Form:** WhatsApp deep link (utama) + form ringkas (sekunder). v1 tanpa backend — form submit boleh diarahkan ke WhatsApp atau endpoint sederhana (mis. Formspree/WhatsApp).
- **Responsiveness:** Mobile-first WAJIB. Mayoritas pemilik merchant buka dari HP. Desktop adalah enhancement, bukan default.

---

## 2. ARAH DESAIN (UI/UX) — WAJIB DIIKUTI

### 2.1 Filosofi visual
Gabungan **"clean & lega"** (basis) dengan **"bold & energetic"** (energi). Eksekusinya:
- **Banyak ruang putih** sebagai kanvas → kesan lega, modern, premium.
- **Energi datang dari KONTRAS & SKALA**, bukan dari keramaian warna: tipografi raksasa, angka besar, blok kuning tegas, bukan banyak warna berserakan.
- Hindari halaman penuh warna/ramai. Bayangkan brand modern premium yang tetap berenergi (Gojek/Linktree-style), bukan poster diskon.

### 2.2 Color palette
Basis: **kuning (warna logo HYPE)** + putih + abu.

```
--hype-yellow:      #FFD60A   (warna utama — CTA, highlight, aksen)  [sesuaikan dengan kuning logo asli]
--hype-yellow-dark: #E6BC00   (hover state tombol kuning)
--ink:              #0A0A0A   (teks utama, hampir hitam)
--ink-soft:         #404040   (teks sekunder)
--gray-bg:          #F5F5F5   (background section selang-seling)
--gray-line:        #E5E5E5   (border halus)
--white:            #FFFFFF
```
Aturan pakai:
- **Kuning = aksi & sorotan.** Tombol CTA, angka penting, underline highlight, badge. Jangan boros — kuning kehilangan kekuatan kalau di mana-mana.
- **Hitam/ink = tipografi besar** yang jadi sumber "bold".
- **Putih & abu** = ruang napas. Selang-seling background putih ↔ abu muda antar section untuk ritme.
- Teks di atas blok kuning = **selalu hitam** (kontras & keterbacaan), jangan putih di atas kuning.

### 2.3 Tipografi
- Font display/headline: sans-serif tebal berkarakter (mis. **Plus Jakarta Sans**, **Satoshi**, atau **Inter** dengan weight 800/900). Jakarta Sans cocok karena lokal-feel + modern.
- Headline hero: sangat besar (mobile clamp ~2.2rem, desktop ~4.5–5.5rem), weight 800–900, line-height ketat (~1.05).
- Body: 16–18px, weight 400–500, line-height nyaman (~1.6), warna `--ink-soft`.
- Teknik "bold": pakai ukuran ekstrem + kontras, bukan banyak warna.

### 2.4 Komponen visual khas
- **Highlight kuning** di balik kata kunci penting (seperti stabilo) pada headline.
- **Kartu (card)** sudut membulat (rounded-2xl), shadow halus, border tipis `--gray-line`.
- **Badge "Official Partner TikTok GO"** — elemen kepercayaan, tampil menonjol di hero & navbar.
- **Angka besar** (stat counter) sebagai elemen hero — ini bukti utama HYPE.

### 2.5 Animasi (Framer Motion) — "kaya animasi tapi tetap halus"
- **Scroll reveal:** tiap section fade-up + slight translateY saat masuk viewport (stagger antar elemen ~0.08s). Pakai `whileInView` + `viewport={{ once: true }}`.
- **Counter angka jalan:** hero stats (2.252 / 7.606 / Rp 461jt / 11+) menghitung naik dari 0 saat terlihat. Durasi ~1.5–2s, easing easeOut.
- **Hover:** tombol CTA sedikit membesar (scale 1.03) + warna menggelap; kartu layanan terangkat (translateY -6px + shadow lebih dalam).
- **Hero:** elemen masuk berurutan (badge → headline → subheadline → CTA → stats).
- **WAJIB:** hormati `prefers-reduced-motion` — matikan animasi untuk user yang set itu (aksesibilitas).
- Jangan animasi yang mengganggu baca atau memperlambat. Halus > heboh.

---

## 3. STRUKTUR HALAMAN (urutan section — bangun sesuai urutan ini)

1. Navbar (sticky)
2. Hero + Hero Stats
3. Pain (Cermin Masalah)
4. Jembatan (Kenapa TikTok GO, Kenapa Sekarang)
5. Solusi / 4 Layanan (format pain→solusi)
6. Before → After (Transformasi)
7. Cara Kerja (4 langkah)
8. Bukti & Portofolio (3 brand)
9. Kenapa HYPE (Pembeda + Official Partner)
10. Paket Harga (3 tier)
11. FAQ
12. CTA Penutup
13. Footer

---

## 4. ISI TIAP SECTION (COPY FINAL — pakai apa adanya)

### SECTION 1 — NAVBAR (sticky, transparan→solid saat scroll)
- Kiri: Logo HYPE (kuning). Placeholder kalau belum ada.
- Tengah (desktop): anchor link → Layanan · Bukti · Paket · FAQ
- Kanan: Badge kecil **"✓ Official Partner TikTok GO"** + tombol kuning **"Konsultasi Gratis"** (scroll ke form / buka WA).
- Mobile: hamburger menu.

---

### SECTION 2 — HERO
**Badge atas (kecil, di atas headline):** `✓ Official Partner Resmi TikTok GO`

**Headline (H1, raksasa, kata bertanda [kuning] di-highlight):**
> Jutaan Orang Pakai TikTok untuk Mencari Tempat untuk [Dikunjungi]. Pastikan Mereka Menemukan [Brand Anda].

**Subheadline:**
> HYPE Media Indonesia menghubungkan merchant Anda dengan ribuan kreator di TikTok — ubah konten jadi penjualan yang nyata.

**CTA primer (tombol kuning besar):** `Konsultasi Gratis Sekarang` → buka WhatsApp dengan pesan pre-filled (lihat §5).
**CTA sekunder (tombol outline):** `Lihat Paket` → scroll ke section harga.

**HERO STATS (4 angka, counter jalan dari 0):**
| Angka | Label |
|---|---|
| **2.252** | Kreator aktif / bulan |
| **7.606** | Video ter-upload / bulan |
| **Rp 461 Jt** | GMV digenerate / bulan |
| **11+** | Brand dipercaya |

> Catatan ke agent: angka ini FINAL & berbasis data riil. Jangan ubah. Tampilkan besar & berani — ini senjata utama halaman.

---

### SECTION 3 — PAIN (Cermin Masalah)
**Judul section:**
> Mungkin Ini yang Sedang Anda Rasakan...

**Sub:** Produk bagus, tempat oke — tapi kenapa hasilnya gitu-gitu aja?

**3 kartu pain (ikon + judul + 1 kalimat):**
1. **Kunjungan Stagnan** — "Yang datang segitu-segitu saja. Tiap bulan harusnya naik, tapi grafiknya jalan di tempat."
2. **Bingung Naikkan Pengunjung** — "Sudah coba berbagai cara, tapi tetap bingung gimana caranya bikin pengunjung konsisten bertambah."
3. **Budget Marketing Boncos** — "Sudah keluar uang iklan, tapi nggak kelihatan dampaknya ke jumlah orang yang benar-benar datang."

> Layout: 3 kolom (desktop) / stack (mobile). Background abu muda. Tone empatik, bahasa pemilik usaha.

---

### SECTION 4 — JEMBATAN (Kenapa TikTok GO, Kenapa Sekarang)
**Judul:**
> Pelanggan Anda Sudah Pindah ke TikTok. Outlet Anda Sudah di Sana?

**Paragraf pembuka:**
> Cara orang Indonesia mencari tempat makan sudah berubah total. Bukan lagi Google atau blog — sekarang mereka buka TikTok, nonton review, lalu langsung datang.

**4 data poin (kartu kecil / stat strip):**
- **65%** orang Indonesia kini cari rekomendasi kuliner lewat platform digital.
- **20x lipat** pertumbuhan pesanan harian merchant dine-in sepanjang 2025.
- **60%+** pertumbuhan pencarian layanan lokal di TikTok tiap tahun.
- **1 aplikasi saja** — nonton → klik tag lokasi → menu muncul → pesan langsung.

**Penekanan (highlight kuning):**
> Dengan TikTok GO, calon pelanggan tidak perlu ribet pindah aplikasi. Semakin sedikit langkah, semakin tinggi yang jadi beli.

---

### SECTION 5 — SOLUSI / 4 LAYANAN (format pain→solusi)
**Judul:**
> Inilah Cara HYPE Menyelesaikannya

Tiap layanan = 1 kartu. Dibuka dengan **pain (kuning, kecil)** lalu **nama layanan** lalu penjelasan.

**Layanan 1**
- Pain: *"Kunjungan stagnan?"*
- **Creator Visit & Matching**
- "Kami kerahkan puluhan hingga ratusan kreator lokal yang niche-nya cocok dengan bisnis Anda untuk datang & bikin konten. Outlet Anda muncul di FYP calon pelanggan terdekat."

**Layanan 2**
- Pain: *"Budget iklan nggak ada jejaknya?"*
- **Strategi Konten Konversi**
- "Bukan asal upload. Tiap konten dirancang dengan hook & call-to-action ber-CTR tinggi yang mengarahkan penonton langsung pesan, bukan sekadar nonton."

**Layanan 3**
- Pain: *"Bingung cara main di TikTok GO?"*
- **Aktivasi Voucher & Katalog TikTok GO**
- "Kami setup voucher menarik & kelola katalog merchant Anda di TikTok GO sampai siap konversi. Anda tinggal terima pengunjung."

**Layanan 4** *(tandai: tersedia di paket Growth & Dominate)*
- Pain: *"Mau ramai real-time?"*
- **Kreator LIVE**
- "Puluhan kreator melakukan LIVE untuk mendongkrak awareness & penjualan secara langsung. Interaksi real-time yang mendekatkan calon pelanggan ke brand Anda."

> Layout: grid 2x2 (desktop) / stack (mobile). Hover: kartu terangkat.

---

### SECTION 6 — BEFORE → AFTER (Transformasi)
**Judul:**
> Bayangkan Perbedaannya

**3 baris perbandingan (kolom kiri "Sebelum" abu/redup ✕, kolom kanan "Sesudah HYPE" kuning/terang ✓):**

| ✕ Sebelum HYPE | ✓ Sesudah HYPE |
|---|---|
| Pengunjung stagnan, jalan di tempat | Pengunjung ramai & terus bertambah |
| Brand tidak dikenal di sosial media | Brand viral & banyak yang tahu di TikTok |
| Budget iklan tidak efisien, boncos | Budget semua terukur & tidak boncos |

> Visual: dua kolom kontras. Kiri muram (grayscale), kanan cerah (kuning). Animasi: baris reveal berurutan saat scroll.

---

### SECTION 7 — CARA KERJA (4 langkah)
**Judul:**
> Gampang. Cuma 4 Langkah.

1. **Konsultasi Gratis** — Kami pahami outlet & target Anda.
2. **Matching Kreator** — Kami pilihkan kreator lokal relevan dari 1.399+ database kami.
3. **Eksekusi Campaign** — Kreator bikin konten, voucher tayang, LIVE jalan.
4. **Outlet Anda Rame** — Pengunjung naik, penjualan naik, brand jadi hype.

> Visual: timeline horizontal bernomor (desktop) / vertikal (mobile). Tiap langkah ikon + nomor besar kuning.

---

### SECTION 8 — BUKTI & PORTOFOLIO (3 brand)
**Judul:**
> Hasil Nyata, Bukan Sekadar Janji

**Sub:** Rata-rata campaign kami achieve **di atas 100%** dari target.

**3 kartu case study:**

**Bingxue** — *Eksekusi Sempurna*
- 300 kreator aktif · 1.200 video ter-upload · **100% target tercapai**

**Momoyo** — *GMV Tertinggi*
- 277 kreator · 892 video · **Rp 125,9 Juta GMV** digenerate

**KFC** — *Brand Nasional*
- 189 kreator · 670 video · **Rp 62,8 Juta GMV** digenerate

**Logo strip "Dipercaya oleh":** KFC · Domino's Pizza · HokBen · Richeese Factory · Momoyo · D'Crepes · Tianlala · J'Chicken · Bingxue · Roti O · Sushi Stop
> Tampilkan sebagai baris logo grayscale yang jadi berwarna saat hover (atau marquee bergerak pelan). Placeholder logo kalau aset belum ada.

---

### SECTION 9 — KENAPA HYPE (Pembeda + Official Partner)
**Judul:**
> Kenapa HYPE, Bukan yang Lain?

**Poin pembeda (kartu/list dengan ikon centang kuning):**
1. **Official Partner Resmi TikTok GO** — Kami partner resmi yang memang bertugas membantu brand berkembang lewat TikTok GO. Daftar sendiri cuma dapat katalog kosong tanpa kreator yang promosi — bareng HYPE, 1.399+ kreator siap mengeksekusi.
2. **Ribuan Kreator Berkualitas** — Database 1.399+ kreator tersebar di seluruh Indonesia, dikurasi by niche — bukan asal viral.
3. **Manajemen Kreator Efisien** — SDM kami mengarahkan kreator menghasilkan konten ber-CTR & konversi tinggi, bukan sekadar banyak.
4. **Budget Dioptimalkan** — Beda dengan endorse yang bayar mahal ke satu kreator untuk sekali post, di HYPE budget Anda kami sebar ke puluhan hingga ratusan kreator — jangkauan jauh lebih luas dengan biaya yang sama. Lewat sistem barter voucher, banyak kreator ikut campaign tanpa menambah beban budget Anda.

**Highlight kuning (klaim):**
> Terbukti meningkatkan jumlah visit ke merchant hingga **70%**.

---

### SECTION 10 — PAKET HARGA (3 tier)
**Judul:**
> Pilih Paket yang Pas untuk Bisnis Anda

**Badge atas:** ⚡ Slot terbatas untuk bulan ini

| | **STARTER** | **GROWTH** ⭐ Paling Populer | **DOMINATE** |
|---|---|---|---|
| Harga | **Rp 5 Juta** | **Rp 10 Juta** | **Rp 20 Juta** |
| Kreator | s/d 50 kreator | s/d 800 kreator | s/d 3.000 kreator |
| Video ter-upload | s/d 500 video | s/d 2.000 video | s/d 5.000 video |
| Creator Matching by niche | ✓ | ✓ | ✓ |
| Strategi Konten Konversi | ✓ | ✓ | ✓ |
| Setup Voucher & Katalog | ✓ | ✓ | ✓ |
| Kreator LIVE | — | 20–35 kreator | 35–50 kreator |
| | CTA: Pilih Starter | CTA: Pilih Growth | CTA: Pilih Dominate |

> **GROWTH** di tengah, di-highlight (border kuning tebal + badge "Paling Populer" + sedikit lebih besar/terangkat). Ini psikologis: arahkan mata ke tier tengah.
> Semua tombol CTA → buka WhatsApp pre-filled.
> Tampilkan catatan kecil: "Harga mulai dari. Bisa disesuaikan dengan kebutuhan & jumlah outlet brand Anda."

---

### SECTION 11 — FAQ
Accordion (shadcn Accordion). Isi:

1. **Berapa lama lihat hasilnya?**
   "Hasil mulai terlihat dalam 1 minggu setelah campaign selesai berjalan."

2. **Apa bedanya dengan endorse biasa?**
   "Endorse biasa bayar mahal ke satu kreator untuk sekali post saja. Di HYPE, budget yang sama kami sebar ke puluhan hingga ratusan kreator — jangkauannya jauh lebih luas. Lewat sistem barter voucher, makin banyak kreator ikut tanpa menambah beban budget Anda."

3. **Outlet saya kecil / baru, bisa ikut?**
   "Sangat bisa. TikTok GO justru efektif untuk bisnis yang belum punya nama besar, karena konten kreator membangun awareness dari nol."

4. **Kenapa harus lewat agency, tidak daftar TikTok GO sendiri?**
   "Daftar sendiri hanya memberi Anda katalog — tanpa kreator yang mempromosikan, outlet tetap sepi. Sebagai Official Partner TikTok GO, HYPE membawa 1.399+ kreator siap eksekusi plus strategi konten yang terbukti."

5. **Apa itu TikTok GO?**
   "Layanan TikTok yang menghubungkan konten video dengan kunjungan nyata ke tempat usaha. Penonton nonton review, klik tag lokasi, beli voucher, lalu datang ke outlet Anda — semua dalam satu aplikasi."

---

### SECTION 12 — CTA PENUTUP (full-width, background kuning)
**Headline (hitam, besar):**
> Slot Bulan Ini Terbatas. Outlet Anda Berikutnya?

**Sub:**
> Konsultasi gratis, tanpa ribet. Cukup kirim nama & nomor WA — tim kami yang analisis potensi outlet Anda.

**Form ringkas (3 field):** Nama · Nama Merchant · No. WhatsApp → tombol **"Kirim & Konsultasi Gratis"**
**ATAU tombol besar:** **"Langsung Chat WhatsApp"** → pre-filled (§5).

---

### SECTION 13 — FOOTER
- Logo HYPE + tagline singkat.
- Kontak: WhatsApp, Instagram/TikTok, email.
- Badge "Official Partner TikTok GO".
- Anchor links ulang.
- Copyright © 2026 HYPE Media Indonesia.

---

## 5. SPESIFIKASI CTA / WHATSAPP (penting)

Semua tombol konsultasi/CTA mengarah ke WhatsApp deep link dengan pesan pre-filled:

```
https://wa.me/<NOMOR_WA>?text=Halo%20HYPE%20Media%2C%20Saya%20mau%20konsultasi%20perihal%20Paket%20Layanan%20TikTok%20GO%20di%20HYPE%20untuk%20bisnis%20saya
```
Teks asli: *"Halo HYPE Media, Saya mau konsultasi perihal Paket Layanan TikTok GO di HYPE untuk bisnis saya"*

- Ganti `<NOMOR_WA>` dengan nomor format internasional tanpa "+" (mis. 628xxxxxxxxxx).
- Tombol CTA paket boleh menambahkan nama paket ke pesan (mis. "...Paket Growth...").
- Sediakan tombol WhatsApp **floating** (pojok kanan bawah, sticky) di seluruh halaman.

---

## 6. ATURAN KONTEN (jangan dilanggar)

- **Jangan mengarang angka/klaim baru.** Hanya gunakan angka di dokumen ini.
- Angka bukti (2.252 / 7.606 / Rp 461jt / 11 brand / case 3 brand) adalah **data riil** — tampilkan apa adanya.
- Klaim "official partner" & "70% peningkatan visit" sudah disetujui klien & bisa dibuktikan — boleh ditampilkan.
- Bahasa: Indonesia, gaya pemilik usaha — hangat, percaya diri, tidak kaku, tidak lebay.
- Mobile-first non-negotiable.

---

## 7. CHECKLIST QA SEBELUM SELESAI

- [ ] Tampil sempurna di mobile (375px) sampai desktop (1440px+).
- [ ] Semua CTA membuka WhatsApp pre-filled dengan benar.
- [ ] Counter angka hero jalan saat masuk viewport.
- [ ] Scroll reveal halus di semua section, `prefers-reduced-motion` dihormati.
- [ ] Kontras teks cukup (hitam di atas kuning, bukan putih).
- [ ] GROWTH (tier tengah) menonjol secara visual.
- [ ] Tombol WA floating muncul & sticky.
- [ ] Tidak ada placeholder/lorem ipsum tersisa di teks final.
- [ ] Logo & warna kuning sesuai brand HYPE (sesuaikan hex dengan logo asli).
- [ ] Load cepat (optimasi gambar, lazy-load di bawah fold).

---

*Dokumen ini adalah sumber kebenaran tunggal untuk build. Jika ada keraguan konten, ikuti dokumen ini; jangan berimprovisasi pada angka atau klaim.*
