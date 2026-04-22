# API Documentation

Dokumentasi lengkap API Sistem POS dengan contoh request/response.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Semua endpoint (kecuali login) memerlukan JWT token dalam header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Response Format

### Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* result data */ }
}
```

### Error Response

```json
{
  "success": false,
  "error": {
    "status": 400,
    "message": "Error description"
  }
}
```

---

## 🔐 Authentication Endpoints

### Login

**POST** `/auth/login`

Login dan dapatkan JWT token.

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login berhasil",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@possystem.com",
    "fullName": "Administrator",
    "role": "admin"
  }
}
```

**Error (401):**
```json
{
  "success": false,
  "message": "Username atau password salah"
}
```

---

### Get Current User

**GET** `/auth/me`

Dapatkan informasi user yang sedang login.

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@possystem.com",
    "fullName": "Administrator",
    "role": "admin",
    "status": "active"
  }
}
```

---

## 📦 Product Endpoints

### Get All Products

**GET** `/products?page=1&limit=10&categoryId=1&search=keyword`

Get daftar produk dengan pagination dan filter.

**Query Parameters:**
- `page` (int): Halaman (default: 1)
- `limit` (int): Items per page (default: 10)
- `categoryId` (int): Filter by category (optional)
- `search` (string): Search by name or SKU (optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "sku": "SKU001",
      "name": "Product 1",
      "description": "Description",
      "categoryId": 1,
      "purchasePrice": 50000,
      "sellingPrice": 75000,
      "marginPercentage": 50,
      "unit": "pcs",
      "stockQuantity": 100,
      "minimumStock": 10,
      "hasVariants": false,
      "imageUrl": "url_to_image",
      "status": "active",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10
  }
}
```

---

### Get Product by ID

**GET** `/products/:id`

Get detail produk dengan varian-variannya.

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "sku": "SKU001",
    "name": "Product 1",
    "variants": [
      {
        "id": 1,
        "productId": 1,
        "variantName": "Size",
        "variantValue": "M",
        "variantSku": "SKU001-M",
        "purchasePrice": 50000,
        "sellingPrice": 75000,
        "stockQuantity": 50
      }
    ]
  }
}
```

---

### Get Product by SKU

**GET** `/products/sku/:sku`

Get produk berdasarkan SKU.

**Response:** Same as Get Product by ID

---

### Create Product

**POST** `/products`

Buat produk baru.

**Request Body:**
```json
{
  "sku": "SKU001",
  "name": "Product Name",
  "description": "Product description",
  "categoryId": 1,
  "purchasePrice": 50000,
  "sellingPrice": 75000,
  "unit": "pcs",
  "minimumStock": 10,
  "hasVariants": false,
  "imageUrl": "https://example.com/image.jpg"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Produk berhasil dibuat",
  "data": {
    "id": 1,
    "sku": "SKU001",
    "name": "Product Name",
    "marginPercentage": 50
  }
}
```

---

### Update Product

**PUT** `/products/:id`

Update informasi produk.

**Request Body:**
```json
{
  "sellingPrice": 80000,
  "minimumStock": 15
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Produk berhasil diupdate",
  "data": { /* updated product */ }
}
```

---

### Delete Product

**DELETE** `/products/:id`

Hapus produk.

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Produk berhasil dihapus",
  "data": { /* deleted product */ }
}
```

---

### Get Low Stock Products

**GET** `/products/low-stock`

Get produk yang stoknya di bawah minimum.

**Response (200 OK):**
```json
{
  "success": true,
  "message": "5 produk dengan stok rendah",
  "data": [
    { /* product objects */ }
  ]
}
```

---

### Add Product Variant

**POST** `/products/:productId/variants`

Tambah varian ke produk.

**Request Body:**
```json
{
  "variantName": "Size",
  "variantValue": "M",
  "variantSku": "SKU001-M",
  "purchasePrice": 50000,
  "sellingPrice": 75000
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Varian berhasil dibuat",
  "data": {
    "id": 1,
    "productId": 1,
    "variantName": "Size",
    "variantValue": "M"
  }
}
```

---

## 👥 Customer Endpoints

### Get All Customers

**GET** `/customers?page=1&limit=10`

