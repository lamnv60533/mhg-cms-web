# MHG CMS Project Instructions

## Overview

MHG CMS is a loyalty and customer management system for the "Banh Mi Ma Hai" business. It consists of two main components:

| Component | Location | Tech Stack |
|-----------|----------|------------|
| **Frontend** | `/Users/liamnguyen/workspaces/ifix/mhg/mhg-cms-web` | React 18 + TypeScript + Vite + MUI |
| **Backend** | `/Users/liamnguyen/workspaces/mhg-cms` | NestJS 10 + TypeScript + Prisma + PostgreSQL |

---

## Frontend (mhg-cms-web)

### Tech Stack
- **Framework**: React 18.2.0 + TypeScript 5.2.2
- **Build Tool**: Vite 5.0.8
- **UI Library**: Material-UI (MUI) 5.14.1
- **State Management**: React Context API + Preact Signals
- **HTTP Client**: Axios 1.4.0
- **Forms**: React Hook Form 7.53.0 + Yup validation
- **i18n**: react-intl 6.4.4 (en-US, vi-VN)

### Project Structure
```
src/
├── @crema/                 # Core framework (layouts, auth, routing, services)
│   ├── components/         # 44+ reusable UI components
│   ├── context/            # Theme, Locale, Layout providers
│   ├── core/
│   │   ├── AppAuthProvider/    # JWT auth wrapper
│   │   ├── AppLayout/          # Main layout
│   │   └── AppRoutes/          # 21 route config files
│   ├── services/
│   │   ├── auth/jwt-auth/      # JWT authentication
│   │   └── axios/              # API configuration
│   ├── hooks/              # Custom hooks (useGetDataApi, etc.)
│   └── types/              # TypeScript definitions
├── @csm/                   # Custom CMS components
│   ├── components/         # 24 custom components (Table, Card, Button, etc.)
│   ├── constants/          # Enums & interfaces
│   └── containers/         # Feature containers
├── modules/                # Feature modules
│   ├── auth/               # Login, signup
│   ├── dashboards/         # Analytics
│   ├── banner/             # Banner management
│   ├── surveyPages/        # Survey management
│   ├── pointsPage/         # Points system
│   ├── ranking/            # Customer ranking
│   ├── notifySetting/      # Notifications
│   ├── database/           # Customer database
│   └── superAdmin/         # User & role management
└── styles/                 # Global styles
```

### Key Files
| Purpose | File |
|---------|------|
| API Config | `src/@crema/services/axios/ApiConfig.ts` |
| Auth Provider | `src/@crema/services/auth/jwt-auth/JWTAuthProvider.tsx` |
| Routes | `src/@crema/core/AppRoutes/index.tsx` |
| Constants | `src/@crema/constants/AppConst.ts` |
| Types | `src/@crema/types/models/AuthUser.ts` |

### Environment Variables
```env
VITE__BASE_URL=https://mhg-cms-zalo-e41e81901e9e.herokuapp.com/api/v1
VITE__INITIAL_URL=/dashboards/dashboard
VITE__PRIMARY_COLOR=#0A8FDC
VITE__THEME_MODE=light
VITE__MULTILINGUAL=true
```

### Development Commands
```bash
yarn dev          # Start dev server
yarn build        # Production build
yarn lint         # ESLint check
yarn preview      # Preview production build
```

### API Integration Pattern
```typescript
// Using hooks
const [{ apiData, loading }, { setQueryParams }] = useGetDataApi<T>(endpoint, initialData, params);

// Direct API calls
import { getDataApi, postDataApi, putDataApi, deleteDataApi } from '@crema/hooks/APIHooks';
```

### Authentication Flow
1. Login via `/oauth/login` endpoint
2. Store `accessToken` and `refreshToken` in localStorage
3. Include `Authorization: Bearer {token}` in requests
4. Auto-refresh on 401 response
5. Role-based permissions: `{path}-read`, `{path}-write`, `{path}-delete`, `{path}-export`

### Adding New Feature Module
1. Create module folder in `src/modules/{feature}/`
2. Create route config in `src/@crema/core/AppRoutes/{Feature}Routes.tsx`
3. Register routes in `src/@crema/core/AppRoutes/index.tsx`
4. Add navigation in sidebar config

---

## Backend (mhg-cms)

### Tech Stack
- **Framework**: NestJS 10.4.4 + TypeScript 4.3.5
- **ORM**: Prisma 5.19.1
- **Database**: PostgreSQL (schemas: `base`, `mhg_banhmy`)
- **Cache**: Redis (cache-manager-redis-yet)
- **Queue**: Bull MQ 5.34.2
- **Auth**: JWT + Passport
- **Storage**: AWS S3 + CloudFront
- **Messaging**: Zalo, Twilio SMS, MailerSend, Firebase

### Project Structure
```
src/
├── app.module.ts               # Main module
├── main.ts                     # Bootstrap
├── authentication/             # JWT auth, guards, roles
├── customer/                   # Customer CRUD + CRM sync
├── sale-orders/                # Orders + CRM integration
├── product/                    # Product catalog
├── campaigns/                  # Marketing campaigns
├── survey/                     # Survey management
├── points/                     # Points accumulation
├── points-histories/           # Points transactions
├── points-master/              # Points rules
├── ranking/                    # Customer tiers
├── gift-redemption/            # Gift rewards
├── notification-master/        # Notification templates
├── webhook/                    # MISA CRM webhooks
├── zalo/                       # Zalo messaging
├── import/                     # Bulk data import
├── sse/                        # Server-Sent Events
└── user/                       # Staff management

prisma/
├── schema/                     # 37 modular schema files
└── migrations/                 # Migration history
```

