<!-- 7f906b46-27cd-41bd-9092-9db2741c323d 38ca7ec1-50fc-42d7-af9b-1b4a04d08fdf -->
# Manual J HVAC Load Calculator - TDD Implementation Plan

## Phase 1: Project Foundation & Setup

### 1.1 Initialize TanStack Start Project (Build from Scratch)

Following [TanStack Start Build from Scratch guide](https://tanstack.com/start/latest/docs/framework/react/build-from-scratch):

- Initialize project: `pnpm init` (or `npm init -y`)
- Initialize git repository: `git init`
- Create `.gitignore` with standard Node.js, build artifacts, and environment files
- Install core dependencies: `@tanstack/react-start`, `@tanstack/react-router`, `react`, `react-dom`
- Install dev dependencies: `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`, `@types/node`, `vite-tsconfig-paths`
- Configure `tsconfig.json` with required compiler options (jsx: "react-jsx", moduleResolution: "Bundler", etc.)
- Create `vite.config.ts` with TanStack Start plugin, vite-tsconfig-paths, and React plugin
- Create basic router structure: `src/router.tsx`, `src/routes/__root.tsx`
- Install and configure Tailwind CSS
- Set up shadcn/ui: initialize and add components (button, input, card, table, toast)
- Set up monorepo structure with `packages/` for calc-engine and ui
- Configure workspace dependencies in root `package.json`
- Configure ESLint and Prettier
- Configure path aliases

### 1.2 Testing Infrastructure

- Install Vitest, @testing-library/react, @testing-library/user-event
- Configure Vitest with coverage thresholds (90% lines, 85% branches globally; 95%/90% for calc-engine)
- Set up test fixtures and golden test data structure
- Create test utilities for mocking, time freezing, random seed fixing
- Configure GitHub Actions CI pipeline with coverage gates

### 1.3 Environment Configuration

- Create `.env.example` with all required environment variables
- Create `.env.local` for local development (git-ignored)
- Set up environment variable validation with Zod
- Configure environment files for:
  - Database connection (DATABASE_URL)
  - Better Auth configuration (BETTER_AUTH_SECRET, BETTER_AUTH_URL)
  - OAuth provider credentials (if applicable)
  - Location service API keys (if applicable)
  - Rate limiting configuration
  - Feature flags
- Create `src/lib/env.ts`: Centralized environment variable validation and export
- Add environment variable documentation in README

### 1.4 Database & ORM Setup

- Initialize Prisma with PostgreSQL schema
- Define models: User, Group, Project, Calculation, ClimateRef, MaterialConstant
- Set up migrations and seed scripts
- Configure connection pooling for production
- Use environment variables for database connection
- **Configure database backup strategy**: Automated backups with retention policy
- **Set up database migration CI/CD**: Zero-downtime deployment migrations
- **Create admin seed data**: Default climate references and material constants

### 1.5 Security Configuration

- **Configure security headers**: Helmet.js with CSP, HSTS, X-Frame-Options
- **Set up input sanitization**: DOMPurify for user content, SQL injection prevention
- **Configure vulnerability scanning**: Snyk or GitHub Security Advisory integration
- **Set up API key rotation strategy**: Environment-based key management
- **Configure CORS policies**: Strict origin policies for production

### 1.6 Shared Types & Validation Schemas

- `packages/shared-types/`: Shared TypeScript types across packages
- `packages/shared-schemas/`: Shared Zod validation schemas
- Calculation input/output types
- API request/response types
- Climate data types
- Material constant types
- Versioned schema definitions for backward compatibility

### 1.7 Developer Experience

- **Hot reload configuration**: Fast refresh for development
- **Development scripts**: `pnpm dev`, `pnpm test:watch`, `pnpm lint:fix`
- **Debugging tools**: React DevTools, TanStack Query DevTools
- **VS Code workspace settings**: Recommended extensions, settings
- **Pre-commit hooks**: Husky + lint-staged for quality gates
- **Commitizen**: Conventional commits for automated changelog
- **Development seed data**: Realistic test data for local development

### 1.8 Local Development Setup

- **Docker Compose for full stack**: PostgreSQL, Redis, web app
- **Development seed data**: Realistic climate data, test users
- **Database migrations**: Auto-run migrations on startup
- **Hot reload**: Fast refresh for both frontend and backend
- **Environment setup script**: `scripts/setup-dev.sh`
- **Development documentation**: `docs/development/setup.md`

## Phase 2: Calculation Engine (TDD)

### 2.1 Core Calculation Modules (Write tests first, then implement)

- `packages/calc-engine/src/conduction.ts`: Envelope conduction with R-value/U-value
- `packages/calc-engine/src/solar.ts`: Solar gains with SHGC, orientation, SHGF factors
- `packages/calc-engine/src/infiltration.ts`: Air infiltration by class (stack, wind effects)
- `packages/calc-engine/src/internal.ts`: Internal gains (occupants, lighting, appliances) with diversity
- `packages/calc-engine/src/ducts.ts`: Duct losses by location and efficiency
- `packages/calc-engine/src/index.ts`: Main orchestration combining all loads

### 2.2 Golden Test Vectors

- Create reference dwelling inputs: small (1000 sqft), medium (2500 sqft), large (4000 sqft)
- Store in `packages/calc-engine/tests/golden/case-*.json`
- Each includes inputs and expected outputs (sensible/latent BTU/h, tonnage, CFM)
- Property-based tests for monotonicity (higher R lowers conduction, etc.)

### 2.3 Web Worker Integration

- `src/workers/manualj.worker.ts`: Web Worker wrapper
- `src/lib/worker-client.ts`: Main thread interface
- Integration tests for worker lifecycle, cancellation, timeouts
- Deterministic output validation

## Phase 3: Location Service (TDD)

### 3.1 Location Resolution API

- `src/routes/api/location/resolve.ts`: tRPC route or route handler
- Integration with geocoding service (fallback to ZIP lookup)
- Returns `{ climateRefId, variables, revision }`
- Immutable JSON datasets by revision, cached by ZIP/geohash
- Contract tests for API shape and schema validation

### 3.2 Climate Data Management

- Seed ClimateRef records with revision tagging
- Material constants with units in database
- Caching strategy for anonymous sessions (no GPS persistence)

## Phase 4: Authentication & Authorization (TDD)

### 4.1 Better Auth Integration

- `src/lib/auth/better-auth.ts`: Configuration
- Email/password authentication
- Optional OAuth providers (configurable)
- Session management with signed anonymous cookies
- RBAC middleware for protected routes

### 4.2 Authentication UI Components

- `components/auth/LoginForm.tsx`: Login form component with email/password
- `components/auth/RegisterForm.tsx`: Registration form component
- `components/auth/ForgotPasswordForm.tsx`: Password reset request form
- `components/auth/ResetPasswordForm.tsx`: Password reset form
- `components/auth/OAuthButtons.tsx`: OAuth provider buttons (Google, GitHub, etc.)
- `components/auth/AuthLayout.tsx`: Shared layout for auth pages
- `components/auth/ProtectedRoute.tsx`: Route wrapper component for protected routes
- `components/auth/ClaimAnonymousRuns.tsx`: One-click claim flow component
- All forms should include validation, error handling, and loading states

### 4.3 Anonymous Mode

- IndexedDB/localStorage for last N runs
- One-click "Claim" flow to bind runs to new account
- No server persistence for anonymous sessions
- Tests for session lifecycle and claim process

### 4.4 Authenticated Features

- Groups, Projects, Calculations CRUD
- Versioning system (immutable calculation versions)
- Archive/restore functionality
- RBAC tests: deny access when role missing

## Phase 5: API Layer (TDD)

### 5.1 tRPC Routers

- Public routes: `location.resolve`, `session.anonymous`, `calc.exportPdf`, `calc.exportCsv`
- Auth routes: `groups.*`, `projects.*`, `calculations.createVersion|getById|archive`, `search.list`
- Schema validation with Zod
- Contract tests with JSON snapshots

### 5.2 Security Middleware

- CSRF protection on mutations
- Rate limiting by IP and session
- Security tests for CSRF and rate limiter behavior

## Phase 6: Frontend UI (TDD) - Component-Based Architecture

### Component Architecture Philosophy

All UI elements, features, and functionality should be broken into reusable, testable, debuggable components:

- Each component should have a single responsibility
- Components should be isolated and testable independently
- Use composition over configuration
- All components should have TypeScript types and prop validation
- Components should be documented with JSDoc comments

### 6.1 Landing Page Components

- `components/marketing/Hero.tsx`: Hero section with headline and CTA
- `components/marketing/Features.tsx`: Features overview grid
- `components/marketing/Benefits.tsx`: Benefits and use cases section
- `components/marketing/Testimonials.tsx`: Testimonials/case studies (if applicable)
- `components/layout/Header.tsx`: Navigation header with logo and menu
- `components/layout/Footer.tsx`: Footer with links and information
- `components/layout/PageWrapper.tsx`: Common page wrapper with header/footer
- `components/ui/CTAButton.tsx`: Reusable call-to-action button component
- `routes/index.tsx`: Landing page route composing marketing components

### 6.2 Core Calculator Components

- Install shadcn/ui base components: button, input, card, table, toast
- `components/calculator/StepIndicator.tsx`: Multi-step wizard progress indicator
- `components/calculator/LocationResolver.tsx`: Step 1 - Location input and resolution
- `components/calculator/InputWizard.tsx`: Step 2 - Main input form container
- `components/calculator/InputWizard/RoomInput.tsx`: Individual room input form
- `components/calculator/InputWizard/AssemblyInput.tsx`: Building assembly input (walls, windows, roof, etc.)
- `components/calculator/InputWizard/SystemInput.tsx`: HVAC system configuration inputs
- `components/calculator/InputWizard/OccupancyInput.tsx`: Occupancy and internal gains inputs
- `components/calculator/ResultsDisplay.tsx`: Step 3 - Results container
- `components/calculator/ResultsDisplay/ResultsTable.tsx`: Detailed results table component
- `components/calculator/ResultsDisplay/TotalsCard.tsx`: Summary totals card (BTU/h, tonnage, CFM)
- `components/calculator/ResultsDisplay/ExportButtons.tsx`: PDF and CSV export buttons
- `components/calculator/ModeBanner.tsx`: Anonymous/Signed in status banner
- `components/calculator/AutoSaveIndicator.tsx`: Autosave status indicator component

### 6.3 Formula Display Components

- `components/calculator/FormulaDisplay.tsx`: Main formula display container with tabs/sections
- `components/calculator/FormulaDisplay/ConductionFormula.tsx`: Shows conduction formula (Q = A × ΔT / R) with live values
- `components/calculator/FormulaDisplay/SolarFormula.tsx`: Shows solar gain formula with SHGC, SHGF, orientation factors
- `components/calculator/FormulaDisplay/InfiltrationFormula.tsx`: Shows infiltration formula with class, stack, wind effects
- `components/calculator/FormulaDisplay/InternalGainsFormula.tsx`: Shows internal gains formula (occupants, lighting, appliances) with diversity
- `components/calculator/FormulaDisplay/DuctLossFormula.tsx`: Shows duct loss formula with location and efficiency
- `components/calculator/FormulaDisplay/TotalLoadFormula.tsx`: Shows total load calculation breakdown
- `components/calculator/FormulaDisplay/FormulaCard.tsx`: Reusable formula card component with equation display
- Formula components should:
  - Display Manual J equations in readable format (LaTeX/MathML or formatted text)
  - Show live input values plugged into formulas
  - Highlight which inputs affect each calculation
  - Allow toggling between formula view and result view
  - Include tooltips explaining each variable
  - Show intermediate calculation steps
  - Update in real-time as inputs change

### 6.2 Offline Support

- Service worker for offline capability
- Cache climate variables after initial load
- E2E tests for offline mode

### 6.3 E2E Test Flows

- Anonymous: resolve location → enter inputs → compute → export PDF/CSV
- Claim flow: claim anonymous runs to new account
- Auth flow: create group → project → save version → archive → restore

## Phase 7: Export Functionality (TDD)

### 7.1 PDF Export

- Generate PDF with calculation results
- Include tables, totals, metadata
- Snapshot tests locked to prevent regression

### 7.2 CSV Export

- CSV format compatible with Excel/Numbers
- Include all calculation data
- Snapshot tests

## Phase 8: CI/CD & Deployment

### 8.1 GitHub Actions Pipeline

- Install dependencies
- Type check and lint (blocking)
- Run unit tests (calc-engine first)
- Run contract tests
- Build application
- Run E2E tests (Playwright with dev server)
- Upload coverage reports
- Block merge if thresholds fail
- Build Docker images for web and api
- Push to registry on main branch

### 8.2 Docker Configuration

- Dockerfile for web application
- Dockerfile for API (if separate service)
- docker-compose.yml for local development
- PostgreSQL service configuration

## File Structure

```
tan-manual-j/
├── apps/
│   └── web/                    # TanStack Start app
│       ├── src/
│       │   ├── routes/
│       │   │   ├── api/
│       │   │   │   ├── location/
│       │   │   │   └── calc/
│       │   │   └── index.tsx
│       │   ├── components/
│       │   ├── workers/
│       │   │   └── manualj.worker.ts
│       │   └── lib/
│       │       ├── auth/
│       │       ├── trpc/
│       │       └── worker-client.ts
│       └── tests/
│           └── e2e/
├── packages/
│   ├── calc-engine/
│   │   ├── src/
│   │   │   ├── conduction.ts
│   │   │   ├── solar.ts
│   │   │   ├── infiltration.ts
│   │   │   ├── internal.ts
│   │   │   ├── ducts.ts
│   │   │   └── index.ts
│   │   └── tests/
│   │       ├── golden/
│   │       └── *.spec.ts
│   └── ui/                     # Shared shadcn/ui components
├── prisma/
│   ├── schema.prisma
│   └── seeds/
├── tests/
│   ├── contract/
│   ├── integration/
│   └── unit/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docker-compose.yml
└── package.json
```

## Testing Strategy

1. **Unit Tests**: All calc-engine modules, pure functions, golden vectors, property-based tests
2. **Contract Tests**: API endpoints, schema validation, JSON snapshots
3. **Integration Tests**: Web Worker, database operations, auth flows
4. **E2E Tests**: Full user flows (anonymous, claim, authenticated)
5. **Security Tests**: CSRF, RBAC, rate limiting

## TDD Workflow Enforcement

- All new features must start with failing tests
- CI gates block merges on red tests
- Coverage thresholds enforced at build time
- Golden test vectors locked to prevent regression

## Git Workflow

- Commit incrementally as features are built (not waiting until end of phase)
- Each logical feature or test suite should be committed separately
- Commit messages should be concise and descriptive
- Follow TDD: commit tests first (red), then implementation (green), then refactor

### To-dos

- [ ] Initialize TanStack Start project with monorepo structure and configure tooling (TypeScript, ESLint, Prettier, path aliases)
- [ ] Set up Vitest, testing libraries, coverage configuration, and GitHub Actions CI pipeline with coverage gates
- [ ] Initialize Prisma schema with User, Group, Project, Calculation, ClimateRef, MaterialConstant models and seed scripts
- [ ] Implement calculation engine modules (conduction, solar, infiltration, internal, ducts) using TDD: write tests first, then implement, then refactor
- [ ] Create golden test vectors for small/medium/large reference dwellings and property-based tests for monotonicity
- [ ] Implement Web Worker wrapper and client interface with integration tests for lifecycle and determinism
- [ ] Build location resolution API with geocoding integration, climate data caching, and contract tests
- [ ] Integrate Better Auth with email/password, OAuth (optional), anonymous sessions, and RBAC middleware
- [ ] Implement anonymous mode with IndexedDB/localStorage, claim flow, and session lifecycle tests
- [ ] Build authenticated features: groups, projects, calculations CRUD, versioning, archive/restore with RBAC tests
- [ ] Create tRPC routers for public and authenticated routes with Zod validation and contract tests
- [ ] Implement CSRF protection, rate limiting, and security tests
- [ ] Build UI components: location resolver, input wizard, results display, exports, mode banner with shadcn/ui
- [ ] Implement service worker for offline capability and E2E tests for offline mode
- [ ] Implement PDF export with snapshot tests locked to prevent regression
- [ ] Implement CSV export with snapshot tests
- [ ] Create E2E tests for anonymous flow, claim flow, and authenticated flow using Playwright
- [ ] Create Dockerfiles and docker-compose.yml for local development and production deployment