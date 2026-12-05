# MERN Starter

Reusable MERN boilerplate with authentication, API setup, and a clean project structure.

### Tech Stack
- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- JWT + HTTP-only cookies
- Zod
- Helmet, CORS, bcrypt

### Setup

```bash
git clone <repository-url>
cd MERN_Starter
```

**Backend**
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

**Frontend** (new terminal)
```bash
cd frontend
npm install
npm run dev
```

Configure your MongoDB URI, JWT secret, and other environment variables in `backend/.env`.

### Features
- JWT authentication with HTTP-only cookies
- Password hashing with bcrypt
- Protected routes
- Request validation with Zod
- Centralized error handling
- API rate limiting
- CORS and security headers

### License
MIT