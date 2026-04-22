# Project Structure Overview

Dokumentasi struktur folder dan file dari Sistem POS.

## 📦 Root Level

```
POS System/
├── backend/              # Backend Node.js/Express
├── frontend/             # Frontend React
├── README.md            # Main project documentation
├── QUICKSTART.md        # Quick start guide
├── INSTALLATION_GUIDE.md # Detailed installation
├── FEATURES.md          # Features documentation
└── PROJECT_STRUCTURE.md # This file
```

## 🔧 Backend Structure

```
backend/
├── src/                          # Source code
│   ├── config/
│   │   ├── config.js            # Environment & app config
│   │   └── database.js          # PostgreSQL connection pool
│   │
│   ├── models/                  # Database models
│   │   ├── User.js              # User model (auth, password)
│   │   ├── Product.js           # Product & variant model
│   │   ├── Customer.js          # Customer model
│   │   ├── Transaction.js       # Transaction & items model
│   │   ├── Discount.js          # Discount & table model
│   │   └── Stock.js             # Stock adjustment & PO model
│   │
│   ├── controllers/             # Request handlers
│   │   ├── authController.js    # Login & auth logic
│   │   ├── productController.js # Product endpoints
│   │   ├── customerController.js # Customer endpoints
│   │   ├── transactionController.js # Transaction endpoints
│   │   └── reportController.js  # Report endpoints
│   │
│   ├── routes/                  # API routes
│   │   ├── authRoutes.js        # /api/auth routes
│   │   ├── productRoutes.js     # /api/products routes
│   │   ├── customerRoutes.js    # /api/customers routes
│   │   ├── transactionRoutes.js # /api/transactions routes
│   │   └── reportRoutes.js      # /api/reports routes
│   │
│   ├── middleware/              # Custom middleware
│   │   ├── authMiddleware.js    # JWT verification
│   │   └── errorHandler.js      # Error handling
│   │
│   ├── services/                # Business logic (future)
│   │   └── [service files]
│   │
│   ├── utils/                   # Utility functions (future)
│   │   └── [utility files]
│   │
│   └── index.js                 # Entry point
│
├── migrations/                  # Database migrations
│   └── 001_initial_schema.sql   # Initial DB schema
│
├── scripts/                     # Helper scripts
│   ├── migrate.js               # Run migrations
│   └── seed.js                  # Seed initial data
│
├── package.json                 # Dependencies & scripts
├── .env                         # Environment variables (local)
├── .env.example                 # Environment template
└── .gitignore                   # Git ignore rules
```

### Models Detail

```
models/
├── User.js
│   ├── getByUsername()
│   ├── getById()
│   ├── create()
│   ├── verifyPassword()
│   ├── generateToken()
│   ├── verifyToken()
│   ├── getAll()
│   └── update()
│
├── Product.js
│   ├── Product
│   │   ├── getAll()
│   │   ├── getById()
│   │   ├── getBySku()
│   │   ├── create()
│   │   ├── update()
│   │   ├── delete()
│   │   └── getLowStock()
│   └── ProductVariant
│       ├── getByProductId()
│       ├── create()
│       └── updateStock()
│
├── Customer.js
│   ├── getAll()
│   ├── getById()
│   ├── getByCode()
│   ├── create()
│   ├── update()
│   ├── getTransactionHistory()
│   └── updateTotalPurchase()
│
├── Transaction.js
│   ├── create()
│   ├── addItems()
│   ├── getById()
│   ├── getByDateRange()
│   ├── getDailySummary()
│   └── updateDailySummary()
│
├── Discount.js
│   ├── Discount
│   │   ├── getAll()
│   │   ├── getApplicable()
│   │   ├── create()
│   │   ├── incrementUsage()
│   │   └── calculateDiscount()
│   └── Table
│       ├── getAll()
│       ├── getById()
│       ├── updateStatus()
│       ├── getAvailable()
│       └── create()
│
└── Stock.js
    ├── StockAdjustment
    │   ├── create()
    │   ├── getHistory()
    │   └── getRecent()
    └── PurchaseOrder
        ├── create()
        ├── getAll()
        ├── getById()
        └── updateStatus()
```

