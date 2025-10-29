# Murimi-Wholesalers: Kenyan Wholesale B2B E-commerce Platform

Murimi-Wholesalers is a production-ready, multi-role (Customers, Suppliers, Employees, Admins) B2B e-commerce platform tailored for the Kenyan market. It handles complex product packaging, M-Pesa payments, 16% VAT compliance, and county-based delivery across Kenya.

## 🚀 Features

**Backend (Node.js, Express, TypeScript, Prisma, PostgreSQL):**
-   **Robust Database Schema:** Comprehensive models for Users, Products, Orders, Payments, Inventory, etc., with Kenyan-specific fields.
-   **Authentication & Authorization:** JWT-based auth with refresh tokens and role-based access control (RBAC).
-   **Product & Inventory Management:** CRUD operations, multi-level packaging options, real-time inventory tracking.
-   **Order & Cart System:** Persistent shopping carts, order lifecycle management, VAT calculation.
-   **M-Pesa Integration:** STK Push, callback handling, and transaction tracking.
-   **Admin & Analytics:** Core APIs for dashboards, user management, and reporting.
-   **Production Ready:** Error handling, logging, security headers, CORS, API documentation (Swagger/OpenAPI-ready).

**Frontend (Next.js 14, TypeScript, Tailwind CSS):**
-   **Role-Based UI:** Distinct user experiences for Customers, Admins, Employees (POS), and Suppliers.
-   **Authentication Flow:** Secure login, registration, and password reset.
-   **Customer Experience:** Product browsing, search, filtering, detailed product pages with packaging options, shopping cart, M-Pesa integrated checkout, order history.
-   **Admin Dashboard:** Overview analytics, product, order, user, and supplier management interfaces.
-   **Employee POS:** Streamlined interface for in-person sales with M-Pesa/Cash payments and receipt generation.
-   **Supplier Portal:** Product management, order tracking, sales performance, payment history.
-   **Kenyan UX Optimization:** Mobile-first, county/town selectors, M-Pesa payment flow, Swahili language support structure.

## ⚙️ Tech Stack

**Frontend:**
-   **Framework:** Next.js 14 (App Router)
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS
-   **State Management:** (Placeholder for Zustand, not implemented in provided core files)

**Backend:**
-   **Runtime:** Node.js
-   **Web Framework:** Express.js
-   **Language:** TypeScript
-   **ORM:** Prisma
-   **Database:** PostgreSQL
-   **Authentication:** JSON Web Tokens (JWT), Bcrypt
-   **Payments:** Safaricom Daraja API (M-Pesa)

**Deployment:**
-   **Frontend:** Vercel
-   **Backend:** Railway/Render (using Docker)
-   **Database:** Neon (Managed PostgreSQL)
-   **Containerization:** Docker, Docker Compose

## 📁 Project Structure

```
murimi-wholesalers/
├── backend/
│ ├── prisma/
│ │ ├── schema.prisma
│ │ └── migrations/
│ ├── src/
│ │ ├── controllers/    # Route handlers
│ │ ├── services/       # Business logic
│ │ ├── routes/         # API routes
│ │ ├── middleware/     # Auth, validation, error handling
│ │ ├── lib/            # Database, external APIs
│ │ ├── utils/          # Helpers, validation
│ │ ├── types/          # TypeScript definitions
│ │ └── server.ts       # Main Express app
│ ├── package.json
│ ├── tsconfig.json
│ ├── .env.example
│ └── ...
├── frontend/
│ ├── src/
│ │ ├── app/            # Next.js App Router
│ │ │ ├── (auth)/       # Auth route groups (e.g., login, register)
│ │ │ ├── (admin)/      # Admin route groups
│ │ │ ├── api/          # Next.js API routes
│ │ │ ├── globals.css
│ │ │ ├── layout.tsx
│ │ │ └── page.tsx
│ │ ├── components/     # Reusable UI components
│ │ │ ├── ui/           # Basic UI elements
│ │ │ └── layout/       # Layout components (Navbar, Footer)
│ │ ├── lib/            # Utilities, API client
│ │ ├── hooks/          # Custom React hooks
│ │ ├── types/          # TypeScript definitions
│ │ └── ...
│ ├── public/
│ ├── package.json
│ ├── tailwind.config.ts
│ ├── next.config.js
│ ├── .env.example
│ └── ...
├── deployment/
│ ├── docker-compose.yml
│ ├── Dockerfile.backend
│ ├── Dockerfile.frontend
│ └── ...
└── README.md
```

## 🛠️ Local Development Setup

### Prerequisites

