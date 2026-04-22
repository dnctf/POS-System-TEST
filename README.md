# Sistem POS Berbasis Web

Sistem Point of Sale (POS) berbasis web yang komprehensif untuk manajemen toko dan kedai dengan fitur lengkap untuk pengelolaan stok, HPP, margin, harga, laporan keuangan, manajemen pelanggan, dan lebih banyak lagi.

## Fitur Utama

### 1. **Manajemen Produk**
- Tambah, edit, hapus produk
- SKU unik untuk setiap produk
- Varian produk (ukuran, warna, dll)
- Foto produk
- Kategori produk

### 2. **Manajemen Stok & HPP**
- Pelacakan stok real-time
- Harga Pokok Penjualan (HPP)
- Harga beli dan harga jual
- Perhitungan margin otomatis
- Alert stok minimum

### 3. **Penjualan (POS)**
- Interface penjualan intuitif
- Keranjang belanja real-time
- Dukungan multiple pembayaran
- Nomor meja untuk restoran
- Diskon dan promosi

### 4. **Manajemen Pelanggan**
- Database pelanggan lengkap
- Riwayat transaksi pelanggan
- Tipe pelanggan (retail/grosir)
- Kredit limit
- Kontak dan alamat

### 5. **Manajemen Diskon**
- Diskon persentase
- Diskon nominal
- Diskon berdasarkan kategori/produk
- Diskon pelanggan spesifik
- Periode promo

### 6. **Laporan Keuangan**
- Laporan penjualan harian/bulanan
- Laporan profit & loss
- Ringkasan metode pembayaran
- Analisis margin
- Export laporan

### 7. **Manajemen Pesanan**
- Purchase order dari supplier
- Tracking penerimaan stok
- Manajemen HPP

## Stack Teknologi

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT

### Frontend
- **Framework**: React 18
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3

## Struktur Project

```
POS System/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── utils/
│   │   └── index.js
│   ├── migrations/
│   ├── package.json
│   ├── .env
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── index.jsx
│   ├── public/
│   ├── package.json
│   ├── .env
│   └── .env.example
└── README.md
```

## Instalasi

### Prasyarat
- Node.js v16+
- PostgreSQL v12+
- npm atau yarn

### Setup Backend

1. Masuk ke folder backend:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Konfigurasi database di `.env`:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pos_system
DB_USER=postgres
DB_PASSWORD=your_password
```

4. Jalankan migrasi database:
```bash
psql -U postgres -d pos_system -f migrations/001_initial_schema.sql
```

5. Jalankan server:
```bash
npm run dev
```

Server akan berjalan di `http://localhost:5000`

### Setup Frontend

1. Masuk ke folder frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Konfigurasi API di `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Jalankan aplikasi:
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## Database Schema

Sistem menggunakan PostgreSQL dengan tabel-tabel berikut:

- **users** - Data pengguna/staff
- **customers** - Data pelanggan
- **categories** - Kategori produk
- **products** - Data produk
- **product_variants** - Varian produk
- **tables** - Nomor meja (untuk restoran)
- **discounts** - Manajemen diskon
- **transactions** - Transaksi penjualan
- **transaction_items** - Detail item transaksi
- **stock_adjustments** - Penyesuaian stok
- **daily_sales_summary** - Ringkasan penjualan harian
- **purchase_orders** - Pesanan pembelian
- **po_items** - Item pesanan pembelian

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `GET /api/products/:id` - Get product detail
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/sku/:sku` - Get by SKU

### Customers
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create customer
- `GET /api/customers/:id` - Get customer detail
- `PUT /api/customers/:id` - Update customer
- `GET /api/customers/:id/transactions` - Get transaction history

### Transactions
- `POST /api/transactions` - Create transaction
- `GET /api/transactions/:id` - Get transaction detail
- `GET /api/transactions` - Get transactions (with filters)

### Reports
- `GET /api/reports/daily-summary` - Get daily summary
- `GET /api/reports/monthly` - Get monthly report
- `GET /api/reports/profit-loss` - Get P&L report

## Panduan Penggunaan

### Membuat Transaksi Penjualan
1. Buka halaman POS
2. Cari dan tambahkan produk ke keranjang
3. Pilih pelanggan (opsional)
4. Masukkan diskon jika ada
5. Pilih metode pembayaran
6. Klik Checkout

### Manajemen Produk
1. Buka halaman Produk
2. Tambah produk baru atau edit produk existing
3. Isi informasi: nama, SKU, kategori, HPP, harga jual
4. Tambahkan varian jika produk memiliki variasi
5. Upload foto produk
6. Simpan

### Laporan Keuangan
1. Buka halaman Laporan
2. Pilih periode (harian/mingguan/bulanan)
3. Lihat ringkasan penjualan, profit, dan breakdown pembayaran
4. Export laporan dalam format PDF/Excel

## Fitur Keamanan

- Authentication menggunakan JWT
- Password encryption dengan bcryptjs
- Input validation dan sanitization
- SQL injection prevention
- CORS configuration
- Error handling yang proper

## Roadmap

- [ ] Multi-cabang support
- [ ] Integrasi payment gateway
- [ ] Mobile app (React Native)
- [ ] Cloud backup
- [ ] Advanced analytics
- [ ] Barcode/QR code scanner
- [ ] Multi-currency support
- [ ] Inventory forecasting

## Lisensi

MIT

## Kontak & Support

Untuk pertanyaan atau masalah, silakan buat issue di repository ini.

---

Dibuat dengan ❤️ untuk mendukung bisnis Anda
