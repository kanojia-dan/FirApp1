# Spandau 80 — Berlin Apartment Listing

## Problem Statement
Create a webpage to host an apartment listing (Furnished 3.5-Room 80sqm Ground Floor apartment in Berlin Spandau) with a comprehensive tenant application form. Submissions are stored in the database. Rent: 1,600 EUR total (1,100 cold + 300 operating + 200 kitchen/furniture). English & German language toggle. Modern Scandinavian design.

## Architecture
- **Backend**: FastAPI + MongoDB (motor). `POST /api/applications`, `GET /api/applications`.
- **Frontend**: React (CRA) + Shadcn UI + Tailwind. Single-page listing with language state in App.js.
- **Storage**: MongoDB collection `applications`.

## User Personas
- **Landlord (owner)**: Reviews tenant applications via GET /api/applications (future admin view).
- **Prospective tenant**: Views the listing, reads details, submits full tenant application form.

## Core Requirements (static)
- Bilingual EN/DE content with live toggle
- Responsive listing page (hero, overview, features, gallery, location, pricing, form)
- Comprehensive tenant application form (30+ fields across Personal, Household, Income, Housing, Docs)
- GDPR consent checkbox mandatory
- All submissions stored in MongoDB (no email sending)

## Implemented (Feb 2026)
- Backend: `POST /api/applications` with consent validation (400 if consent=false), `GET /api/applications` with _id excluded and sorted by timestamp desc.
- Frontend: Full single-page listing with Modern Scandinavian design.
  - Header with language toggle (EN/DE), sticky glass style.
  - Hero section with 3 images (main + inset cards) and key stats.
  - Overview, Features (6 bento cards), Gallery (5 real apartment photos), Location (6 transit/amenity items), Pricing card (1,600 breakdown).
  - Tenant form with 5 sections, GDPR consent, sonner toasts on submit.
- All translations (EN + DE) in `/app/frontend/src/translations.js`.
- data-testid attributes across all interactive elements.

## Testing
- Backend pytest: 5/5 passing (root, create, consent validation, email validation, list).
- Frontend e2e: language toggle, pricing display, CTA scroll, consent-required error, successful submission.
- Test report: `/app/test_reports/iteration_1.json` — success_rate backend 100%, frontend 100%.

## Prioritized Backlog
- **P1**: Admin dashboard to view submitted applications (currently only GET endpoint exists).
- **P1**: Email notification to landlord on new submission (user chose DB-only for now).
- **P2**: File upload for Schufa/ID documents (user chose text-only for now).
- **P2**: Map embed for location section.
- **P2**: Photo lightbox modal for gallery.
- **P3**: Multi-step form wizard to reduce overwhelm on long form.

## Next Tasks
- Build a simple admin page at `/admin` to list/export received applications.
- Add Resend email integration for instant landlord notifications.
