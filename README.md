# 🍕 Pizza Delivery - Full Stack Web Application

A modern, production-ready pizza delivery web application built with React.js, Node.js, Express, MongoDB, and Razorpay payment integration.

## Tech Stack

### Frontend
- React.js + Vite
- Tailwind CSS
- Framer Motion (animations)
- React Router DOM
- Axios
- Recharts (analytics)
- React Hot Toast (notifications)
- Lucide React (icons)

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt (password hashing)
- Razorpay (payment gateway)
- Nodemailer (emails)
- Socket.io (real-time updates)
- Node-cron (scheduled tasks)
- Helmet + Rate Limiting (security)

## Features

### User Features
- 🔐 Registration & Login with JWT
- 📧 Email Verification System
- 🔄 Forgot & Reset Password
- 🍕 Custom Pizza Builder (5-step)
- 🛒 Cart Management
- 💳 Razorpay Payment Integration
- 📦 Order Tracking (Real-time)
- 👤 Profile Management
- 📱 Fully Responsive Design

### Admin Features
- 📊 Analytics Dashboard with Charts
- 📦 Inventory Management
- 📋 Order Management
- 👥 User Management
- ⚠️ Low Stock Alerts (Cron Job)
- 🔄 Real-time Order Status Updates

## Project Structure

```
pizza-delivery/
├── backend/
│   ├── config/          # DB, Razorpay, Nodemailer config
│   ├── controllers/     # Route handlers
│   ├── cron/           # Scheduled tasks
│   ├── data/           # Seed data
│   ├── middleware/      # Auth middleware
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routes
│   ├── sockets/        # Socket.io handlers
│   ├── utils/          # Helpers & email templates
│   ├── server.js       # Entry point
│   └── .env            # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── context/    # Auth & Cart Context
│   │   ├── hooks/      # Custom hooks
│   │   ├── pages/      # All pages
│   │   │   └── admin/  # Admin pages
│   │   ├── services/   # API service layer
│   │   └── utils/      # Utilities
│   └── index.html
├── package.json        # Root scripts
└── README.md
```

## Installation

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- Razorpay test account
- Gmail account (for emails)

### Step 1: Clone & Install Dependencies
```bash
git clone <repo-url>
cd pizza-delivery
npm install
npm run install:all
```

### Step 2: Configure Environment Variables
```bash
cp .env.example backend/.env
# Edit backend/.env with your credentials:
# - MongoDB URI
# - JWT Secret
# - Razorpay Key & Secret
# - Email credentials
```

### Step 3: Seed Database
```bash
npm run seed
```

### Step 4: Run the Application
```bash
npm run dev
```

This starts both backend (port 5000) and frontend (port 5173) concurrently.

## Admin Credentials (After Seeding)
- **Email:** admin@pizzadelivery.com
- **Password:** admin123

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/login/admin` | Admin login |
| GET | `/api/auth/verify-email/:token` | Verify email |
| POST | `/api/auth/forgot-password` | Forgot password |
| POST | `/api/auth/reset-password/:token` | Reset password |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |

### Pizzas
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/pizzas` | Get all pizzas |
| GET | `/api/pizzas/:id` | Get single pizza |
| POST | `/api/pizzas` | Create pizza (admin) |
| PUT | `/api/pizzas/:id` | Update pizza (admin) |
| DELETE | `/api/pizzas/:id` | Delete pizza (admin) |

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart` | Get user cart |
| POST | `/api/cart` | Add to cart |
| PUT | `/api/cart/:itemId` | Update item quantity |
| DELETE | `/api/cart/:itemId` | Remove item |
| DELETE | `/api/cart` | Clear cart |

### Payment
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/payment/create-order` | Create Razorpay order |
| POST | `/api/payment/verify` | Verify payment |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | Get user orders |
| GET | `/api/orders/all` | Get all orders (admin) |
| GET | `/api/orders/:id` | Get specific order |
| PUT | `/api/orders/:id/status` | Update order status (admin) |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | Get all users |
| GET | `/api/admin/users/:id` | Get user |
| GET | `/api/admin/analytics` | Get analytics |
| GET | `/api/admin/inventory` | Get inventory |
| POST | `/api/admin/inventory` | Add inventory item |
| PUT | `/api/admin/inventory/:id` | Update inventory |
| DELETE | `/api/admin/inventory/:id` | Delete inventory |

## Security
- Helmet for HTTP headers
- Rate limiting on auth routes
- JWT token authentication
- Password hashing with bcrypt
- MongoDB query sanitization
- Input validation
- Environment variables for secrets

## Real-time Features
- Socket.io for live order status updates
- Admin receives new order notifications instantly
- Users see order status changes in real-time

## Email Features
- Welcome email with verification link
- Password reset email
- Low stock alerts (every 30 minutes via cron)

## License
MIT