Get daftar pelanggan.

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "code": "CUST001",
      "name": "Customer Name",
      "email": "customer@email.com",
      "phone": "081234567890",
      "address": "Jl. Contoh No. 123",
      "city": "Jakarta",
      "province": "DKI Jakarta",
      "postalCode": "12345",
      "customerType": "retail",
      "creditLimit": 0,
      "totalPurchase": 0,
      "status": "active"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10
  }
}
```

---

### Get Customer by ID

**GET** `/customers/:id`

Get detail pelanggan.

**Response:** Similar to Get All Customers (single object)

---

### Get Customer by Code

**GET** `/customers/code/:code`

Get pelanggan berdasarkan kode.

**Response:** Similar to Get Customer by ID

---

### Create Customer

**POST** `/customers`

Buat pelanggan baru.

**Request Body:**
```json
{
  "code": "CUST001",
  "name": "Customer Name",
  "email": "customer@email.com",
  "phone": "081234567890",
  "address": "Jl. Contoh No. 123",
  "city": "Jakarta",
  "province": "DKI Jakarta",
  "postalCode": "12345",
  "customerType": "retail",
  "creditLimit": 0
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Pelanggan berhasil dibuat",
  "data": { /* customer object */ }
}
```

---

### Update Customer

**PUT** `/customers/:id`

Update data pelanggan.

**Request Body:**
```json
{
  "email": "newemail@email.com",
  "phone": "081234567891"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Pelanggan berhasil diupdate",
  "data": { /* updated customer */ }
}
```

---

### Get Customer Transaction History

**GET** `/customers/:id/transactions?limit=10`

Get riwayat transaksi pelanggan.

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "transactionNumber": "TRX-1704063600000-ABC123",
      "transactionDate": "2024-01-01T10:00:00Z",
      "customerId": 1,
      "cashierName": "Cashier Name",
      "totalAmount": 150000
    }
  ]
}
```

---

## 💳 Transaction Endpoints

### Create Transaction

**POST** `/transactions`

Buat transaksi penjualan baru.

**Request Body:**
```json
{
  "customerId": 1,
  "tableId": null,
  "items": [
    {
      "productId": 1,
      "variantId": null,
      "quantity": 2,
      "unitPrice": 75000,
      "discountPerItem": 0,
      "subtotal": 150000
    }
  ],
  "discountTotal": 10000,
  "taxAmount": 5000,
  "paymentMethod": "cash",
  "notes": "Optional notes"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Transaksi berhasil dibuat",
  "data": {
    "id": 1,
    "transactionNumber": "TRX-1704063600000-ABC123",
    "transactionDate": "2024-01-01T10:00:00Z",
    "totalAmount": 150000,
    "items": [
      { /* transaction items */ }
    ]
  }
}
```

---

### Get Transaction by ID

**GET** `/transactions/:id`

Get detail transaksi lengkap dengan items.

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "transactionNumber": "TRX-1704063600000-ABC123",
    "customerId": 1,
    "customerName": "Customer Name",
    "cashierName": "Cashier Name",
    "subtotal": 150000,
    "discountTotal": 10000,
    "taxAmount": 5000,
    "totalAmount": 145000,
    "paymentMethod": "cash",
    "items": [
      {
        "id": 1,
        "productId": 1,
        "productName": "Product Name",
        "quantity": 2,
        "unitPrice": 75000
      }
    ]
  }
}
```

---

### Get Transactions (Date Range)

**GET** `/transactions?startDate=2024-01-01&endDate=2024-01-31&paymentMethod=cash`

Get transaksi dalam range tanggal.

**Query Parameters:**
- `startDate` (required): Tanggal awal (YYYY-MM-DD)
- `endDate` (required): Tanggal akhir (YYYY-MM-DD)
- `paymentMethod` (optional): Filter by payment method

**Response (200 OK):**
```json
{
  "success": true,
  "count": 10,
  "data": [
    { /* transaction objects */ }
  ]
}
```

---

## 📊 Report Endpoints

### Get Daily Summary

**GET** `/reports/daily-summary?date=2024-01-01`

Get ringkasan penjualan harian.

**Query Parameters:**
- `date` (required): Tanggal (YYYY-MM-DD)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "summaryDate": "2024-01-01",
    "totalTransactions": 10,
    "totalSales": 1500000,
    "totalDiscount": 50000,
    "totalTax": 30000,
    "totalCost": 1000000,
    "totalProfit": 420000,
    "paymentSummary": {
      "cash": 1000000,
      "card": 500000
    }
  }
}
```

---

### Get Monthly Summary

**GET** `/reports/monthly-summary?year=2024&month=1`

Get ringkasan penjualan bulanan.

*(Akan diimplementasikan)*

---

### Get Profit & Loss Report

**GET** `/reports/profit-loss?startDate=2024-01-01&endDate=2024-01-31`

Get laporan profit & loss.

*(Akan diimplementasikan)*

---

## ❌ Error Codes

| Code | Message | Solusi |
|------|---------|--------|
| 400 | Bad Request | Cek request body |
| 401 | Unauthorized | Login terlebih dahulu |
| 403 | Forbidden | Tidak memiliki akses |
| 404 | Not Found | Resource tidak ada |
| 500 | Internal Server Error | Error di server |

---

## 🧪 Testing dengan cURL

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### Get All Products

```bash
curl -X GET "http://localhost:5000/api/products?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Create Product

```bash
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

### Create Transaction

```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": 1,
        "quantity": 2,
        "unitPrice": 75000,
        "subtotal": 150000
      }
    ],
    "paymentMethod": "cash",
    "discountTotal": 0,
    "taxAmount": 0
  }'
```

---

Untuk informasi lebih detail, lihat dokumentasi lainnya atau hubungi tim development.
