# 🛍️ Linkswear eCommerce & Affiliate Platform

<p align="center">
  <img src="frontend/public/linkswear.png" alt="Linkswear Logo" width="200" />
</p>

> **"Still Play With It"**
> 
> Linkswear adalah brand ritel fashion pria yang berdiri sejak tahun 2011. Nama Linkswear berasal dari dua kata: **"Link"** yang berarti hubungan, relasi, dan loyalitas, serta **"Wear"** yang berarti pakaian. Linkswear hadir bukan hanya sebagai brand fashion, tetapi juga sebagai bagian dari gaya hidup dan koneksi dengan customer yang terus tumbuh bersama kami.

---

## 📋 Daftar Isi

- [Visi & Profil Bisnis](#-visi--profil-bisnis)
- [Gambaran Umum Sistem](#-gambaran-umum-sistem)
- [Aktor & Peran Pengguna](#-aktor--peran-pengguna)
- [Fitur Utama](#-fitur-utama)
- [Sistem Komisi & Membership Tier](#-sistem-komisi--membership-tier)
- [Integrasi Pembayaran](#-integrasi-pembayaran)
- [Tech Stack](#-tech-stack)
- [Struktur Proyek](#-struktur-proyek)

---

## 🎯 Visi & Profil Bisnis

- **Brand:** linkswear.id
- **Kategori Bisnis:** Fashion Pria
- **Jenis Layanan:** Branding + Selling
- **Tagline:** Still Play With It
- **Fokus:** Menghadirkan produk fashion pria yang wearable, berkualitas, dan relevan dengan lifestyle masa kini.

Sistem eCommerce Linkswear tidak hanya berfungsi sebagai toko ritel online standar, tetapi juga ditenagai oleh **Marketplace Multi-Merchant** dan **Sistem Affiliate Terintegrasi**. Ini memungkinkan model bisnis yang luas di mana reseller, mitra, dan kreator dapat tumbuh bersama brand.

---

## 🧩 Gambaran Umum Sistem

Platform ini dirancang dengan infrastruktur *modern web* untuk memisahkan ekosistem menjadi beberapa layer utama:

```
┌─────────────────────────────────────────────────────────────────┐
│                        PLATFORM LAYER                           │
│                                                                 │
│   Pembeli ──→ Linkswear Storefront ──→ Cart & Checkout          │
│                                           │                     │
│   Merchant ──→ Merchant Dashboard ──→ Produk & Order Mgmt       │
│                                           │                     │
│   Affiliate ──→ Affiliate Portal ──→ Link Generator & Laporan   │
│                                           │                     │
│   Admin ──→ Superadmin Panel ──→ Semua Data & Konfigurasi       │
│                                           │                     │
│              ┌────────────────────────────┘                     │
│              ↓                                                  │
│   ┌─────────────────────────────────────┐                       │
│   │         CORE ENGINE LAYER           │                       │
│   │  Order Engine │ Commission Engine   │                       │
│   │  Payment Split│ Wallet System       │                       │
│   └─────────────────────────────────────┘                       │
│              │                                                  │
│   ┌──────────────────────┐                                      │
│   │    DATA LAYER        │                                      │
│   │  PostgreSQL │ Redis  │                                      │
│   └──────────────────────┘                                      │
└─────────────────────────────────────────────────────────────────┘
```

---

## 👥 Aktor & Peran Pengguna

### 1. Pembeli (Buyer)
- Mengunjungi platform dan melihat katalog fashion pria Linkswear dan merchant mitra.
- Dapat berbelanja melalui link affiliate (ref code otomatis tersimpan).
- Proses checkout cepat dan terintegrasi dengan berbagai metode pembayaran.

### 2. Merchant / Mitra
- Mengelola stok toko, harga, dan variasi ukuran produk.
- Menerima dan memproses pesanan yang masuk ke toko mereka.
- Memiliki e-wallet internal untuk menampung pendapatan bersih setelah dipotong biaya layanan.

### 3. Affiliate Member
- Berpartisipasi dalam program koneksi Linkswear untuk mendapatkan *passive income*.
- Mendapatkan komisi otomatis dari setiap transaksi sukses melalui link referral.
- Bisa naik ke tier yang lebih tinggi (Bronze, Silver, Gold, Platinum) berdasarkan performa penjualan.

### 4. Admin Platform (Linkswear HQ)
- Memantau penjualan global, laporan GMV, dan operasional platform.
- Mengelola pengaturan afiliasi, memoderasi produk dari mitra merchant, serta menangani pencairan dana (withdrawal) untuk member.

---

## ✨ Fitur Utama

- **Modern eCommerce Core:** Fitur pencarian, filter produk, galeri gambar, keranjang belanja multi-merchant, wishlist, dan riwayat pesanan.
- **Affiliate Engine:** *Unique referral link* dengan tracking konversi yang presisi dan sistem cookie (e.g. 30 hari).
- **Membership Tiering:** Penyesuaian persentase komisi secara otomatis berdasarkan tingkatan afiliasi.
- **Fintech & Payouts:** Integrasi gerbang pembayaran lengkap, manajemen saldo e-wallet merchant/affiliate, serta alur pencairan dana (withdrawal) ke rekening bank.
- **Admin & Merchant Dashboard:** UI/UX canggih untuk mengelola operasional bisnis fashion secara efisien.

---

## 🏆 Sistem Komisi & Membership Tier

Sistem afiliasi didesain dengan hierarki tier untuk memacu loyalitas dan kinerja dari afiliator:

| Tier | Fee Bulanan | Komisi Default | Syarat Naik Tier |
|---|---|---|---|
| **Bronze** | Gratis | 3% | — |
| **Silver** | Rp 50.000/bulan | 5% | Total earn Rp 5.000.000 |
| **Gold** | Rp 150.000/bulan | 8% | Total earn Rp 25.000.000 |
| **Platinum** | Rp 300.000/bulan | 12% | Undangan eksklusif / total earn Rp 100M |

---

## 💳 Integrasi Pembayaran

Platform Linkswear mendukung integrasi pembayaran menggunakan **Midtrans / Xendit**, memberikan pilihan bayar yang mudah bagi *customer*:
- **Virtual Account** (BCA, BNI, BRI, Mandiri)
- **E-Wallets & QRIS** (GoPay, OVO, DANA, ShopeePay)
- **Credit Card** & **Cicilan**

Sistem dilengkapi dengan kapabilitas *Automatic Revenue Splitting* (membelah pendapatan antara Merchant, Affiliate, dan Platform secara otomatis).

---

## 🛠️ Tech Stack

| Komponen | Teknologi Utama |
|---|---|
| **Frontend Web** | React (Vite) + Tailwind CSS |
| **Backend API** | Go (Golang) + GORM |
| **Database** | PostgreSQL |
| **Caching/Queue** | Redis |
| **Autentikasi** | JWT (JSON Web Tokens) dengan RBAC |
| **Aset Visual** | Heroicons, Boxicons, Material Symbols |

---

## 📁 Struktur Proyek

```text
linkswear/
├── frontend/                # Aplikasi Web React
│   ├── src/
│   │   ├── components/      # Komponen UI Reusable
│   │   ├── pages/           # Halaman Aplikasi (Admin, Affiliate, Merchant, Buyer)
│   │   ├── assets/          # Logo dan File Statik
│   │   └── App.jsx          # Entry Point & Routing
│   └── package.json
│
├── backend/                 # API Server Golang
│   ├── controllers/         # Logika HTTP & Request Handling
│   ├── models/              # Skema Database (GORM)
│   ├── routes/              # Definisi Endpoint API
│   ├── seeder/              # Data Dummy & Inisialisasi Database
│   ├── services/            # Logika Bisnis Inti
│   ├── main.go              # Entry Point Server
│   └── go.mod
│
└── README.md                # Dokumentasi Platform
```

---

<p align="center">
  <b>© 2026 Linkswear. Still Play With It.</b><br/>
  Jl. Villa Mutiara Cikarang No.52, Ciantra, Cikarang Sel., Kabupaten Bekasi, Jawa Barat 17530
</p>
