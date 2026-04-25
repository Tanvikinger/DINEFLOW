# DineFlow — Restaurant Operations Management System

A full-stack web application for managing restaurant operations including orders, inventory, menu, and staff. Built as a college Full Stack Web Development project.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (Vite), React Router, Axios |
| Styling | Vanilla CSS (clean, modern dashboard) |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |

---

## Proposed Changes

### 1. Backend — Project Setup & Configuration

#### [NEW] [backend/package.json](file:///c:/Users/AAdmin/Downloads/dineflow/backend/package.json)
- Express, Mongoose, jsonwebtoken, bcryptjs, cors, dotenv, express-validator

#### [NEW] [backend/.env.example](file:///c:/Users/AAdmin/Downloads/dineflow/backend/.env.example)
- `PORT`, `MONGO_URI`, `JWT_SECRET`

#### [NEW] [backend/server.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/server.js)
- Express app setup, CORS, JSON parsing, route mounting, MongoDB connection, listen

#### [NEW] [backend/config/db.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/config/db.js)
- Mongoose connection helper

---

### 2. Backend — Models

#### [NEW] [backend/models/User.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/models/User.js)
- Fields: `name`, `email`, `password` (hashed), `role` (enum: admin/staff)
- Pre-save hook for bcrypt hashing

#### [NEW] [backend/models/MenuItem.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/models/MenuItem.js)
- Fields: `name`, `category`, `price`, `availability` (boolean), `description`

#### [NEW] [backend/models/Order.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/models/Order.js)
- Fields: `items` (array of {name, quantity, price}), `totalAmount`, `status` (enum: Pending/Preparing/Completed), `createdBy` (ref User), timestamps

#### [NEW] [backend/models/InventoryItem.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/models/InventoryItem.js)
- Fields: `itemName`, `quantity`, `threshold`

---

### 3. Backend — Middleware

#### [NEW] [backend/middleware/auth.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/middleware/auth.js)
- Verify JWT from `Authorization: Bearer <token>` header
- Attach `req.user` with decoded payload

#### [NEW] [backend/middleware/role.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/middleware/role.js)
- Factory function `authorize(...roles)` that checks `req.user.role`

---

### 4. Backend — Controllers & Routes

#### [NEW] [backend/controllers/authController.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/controllers/authController.js)
- `register` — hash password, create user, return JWT
- `login` — validate credentials, return JWT + user info

#### [NEW] [backend/routes/authRoutes.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/routes/authRoutes.js)
- `POST /api/auth/register`
- `POST /api/auth/login`

---

#### [NEW] [backend/controllers/menuController.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/controllers/menuController.js)
- `getMenuItems` — list all
- `createMenuItem` — admin only
- `updateMenuItem` — admin only
- `deleteMenuItem` — admin only

#### [NEW] [backend/routes/menuRoutes.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/routes/menuRoutes.js)
- `GET /api/menu` (authenticated)
- `POST /api/menu` (admin)
- `PUT /api/menu/:id` (admin)
- `DELETE /api/menu/:id` (admin)

---

#### [NEW] [backend/controllers/orderController.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/controllers/orderController.js)
- `createOrder` — place order, auto-deduct inventory
- `getOrders` — admin sees all, staff sees own
- `updateOrderStatus` — change status lifecycle

#### [NEW] [backend/routes/orderRoutes.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/routes/orderRoutes.js)
- `POST /api/orders` (authenticated)
- `GET /api/orders` (authenticated)
- `PUT /api/orders/:id/status` (authenticated)

---

#### [NEW] [backend/controllers/inventoryController.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/controllers/inventoryController.js)
- `getInventory`, `createInventoryItem`, `updateInventoryItem`, `deleteInventoryItem`

#### [NEW] [backend/routes/inventoryRoutes.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/routes/inventoryRoutes.js)
- Full CRUD at `/api/inventory` (admin only)

---

#### [NEW] [backend/controllers/userController.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/controllers/userController.js)
- `getUsers`, `createUser`, `updateUser`, `deleteUser` — admin only

#### [NEW] [backend/routes/userRoutes.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/routes/userRoutes.js)
- Full CRUD at `/api/users` (admin only)

---

#### [NEW] [backend/controllers/dashboardController.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/controllers/dashboardController.js)
- `getAdminStats` — total orders, pending, completed, low stock count, total menu items
- `getStaffStats` — own order counts

#### [NEW] [backend/routes/dashboardRoutes.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/routes/dashboardRoutes.js)
- `GET /api/dashboard/admin` (admin)
- `GET /api/dashboard/staff` (staff)

---

### 5. Backend — Seed Script

#### [NEW] [backend/seed.js](file:///c:/Users/AAdmin/Downloads/dineflow/backend/seed.js)
- 1 admin: `admin@dineflow.com` / `admin123`
- 2 staff: `staff1@dineflow.com` / `staff123`, `staff2@dineflow.com` / `staff123`
- 8 sample menu items across categories (Starters, Main Course, Beverages, Desserts)
- 6 inventory items with varying stock levels (some near threshold for demo)

---

### 6. Frontend — Project Setup

#### [NEW] Frontend via Vite
- `npx -y create-vite@latest ./ -- --template react`
- Install deps: `axios`, `react-router-dom`, `react-icons`

