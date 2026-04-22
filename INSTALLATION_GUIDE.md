# Panduan Instalasi Sistem POS

Panduan lengkap untuk menginstal dan menjalankan Sistem POS berbasis web.

## Prasyarat Sistem

Sebelum memulai, pastikan Anda telah menginstal:

- **Node.js v16+** - Download dari https://nodejs.org/
- **PostgreSQL v12+** - Download dari https://www.postgresql.org/download/
- **Git** (opsional) - Untuk version control
- **npm atau yarn** - Package manager (biasanya sudah terpasang dengan Node.js)

## Langkah-Langkah Instalasi

### 1. Setup Database PostgreSQL

#### Di Windows:

1. Buka pgAdmin atau PostgreSQL command line
2. Buat database baru:
```sql
CREATE DATABASE pos_system;
```

3. Buat user/role (opsional, jika tidak menggunakan postgres default):
```sql
CREATE ROLE pos_user WITH LOGIN PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE pos_system TO pos_user;
```

#### Di macOS/Linux:

```bash
# Login ke PostgreSQL
psql -U postgres

# Buat database
CREATE DATABASE pos_system;

# Buat user (opsional)
CREATE ROLE pos_user WITH LOGIN PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE pos_system TO pos_user;

# Keluar dari psql
\q
```

### 2. Setup Backend

#### a. Navigasi ke folder backend

```bash
cd backend
```

#### b. Install dependencies

```bash
npm install
```

#### c. Konfigurasi environment

Duplikasi file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Edit file `.env` dengan konfigurasi database Anda:

```
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pos_system
DB_USER=postgres
DB_PASSWORD=postgres

# JWT
JWT_SECRET=your-very-secret-key-change-this
JWT_EXPIRES_IN=7d

# API
API_URL=http://localhost:5000

# Uploads
UPLOADS_PATH=./uploads
```

#### d. Jalankan migrasi database

```bash
npm run migrate
```

Atau manually menggunakan psql:

```bash
psql -U postgres -d pos_system -f migrations/001_initial_schema.sql
```

#### e. Seed data (opsional - untuk data awal)

```bash
npm run seed
```

Data yang dihasilkan:
- Admin user: `admin` / `admin123`
- Cashier user: `cashier` / `cashier123`
- Kategori default: General
- Meja: T1-T10

#### f. Jalankan server backend

Untuk development:
```bash
npm run dev
```

Untuk production:
```bash
npm start
```

Server akan berjalan di `http://localhost:5000`

### 3. Setup Frontend

#### a. Navigasi ke folder frontend

```bash
cd frontend
```

#### b. Install dependencies

```bash
npm install
```

#### c. Konfigurasi environment

Duplikasi file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Edit file `.env`:

```
REACT_APP_API_URL=http://localhost:5000/api
```

#### d. Jalankan development server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

### 4. Verifikasi Instalasi

#### Cek Backend

```bash
curl http://localhost:5000/api/health
```

Respons yang diharapkan:
```json
{
  "status": "OK",
  "message": "POS System Backend is running"
}
```

#### Cek Frontend

Buka browser dan akses:
```
http://localhost:3000
```

Anda akan melihat halaman login.

## Login Pertama Kali

Jika Anda menjalankan script seed, gunakan kredensial berikut:

**Admin:**
- Username: `admin`
- Password: `admin123`

**Cashier:**
- Username: `cashier`
- Password: `cashier123`

**⚠️ PENTING:** Ubah password ini di production!

## Troubleshooting

### Error: "connect ECONNREFUSED 127.0.0.1:5432"

**Masalah:** PostgreSQL tidak running
**Solusi:**
- Pastikan PostgreSQL sudah diinstal
- Start PostgreSQL service:
  - Windows: Buka Services dan cari PostgreSQL
  - macOS: `brew services start postgresql`
  - Linux: `sudo systemctl start postgresql`

### Error: "database pos_system does not exist"

**Masalah:** Database belum dibuat
**Solusi:**
```bash
psql -U postgres -c "CREATE DATABASE pos_system;"
```

### Port 5000 atau 3000 sudah digunakan

**Masalah:** Port sudah digunakan aplikasi lain
**Solusi:**

Untuk backend, ubah di `.env`:
```
PORT=5001
```

Untuk frontend, jalankan dengan port berbeda:
```bash
PORT=3001 npm run dev
```

### Node modules error

**Masalah:** Dependencies tidak terinstal dengan benar
**Solusi:**
```bash
rm -rf node_modules package-lock.json
npm install
```

## Struktur Project

```
POS System/
├── backend/
│   ├── src/
│   │   ├── config/        # Konfigurasi (database, config)
│   │   ├── models/        # Database models
│   │   ├── controllers/   # Route handlers
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── services/      # Business logic
│   │   ├── utils/         # Utility functions
│   │   └── index.js       # Entry point
│   ├── migrations/        # Database migrations
│   ├── scripts/           # Helper scripts
│   ├── package.json       # Dependencies
│   └── .env              # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   ├── context/      # React context
│   │   ├── utils/        # Utility functions
│   │   ├── styles/       # CSS files
│   │   ├── App.jsx       # Main app component
│   │   └── index.jsx     # Entry point
│   ├── public/           # Static assets
│   ├── package.json      # Dependencies
│   └── .env             # Environment variables
│
└── README.md            # Project documentation
```

## Scripts Tersedia

### Backend

```bash
npm run dev      # Run development server dengan hot reload
npm start        # Run production server
npm run migrate  # Jalankan database migrations
npm run seed     # Seed database dengan data awal
npm test         # Run tests
```

### Frontend

```bash
npm run dev    # Run development server
npm run build  # Build untuk production
npm test       # Run tests
npm run eject  # Eject create-react-app (tidak reversible!)
```

## Development Tools (Opsional)

### Database GUI - pgAdmin

1. Download dari https://www.pgadmin.org/
2. Install dan jalankan
3. Akses di `http://localhost:5050`
4. Tambahkan server dengan konfigurasi PostgreSQL Anda

### API Testing - Postman

1. Download dari https://www.postman.com/
2. Import collection dari project (jika tersedia)
3. Test API endpoints

### VS Code Extensions (Recommended)

- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint
- PostgreSQL
- Thunder Client (alternative Postman)

## Deployment

Untuk deployment ke production, lihat panduan terpisah untuk:
- Heroku
- AWS
- DigitalOcean
- Azure

## Support & Issues

Jika mengalami masalah:

1. Cek README.md
2. Lihat console/log untuk error messages
3. Verifikasi konfigurasi environment
4. Pastikan semua dependencies terinstal

## Next Steps

Setelah instalasi berhasil:

1. Login dengan kredensial default
2. Buat produk dan kategori
3. Tambahkan pelanggan
4. Buat transaksi penjualan
5. Lihat laporan keuangan

Selamat! Sistem POS Anda sudah siap digunakan! 🎉
