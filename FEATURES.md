# Fitur Sistem POS

Dokumentasi lengkap fitur-fitur yang tersedia dalam sistem POS web.

## 1. Manajemen Autentikasi & User

### Login
- Login dengan username/password
- JWT token-based authentication
- Ekspirasi token otomatis (7 hari default)
- Multiple roles (admin, manager, staff)

### Manajemen User
- Create user (admin only)
- Update profil user
- Deactivate user
- Role-based access control

**API Endpoints:**
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info

---

## 2. Manajemen Produk

### CRUD Produk
- Tambah produk baru
- Edit informasi produk
- Hapus produk
- List produk dengan pagination
- Filter berdasarkan kategori

### Informasi Produk
- **SKU**: Unique identifier untuk setiap produk
- **Nama**: Nama produk
- **Deskripsi**: Deskripsi lengkap
- **Kategori**: Pengelompokan produk
- **Harga Beli** (HPP): Harga pokok penjualan
- **Harga Jual**: Harga yang dijual ke pelanggan
- **Margin**: Otomatis dihitung (harga jual - HPP)
- **Unit**: Satuan (pcs, kg, liter, dll)
- **Stok**: Quantity tersedia
- **Stok Minimum**: Alert jika stok menipis
- **Foto**: URL foto produk
- **Variasi**: Support untuk varian produk

### Varian Produk
- Tambah varian (size, color, dll)
- Harga berbeda per varian
- Stok terpisah per varian
- SKU unik per varian

### Alert Stok
- Notifikasi produk stok rendah
- List produk yang perlu restock
- Tracking minimum stock level

