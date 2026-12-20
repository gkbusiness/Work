# WorkConnect
**Connecting Workers with Opportunities.**

WorkConnect is an India-first workforce marketplace and workforce-management ecosystem connecting eligible adult workers with legitimate local employment and helping employers discover, hire and manage workers.

## Product principles
- Worker registration, basic job discovery and applications remain free.
- Transparent wages, payment frequency, work location, duration and conditions.
- Hindi and English are first-class languages.
- Mobile-first, accessible and low-bandwidth aware.
- No fabricated users, reviews, verification claims, statistics or hiring outcomes.
- Absolutely no sidebar: desktop horizontal navigation; role-aware mobile bottom navigation.
- Private data is protected by server-side authorization and database policies.
- No paid services without explicit owner approval.

## Initial build sequence
Phase 0 foundation → Phase 1 design prototype → Phase 2 core web MVP → Phase 3 backend/security → Phase 4 admin/trust → Phase 5 Android → Phase 6 advanced modules → pilot → scale.

## Current status
The repository contains the Phase 0 product foundation documents. It is not yet a functional marketplace. No feature should be described as functional or tested until implemented and evidenced.

## Documentation
- [Product overview](PRODUCT_OVERVIEW.md)
- [Requirements Vault — 60 features](REQUIREMENTS_VAULT.md)
- [Product architecture](PRODUCT_ARCHITECTURE.md)
- [Database blueprint](DATABASE_BLUEPRINT.md)
- [Permission matrix](PERMISSION_MATRIX.md)
- [Security plan](SECURITY_PLAN.md)
- [Design system](DESIGN_SYSTEM.md)
- [Motion system](MOTION_SYSTEM.md)
- [Implementation roadmap](IMPLEMENTATION_ROADMAP.md)
- [Test strategy](TEST_STRATEGY.md)


## Frontend prototype
The first responsive frontend prototype is in `src/` and uses React, TypeScript and Vite.

### Run locally
```bash
npm install
npm run dev
```

### Production build
```bash
npm run build
```

### GitHub Pages
A GitHub Actions workflow is included at `.github/workflows/deploy.yml`. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source. Then check the Actions tab for the build result.

The current UI is a design prototype. Sample opportunity cards are illustrative, the sign-in and contact links are placeholders, and no real accounts, job applications, messaging, verification or backend data are connected yet.
