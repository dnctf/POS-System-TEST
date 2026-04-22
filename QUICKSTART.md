# Quick Start Guide - Sistem POS

Panduan cepat untuk memulai menggunakan Sistem POS.

## 🚀 Setup Cepat (5 Menit)

### 1. Setup Database

```bash
# Buat database PostgreSQL
psql -U postgres -c "CREATE DATABASE pos_system;"
```

### 2. Backend Setup & Run

```bash
cd backend
npm install
npm run migrate
npm run seed
npm run dev
```

Server backend akan berjalan di `http://localhost:5000`

### 3. Frontend Setup & Run

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## 🔐 Login Default

Setelah seed berhasil:

**Admin Access:**
- URL: `http://localhost:3000`
- Username: `admin`
- Password: `admin123`

**Cashier Access:**
- Username: `cashier`
- Password: `cashier123`

## 📋 Langkah Pertama Setelah Login

### 1. Setup Produk
1. Buka menu Produk
2. Tambah kategori (jika belum ada)
3. Tambah beberapa produk dengan:
   - SKU unik
   - Nama produk
   - Harga beli (HPP)
   - Harga jual
   - Stok awal

### 2. Setup Pelanggan (Opsional)
1. Buka menu Pelanggan
2. Tambah pelanggan baru:
   - Kode pelanggan
   - Nama
   - Contact info
   - Alamat

### 3. Buat Transaksi Penjualan
1. Buka menu POS
2. Cari & tambahkan produk ke keranjang
3. Ubah quantity sesuai kebutuhan
4. Pilih metode pembayaran
5. Klik Checkout

### 4. Lihat Laporan
1. Buka menu Laporan
2. Pilih tanggal
3. Lihat ringkasan penjualan

## 🛠️ Common Tasks

### Menambah Produk Baru

```bash
# Via API
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "SKU001",
    "name": "Product Name",
    "categoryId": 1,
    "purchasePrice": 50000,
    "sellingPrice": 75000
  }'
```

### Membuat Transaksi

```bash
# Via API
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": null,
    "items": [
      {
        "productId": 1,
        "quantity": 2,
        "unitPrice": 75000
      }
    ],
    "paymentMethod": "cash",
    "discountTotal": 0,
    "taxAmount": 0
  }'
```

## 📊 API Testing (Postman)

### Setup Postman

1. Download Postman dari https://www.postman.com/
2. Create new collection "POS System"
3. Add requests untuk setiap endpoint:

#### Login
```
POST http://localhost:5000/api/auth/login

Body (JSON):
{
  "username": "admin",
  "password": "admin123"
}
```

#### Get Products
```
GET http://localhost:5000/api/products?page=1&limit=10

Headers:
Authorization: Bearer YOUR_TOKEN
```

## 🐛 Troubleshooting Cepat

| Problem | Solution |
|---------|----------|
| `ECONNREFUSED` | Pastikan PostgreSQL running |
| `database does not exist` | Jalankan: `npm run migrate` |
| Port sudah digunakan | Ubah di .env atau gunakan port lain |
| Login gagal | Pastikan seed sudah dijalankan: `npm run seed` |
| Token invalid | Login ulang dan gunakan token baru |

## 📁 File Penting

| File | Fungsi |
|------|--------|
| `backend/.env` | Konfigurasi backend |
| `frontend/.env` | Konfigurasi frontend |
| `backend/migrations/001_initial_schema.sql` | Database schema |
| `backend/scripts/seed.js` | Initial data seeding |

## 🔗 Link Penting

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000/api`
- Health Check: `http://localhost:5000/api/health`
- pgAdmin (jika installed): `http://localhost:5050`

## 📚 Dokumentasi Lengkap

Untuk informasi lebih detail, lihat:
- [README.md](./README.md) - Overview sistem
- [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md) - Setup detail
- [FEATURES.md](./FEATURES.md) - Fitur lengkap
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - API reference

## 💡 Tips

1. **Backup Database**: Backup database secara berkala
   ```bash
   pg_dump pos_system > backup.sql
   ```

2. **Lihat Logs**: Check backend console untuk error details

3. **Reset Database**: Clear data dan mulai fresh
   ```bash
   npm run migrate
   npm run seed
   ```

4. **Change Admin Password**: Update setelah login
   - Admin panel (akan ditambahkan)
   - Atau update direct di database

## 🆘 Butuh Help?

1. Baca dokumentasi yang tersedia
2. Check error messages di console
3. Verifikasi konfigurasi environment
4. Reset database jika diperlukan

---

**Selamat! Anda siap menggunakan Sistem POS! 🎉**

Untuk pertanyaan lebih lanjut, lihat dokumentasi yang lebih lengkap atau hubungi tim development.
