# Reactor AI – Multi-Tenant AI Orchestration Platform

## 🚀 Overview

**Reactor AI** is a production-ready, multi-tenant backend API for orchestrating AI agents and automations with Human-In-The-Loop (HITL) governance. Built with modern technologies and designed for SaaS products.

### Key Features

- ✅ **Multi-Tenant Architecture** - Complete tenant isolation with row-level security
- 🤖 **AI Agent Management** - Create, configure, and orchestrate multiple AI agents
- 🔄 **Workflow Orchestration** - Complex pipelines with n8n integration
- 👥 **Human-In-The-Loop (HITL)** - Approval workflows for AI decisions
- 📊 **Comprehensive Audit Logs** - Track all AI decisions and human approvals
- 🔐 **JWT Authentication** - Secure auth with access & refresh tokens
- 👤 **Role-Based Access Control (RBAC)** - Owner, Admin, Manager, Agent roles
- 🔌 **Integration Management** - Connect to CRMs, email providers, messaging platforms
- 📈 **Usage Tracking** - Monitor LLM tokens, agent executions, and more
- 🐳 **Docker Ready** - Full Docker Compose setup for local development

## 📋 Tech Stack

- **Framework**: NestJS (Node.js + TypeScript)
- **Database**: PostgreSQL 15
- **ORM**: Prisma
- **Authentication**: JWT with Passport
- **Validation**: class-validator
- **Orchestration**: n8n integration
- **Containerization**: Docker & Docker Compose

## 🏗️ Architecture

```
Frontend (Next.js)
     ↓
Backend API (NestJS)
     ↓
┌─────────────┬──────────────┬───────────────┐
│  PostgreSQL │     n8n      │  Integrations │
│  (Prisma)   │ (Workflows)  │  (CRM, Email) │
└─────────────┴──────────────┴───────────────┘
```

### Core Modules

1. **Auth** - Registration, login, token refresh, logout
2. **Tenants** - Tenant management and usage tracking
3. **Users** - User CRUD with RBAC
4. **Agents** - AI agent configuration and management
5. **Orchestrations** - Multi-agent workflow pipelines
6. **HITL Tasks** - Human approval workflows
7. **Audit Logs** - Immutable audit trail
8. **Integrations** - External system connections
9. **n8n** - Workflow orchestration webhooks

## 🚦 Quick Start

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- PostgreSQL 15+ (or use Docker)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Reactor-Ai/MVP-reactor-Ai.git
   cd MVP-reactor-Ai
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start with Docker Compose** (Recommended)
   ```bash
   docker-compose up --build
   ```

   The backend will be available at `http://localhost:4000`

### Manual Setup (Without Docker)

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Set up database**
   ```bash
   # Create PostgreSQL database
   createdb reactorai

   # Run migrations
   npm run prisma:migrate

   # Generate Prisma Client
   npm run prisma:generate

   # Seed database with demo data
   npm run prisma:seed
   ```

3. **Start development server**
   ```bash
   npm run start:dev
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:4000/api/v1
```

### Authentication

All endpoints except `/auth/*` and `/health` require JWT authentication.

**Headers:**
```
Authorization: Bearer <access_token>
```

### Endpoints

#### 🔐 Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register-tenant` | Register new tenant with owner user |
| POST | `/auth/login` | Login user |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout user |

#### 🏢 Tenants

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tenants/me` | Get current tenant |
| PATCH | `/tenants/me` | Update tenant (Owner/Admin) |
| GET | `/tenants/usage` | Get usage summary |

#### 👥 Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | List all users in tenant |
| GET | `/users/:id` | Get user by ID |
| POST | `/users` | Create user (Owner/Admin) |
| PATCH | `/users/:id` | Update user (Owner/Admin) |
| DELETE | `/users/:id` | Delete user (Owner/Admin) |

#### 🤖 Agents

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/agents` | List all agents |
| GET | `/agents/:id` | Get agent by ID |
| POST | `/agents` | Create agent |
| PATCH | `/agents/:id` | Update agent |
| DELETE | `/agents/:id` | Delete agent |
| POST | `/agents/:id/activate` | Activate agent |
| POST | `/agents/:id/deactivate` | Deactivate agent |

#### 🔄 Orchestrations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/orchestrations` | List orchestrations |
| GET | `/orchestrations/:id` | Get orchestration |
| POST | `/orchestrations` | Create orchestration |
| PATCH | `/orchestrations/:id` | Update orchestration |
| DELETE | `/orchestrations/:id` | Delete orchestration |
| POST | `/orchestrations/:id/activate` | Activate orchestration |
| POST | `/orchestrations/:id/deactivate` | Deactivate orchestration |

#### 👤 HITL Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/hitl/tasks` | List HITL tasks |
| GET | `/hitl/tasks/:id` | Get task by ID |
| POST | `/hitl/tasks` | Create HITL task |
| POST | `/hitl/tasks/:id/approve` | Approve task |
| POST | `/hitl/tasks/:id/reject` | Reject task |

#### 📊 Audit Logs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/audit` | List audit logs (Owner/Admin/Manager) |
| GET | `/audit/:id` | Get audit log (Owner/Admin/Manager) |

#### 🔌 Integrations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/integrations` | List integrations |
| GET | `/integrations/:id` | Get integration |
| POST | `/integrations` | Create integration (Owner/Admin) |
| PATCH | `/integrations/:id` | Update integration (Owner/Admin) |
| DELETE | `/integrations/:id` | Delete integration (Owner/Admin) |

#### 🔗 n8n Integration

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/n8n/hooks/event` | Webhook endpoint for n8n |

## 🗃️ Database Schema

The database uses Prisma ORM with the following main entities:

- **Tenant** - Multi-tenant root entity
- **User** - Users with roles (OWNER, ADMIN, MANAGER, AGENT)
- **RefreshToken** - JWT refresh tokens
- **Agent** - AI agent configurations
- **Orchestration** - Workflow pipelines
- **HitlTask** - Human-in-the-loop tasks
- **AuditLog** - Immutable audit trail
- **Integration** - External integrations
- **UsageRecord** - Billing and usage tracking

See `backend/prisma/schema.prisma` for the complete schema.

## 🔑 Environment Variables

See `.env.example` for all configuration options. Key variables:

```bash
# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/reactorai

# JWT Secrets (Change in production!)
JWT_SECRET=your-secret
JWT_REFRESH_SECRET=your-refresh-secret

# n8n Integration
N8N_BASE_URL=http://localhost:5678
N8N_API_KEY=your-api-key
N8N_WEBHOOK_SECRET=your-webhook-secret
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

## 🏭 Production Deployment

### Build for Production

```bash
cd backend
npm run build
npm run prisma:migrate:prod
npm run start:prod
```

### Docker Production

```bash
docker build -t reactor-ai-backend ./backend
docker run -p 4000:4000 \
  -e DATABASE_URL=<your-db-url> \
  -e JWT_SECRET=<your-secret> \
  reactor-ai-backend
```

## 📝 Demo Credentials

After running the seed script (`npm run prisma:seed`):

- **Owner**: `owner@demo.com` / `Demo123!`
- **Admin**: `admin@demo.com` / `Demo123!`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [NestJS](https://nestjs.com/)
- Database with [Prisma](https://www.prisma.io/)
- Orchestration with [n8n](https://n8n.io/)

---

**Reactor AI** - Powering the future of AI orchestration 🚀
