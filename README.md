# 🚆 RailPulse — Modern Railway Information & Passenger Services Platform

> Production-ready, modular, and privacy-first railway platform architecture designed for high concurrency and sub-second response times.

---

## 🏗️ Architecture Overview

RailPulse is structured as a TypeScript monorepo powered by **Turborepo**:

* **`apps/web`**: Responsive Next.js 14+ PWA frontend (React, Tailwind CSS, shadcn/ui primitives, TanStack Query).
* **`apps/api`**: Modular NestJS backend engine (Prisma ORM, JWT with Argon2id hashing, Swagger OpenAPI, Global Exception Filters, Envelope Interceptors).
* **`packages/types`**: Shared domain models, contracts, enums, and `RailwayDataProvider` interface abstraction.
* **`packages/config`**: Monorepo TypeScript & tooling configuration presets.
* **`database`**: PostgreSQL schema with Prisma ORM migrations and deterministic seed scripts.
* **`infra`**: Docker Compose local orchestration and AWS Terraform cloud modules.

---

## 🚀 Quick Start (Local Setup)

### 1. Prerequisites
* **Node.js**: `v20.0.0+`
* **npm**: `v10.0.0+`
* **Docker & Docker Compose**: (Optional for containerized run)

### 2. Environment Setup
Copy the example environment configuration:
```bash
cp .env.example .env
```

### 3. Running with Docker Compose (Recommended)
Launch the complete stack (PostgreSQL, Redis, NestJS API, Next.js Web):
```bash
docker compose up --build
```
* **Frontend Web App**: [http://localhost:3000](http://localhost:3000)
* **Backend API**: [http://localhost:4000/api/v1](http://localhost:4000/api/v1)
* **Swagger API Docs**: [http://localhost:4000/api/docs](http://localhost:4000/api/docs)
* **Health Endpoint**: [http://localhost:4000/health](http://localhost:4000/health)

---

## 🔑 Default Seed Credentials

When database seeding is executed (`npm run db:seed`), the following test accounts are provisioned with password `RailPulse@2026!`:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@railpulse.app` | `RailPulse@2026!` | Full platform administration, data management |
| **Data Operator** | `operator@railpulse.app` | `RailPulse@2026!` | Timetable updates, report verification |
| **Passenger** | `passenger@railpulse.app` | `RailPulse@2026!` | Live tracking, journeys, delay alerts, PNR |

---

## 📦 Phase Development Plan
* [x] **Phase 1**: Monorepo Setup, NestJS Base Engine, PostgreSQL + Prisma Schema, JWT + Argon2 Auth, Next.js Web Shell.
* [ ] **Phase 2**: Station & Train Search Engine, Route Stops & Schedules.
* [ ] **Phase 3**: Train Details & Vertical Timeline, Mock Live Status Provider.
* [ ] **Phase 4**: PNR Lookup & Coach/Berth Visualizer.
* [ ] **Phase 5**: Favorites, My Journeys & Delay Alerts.
* [ ] **Phase 6**: Interactive MapLibre / OpenStreetMap Integration.
* [ ] **Phase 7**: Admin & Data Operator Operations Dashboard.
* [ ] **Phase 8**: BullMQ Worker Engine, Delay Tracking & Notifications.
* [ ] **Phase 9**: E2E Integration Testing, Security Audit & PWA.
* [ ] **Phase 10**: AWS Terraform Infrastructure & CI/CD Pipelines.
