<div align="center">
  <img src="frontend/public/linkswear.png" alt="Linkswear Logo" width="250" />

  # 🛍️ Linkswear eCommerce & Affiliate Platform

  **"Still Play With It"**
  
  *Enterprise-grade fashion eCommerce platform integrated with multi-merchant capabilities and a powerful affiliate marketing engine.*

  <p align="center">
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
    <img src="https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white" />
    <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  </p>
</div>

---

## 📖 Tentang Linkswear

Berdiri sejak 2011, **Linkswear** adalah brand ritel fashion pria terkemuka. Nama "Linkswear" merupakan perpaduan dari **"Link"** (hubungan, relasi, loyalitas) dan **"Wear"** (pakaian). Kami tidak hanya merancang pakaian berkualitas; kami merancang gaya hidup dan koneksi yang terus tumbuh bersama pelanggan kami.

Platform eCommerce Linkswear dibangun dengan arsitektur sistem modern untuk memfasilitasi operasional ritel, *Marketplace Multi-Merchant*, dan *Sistem Affiliate* yang terintegrasi penuh. Ini memungkinkan model bisnis luas di mana *reseller*, mitra, dan kreator dapat tumbuh bersama *brand*.

---

## 🚀 Fitur Utama

- 🛒 **Modern Storefront**: UI/UX premium yang responsif dengan pencarian produk cerdas, filter dinamis, wishlist, dan keranjang belanja *multi-merchant*.
- 🤝 **Advanced Affiliate Engine**: Pelacakan konversi presisi dengan *unique referral link*, sistem cookie 30 hari, dan manajemen *network* afiliasi (*leaderboard* & analitik).
- 🏅 **Tiered Membership**: Penyesuaian persentase komisi secara otomatis berdasarkan tingkatan afiliasi.
- 🏪 **Multi-Merchant Dashboard**: Platform terdedikasi bagi mitra untuk mengelola stok, harga, variasi ukuran produk, dan pemrosesan pesanan mandiri.
- 💳 **Fintech & Automated Payouts**: E-wallet internal untuk menampung pendapatan bersih, fitur pencairan dana (withdrawal), dan *Automatic Revenue Splitting*.
- 🔐 **Granular RBAC**: Sistem *Role-Based Access Control* canggih untuk mengatur izin (*permissions*) kru manajemen (Catalog Manager, Finance Officer, CS Lead, dll).

---

## 🧩 Arsitektur Sistem & Peran

Platform ini dibangun menggunakan pemisahan *layer* yang jelas antara antarmuka pengguna dan *core engine*:

```text
┌─────────────────────────────────────────────────────────────────┐
│                        PLATFORM LAYER                           │
│                                                                 │
│   🛒 Pembeli ───→ Linkswear Storefront ────→ Checkout           │
│   🏪 Merchant ──→ Merchant Dashboard ──────→ Product Mgmt       │
│   🤝 Affiliate ─→ Affiliate Portal ────────→ Commission Tracker │
│   🛡️ Admin ─────→ Superadmin Panel ────────→ Global Config      │
│                                                                 │
│   ┌─────────────────────────────────────┐                       │
│   │         CORE ENGINE LAYER           │                       │
│   │  📦 Order Engine │ 💰 Commission    │                       │
│   │  💵 Payment Split│ 🏦 Wallet System │                       │
│   └─────────────────────────────────────┘                       │
│                                                                 │
│   ┌──────────────────────┐                                      │
│   │    DATA LAYER        │                                      │
│   │  🐘 PostgreSQL │ 🔴 Redis           │                       │
│   └──────────────────────┘                                      │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🏆 Sistem Komisi & Membership Tier

Sistem afiliasi didesain dengan hierarki *tier* yang dikalkulasi secara terotomatisasi untuk memacu loyalitas dan kinerja dari afiliator:

| Tier | Fee Langganan | Komisi Base | Syarat Naik Tier (Auto-Upgrade) |
|---|---|---|---|
| **Bronze** | Gratis | 3% | — |
| **Silver** | Rp 50.000/bulan | 5% | Total *Earn* Rp 5.000.000 |
| **Gold** | Rp 150.000/bulan | 8% | Total *Earn* Rp 25.000.000 |
| **Platinum** | Rp 300.000/bulan | 12% | Undangan eksklusif / *Earn* Rp 100M |

---

## 💳 Integrasi Pembayaran Terpadu

Platform Linkswear mendukung integrasi pembayaran terpadu menggunakan *payment gateway* standar industri (seperti Midtrans/Xendit), memungkinkan metode pembayaran instan:
- **Virtual Account** (BCA, BNI, BRI, Mandiri)
- **E-Wallets & QRIS** (GoPay, OVO, DANA, ShopeePay)
- **Credit Card** & **Cicilan**

Setiap pesanan diproses oleh engine *Split Payment* untuk menghitung porsi komisi merchant, bonus afiliasi, PPN, dan biaya layanan (*platform fee*) secara real-time.

---

## 🛠️ Stack Teknologi

| Komponen | Teknologi |
|---|---|
| **Frontend Web** | React 18 (Vite), Tailwind CSS v3, React Router v6 |
| **Backend API** | Go (Golang 1.21+), GORM, JWT Auth |
| **Database** | PostgreSQL (Relational Data & JSONB) |
| **Caching/Queue** | Redis |
| **Assets & Icons** | Heroicons, Boxicons, Material Symbols |

---

## 📁 Struktur Proyek

```text
linkswear/
├── frontend/                # Aplikasi Web SPA (React)
│   ├── src/
│   │   ├── components/      # UI Reusable (Layouts, Buttons, Modals)
│   │   ├── pages/           # View Layer (Admin, Affiliate, Merchant, Store)
│   │   └── lib/             # API Client, Auth Utilities, formatters
│   └── package.json
│
├── backend/                 # API Server (Go)
│   ├── controllers/         # HTTP Handlers
│   ├── models/              # Entity Schema & Migrations
│   ├── routes/              # Endpoint Registrations
│   ├── seeder/              # Auto-Seed Bootstrap (Roles, Configs, Defaults)
│   └── main.go              # Entry Point & Bootstrap
│
└── README.md                # Dokumentasi Platform
```

---

<p align="center">
  <b>© 2026 Linkswear. Still Play With It.</b><br/>
  Jl. Villa Mutiara Cikarang No.52, Ciantra, Cikarang Sel., Kabupaten Bekasi, Jawa Barat 17530
</p>
