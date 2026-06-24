# DataVault - Web Scraping SaaS

A no-code web scraping tool that allows users to extract structured data from any website by simply pasting a URL.

## 📁 Project Structure

```
datavault-app/
├── frontend/                 # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Landing/     # Landing page components
│   │   │   └── ProtectedRoute.tsx
│   │   ├── context/         # Auth context
│   │   ├── hooks/           # Custom hooks (useAuth)
│   │   ├── pages/           # Page components
│   │   ├── store/           # Zustand state management
│   │   ├── config/          # API config
│   │   ├── index.css        # Tailwind styles
│   │   ├── App.tsx          # Main app with routing
│   │   └── main.tsx         # Entry point
│   ├── .env                 # Frontend environment
│   ├── tailwind.config.js   # Tailwind configuration
│   ├── package.json
│   └── vite.config.js
│
├── backend/                 # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── server.ts        # Express app setup
│   │   ├── routes/          # API routes
│   │   │   └── auth.ts      # Auth endpoints
│   │   ├── controllers/     # Route controllers
│   │   │   └── auth.ts      # Auth logic
│   │   ├── middleware/      # Express middleware
│   │   │   └── auth.ts      # JWT auth middleware
│   │   ├── utils/           # Utilities
│   │   │   └── jwt.ts       # JWT helpers
│   │   └── db/              # Database
│   │       └── prisma.ts    # Prisma client
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema (SQLite)
│   │   └── migrations/      # Database migrations
│   ├── .env                 # Backend environment
│   ├── .env.example         # Example env
│   ├── dev.db               # SQLite database (local dev)
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:5173`

### Backend Setup

```bash
cd backend
npm install
npx prisma generate
npm run dev
```

Backend will run on `http://localhost:3000`

## 📋 Phase 1 - COMPLETED ✅

### What's Built:
- ✅ Landing page with navbar, hero section, features, social proof, CTA banner, footer
- ✅ Auth context for user management
- ✅ Auth routes (signup/login)
- ✅ Auth middleware (JWT)
- ✅ Database schema (Prisma + SQLite)
- ✅ Basic dashboard stub
- ✅ Tailwind CSS configured
- ✅ React Router v6 setup

### Files Created:
- **Frontend Components**: Navbar, HeroSection, FeaturesSection, SocialProof, CTABanner, Footer, AuthPage, DashboardPage
- **Frontend Context & Hooks**: AuthContext, useAuth hook
- **Frontend Store**: Zustand scraping form store
- **Backend Auth**: Auth controller, routes, middleware, JWT utilities
- **Database**: Prisma schema with SQLite

## 🔐 Authentication

**Current Status**: Basic JWT setup
- Signup endpoint: `POST /api/auth/register`
- Login endpoint: `POST /api/auth/login`
- JWT tokens valid for 7 days
- Tokens stored in localStorage (frontend)

**Next Steps**:
- Implement forgot password
- Add refresh token mechanism
- Set up email verification

## 🗄️ Database

**Provider**: SQLite (local dev) / PostgreSQL (production)

### Tables:
- `users` - User accounts with hashed passwords and API keys
- `scraping_jobs` - Scraping job configurations and status
- `scraped_data` - Raw extracted data from websites
- `cleaning_logs` - Audit trail of data cleaning operations
- `api_logs` - API request logging for monitoring

## 🛠️ Environment Setup

### Frontend (.env)
```
VITE_API_URL=http://localhost:3000
```

### Backend (.env)
```
DATABASE_URL=file:./dev.db
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
JWT_SECRET=dev-secret-key-change-in-production
SCRAPER_API_KEY=optional
```

## 📝 Next Phases

### Phase 2: Dashboard + Sidebar + Stats (2-3 days)
- Stats cards (Total Data, Cleaned %, Jobs Running, API Cost)
- Recent jobs table with filters
- Charts (Line, Pie)

### Phase 3: Scraper Setup Form (2-3 days)
- 4-step form wizard
- Dynamic filter selection by category
- Time range and advanced options

