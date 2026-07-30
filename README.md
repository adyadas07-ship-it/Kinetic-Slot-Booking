# KineticAge Slot Booking System

A production-ready, enterprise-grade MERN Stack application for **Senior Wellness & Mobility Programs**, featuring MongoDB Transactions for double-booking prevention, persistent JWT authentication, dynamic 3-day slot generation, and a modern glassmorphic responsive interface.

![KineticAge Senior Wellness](https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200)

---

## 🌟 Key Features

- 🏥 **7 Specialized Senior Programs**: Senior Wellness Consultation, Physiotherapy, Mobility Assessment, Fall Prevention, Rehabilitation, Yoga Therapy, Balance Training.
- ⚡ **Atomic Booking Engine**: Prevents double-booking using **MongoDB Transactions** (`session.startTransaction()`) with atomic fallback logic for standalone local MongoDB instances.
- 📅 **Dynamic 3-Day Slot Generator**: Generates Morning (`09:00`, `10:00`, `11:00`) and Afternoon (`02:00`, `03:00`, `04:00`) slots with strict capacity limits.
- 🏷️ **Real-Time Capacity Badges**: Displays "Fully Booked" immediately when slot capacity reaches 0.
- 🔐 **JWT Authentication & Security**: Password hashing with `bcryptjs`, HttpOnly cookies, route guards, Helmet security headers, and Express input validation.
- 💳 **Flexible Payment Methods**: Supports **Prepaid Online Payment** (simulated instant processing) and **Cash on Delivery / Pay at Clinic**.
- 📊 **Interactive Client Dashboard**: Detailed overview of active bookings, past sessions, payment receipts, and user profile statistics.
- 🎨 **Modern Healthcare UI**: Built with React 19, Vite, Tailwind CSS, Framer Motion animations, Lucide React icons, and custom Glassmorphic design tokens.

---

## 🏗️ Project Architecture

```
kinetic-slot-booking/
├── client/                      # React 19 + Vite Frontend
│   ├── src/
│   │   ├── components/          # Navbar, Footer, Loader, Hero, Cards, PaymentModal, Sidebar, ProtectedRoute
│   │   ├── context/             # AuthContext, BookingContext
│   │   ├── hooks/               # useAuth, useBookings
│   │   ├── layouts/             # MainLayout, DashboardLayout
│   │   ├── pages/               # Home, Services, BookSlot, Login, Register, Dashboard, MyBookings, Profile, Payment, NotFound
│   │   ├── routes/              # AppRoutes
│   │   ├── services/            # Axios API wrappers (auth, service, slot, booking, dashboard)
│   │   └── utils/               # Currency & date formatters, constants
├── server/                      # Node.js + Express.js Backend
│   ├── config/                  # Mongoose MongoDB connection
│   ├── controllers/             # Auth, Service, Slot, Booking (Transactions), Payment, Dashboard
│   ├── middleware/              # Auth protector & global error handler
│   ├── models/                  # User, Service, Slot, Booking, Payment Mongoose schemas
│   ├── routes/                  # API endpoints
│   └── seed/                    # Service seed & 3-day Slot Generator scripts
├── README.md
└── package.json
```

---

## 🔒 Double Booking Prevention (MongoDB Transactions)

The booking engine enforces zero double-booking through an atomic transaction workflow in `server/controllers/bookingController.js`:

```javascript
const session = await mongoose.startSession();
session.startTransaction();

try {
  // 1. Lock and check slot availability inside transaction
  const slot = await Slot.findById(slotId).session(session);
  if (!slot || slot.capacity <= 0 || !slot.available) {
    throw new Error('Slot fully booked');
  }

  // 2. Atomically decrement capacity
  slot.capacity -= 1;
  slot.bookedCount += 1;
  if (slot.capacity === 0) slot.available = false;
  await slot.save({ session });

  // 3. Create Booking & Payment records
  const booking = await Booking.create([{ ... }], { session });
  const payment = await Payment.create([{ ... }], { session });

  // 4. Commit Transaction
  await session.commitTransaction();
  session.endSession();
} catch (error) {
  // Rollback on any failure
  await session.abortTransaction();
  session.endSession();
  throw error;
}
```

---

## 🚀 Installation & Setup Guide

### Prerequisites
- **Node.js**: v18.x or higher
- **MongoDB**: Local MongoDB instance running on `mongodb://127.0.0.1:27017` or MongoDB Atlas URI.

### 1. Install Dependencies
Run from the project root folder:

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Configure Environment Variables
Verify `.env` in `server/.env`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/kinetic_slot_booking
JWT_SECRET=kinetic_age_super_secret_jwt_key_2026_senior_wellness
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173
```

### 3. Seed Database Services & Generate Slots
Populate the 7 Senior Wellness programs and 3-day time slots:

```bash
# Run seed script from root
npm run seed
```

### 4. Launch Development Servers
Start both Backend Express server (port 5000) and Frontend Vite app (port 5173) concurrently:

```bash
# From root directory
npm run dev
```

Visit **`http://localhost:5173`** in your browser.

---

## 📡 Backend API Reference

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new senior user account | No |
| `POST` | `/api/auth/login` | Login user & return JWT token | No |
| `GET` | `/api/auth/profile` | Get current user profile | Yes |
| `GET` | `/api/services` | Get all Senior Wellness programs | No |
| `GET` | `/api/slots` | Get available slots by date & service | No |
| `POST` | `/api/slots/generate` | Generate 3-day slot schedule | Admin/Seed |
| `POST` | `/api/bookings` | Create slot booking (Transaction safe) | Yes |
| `GET` | `/api/bookings/my` | Get logged in user's bookings | Yes |
| `DELETE` | `/api/bookings/:id` | Cancel booking & release slot capacity | Yes |
| `POST` | `/api/payments` | Process Prepaid / COD payment | Yes |
| `GET` | `/api/dashboard` | Get user dashboard metrics & history | Yes |

---

## 📄 License
This project is licensed under the MIT License.