### Key Files
| Purpose | File |
|---------|------|
| App Module | `src/app.module.ts` |
| Auth Service | `src/authentication/auth.service.ts` |
| Customer Service | `src/customer/customer.service.ts` |
| Sale Orders | `src/sale-orders/sale-orders.service.ts` |
| CRM Webhook | `src/webhook/customer-webhook.services.ts` |
| Import Queue | `src/import/import.queue.ts` |
| SSE Service | `src/sse/sse.service.ts` |

### Dual MISA CRM System
The system integrates with two MISA CRM tenants:

| Tenant | Client ID | Purpose |
|--------|-----------|---------|
| BMMHVN | `banhmimahaivn` | Primary business |
| DUCTRI | `banhmi1` | Secondary (HKD) |

**Auto-detection logic**: Checks DUCTRI first, then BMMHVN. Stored in `misa_tenant` field.

### Key Environment Variables
```env
# Database
DATABASE_URL=postgresql://user:pass@host:5432/db?schema=base

# JWT
JWT_SECRET=xxx
JWT_TOKEN_TTL=3600
JWT_REFRESH_TOKEN_TTL=86400

# MISA CRM
MAHAI_CLIENT_ID=banhmimahaivn
MAHAI_CLIENT_SECRET=xxx
MAHAI_CLIENT_ID_HKD=banhmi1
MAHAI_CLIENT_SECRET_HKD=xxx
MISA_BASE_URL=https://crmconnect.misa.vn/api/v2

# CRM Flags
IS_CONNECT_CRM=false
IS_GET_CRM=false
CHECK_AUTH_CRM=true

# Redis
REDISCLOUD_URL=redis://...

# AWS S3
AWS_S3_BUCKET=mhg-cms-images-bucket
AWS_S3_REGION=ap-southeast-1

# Zalo
ZALO_API_KEY=xxx
ZALO_OA_ACCESS_TOKEN=xxx
OA_NAME=Má hải
```

### Development Commands
```bash
npm run start:dev     # Dev server with watch
npm run build         # Build for production
npm run generate-prisma   # Generate Prisma client
npm run test          # Run tests
npm run lint          # ESLint
```

### API Endpoints
```
Base URL: /api/v1

/oauth/login          - Authentication
/customer             - Customer CRUD
/sale-orders          - Order management
/product              - Product catalog
/survey               - Surveys
/campaigns            - Campaigns
/points               - Points operations
/ranking              - Rankings
/import/users/excel/async   - Async import
/sse/import-jobs/{id}       - SSE progress
```

### Adding New Module
1. Generate module: `nest g module {name}`
2. Create service: `nest g service {name}`
3. Create controller: `nest g controller {name}`
4. Add Prisma schema in `prisma/schema/{name}.model.prisma`
5. Run `npx prisma generate` and `npx prisma migrate dev`
6. Register in `app.module.ts`

---

## Common Patterns

### Authentication Header
```typescript
// Frontend (auto-injected by axios interceptor)
headers: {
  'Authorization': `Bearer ${token}`,
  'tenant-id': 'mhg-banhmy',
  'Content-Type': 'application/json'
}
```

### Response Format
```typescript
interface ApiResponse<T> {
  status: number;
  data: T;
  error?: string;
  message?: string;
}
```

### Pagination
```typescript
// Request
{ page: 1, limit: 10, sort: 'createdAt', order: 'DESC' }

// Response
{ data: T[], total: number, page: number, limit: number }
```

---

## Git Workflow

### Branches
- `main` - Production
- `main_zalo` - Current development (Zalo features)
- `develop` - Development integration

### Commit Convention
```
feat: add new feature
fix: bug fix
refactor: code refactoring
docs: documentation
chore: maintenance
```

---

## Deployment

### Frontend
- **Platform**: Heroku
- **URL**: `https://mhg-cms-zalo-e41e81901e9e.herokuapp.com`

### Backend
- **Platform**: Heroku
- **Monitoring**: NewRelic
- **Storage**: AWS S3 + CloudFront

---

## Key Business Features

1. **Customer Management** - CRUD with MISA CRM sync
2. **Points System** - Accumulation, history, master rules
3. **Ranking System** - Customer tiers with auto-updates
4. **Survey Management** - Create surveys, collect responses
5. **Campaign Management** - Marketing campaigns
6. **Gift Redemption** - Reward system
7. **Notifications** - Multi-channel (Email, SMS, Zalo, Firebase)
8. **Order Management** - Sale orders with CRM integration
9. **Async Import** - Bulk data import with SSE progress tracking

---

## Troubleshooting

### Frontend
- **Auth issues**: Check localStorage for token, verify API URL in `.env`
- **API errors**: Check network tab, verify tenant-id header
- **Build errors**: Run `yarn install`, check TypeScript errors

### Backend
- **Database**: Run `npx prisma migrate dev` for schema changes
- **CRM sync**: Check `IS_CONNECT_CRM` and `CHECK_AUTH_CRM` flags
- **Redis**: Verify `REDISCLOUD_URL` connection
- **Queue**: Check Bull MQ dashboard for job status

---

*Last updated: 2025-01-18*
