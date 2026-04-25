# DineFlow — Restaurant Operations Management System

A full-stack web application for managing restaurant operations including orders, inventory, menu, and staff management. Built with React.js, Node.js, Express.js, and MongoDB.

## Features

- **Authentication**: JWT-based login/register with role-based access control
- **Admin Dashboard**: Overview of orders, inventory alerts, and key metrics
- **Staff Dashboard**: Personal order stats and quick actions
- **Menu Management**: Full CRUD operations with category and availability tracking
- **Order Management**: Place orders, track status lifecycle (Pending → Preparing → Completed)
- **Inventory Management**: Stock tracking with low-stock alerts and auto-deduction on orders
- **User Management**: Admin can create and manage staff accounts

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (Vite) |
| Styling | CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Authentication | JWT + bcrypt |

## Project Structure

```
dineflow/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   ├── inventoryController.js
│   │   ├── menuController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── role.js
│   ├── models/
│   │   ├── InventoryItem.js
│   │   ├── MenuItem.js
│   │   ├── Order.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── inventoryRoutes.js
│   │   ├── menuRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd dineflow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/dineflow
JWT_SECRET=dineflow_jwt_secret_key_change_in_production
```

### 3. Seed the Database

```bash
npm run seed
```

This creates:
- **Admin**: admin@dineflow.com / admin123
- **Staff 1**: staff1@dineflow.com / staff123
- **Staff 2**: staff2@dineflow.com / staff123
- Sample menu items, inventory, and orders

### 4. Start the Backend

```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### 5. Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### 6. Open in Browser

Navigate to `http://localhost:5173` and login with the seed credentials.

## User Roles

### Admin
- Full access to all features
- Manage menu, inventory, orders, and users
- View dashboard with complete analytics

### Staff
- View menu
- Place and manage orders
- View personal dashboard and order history

## API Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/auth/register | Register user | Public |
| POST | /api/auth/login | Login | Public |
| GET | /api/menu | List menu items | Auth |
| POST | /api/menu | Create menu item | Admin |
| PUT | /api/menu/:id | Update menu item | Admin |
| DELETE | /api/menu/:id | Delete menu item | Admin |
| GET | /api/orders | List orders | Auth |
| POST | /api/orders | Create order | Auth |
| PUT | /api/orders/:id/status | Update order status | Auth |
| GET | /api/inventory | List inventory | Admin |
| POST | /api/inventory | Add inventory item | Admin |
| PUT | /api/inventory/:id | Update inventory | Admin |
| DELETE | /api/inventory/:id | Delete inventory | Admin |
| GET | /api/users | List users | Admin |
| POST | /api/users | Create user | Admin |
| PUT | /api/users/:id | Update user | Admin |
| DELETE | /api/users/:id | Delete user | Admin |
| GET | /api/dashboard/admin | Admin stats | Admin |
| GET | /api/dashboard/staff | Staff stats | Staff |

## License

This project is developed for educational purposes as part of a Full Stack Web Development course.