### Phase 4: Data Vault + Cleaning (2-3 days)
- Data table with search and filters
- Bulk actions (export, delete)
- Data cleaning panel

### Phase 5: Backend API (5-7 days)
- Job CRUD endpoints
- Data retrieval and filtering
- Cleaning operations

### Phase 6: Scraper Engine (5-7 days)
- Puppeteer integration
- Multi-site scraper support
- Seller classification engine (THE DIFFERENTIATOR)

### Phase 7: Proxy + Anti-Detection (2-3 days)
- User-agent rotation
- Smart delays
- ScraperAPI proxy integration

### Phase 8: Export Module (1-2 days)
- Excel export (.xlsx)
- CSV export with proper formatting

### Phase 9: Analytics (2-3 days)
- KPI cards and charts
- AI-powered insights

### Phase 10: Deployment (2-3 days)
- Frontend: Vercel
- Backend: Railway
- Database: Railway PostgreSQL

## 🎯 Core Features (MVP)

- **No-Code Scraping**: Paste URL → Select fields → Get data
- **Multi-Site Support**: Works on any website
- **Auto-Cleaning**: Remove duplicates, validate seller types
- **Data Export**: Excel & CSV formats
- **Classification Engine**: Identify seller types (individual/dealer/business/rental)
- **API Access**: RESTful API for developers

## 📊 Success Metrics

- Data Extraction Accuracy: >90%
- Data Cleaning Quality: >85% retained
- Seller Classification Accuracy: >80%
- Scraping Speed: 50-100 listings/min
- System Uptime: >99%

## ⚠️ Legal & Ethical Notes

- ⚠️ Built for personal/educational use only
- Respect `robots.txt` and rate limits
- Some websites have ToS restrictions on automated scraping
- VPN/Proxy use is in a legal gray area
- Users assume all responsibility for compliance

## 🔗 API Endpoints (Phase 5+)

```
POST   /api/auth/register        - User signup
POST   /api/auth/login           - User login
POST   /api/jobs/create          - Create scraping job
GET    /api/jobs                 - List user's jobs
GET    /api/jobs/:id/status      - Job progress
POST   /api/jobs/:id/start       - Start job
POST   /api/data/export/excel    - Export as Excel
POST   /api/data/export/csv      - Export as CSV
POST   /api/cleaning/analyze     - Analyze duplicates
```

## 🛠️ Tech Stack

| Layer | Tech | Cost |
|-------|------|------|
| Frontend | React + Vite + TypeScript | Free |
| Styling | Tailwind CSS | Free |
| Icons | Lucide Icons | Free |
| State | Zustand | Free |
| HTTP | Axios | Free |
| Charts | Recharts | Free |
| Backend | Node.js + Express | Free |
| Database | SQLite (dev) / PostgreSQL (prod) | Free (Railway) |
| ORM | Prisma | Free |
| Scraper | Puppeteer | Free |
| Auth | JWT + bcrypt | Free |
| Export | ExcelJS + csv-stringify | Free |
| Proxy | ScraperAPI (optional) | $29/month |
| Frontend Host | Vercel | Free |
| Backend Host | Railway | Free ($5 credit) |

## 👨‍💻 Development Commands

### Frontend
```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run lint       # Run ESLint
```

### Backend
```bash
npm run dev        # Start with hot reload
npm run build      # Compile TypeScript
npm start          # Run compiled JS
npx prisma studio # Open Prisma Studio (DB GUI)
npx prisma migrate dev --name <name>  # Create migration
```

## 📚 Resources

- [Vite Docs](https://vitejs.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Prisma Docs](https://www.prisma.io/docs/)
- [Express Docs](https://expressjs.com/)
- [Puppeteer Docs](https://pptr.dev/)

## 📧 Support

For issues or questions, please refer to the documentation or create an issue in the repository.

---

**Last Updated**: May 10, 2026  
**Phase**: 1 - Landing Page & Auth Setup (COMPLETE)  
**Status**: Ready for Phase 2 Development
