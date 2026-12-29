# Q1 Traceability

This document maps the 56 Q1 IDs to implementation modules and verification tests.

| Step | IDs | Implementation | Tests |
|---|---|---|---|
| P0 | Architecture, DevContainer, CI | `.devcontainer`, `docker-compose.yml`, `prisma`, `.github/workflows/ci.yml` | `tests/format.test.ts` |
| P1 | W4.2, W5.1 | `src/lib/sms.ts`, `src/app/api/admin/work-list/route.ts` | `tests/domain.test.ts`, API tests |
| P2 | A1.1, A1.3, A2.1-A2.3, A2.5-A2.7, A2.9 | OTP, NID and admin routes under `src/app/api` | OTP, privacy and age tests |
| P3 | B1.1, B1.3, B1.5, F2.1, F2.3, E1.1, B5.2, C1.1 | `src/app/api/listings`, Prisma models, `src/app/items` | listing and privacy tests |
| P4 | B2.6, A5.1, C2.1, C2.4, F1.1, C3.1, C3.4 | item and pricing utilities | cost, privacy and rules tests |
| P5 | C4.1, C4.9, C2.8, C1.4, C4.3-C4.4, C5.1-C5.4 | `src/app/api/bookings`, agreements, payment | concurrency and signature tests |
| P6 | D1.3-D1.4, D2.1-D2.3, D3.1, C4.8 | `src/app/api/payments` | webhook and idempotency tests |
| P7 | A3.1-A3.2, E3.3, E2.1, E3.4-E3.6, E2.3-E2.5, E5.3-E5.6 | handover route and immutable DB trigger | handover and SQL trigger tests |
| P8 | E4.1-E4.2, E4.4 | return route | return and late-charge tests |
| P9 | Full Q1 + security | golden-path Playwright, CI, security middleware | `e2e/q1.spec.ts`, CI |