-   Node.js (v18 or higher)
-   npm or Yarn
-   Docker and Docker Compose
-   PostgreSQL client (optional, for direct database access)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/murimi-wholesalers.git
cd murimi-wholesalers
```

### 2. Backend Setup

Navigate to the `backend` directory:

```bash
cd backend
```

**2.1. Environment Variables:**
Create a `.env` file in the `backend/` directory by copying `.env.example`:

```bash
cp .env.example .env
```

Edit the `.env` file with your actual values:
-   `DATABASE_URL`: `postgresql://user:password@localhost:5432/murimi_wholesalers_db` (or your Neon connection string)
-   `PORT`: `5000` (or any preferred port)
-   `JWT_SECRET`: A strong, random string for JWT signing.
-   `JWT_REFRESH_SECRET`: Another strong, random string for refresh token signing.
-   `JWT_ACCESS_TOKEN_EXPIRATION`: e.g., `1h`
-   `JWT_REFRESH_TOKEN_EXPIRATION`: e.g., `7d`
-   `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_PASSKEY`, `MPESA_SHORTCODE`, `MPESA_CALLBACK_URL`: Daraja API credentials.

**2.2. Install Dependencies:**

```bash
npm install
# or yarn install
```

**2.3. Database Migration:**
Ensure your PostgreSQL database is running (Docker Compose will handle this for local dev).

```bash
npx prisma migrate dev --name init # This will create tables based on schema.prisma
npx prisma generate # Generate Prisma client
```

**2.4. Run Backend:**

```bash
npm run dev
# or yarn dev
```
The backend server will start on `http://localhost:5000` (or your configured PORT).

### 3. Frontend Setup

Open a new terminal and navigate to the `frontend` directory:

```bash
cd frontend
```

**3.1. Environment Variables:**
Create a `.env.local` file in the `frontend/` directory by copying `.env.example`:

```bash
cp .env.example .env.local
```

Edit the `.env.local` file:
-   `NEXT_PUBLIC_API_BASE_URL`: `http://localhost:5000/api/v1` (or your deployed backend URL)

**3.2. Install Dependencies:**

```bash
npm install
# or yarn install
```

**3.3. Run Frontend:**

```bash
npm run dev
# or yarn dev
```
The frontend application will start on `http://localhost:3000`.

### 4. Running with Docker Compose (Local Development)

From the root directory of the project:

```bash
cd deployment
docker-compose up --build
```
This will build and start:
-   `murimi-db`: PostgreSQL database
-   `murimi-backend`: Node.js Express backend (accessible via port 5000 on host)
-   `murimi-frontend`: Next.js frontend (accessible via port 3000 on host)

Access the application at `http://localhost:3000`.

## 🚀 Deployment

### Backend (Railway/Render)

1.  **Containerization:** The `deployment/Dockerfile.backend` is provided for containerization.
2.  **Environment Variables:** Configure all variables from `.env.example` in your Railway/Render dashboard.
3.  **Database:** Use Neon for PostgreSQL. Provide the `DATABASE_URL` in environment variables.
4.  **Build & Deploy:** Configure Railway/Render to build the Dockerfile and deploy. Ensure build commands and start commands are correctly set.
    -   Build command: `npm install && npx prisma generate && npm run build` (or similar)
    -   Start command: `npm run start`

### Frontend (Vercel)

1.  **Connect Git Repository:** Link your Murimi-Wholesalers frontend repository to Vercel.
2.  **Root Directory:** Ensure Vercel is configured to build from the `frontend` directory.
3.  **Environment Variables:** Set `NEXT_PUBLIC_API_BASE_URL` to your *deployed* backend API URL.
4.  **Build:** Vercel will automatically detect Next.js and build the application.

### Database (Neon)

1.  Create a free Neon account and provision a PostgreSQL database.
2.  Obtain the connection string and use it for your backend's `DATABASE_URL`.
3.  Ensure your backend deployment environment can access Neon (e.g., through IP whitelisting if needed).

## 📄 API Documentation

The backend includes a basic setup for Swagger/OpenAPI documentation. Once the backend is running locally, you can access the API docs at `http://localhost:5000/api-docs`.

## 🔒 Security

-   **JWT:** Secure token-based authentication.
-   **Bcrypt:** Password hashing.
-   **Helmet.js:** (Implemented in `server.ts`) Sets various HTTP headers for security.
-   **CORS:** (Implemented in `server.ts`) Configured for secure cross-origin requests.
-   **Input Validation:** (Example in auth controllers) Uses Zod or similar for schema validation.
-   **Rate Limiting:** (Can be added as middleware if needed, not included in initial scaffold).

## 🐛 Error Handling & Logging

A centralized error handling middleware is implemented on the backend to catch and process errors, providing consistent responses. Basic console logging is in place; for production, integrate with a dedicated logging service.

## ✅ Health Checks

A basic health check endpoint is available at `http://localhost:5000/api/v1/health`.

---
**Murimi-Wholesalers** is designed to be a scalable and maintainable e-commerce solution for the Kenyan market.
