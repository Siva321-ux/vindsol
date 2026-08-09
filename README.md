# VindSol

VindSol is a heat pump product catalogue and sizing calculator, built as a React Native (Expo) mobile app with a Node.js/Express backend API.

## Project Structure

```
vindsol/
├── frontend/          # Expo / React Native mobile app
└── backend/           # Node.js + Express REST API
```

---

## Frontend

Built with **Expo** (React Native). Runs on iOS, Android, and Web.

### Setup

```bash
cd frontend
npm install
```

### Run

```bash
# Start the Expo dev server
npm start

# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

### Key folders

| Path | Description |
|---|---|
| `src/screens/` | App screens (Home, Products, Calculator, etc.) |
| `src/components/` | Reusable UI components |
| `src/navigation/` | React Navigation stack & tab definitions |
| `src/services/api.js` | Fetch-based API client (falls back to mock data) |
| `src/data/mockData.js` | Local mock product/category data |
| `src/theme/theme.js` | Design tokens (colors, spacing, typography) |

---

## Backend

Built with **Node.js**, **Express**, and **MongoDB** (via Mongoose).

### Setup

```bash
cd backend
npm install
cp .env.example .env   # then fill in your values
```

### Run

```bash
# Development (with hot reload)
npm run dev

# Production
npm start
```

### Environment Variables

See [`backend/.env.example`](backend/.env.example) for the required variables (MongoDB URI, JWT secret, port, etc.).

### API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get a single product |
| GET | `/api/categories` | List categories |
| POST | `/api/calculator/domestic` | Domestic hot water sizing |
| POST | `/api/calculator/commercial` | Commercial hot water sizing |
| POST | `/api/calculator/swimming-pool` | Pool heating sizing |
| POST | `/api/calculator/thermodynamic` | Thermodynamic solar sizing |
| POST | `/api/calculator/custom` | Custom capacity lookup |
| POST | `/api/users/register` | Register a user |
| POST | `/api/users/login` | Login |
| GET | `/api/users/profile` | Get profile (auth required) |
| POST | `/api/users/saved/:id` | Save a product (auth required) |
| DELETE | `/api/users/saved/:id` | Unsave a product (auth required) |
| GET | `/api/health` | Health check |

---

## Development Tips

- The frontend `api.js` service automatically falls back to local **mock data** when the backend is unreachable — you can develop the frontend without running the backend.
- The backend API base URL is configured in `frontend/src/services/api.js` (`API_BASE_URL` constant). Update it to your deployed URL for production.