### Controllers Detail

```
controllers/
├── authController.js
│   ├── login()
│   └── getCurrentUser()
│
├── productController.js
│   ├── getAllProducts()
│   ├── getProductById()
│   ├── getProductBySku()
│   ├── createProduct()
│   ├── updateProduct()
│   ├── deleteProduct()
│   ├── getLowStockProducts()
│   └── createVariant()
│
├── customerController.js
│   ├── getAllCustomers()
│   ├── getCustomerById()
│   ├── getCustomerByCode()
│   ├── createCustomer()
│   ├── updateCustomer()
│   └── getCustomerTransactions()
│
├── transactionController.js
│   ├── createTransaction()
│   ├── getTransactionById()
│   └── getTransactions()
│
└── reportController.js
    ├── getDailySummary()
    ├── getMonthlySummary()
    └── getProfitLossReport()
```

## 🎨 Frontend Structure

```
frontend/
├── src/                          # Source code
│   ├── components/              # Reusable components
│   │   └── [component files]
│   │
│   ├── pages/                   # Page components
│   │   ├── LoginPage.jsx        # Login page
│   │   ├── DashboardPage.jsx    # Dashboard
│   │   ├── POSPage.jsx          # POS main page
│   │   ├── ProductsPage.jsx     # Products management
│   │   ├── CustomersPage.jsx    # Customers management
│   │   ├── InventoryPage.jsx    # Inventory management
│   │   └── ReportsPage.jsx      # Reports page
│   │
│   ├── services/                # API services
│   │   ├── api.js               # Axios instance & endpoints
│   │   └── [service files]
│   │
│   ├── context/                 # React Context
│   │   └── POSContext.jsx       # POS app state
│   │
│   ├── utils/                   # Utility functions
│   │   └── [utility files]
│   │
│   ├── styles/                  # CSS files
│   │   ├── index.css            # Global styles
│   │   ├── LoginPage.css
│   │   ├── DashboardPage.css
│   │   ├── POSPage.css
│   │   ├── ProductsPage.css
│   │   ├── CustomersPage.css
│   │   ├── ReportsPage.css
│   │   └── InventoryPage.css
│   │
│   ├── App.jsx                  # Main app component
│   └── index.jsx                # React entry point
│
├── public/                      # Static files
│   └── index.html              # HTML template
│
├── package.json                 # Dependencies & scripts
├── .env                         # Environment variables (local)
├── .env.example                 # Environment template
└── .gitignore                   # Git ignore rules
```

### Services Detail

```
services/
└── api.js
    ├── productService
    │   ├── getAll()
    │   ├── getById()
    │   ├── getBySku()
    │   ├── create()
    │   ├── update()
    │   ├── delete()
    │   └── getLowStock()
    │
    ├── customerService
    │   ├── getAll()
    │   ├── getById()
    │   ├── getByCode()
    │   ├── create()
    │   ├── update()
    │   └── getTransactionHistory()
    │
    ├── transactionService
    │   ├── create()
    │   ├── getById()
    │   ├── getByDateRange()
    │   └── getDailySummary()
    │
    ├── tableService
    │   ├── getAll()
    │   └── updateStatus()
    │
    ├── discountService
    │   ├── getAll()
    │   └── getByDate()
    │
    └── authService
        ├── login()
        ├── logout()
        └── getCurrentUser()
```

### Context Detail

```
context/
└── POSContext.jsx
    ├── State
    │   ├── cart[]
    │   ├── currentUser
    │   ├── selectedCustomer
    │   └── selectedTable
    │
    ├── Actions
    │   ├── addToCart()
    │   ├── removeFromCart()
    │   ├── updateCartQuantity()
    │   ├── clearCart()
    │   └── calculateCartTotals()
```