**API Endpoints:**
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `GET /api/products/:id` - Get product detail
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/sku/:sku` - Get by SKU
- `GET /api/products/low-stock` - Get low stock products
- `POST /api/products/:productId/variants` - Add variant

---

## 3. Manajemen Pelanggan

### CRUD Pelanggan
- Tambah pelanggan baru
- Edit data pelanggan
- List pelanggan dengan pagination
- Search pelanggan

### Data Pelanggan
- **Kode**: Unique customer code
- **Nama**: Nama pelanggan
- **Email**: Alamat email
- **Telepon**: Nomor telepon
- **Alamat**: Alamat lengkap
- **Kota/Provinsi**: Lokasi
- **Tipe**: Retail atau Grosir
- **Kredit Limit**: Batas kredit (jika ada)
- **Total Pembelian**: Accumulated purchase amount

### Fitur Pelanggan
- Riwayat transaksi
- Total pembelian tracking
- Tipe pelanggan management
- Status pelanggan (active/inactive)

**API Endpoints:**
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create customer
- `GET /api/customers/:id` - Get customer detail
- `PUT /api/customers/:id` - Update customer
- `GET /api/customers/:id/transactions` - Get transaction history

---

## 4. Sistem Penjualan (POS)

### Proses Transaksi
1. Tambahkan produk ke keranjang
2. Pilih pelanggan (opsional)
3. Pilih nomor meja (untuk restoran)
4. Tambahkan diskon (jika ada)
5. Pilih metode pembayaran
6. Selesaikan transaksi

### Keranjang Belanja
- Add product ke cart
- Update quantity
- Remove product
- Clear cart
- Real-time totals

### Transaksi
- Auto-generated transaction number
- Multiple payment methods (cash, card, e-wallet)
- Customer association
- Table assignment (untuk restoran)
- Diskon support
- Tax calculation
- Auto stock adjustment

### Detail Transaksi
- Subtotal
- Discount amount
- Tax amount
- Total amount
- Items breakdown

**API Endpoints:**
- `POST /api/transactions` - Create transaction
- `GET /api/transactions/:id` - Get transaction detail
- `GET /api/transactions` - Get transactions (dengan date range filter)

---

## 5. Manajemen Meja (Nomor Meja)

### Fitur Meja
- Setup meja 1-10 (default)
- Status meja (available, occupied, reserved)
- Kapasitas per meja
- Lokasi meja
- Update status saat checkout

### Booking Meja
- Tentukan meja untuk transaksi
- Track meja yang tersedia
- Update status meja

---

## 6. Manajemen Diskon

### Tipe Diskon
- **Persentase**: Diskon % dari total
- **Nominal**: Diskon dengan jumlah tetap

### Kondisi Diskon
- Berdasarkan kategori produk
- Berdasarkan produk spesifik
- Berdasarkan pelanggan
- Minimum purchase amount
- Periode promo (start/end date)

### Tracking Diskon
- Max usage limit
- Usage counter
- Active/inactive status
- Otomatis expire

---

## 7. Manajemen Stok & HPP

### Stok Management
- Real-time stock tracking
- Stock adjustment (purchase, sale, return, loss)
- Bulk stock update
- Stock history logging

### HPP (Harga Pokok Penjualan)
- Track harga beli per produk
- Update harga beli
- Calculate margin otomatis
- Historical HPP tracking

### Adjustment Types
- **Purchase**: Stok masuk dari pembelian
- **Sale**: Stok keluar dari penjualan (otomatis)
- **Return**: Barang retur dari pelanggan
- **Loss**: Barang hilang/rusak
- **Adjustment**: Koreksi stok

### Stock History
- Timestamp setiap adjustment
- User yang adjust
- Reference number
- Reason/notes

**API Endpoints:**
- Stock adjustments melalui transaction creation
- History tracking di purchase orders

---

## 8. Manajemen Purchase Order

### PO Creation
- Buat PO ke supplier
- Tentukan quantity & harga
- Set expected delivery date
- Add notes

### PO Tracking
- Status PO (pending, received, partial, cancelled)
- Quantity ordered vs received
- Delivery date tracking
- Items in PO

### Auto Stock Update
- Automatic stock increment saat PO received
- Track received vs ordered quantity

---

## 9. Laporan Keuangan

### Daily Summary
- Total transaksi harian
- Total penjualan
- Total diskon
- Total tax
- Profit calculation
- Payment method breakdown

### Reports (To be enhanced)
- Monthly sales report
- Profit & Loss report
- Product sales analysis
- Customer analysis
- Payment method distribution

**API Endpoints:**
- `GET /api/reports/daily-summary` - Get daily summary
- `GET /api/reports/monthly-summary` - Monthly report
- `GET /api/reports/profit-loss` - P&L report

---

## 10. Fitur Keamanan

### Authentication & Authorization
- JWT token-based auth
- Password hashing (bcryptjs)
- Role-based access control
- Protected routes

### Data Protection
- Input validation
- SQL injection prevention
- CORS configuration
- Error handling

### Audit Trail
- User action logging (stockadjustments, etc)
- Timestamp on all records
- User tracking

---

## 11. Fitur Frontend

### Pages
1. **Login**: User authentication
2. **Dashboard**: Overview & navigation
3. **POS**: Penjualan interface
4. **Products**: Product management
5. **Customers**: Customer management
6. **Inventory**: Stock management
7. **Reports**: Financial reports

### Components
- Cart component
- Product list
- Customer list
- Transaction history
- Reports view

### Context State
- Shopping cart management
- Current user info
- Selected customer
- Selected table

---

## 12. Database Features

### Tables
- users (16 fields)
- customers (14 fields)
- categories (5 fields)
- products (13 fields)
- product_variants (10 fields)
- tables (6 fields)
- discounts (13 fields)
- transactions (12 fields)
- transaction_items (8 fields)
- stock_adjustments (8 fields)
- daily_sales_summary (10 fields)
- purchase_orders (10 fields)
- po_items (8 fields)

### Indexes
- 11+ indexes untuk performance optimization

### Relationships
- Foreign key constraints
- Cascade deletes
- Referential integrity

---

## Fitur yang Akan Datang

- [ ] Multi-branch support
- [ ] Advanced analytics & charts
- [ ] Barcode/QR scanner
- [ ] Supplier management
- [ ] Mobile app (React Native)
- [ ] Cloud backup
- [ ] Payment gateway integration
- [ ] Multi-currency support
- [ ] Inventory forecasting
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Advanced access control (ACL)
- [ ] Audit logs viewer
- [ ] Data export (PDF, Excel)
- [ ] API rate limiting

---

## Performance

### Optimizations
- Database indexes pada kolom yang sering dicari
- Pagination pada list endpoints
- Connection pooling PostgreSQL
- JWT caching
- CORS optimization

### Scalability
- Stateless backend design
- Database connection pooling
- Ready untuk horizontal scaling
- CDN-ready frontend build

---

## Compliance

### Standards
- REST API standard
- JSON responses
- Proper HTTP status codes
- Error handling standards

### Best Practices
- Code separation (MVC pattern)
- Reusable models
- DRY principles
- Environment-based config

---

Sistem POS ini didesain untuk scalability dan mudah di-extend dengan fitur-fitur tambahan sesuai kebutuhan bisnis Anda.