#### [NEW] [frontend/src/index.css](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/index.css)
- CSS design system: color variables, typography (Inter from Google Fonts), spacing, shadows
- Color palette: neutral backgrounds (#f5f6fa, #fff), dark sidebar (#1e293b), accent blue (#3b82f6)
- Component styles: cards, tables, forms, badges, buttons, sidebar, header

---

### 7. Frontend — Auth & Services

#### [NEW] [frontend/src/services/api.js](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/services/api.js)
- Axios instance with base URL and token interceptor

#### [NEW] [frontend/src/services/authService.js](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/services/authService.js)
- `login`, `register`, `logout`, `getCurrentUser`, `getToken`
- Token stored in localStorage

#### [NEW] [frontend/src/services/menuService.js](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/services/menuService.js)
#### [NEW] [frontend/src/services/orderService.js](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/services/orderService.js)
#### [NEW] [frontend/src/services/inventoryService.js](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/services/inventoryService.js)
#### [NEW] [frontend/src/services/userService.js](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/services/userService.js)
#### [NEW] [frontend/src/services/dashboardService.js](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/services/dashboardService.js)

---

### 8. Frontend — Layout

#### [NEW] [frontend/src/layouts/DashboardLayout.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/layouts/DashboardLayout.jsx)
- Sidebar with navigation links (role-aware)
- Top header bar with user name + logout
- Main content area with `<Outlet />`

---

### 9. Frontend — Pages

#### [NEW] [frontend/src/pages/Login.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/pages/Login.jsx)
- Clean centered card layout, DineFlow branding, email/password form
- Redirect to dashboard on success (role-based)

#### [NEW] [frontend/src/pages/Register.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/pages/Register.jsx)
- Similar to login with name field + role select

#### [NEW] [frontend/src/pages/AdminDashboard.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/pages/AdminDashboard.jsx)
- Summary cards (total orders, pending, completed, low stock, menu items)
- Recent orders table
- Low stock alerts panel

#### [NEW] [frontend/src/pages/StaffDashboard.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/pages/StaffDashboard.jsx)
- Own order stats, quick actions (place order, view menu)

#### [NEW] [frontend/src/pages/MenuPage.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/pages/MenuPage.jsx)
- Table with category badges, availability indicators
- Add/edit modal (admin only)

#### [NEW] [frontend/src/pages/OrdersPage.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/pages/OrdersPage.jsx)
- Order list with status badges (color-coded)
- Place order form (staff)
- Status update buttons

#### [NEW] [frontend/src/pages/InventoryPage.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/pages/InventoryPage.jsx)
- Inventory table with low-stock highlighting
- Add/edit form (admin only)

#### [NEW] [frontend/src/pages/UsersPage.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/pages/UsersPage.jsx)
- User list table, add user form (admin only)

---

### 10. Frontend — Components

#### [NEW] [frontend/src/components/ProtectedRoute.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/components/ProtectedRoute.jsx)
- Check token + role, redirect to login if unauthorized

#### [NEW] [frontend/src/components/SummaryCard.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/components/SummaryCard.jsx)
- Reusable stat card with icon, label, value

#### [NEW] [frontend/src/components/StatusBadge.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/components/StatusBadge.jsx)
- Color-coded status chip

#### [NEW] [frontend/src/components/Modal.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/components/Modal.jsx)
- Reusable modal overlay for forms

---

### 11. Frontend — App Entry

#### [MODIFY] [frontend/src/App.jsx](file:///c:/Users/AAdmin/Downloads/dineflow/frontend/src/App.jsx)
- React Router setup with all routes
- Protected routes with role checks
- Redirect logic

---

### 12. Root Files

#### [NEW] [README.md](file:///c:/Users/AAdmin/Downloads/dineflow/README.md)
- Project overview, features, tech stack
- Setup instructions (backend + frontend)
- Seed data credentials
- Screenshots section placeholder

---

## Design Decisions

> [!IMPORTANT]
> **UI Approach**: Following the user's explicit instructions, the design will use a professional dashboard aesthetic with:
> - Clean neutral backgrounds (#f5f6fa)
> - Dark sidebar (#1e293b) with white text
> - Single accent color (blue #3b82f6)
> - Inter font from Google Fonts
> - Soft shadows, proper spacing, rounded corners
> - **No** glassmorphism, neon, gradients, or heavy animations

> [!NOTE]
> **Inventory Deduction**: When an order is placed, inventory quantities are reduced using a simple name-matching approach between order item names and inventory item names. This is intentionally simplified for demo purposes.

> [!NOTE]
> **Registration Page**: The register page will be accessible but in a real deployment, admin would create staff accounts via User Management. The register page is included for project completeness.

---

## Open Questions

> [!IMPORTANT]
> **MongoDB Connection**: The app expects a MongoDB instance. The `.env.example` will default to `mongodb://localhost:27017/dineflow`. Do you have MongoDB installed locally, or would you prefer I configure it for MongoDB Atlas (cloud)? Either way, the `.env` file makes it easy to switch.

> [!NOTE]
> **Port Configuration**: Backend will run on port `5000`, frontend on Vite's default `5173`. The frontend will proxy API calls to `http://localhost:5000`. Is this acceptable?

---

## Verification Plan

### Automated Tests
1. Run `npm install` in both `backend/` and `frontend/` to verify no dependency issues
2. Run `node seed.js` to verify seed script works with a live MongoDB
3. Start backend with `npm run dev` and verify API endpoints respond
4. Start frontend with `npm run dev` and verify it loads without errors

### Manual Verification
1. Use the browser tool to:
   - Visit the login page and verify branding/layout
   - Login as admin and verify dashboard loads with summary cards
   - Navigate through all sidebar pages
   - Test CRUD operations on menu, inventory, users
   - Login as staff and verify restricted access
   - Place an order and verify inventory deduction
   - Update order status through lifecycle
