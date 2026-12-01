
# CampusFest — Event Management & Merchandise Platform

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel)

## Overview

CampusFest is a full-stack event management and merchandise
platform designed to simplify campus event discovery, team
registrations, merchandise shopping, and order management
through a unified digital experience.

The frontend is built using React, Vite, and Tailwind CSS,
with reusable components, centralized state management,
protected routes, and REST API integration.

The application connects to a Node.js and Express backend
powered by MongoDB, supporting secure authentication,
persistent shopping carts, inventory management, and
role-based authorization.

---

## Live Demo & Repositories

| Resource | Link |
|----------|------|
| Live Application | [CampusFest](https://campus-fest-frontend.vercel.app) |
| Frontend Repository | [GitHub](https://github.com/Shyna-Garg/CampusFest-Frontend) |
| Backend Repository | [GitHub](https://github.com/Shyna-Garg/CampusFest-Backend) |
| Public Events API | [Render API](https://campusfest-backend.onrender.com/api/events) |

> The backend is hosted on Render. Initial API requests may
> take longer if the hosting service is waking from inactivity.

---

## Key Features

### Authentication & Authorization

- User registration and login
- JWT-based authentication using HTTP-only cookies
- Persistent authentication across page refreshes
- Secure logout
- Protected routes for authenticated users
- Role-based access control for administrative pages
- Centralized authentication state using React Context API

### Event Management

- Browse available campus events
- Search and filter events
- View detailed event information
- Event categories, schedules, venues, and pricing
- Dynamic event banners
- Team-based event registration
- Mandatory team name validation
- Minimum and maximum team size validation
- Duplicate registration prevention
- Persistent registration status across sessions

### Merchandise Store

- Browse available merchandise
- Product listing and detailed product pages
- Product availability and inventory information
- Reusable product cards and grid layouts
- Add products to the shopping cart

### Shopping Cart

- Add and remove merchandise
- Increase and decrease product quantities
- Dynamic cart total calculation
- Real-time cart count synchronization
- Database-backed cart persistence
- Automatic cart restoration after re-login
- User-specific cart management
- Protection against outdated cart API responses

### Checkout & Order Management

- Checkout with order and delivery information
- Cash on Delivery order placement
- Order history
- Detailed order information
- Order cancellation
- Backend inventory validation
- Transaction-based stock reservation and restoration

### User Profile Dashboard

- Personalized welcome section
- Account information and membership date
- Dynamic event registration statistics
- Dynamic order statistics
- Real-time shopping cart statistics
- Team registration statistics
- Recent registration and order activity
- Editable username and email
- Profile updates synchronized with authentication state

### Administration

- Protected administrative dashboard
- Administrative product management
- Role-based route restrictions
- Backend-enforced authorization

---

## Technology Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React 19 | Component-based user interface |
| JavaScript | Application logic |
| Vite 8 | Development server and production builds |
| Tailwind CSS 4 | Responsive styling |
| React Router DOM 7 | Client-side routing |
| Axios | REST API communication |
| Context API | Authentication and cart state management |
| React Hook Form | Form handling and validation |
| React Toastify | User feedback and notifications |
| Lucide React | Application icons |
| Geist | Application typography |
| ESLint | Code quality and static analysis |

### Backend & Infrastructure

| Technology | Purpose |
|------------|---------|
| Node.js | Server-side runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| ImageKit | Backend image configuration |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| Git & GitHub | Version control |

---

## Application Architecture

CampusFest follows a client-server architecture with a
separate frontend, REST API, and cloud database.

```mermaid
flowchart TD
    U["User / Browser"]

    subgraph Frontend["Frontend — Vercel"]
        UI["React 19 + Tailwind CSS"]
        R["React Router"]
        A["AuthContext"]
        C["CartContext"]
        AX["Axios API Layer"]
        P["Same-Origin API Proxy"]
    end

    subgraph Backend["Backend — Render"]
        API["Express REST API"]
        M["Authentication and Authorization"]
        CT["Controllers and Business Logic"]
        DBM["Mongoose Models"]
    end

    DB[("MongoDB Atlas")]

    U --> UI
    UI --> R
    UI --> A
    UI --> C
    UI --> AX
    A --> AX
    C --> AX
    AX --> P
    P --> API
    API --> M
    M --> CT
    CT --> DBM
    DBM --> DB
```

The frontend communicates with the backend through a
centralized Axios instance. Authentication cookies are
included with API requests, while React Context maintains
shared authentication and shopping cart state.

---

## Project Structure

```text
CampusFest-Frontend/
│
├── src/
│   ├── api/
│   │   ├── adminApi.js
│   │   ├── authApi.js
│   │   ├── axios.js
│   │   ├── cartApi.js
│   │   ├── eventApi.js
│   │   ├── orderApi.js
│   │   ├── productApi.js
│   │   └── registrationApi.js
│   │
│   ├── assets/
│   │   └── events/
│   │
│   ├── components/
│   │   ├── auth/
│   │   ├── forms/
│   │   ├── layout/
│   │   ├── merchandise/
│   │   ├── profile/
│   │   ├── sections/
│   │   │   ├── events/
│   │   │   └── home/
│   │   └── ui/
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useCart.js
│   │   ├── useProduct.js
│   │   └── useProducts.js
│   │
│   ├── lib/
│   │   ├── eventBannerUrl.js
│   │   └── utils.js
│   │
│   ├── pages/
│   │   ├── About/
│   │   ├── Admin/
│   │   ├── Cart/
│   │   ├── Checkout/
│   │   ├── Contact/
│   │   ├── Events/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Merchandise/
│   │   ├── Orders/
│   │   ├── Profile/
│   │   └── Register/
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── package.json
├── vercel.json
└── README.md
```

---

## State Management

CampusFest uses React Context API to manage shared
application state without introducing an additional
state management library.

### AuthContext

Responsible for:

- Fetching the authenticated user
- Login and registration
- Logout
- Authentication loading state
- Global user profile updates
- Authentication status

### CartContext

Responsible for:

- Fetching the authenticated user's cart
- Adding and removing products
- Updating product quantities
- Calculating cart totals
- Calculating total item quantities
- Synchronizing cart state with authentication
- Ignoring outdated API responses

Cart data is persisted in the backend database rather
than relying exclusively on browser storage.

---

## Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as Express Backend
    participant D as MongoDB

    U->>F: Enter login credentials
    F->>B: POST /api/auth/login
    B->>D: Find user
    D-->>B: User record
    B->>B: Verify password
    B-->>F: Set HTTP-only JWT cookie
    F->>B: GET /api/auth/profile
    B->>B: Validate authentication
    B->>D: Fetch user profile
    D-->>B: User data
    B-->>F: Public user information
    F->>F: Update AuthContext
    F->>B: Fetch authenticated cart
    F-->>U: Display authenticated interface
```

Authentication is maintained using HTTP-only cookies,
with protected frontend routes and server-side
authorization checks.

---

## API Integration

The frontend uses a centralized Axios configuration
with credentialed requests.

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

export default api;
```

### API Modules

| Module | Responsibility |
|--------|----------------|
| authApi.js | Authentication and profile management |
| eventApi.js | Event discovery and details |
| registrationApi.js | Event registrations |
| productApi.js | Merchandise information |
| cartApi.js | Shopping cart operations |
| orderApi.js | Checkout and order management |
| adminApi.js | Administrative operations |

For backend implementation details, refer to the
[CampusFest Backend Repository](https://github.com/Shyna-Garg/CampusFest-Backend).

---

## Getting Started

### Prerequisites

- Node.js compatible with Vite 8
- npm
- Git
- MongoDB Atlas or a transaction-capable MongoDB instance
- Backend environment configuration

### 1. Clone the Frontend Repository

```bash
git clone https://github.com/Shyna-Garg/CampusFest-Frontend.git
cd CampusFest-Frontend
npm ci
```

### 2. Configure Frontend Environment Variables

Create a `.env.local` file using `.env.example` as a reference.

```env
VITE_API_URL=http://localhost:3000/api
```

Optional event banner configuration:

```env
VITE_EVENT_BANNER_BASE_URL=http://localhost:5000/uploads/events/
```

Enable the optional banner setting only when a separate
media service hosts the uploaded event files.

### 3. Set Up the Backend

In a separate terminal:

```bash
git clone https://github.com/Shyna-Garg/CampusFest-Backend.git
cd CampusFest-Backend
npm ci
```

For a new environment, copy `.env.example` to `.env` and
configure the required MongoDB, JWT, and ImageKit settings.

Keep any existing `.env` file in place.

Start the backend:

```bash
node server.js
```

The backend listens on:

```text
http://localhost:3000
```

Use an isolated, transaction-capable MongoDB database
when testing checkout and inventory operations.

### 4. Start the Frontend

From the frontend directory:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| VITE_API_URL | Production | REST API base URL |
| VITE_EVENT_BANNER_BASE_URL | No | Directory URL for uploaded event banners |

### Development

```env
VITE_API_URL=http://localhost:3000/api
```

### Production

```env
VITE_API_URL=/api
```

All variables prefixed with `VITE_` are exposed to the
client application. Never store database credentials,
JWT secrets, or private API keys in frontend environment
variables.

---

## Event Banner Configuration

CampusFest supports complete HTTP(S) image URLs and
uploaded event banner filenames.

- Complete URLs work independently of the optional
  banner base URL.
- Filename-based banners require a configured media
  directory.
- Root-relative paths use the configured media origin.
- Filename-only banners fall back to a default image
  when no media directory is configured.
- The bundled Express API does not serve an event
  upload directory.
- HTTPS deployments should use HTTPS image URLs.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| npm run dev | Start the Vite development server |
| npm run build | Generate a production build |
| npm run preview | Preview the production build |
| npm run lint | Run ESLint |
| npm test | Run frontend configuration tests |

---

## Testing & Quality Assurance

The project has been tested through static analysis,
automated backend tests, manual functional testing,
and production deployment verification.

### Frontend Validation

```bash
npm run lint
npm test
VITE_API_URL=/api npm run build
```

### Backend Validation

```bash
npm test
```

The backend regression suite covers 46 automated tests,
including:

- Authentication and authorization
- JWT expiration and validation
- Cookie configuration
- Credentialed CORS
- Product validation
- Cart operations
- Inventory reservation
- Order cancellation
- Transaction rollback
- Payment method restrictions

### Manual Functional Testing

- Registration, login, and logout
- Session persistence after refresh
- Event registration and team validation
- Duplicate registration prevention
- Registration status persistence
- Cart quantity management
- Cart persistence after re-login
- Order placement and cancellation
- Profile updates
- Dynamic dashboard statistics
- Recent activity
- Production authentication and routing

---

## Deployment

### Frontend — Vercel

The frontend is deployed using Vercel with Vite's
production build configuration.

| Setting | Value |
|---------|-------|
| Framework | Vite |
| Install Command | npm ci |
| Build Command | npm run build |
| Output Directory | dist |
| VITE_API_URL | /api |

### Backend — Render

The Express REST API is deployed on Render and connects
to MongoDB Atlas.

The backend runtime requires:

- NODE_ENV=production
- CORS_ALLOWED_ORIGINS with exact trusted origins
- MongoDB connection configuration
- JWT secret
- Required ImageKit configuration

Backend secrets must remain in the backend runtime
environment.

### Same-Origin API Proxy

The production frontend uses a Vercel rewrite to forward
`/api` requests to the Render backend.

```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://campusfest-backend.onrender.com/api/:path*"
    },
    {
      "source": "/(.*)",
      "destination": "/"
    }
  ]
}
```

This allows browser requests to use the frontend's
origin, reducing cross-origin authentication issues
and supporting HTTP-only authentication cookies.

The second rewrite supports client-side routing when
users refresh or directly open application pages.

---

## Security Considerations

- HTTP-only JWT authentication cookies
- HTTPS-only authentication cookies in production
- SameSite cookie configuration
- Password hashing using bcryptjs
- Token expiration
- Server-side authentication and authorization
- Protected frontend routes
- Exact-origin credentialed CORS configuration
- Backend request validation
- Duplicate registration checks
- Inventory validation and database transactions
- Environment-based secret management

Frontend route restrictions complement, but do not
replace, backend authorization.

---

## Technical Challenges & Solutions

| Challenge | Solution |
|-----------|----------|
| Cross-origin authentication issues | Same-origin Vercel API proxy |
| Session persistence | HTTP-only cookies and profile retrieval |
| Cart disappearing after re-login | Authentication-aware cart synchronization |
| Outdated cart API responses | Request ID and user-specific state protection |
| Static profile statistics | API-driven dashboard and shared cart state |
| Registration status resetting | Database-backed registration status |
| Inventory consistency | Transaction-based stock management |
| Direct route refresh returning 404 | Vercel SPA fallback rewrite |
| React effect-related lint errors | Derived state and asynchronous synchronization |

---

## Future Enhancements

- Verified online payment gateway integration
- Event registration capacity enforcement
- QR-based event tickets and check-in
- Wishlist functionality
- Email verification and password reset
- Additional profile security controls
- Advanced administrative analytics
- Automated frontend end-to-end testing
- Accessibility and performance improvements

---

## Author

**Shyna Garg**

Full Stack Developer

- GitHub: [Shyna-Garg](https://github.com/Shyna-Garg)
- Project: [CampusFest](https://campus-fest-frontend.vercel.app)

---

Built with React, Node.js, Express.js, and MongoDB.