## 🗄️ Database Structure

```
Database: pos_system
│
├── users (16 fields)
│   └── Columns: id, username, email, password, full_name, role, status...
│
├── categories (5 fields)
│   └── Columns: id, name, description, status...
│
├── products (13 fields)
│   └── Columns: id, sku, name, category_id, purchase_price, selling_price...
│
├── product_variants (10 fields)
│   └── Columns: id, product_id, variant_name, variant_value, stock_qty...
│
├── customers (14 fields)
│   └── Columns: id, code, name, email, phone, address...
│
├── transactions (12 fields)
│   └── Columns: id, transaction_number, customer_id, cashier_id, total_amount...
│
├── transaction_items (8 fields)
│   └── Columns: id, transaction_id, product_id, quantity, unit_price...
│
├── tables (6 fields)
│   └── Columns: id, table_number, capacity, status...
│
├── discounts (13 fields)
│   └── Columns: id, name, type, value, customer_id, start_date...
│
├── stock_adjustments (8 fields)
│   └── Columns: id, product_id, adjustment_type, quantity_change...
│
├── purchase_orders (10 fields)
│   └── Columns: id, po_number, supplier_name, total_amount, status...
│
├── po_items (8 fields)
│   └── Columns: id, po_id, product_id, quantity_ordered, unit_price...
│
└── daily_sales_summary (10 fields)
    └── Columns: id, summary_date, total_transactions, total_sales...
```

## 🔄 Data Flow

```
Frontend (React)
    ↓
API Service (axios)
    ↓
Backend API (Express)
    ↓
Middleware (auth, error)
    ↓
Controller (logic)
    ↓
Model (database)
    ↓
Database (PostgreSQL)
```

## 📝 Naming Conventions

### Backend
- **Files**: camelCase.js
- **Folders**: kebab-case or lowercase
- **Functions**: camelCase()
- **Classes**: PascalCase
- **Constants**: UPPER_SNAKE_CASE
- **Database columns**: snake_case

### Frontend
- **Files**: PascalCase.jsx (components), camelCase.js (utilities)
- **Folders**: kebab-case
- **Functions**: camelCase()
- **Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE

## 🔒 Security Architecture

```
Request Flow:
┌─────────────────────────────────────┐
│ Frontend (React App)                │
└────────────┬────────────────────────┘
             │ HTTP Request
             ↓
┌─────────────────────────────────────┐
│ CORS Middleware (checkOrigin)       │
└────────────┬────────────────────────┘
             │
             ↓
┌─────────────────────────────────────┐
│ Auth Middleware (JWT verification)  │
└────────────┬────────────────────────┘
             │
             ↓
┌─────────────────────────────────────┐
│ Controller (Business Logic)         │
└────────────┬────────────────────────┘
             │
             ↓
┌─────────────────────────────────────┐
│ Model (Database Query)              │
└────────────┬────────────────────────┘
             │
             ↓
┌─────────────────────────────────────┐
│ Database (PostgreSQL)               │
└─────────────────────────────────────┘
```

## 🚀 Deployment Structure

```
Production:
├── Load Balancer
├── Backend Server(s)
│   ├── Node.js instances
│   └── Session management
├── Frontend CDN
│   └── Static files
└── Database
    └── PostgreSQL (backup)
```

## 📚 Key Technologies

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | React | 18.2.0 |
| Backend | Express | 4.18.2 |
| Database | PostgreSQL | 12+ |
| Auth | JWT | 9.1.0 |
| Password | bcryptjs | 2.4.3 |
| HTTP Client | Axios | 1.6.0 |

## 🔐 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pos_system
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your-secret
JWT_EXPIRES_IN=7d
API_URL=http://localhost:5000
UPLOADS_PATH=./uploads
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

Untuk pertanyaan lebih lanjut tentang struktur project, lihat dokumentasi atau hubungi tim development.
