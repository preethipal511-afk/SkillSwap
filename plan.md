# SkillSwap — Week 2 Project Plan (`plan.md`)

**Project:** SkillSwap — Peer-to-Peer Skill Exchange Platform  
**Stack:** React (Vite) + Express (Node.js) + Prisma (SQLite; optional PostgreSQL deployment in Week 14)  
**Timeline:** 15 weeks (3 hours/week)  
**Status:** Week 2 planning complete (ready for Week 3 implementation; no Week 1 files modified)

> **Week 2 Goal (Student Guidance Document):** Know every screen, table, and endpoint before coding, and decide what is MVP vs Stretch.

---

## 1. Page List & UI Types

### UI Types Reference
| UI Type | Purpose | SkillSwap Example |
| --- | --- | --- |
| **Landing Page** | Introduces the app and guides users to a primary action. | Home (`/`) |
| **Listing Page** | Displays many items as cards with search, filters, and pagination. | Browse Skills (`/skills`) |
| **Detail Page** | Shows full info for one item plus its primary action panel. | Skill Detail (`/skills/:id`) |
| **Form Page** | Collects user input with validation errors under each field. | Login / Register, Create / Edit Skill |
| **Dashboard / Workspace** | Tracks statuses and lets users manage their own records. | My Swaps (`/swaps`), My Profile (`/profile`) |

### Navbar Visibility Rule
- **Logged out:** `SkillSwap Logo` | `Home` | `Browse` | `Login / Register` | `[API status badge]`
- **Logged in:** `SkillSwap Logo` | `Home` | `Browse` | `My Swaps` | `Profile` | `+ Post Skill` | `Logout` | `[API status badge]`

### MVP Pages (7 Pages + 404 Fallback)
| # | Page Name | Planned Route | UI Type | Access | Purpose |
| --- | --- | --- | --- | --- | --- |
| 1 | **Home** | `/` | Landing Page | Public | Introduces SkillSwap, explains how it works, previews featured skills, and links to Browse / Sign Up. |
| 2 | **Browse Skills** | `/skills` | Listing Page | Public | Card grid with search, 7-category filter, `OFFER`/`WANT` filter, level filter, sort, and pagination. |
| 3 | **Skill Detail** | `/skills/:id` | Detail Page | Public *(actions depend on login/ownership)* | Full description, `lookingFor`, owner name & bio, dynamic swap request form (`Request to Learn` / `Offer to Teach`), or owner `Edit` / `Delete` actions. |
| 4 | **Create / Edit Skill** | `/skills/new` & `/skills/:id/edit` | Form Page | Logged-in only | **One reusable form component** for creating a new listing or editing your own existing listing. |
| 5 | **My Swaps** | `/swaps` | Dashboard | Logged-in only | `Incoming` & `Outgoing` tabs, status filter, `incomingPending` count badge, status transitions, and scheduling dialog (`proposedTime`, `format`, `meetingNote`). |
| 6 | **My Profile** | `/profile` | Dashboard + Form | Logged-in only | Edit own `name` / `bio` and view/manage own posted listings (reuses `GET /api/auth/me` and `GET /api/skills/mine`). |
| 7 | **Login / Register** | `/login` | Form Page | Public | Switch between Sign In and Create Account with controlled inputs and inline red validation errors. |
| — | **Not Found (404)** | `*` | Fallback | Public | Friendly 404 page added in Week 5 with React Router. |

*(FE-Lite Freeze reminder from Week 5: after Week 5, no new pages are added — existing pages are connected to the database.)*

### Stretch Pages (Out of MVP)
- **Public User Profile** (`/users/:id`) — viewing another user's full profile and ratings/reviews.
- **Reviews / Feedback Page** — leaving ratings after a completed session.
- **Messages / Chat Page** — real-time messaging between matched users.

### Shared Fixed Category List (All 7 Categories)
Used identically in the **Create / Edit Skill** form, **Browse Skills** filter dropdown, and **server-side Zod validation**:
1. `Coding`
2. `Design`
3. `Languages`
4. `Music`
5. `Writing`
6. `Academics`
7. `Other`

---

## 2. Core-Screen Wireframes (3 Approved Screens)

*(Keep quick paper or free Figma copies of these 3 wireframes for mentor check-offs if requested.)*

### Wireframe 1 of 3: Browse Skills (`/skills`)
- **UI Type:** Listing Page | **Access:** Public
- **Responsive Grid:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`

```text
+-------------------------------------------------------------------+
| [SkillSwap Logo]   Home  Browse  My Swaps  Profile   [+ Post] [API]|
|  (Logged out:      Home  Browse  Login / Register             [API]|
+-------------------------------------------------------------------+
|  Browse Skills                                                    |
|  Find skills people offer to teach or want to learn.              |
+-------------------------------------------------------------------+
|  [ Search skills (e.g. Python, Guitar)... ]                       |
|  Type: [ All | Offer | Want ]  Category: [ All v ]  Level: [All v]|
|                                                Sort: [ Newest v ] |
+-------------------------------------------------------------------+
|  +--------------------+  +--------------------+  +---------------+ |
|  | [OFFER]   [Coding] |  | [WANT]    [Design] |  | [OFFER][Music]| |
|  | React Basics       |  | Figma UI Feedback  |  | Acoustic Guita| |
|  | Level: Beginner    |  | Level: Intermediate|  | Level: Beg.   | |
|  | by Aarav           |  | by Maya            |  | by Kabir      | |
|  | [  View Details  ] |  | [  View Details  ] |  | [ View Details| |
|  +--------------------+  +--------------------+  +---------------+ |
|                                                                   |
|  +--------------------+  +--------------------+  +---------------+ |
|  | ...                |  | ...                |  | ...           | |
|  +--------------------+  +--------------------+  +---------------+ |
+-------------------------------------------------------------------+
|              [ < Previous ]   Page 1 of 3   [ Next > ]            |
+-------------------------------------------------------------------+
|  Footer: SkillSwap  •  Built with React, Express & Prisma         |
+-------------------------------------------------------------------+
```

- **Mobile:** Search bar full width; filter controls stack/wrap cleanly; cards become single-column.
- **Card contents:** Type badge (`OFFER`/`WANT`), Category badge, Title, Level, Owner `name` only (never `email`), `View Details` button.
- **States:** Loading (`Loading skills...` / Skeleton in Week 13), Empty (`No skills match your search.` + Clear Filters), Error banner.

---

### Wireframe 2 of 3: Skill Detail (`/skills/:id`)
- **UI Type:** Detail Page (with embedded conditional action panel) | **Access:** Public view; actions depend on user state.

```text
+-------------------------------------------------------------------+
| [SkillSwap Logo]   Home  Browse  My Swaps  Profile  [+ Post] [API]|
+-------------------------------------------------------------------+
|  < Back to Browse Skills                                          |
+-------------------------------------------------------------------+
|  LEFT COLUMN (Main Info ~65%)       | RIGHT COLUMN (Sidebar ~35%) |
|                                     |                             |
|  [OFFER]  [Coding]  [Beginner]      | +-------------------------+ |
|  React Basics                       | | Posted by               | |
|  Posted 2 days ago                  | | Aarav Sharma            | |
|                                     | | "CS student who loves   | |
|  Description                        | | teaching web dev."      | |
|  ---------------------------------  | +-------------------------+ |
|  Learn components, props, state,    |                             |
|  and hooks by building a small      | +-------------------------+ |
|  project together in 1 hour.        | | Request to Learn        | |
|                                     | | (WANT: "Offer to Teach")| |
|  What I'm Looking For in Return     | |                         | |
|  ---------------------------------  | | Skill you can offer     | |
|  Happy to swap for UI/UX feedback   | | in return (optional):   | |
|  or spoken Spanish practice.        | | [e.g. Figma UI feedback]| |
|                                     | |                         | |
|  (Owner sees [Edit] [Delete] with   | | Message to Aarav:       | |
|   AlertDialog confirmation!)        | | [Share why you want to  | |
|                                     | |  swap and what you can  | |
|                                     | |  offer in return...]    | |
|                                     | |                         | |
|                                     | | Proposed Date & Time    | |
|                                     | | (optional):             | |
|                                     | | [2027-01-05  18:00    ] | |
|                                     | |                         | |
|                                     | | Format:                 | |
|                                     | | (•) Online ( ) In-Person| |
|                                     | |                         | |
|                                     | | [   Request to Learn  ] | |
|                                     | | (WANT: "Offer to Teach")| |
|                                     | +-------------------------+ |
+-------------------------------------------------------------------+
|  Footer: SkillSwap  •  Built with React, Express & Prisma         |
+-------------------------------------------------------------------+
```

#### Four Approved User-State Rules for the Action Box
| Who Is Viewing `/skills/:id`? | What the Action Box Shows |
| --- | --- |
| **1. Logged-out visitor** | Prompt card with **`Log in to request a swap`** button → `/login`. |
| **2. Logged-in non-owner (no active request)** | Request form with dynamic label (`"Request to Learn"` for `OFFER`, `"Offer to Teach"` for `WANT`), optional `inReturnSkill` (max 200 chars), required `message` (placeholder explains both message & skill offered in return), **optional** `proposedTime`, and `format`. |
| **3. Logged-in non-owner (active request exists)** | Shows **`Swap request pending/accepted`** + link to **`View in My Swaps`** (driven by `myActiveRequest` for `requesterId` + `listingId` with status `PENDING` or `ACCEPTED`). |
| **4. Logged-in owner of this listing** | Hides request form and shows **`Edit Skill`** (→ `/skills/:id/edit`) and **`Delete Skill`** (shows `AlertDialog` confirmation before calling `DELETE /api/skills/:id`, which enforces Option A safe deletion). |

- **States:** Loading, **404 Not Found** (`Skill not found — it may have been deleted.` + link to `/skills`), validation errors under fields, toast on success, `409` friendly error if deletion is blocked by active swaps.

---

### Wireframe 3 of 3: My Swaps (`/swaps`)
- **UI Type:** Dashboard / Workspace | **Access:** Logged-in only (redirects to `/login` when logged out)

```text
+-------------------------------------------------------------------+
| [SkillSwap Logo]   Home  Browse  My Swaps  Profile  [+ Post] [API]|
+-------------------------------------------------------------------+
|  My Swaps                                                         |
|  Manage incoming requests, outgoing requests, and session times.  |
+-------------------------------------------------------------------+
|  [ Incoming (2) ]   [ Outgoing (1) ]                              |
|  Status: [ All | Pending | Accepted | Declined | Cancelled ]      |
+-------------------------------------------------------------------+
|  +-------------------------------------------------------------+  |
|  | [PENDING]                        React Basics [OFFER]       |  |
|  | From: Maya Patel                 Received 3 hours ago       |  |
|  | In return: Figma UI feedback                                |  |
|  |                                                             |  |
|  | Message: "Hi! I'd love to learn React hooks and can offer   |  |
|  | Figma UI feedback in return."                               |  |
|  |                                                             |  |
|  | Session: Time not scheduled yet  •  Format: Online          |  |
|  | Note: (optional meeting note shown when provided)           |  |
|  |                                                             |  |
|  |                [ Decline ]  [ Set Time ]  [ Accept ]        |  |
|  +-------------------------------------------------------------+  |
|                                                                   |
|  +-------------------------------------------------------------+  |
|  | [ACCEPTED]                       Python Study Help [OFFER]  |  |
|  | From: Kabir Verma                Accepted 1 day ago         |  |
|  |                                                             |  |
|  | Message: "Happy to walk through loops and lists!"           |  |
|  |                                                             |  |
|  | Session: 2027-01-05, 18:00  •  Format: In-Person            |  |
|  | Note: Library 2nd floor, table near window                  |  |
|  |                                                             |  |
|  |                        [ Cancel ]  [ Update Time ]          |  |
|  +-------------------------------------------------------------+  |
+-------------------------------------------------------------------+
|  Footer: SkillSwap  •  Built with React, Express & Prisma         |
+-------------------------------------------------------------------+
```

#### Set / Update Time Dialog
- **Date & Time** (`proposedTime`, optional; converted from/to local time in React, transmitted as UTC ISO 8601; `null` clears it)
- **Format** (`ONLINE` / `IN_PERSON`)
- **Meeting Note** (`meetingNote`, optional, max 250 chars — e.g., Zoom/Meet note or campus spot)
- **`Save Schedule`** / **`Cancel`**

#### Role & Status Action Matrix (Approved Authorization Rules)
| Tab (Your Role) | Current Status | Allowed Actions |
| --- | --- | --- |
| **Incoming** (`receiver`) | `PENDING` | **Accept**, **Decline**, **Set/Update Time** |
| **Incoming** (`receiver`) | `ACCEPTED` | **Update Time**, **Cancel** *(with confirmation)* |
| **Incoming** (`receiver`) | `DECLINED` / `CANCELLED` | None (read-only history) |
| **Outgoing** (`requester`) | `PENDING` | **Cancel Request** *(with confirmation)* |
| **Outgoing** (`requester`) | `ACCEPTED` | **Update Time**, **Cancel** *(with confirmation)* |
| **Outgoing** (`requester`) | `DECLINED` / `CANCELLED` | None (read-only history) |

- **States:** Loading, Empty (`Incoming`: prompt to `Post a Skill`; `Outgoing`: prompt to `Browse Skills`), `401` redirect to `/login`, `403` forbidden notice, `409` stale-update conflict notice (*refresh to see latest status*).

---

## 3. Mermaid ERD-Lite (3 Core MVP Tables)

- Session scheduling and `meetingNote` live inside `SwapRequest` (no separate `Session` table).
- No `role` / admin column on `User` for MVP.
- Feedback & Ratings (`Review`), `Message` (chat), and `Notification` are kept **out** (Stretch).
- Enum-like fields are stored as `String` in SQLite and validated with **Zod**.

```mermaid
erDiagram
    User ||--o{ SkillListing : "posts"
    User ||--o{ SwapRequest : "sends as requester"
    User ||--o{ SwapRequest : "receives as receiver"
    SkillListing |o--o{ SwapRequest : "referenced by"

    User {
        Int id PK "auto-increment"
        String name "required"
        String email UK "unique, private"
        String passwordHash "bcrypt hash, never returned"
        String bio "optional"
        DateTime createdAt "default now"
        DateTime updatedAt "auto-updated"
    }

    SkillListing {
        Int id PK "auto-increment"
        Int userId FK "references User.id"
        String title "required"
        String description "required"
        String lookingFor "optional"
        String category "one of 7 fixed categories"
        String type "OFFER or WANT"
        String level "BEGINNER, INTERMEDIATE, or ADVANCED"
        DateTime createdAt "default now"
        DateTime updatedAt "auto-updated"
    }

    SwapRequest {
        Int id PK "auto-increment"
        Int listingId FK "nullable, references SkillListing.id, onDelete SetNull"
        String listingTitle "snapshot preserved if listing deleted"
        Int requesterId FK "references User.id"
        Int receiverId FK "references User.id, set by server"
        String message "required"
        String inReturnSkill "optional, max 200 chars"
        String status "PENDING, ACCEPTED, DECLINED, or CANCELLED"
        DateTime proposedTime "optional, stored in UTC ISO 8601"
        String format "ONLINE or IN_PERSON"
        String meetingNote "optional, max 250 chars"
        DateTime createdAt "default now"
        DateTime updatedAt "auto-updated"
    }
```

### Relationship Summary
1. **`User` (1) → `SkillListing` (many)** (`SkillListing.userId → User.id`): One user posts zero or more listings; each listing has one owner.
2. **`User` (1) → `SwapRequest` (many)** (`SwapRequest.requesterId → User.id`): One user sends zero or more swap requests *(Prisma relation name: `"SentSwaps"`)*.
3. **`User` (1) → `SwapRequest` (many)** (`SwapRequest.receiverId → User.id`): One user receives zero or more swap requests *(Prisma relation name: `"ReceivedSwaps"`)*. `receiverId` is always assigned by the server from `listing.userId`.
4. **`SkillListing` (0 or 1) → `SwapRequest` (many)** (`SwapRequest.listingId → SkillListing.id`, `onDelete: SetNull`): Normally links to one listing; becomes `null` if a listing with only `DECLINED` / `CANCELLED` requests is deleted under Option A, while `listingTitle` preserves the historical name.

---

## 4. Complete 15-Endpoint MVP API Table

All write endpoints validate request bodies with **Zod** and return `400` with field errors when invalid. Status code guide: `200` OK, `201` Created, `204` No Content, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `409` Conflict, `503` Service Unavailable.

### Section A: Authentication (`/api/auth` — 4 endpoints)
Uses `bcrypt` password hashing and an `httpOnly` JWT cookie (`credentials: 'include'` on client fetches; `credentials: true` in CORS from Week 9).

| Method | Path | Login Required? | Request Body | Expected Response | Validation & Auth Rules |
| --- | --- | --- | --- | --- | --- |
| `POST` | `/api/auth/register` | No | `{ name, email, password, bio? }` | **`201`**: `{ user: { id, name, email, bio, createdAt } }` *(**auto-login**: sets `httpOnly` JWT cookie immediately)* | Zod: `name` (min 2 chars), valid `email`, `password` (min 6 chars), `bio` optional (max 300). Hash password with `bcrypt`. Duplicate email → `409`. Never return `passwordHash`. |
| `POST` | `/api/auth/login` | No | `{ email, password }` | **`200`**: `{ user: { id, name, email, bio, createdAt } }` *(sets `httpOnly` JWT cookie)* | Zod: valid `email`, non-empty `password`. `bcrypt.compare`. Wrong email or password → `401` with generic `"Invalid email or password"`. |
| `POST` | `/api/auth/logout` | No | None | **`200`**: `{ ok: true }` *(clears JWT cookie)* | Clears cookie using matching attributes (`httpOnly`, `sameSite`, `path`). |
| `GET` | `/api/auth/me` | **Yes** (`requireAuth`) | None | **`200`**: `{ user: { id, name, email, bio, createdAt } }` | Verifies JWT cookie; missing/invalid/expired → **`401`**. Never returns `passwordHash`. Restores session in `AuthContext` on refresh. |

### Section B: Skills (`/api/skills` — 6 endpoints)
Public skill responses never expose owner `email` or `passwordHash`.

| Method | Path | Login Required? | Request Body / Query | Expected Response | Validation & Auth Rules |
| --- | --- | --- | --- | --- | --- |
| `GET` | `/api/skills` | No | `?q=&category=&type=&level=&sort=&page=&limit=` | **`200`**: `{ items, total, page, pages }` *(each item includes owner `{ id, name }`)* | Validate positive int `page` / `limit` (safe defaults e.g. `page=1`, `limit=9`, max `50`), `category` (7 fixed values), `type` (`OFFER`/`WANT`), `level` (`BEGINNER`/`INTERMEDIATE`/`ADVANCED`), `sort` (`newest`/`title_asc`). |
| `GET` | `/api/skills/mine` | **Yes** (`requireAuth`) | None | **`200`**: `{ items }` *(listings owned by `req.user.id`)* | **Define before `/:id` in Express** so `"mine"` is not parsed as an ID. Strict `401` if unauthenticated. Used by My Profile. |
| `GET` | `/api/skills/:id` | No *(optional auth)* | None | **`200`**: `{ skill: { ..., user: { id, name, bio } }, myActiveRequest: { id, status } \| null }` | Invalid `:id` → `400`; missing → `404`. **Optional auth rule (Q7):** missing/invalid/expired JWT cookie returns **`200`** with `myActiveRequest: null` (never `401`). `myActiveRequest` returns only the logged-in user's own active request (`requesterId = user.id`, `listingId = skill.id`, `status IN ('PENDING', 'ACCEPTED')`). Set **`Cache-Control: no-store`**. |
| `POST` | `/api/skills` | **Yes** (`requireAuth`) | `{ title, description, lookingFor?, category, type, level }` | **`201`**: `{ skill }` | Zod: `title` (3–80), `description` (10–1000), `lookingFor` optional (max 300), `category` (7 fixed values), `type` (`OFFER`/`WANT`), `level` (`BEGINNER`/`INTERMEDIATE`/`ADVANCED`). Server sets `userId = req.user.id`. |
| `PATCH` | `/api/skills/:id` | **Yes** (`requireAuth`) | `{ title?, description?, lookingFor?, category?, type?, level? }` | **`200`**: `{ skill }` | `:id` check (`400`), existence (`404`), owner check `skill.userId === req.user.id` (**`403`**), Zod validation (`400`). Cannot modify `id` or `userId`. Existing `SwapRequest.listingTitle` snapshots remain unchanged. |
| `DELETE` | `/api/skills/:id` | **Yes** (`requireAuth`) | None | **`204`** *(empty body)* | **Option A safe deletion + Q3 concurrency guard:** coordinated SQLite write-locked transaction verifying existence (`404`), ownership (`403`), and `NOT EXISTS` active (`PENDING`/`ACCEPTED`) swap (`409`). If only `DECLINED`/`CANCELLED` (or no) swaps exist, deletes listing and `onDelete: SetNull` sets `listingId = null` while preserving `listingTitle`. |

### Section C: Swap Requests (`/api/swaps` — 3 endpoints)
**No `DELETE /api/swaps/:id` endpoint in MVP** — cancelling sets `status = 'CANCELLED'` to preserve history for both users. Never expose `email` or `passwordHash`.

| Method | Path | Login Required? | Request Body / Query | Expected Response | Validation & Auth Rules |
| --- | --- | --- | --- | --- | --- |
| `GET` | `/api/swaps` | **Yes** (`requireAuth`) | `?direction=incoming\|outgoing&status=PENDING\|ACCEPTED\|DECLINED\|CANCELLED` | **`200`**: `{ items, counts: { incomingPending } }` *(items include `listingId`, `listingTitle`, `requester: { id, name }`, `receiver: { id, name }`, `inReturnSkill`, schedule fields)* | Strict `401`. Scoped to `req.user.id` (`incoming` → `receiverId`, `outgoing` → `requesterId`, omitted → `OR`). Validate query params (`400` on invalid enum). **`counts.incomingPending` always counts all incoming `PENDING` requests for `req.user.id`, regardless of the active filter.** |
| `POST` | `/api/swaps` | **Yes** (`requireAuth`) | `{ listingId, message, inReturnSkill?, proposedTime?, format, meetingNote? }` | **`201`**: `{ swap }` | Strict `401`. Zod: `listingId` positive int; `message` (5–500); `inReturnSkill` optional (max 200); `proposedTime` optional UTC ISO 8601 with explicit timezone (reject invalid/timezone-less strings; must be in the future if non-null); `format` (`ONLINE`/`IN_PERSON`); `meetingNote` optional (max 250). **Server sets** `requesterId = req.user.id`, `receiverId = listing.userId`, `listingTitle = listing.title`, `status = 'PENDING'`. Blocks self-swap (`400`). Coordinated SQLite write-locked transaction + partial unique index guard (`P2002` → `409`). |
| `PATCH` | `/api/swaps/:id` | **Yes** (`requireAuth`) | `{ status?, proposedTime?, format?, meetingNote? }` *(at least one field; `null` clears optional `proposedTime` or `meetingNote`)* | **`200`**: `{ swap }` | Strict `401`. `:id` check (`400`), existence (`404`), participant check (`requesterId` or `receiverId`, else **`403`**), closed-swap lock (`DECLINED`/`CANCELLED` → **`409`**). **Future-date check (Q6)** runs **only** when `proposedTime` is explicitly present, non-null, and newly set/changed (updating `status`/`meetingNote` alone never fails for a past time). Reject invalid/timezone-less datetimes. **Atomic conditional `updateMany` (Q4)** checks `id`, expected current `status`, and participant; `count === 0` → **`409 Conflict`**. |

#### `PATCH /api/swaps/:id` Allowed Transitions
| Current Status | Change | Allowed Role | If Violated |
| --- | --- | --- | --- |
| `PENDING` | `status → ACCEPTED` | **`receiver` only** | `403` |
| `PENDING` | `status → DECLINED` | **`receiver` only** | `403` |
| `PENDING` | `status → CANCELLED` | **`requester` only** | `403` |
| `PENDING` | Update `proposedTime` / `format` / `meetingNote` | **`receiver` only** | `403` |
| `ACCEPTED` | `status → CANCELLED` | **`requester` OR `receiver`** | `403` |
| `ACCEPTED` | Update `proposedTime` / `format` / `meetingNote` | **`requester` OR `receiver`** | `403` |
| `DECLINED` / `CANCELLED` | Any update | **Nobody** | `409` |
| Any | Invalid jump (e.g., `ACCEPTED → PENDING` / `DECLINED`) | **Nobody** | `400` / `409` |

### Section D: User Profiles (`/api/users` — 1 MVP endpoint)
My Profile reuses **`GET /api/auth/me`** for account details and **`GET /api/skills/mine`** for the user's listings.

| Method | Path | Login Required? | Request Body | Expected Response | Validation & Auth Rules |
| --- | --- | --- | --- | --- | --- |
| `PATCH` | `/api/users/me` | **Yes** (`requireAuth`) | `{ name?, bio? }` *(at least one field; `null` or `""` clears optional `bio`)* | **`200`**: `{ user: { id, name, email, bio, createdAt } }` | Strict `401`. Zod: `name` trimmed (2–60), `bio` optional trimmed (max 300). **Mass-assignment protection:** explicitly pick only `{ name, bio }` — never allow updating `id`, `email`, `passwordHash`, or `createdAt`. Never return `passwordHash`. |

*(**Stretch — Out of MVP:** `GET /api/users/:id` for public profile page, returning `{ id, name, bio, createdAt, skills }` with no `email` or `passwordHash`.)*

### Section E: Health Check (`/api/health` — 1 endpoint)
| Method | Path | Login Required? | Request Body | Expected Response | Validation & Auth Rules |
| --- | --- | --- | --- | --- | --- |
| `GET` | `/api/health` | No | None | **Weeks 1–5 (`200`, unchanged):** `{ status: "ok", message: "SkillSwap API is running", timestamp }`<br>**Week 6+ (`200`):** preserves `status`, `message`, `timestamp` and adds `ok: true, db: "connected"`<br>**DB failure (`503`):** `{ ok: false, status: "error", db: "disconnected" }` | Public read-only check. From Week 6, executes `prisma.$queryRaw\`SELECT 1\``. **Never expose database stack traces or connection strings** on failure. |

**Total MVP Endpoints:** `4 + 6 + 3 + 1 + 1 = 15`.

---

## 5. Summary of All 8 `/grill-me` Decisions & Clarifications

| Q# | Topic | Approved Decision |
| --- | --- | --- |
| **Q1** | Duplicate active swap requests | Raw SQL **partial unique index** in a Prisma SQLite migration (`WHERE status IN ('PENDING', 'ACCEPTED')`). Catch Prisma **`P2002`** → **`409 Conflict`**. Preserve/recreate after DB resets; document in `plan.md` & `README.md`. Provide an equivalent **PostgreSQL-specific migration** for optional Week 14 deployment. |
| **Q2** | `OFFER` vs `WANT` swap semantics | Add optional plain-text **`inReturnSkill String?`** (max 200 chars; no extra FK). Dynamic labels: `OFFER` → **`"Request to Learn"`**, `WANT` → **`"Offer to Teach"`**. Request form placeholder explains what to write in `message` and `inReturnSkill`. |
| **Q3** | Race: `DELETE /api/skills/:id` vs `POST /api/swaps` | Coordinated SQLite write-locking/serialized transaction + atomic SQL deletion guard verifying ownership & no `PENDING`/`ACCEPTED` swap at delete time (`404`/`403`/`409`). Only closed swaps (`DECLINED`/`CANCELLED`) allow deletion with `SetNull` + preserved `listingTitle`. |
| **Q4** | Race: simultaneous `PATCH /api/swaps/:id` | Atomic conditional **`prisma.swapRequest.updateMany()`** verifying `id`, expected current `status`, and participant authorization. `count === 0` → **`409 Conflict`** (*"already updated — please refresh"*). Closed swaps can never reopen. |
| **Q5** | Skill categories | Fixed shared list of 7 categories (`Coding`, `Design`, `Languages`, `Music`, `Writing`, `Academics`, `Other`) shared across Browse filter and Create/Edit form, enforced by Zod on the server. |
| **Q6** | `proposedTime` validation & timezones | Future-date check runs **only** when `proposedTime` is explicitly present, non-null, and newly set/changed (status/note-only updates never fail on past times). Store & transmit in **UTC ISO 8601**; reject invalid datetimes or strings **without an explicit timezone**; convert in React only. |
| **Q7** | Optional auth on `GET /api/skills/:id` | Missing, invalid, or expired JWT cookies return **`200 OK`** with `myActiveRequest: null` (never `401`). Set **`Cache-Control: no-store`** on responses. Keep strict `401` on `/api/auth/me`, `/api/swaps`, `/api/skills/mine`, etc. |
| **Q8** | 15-week scope & fallback cuts | Keep full approved MVP scope. If behind in Weeks 11–12, follow the fallback cut order in Section 7 without weakening core features, security, concurrency guards, or tests. |

---

## 6. Final MVP vs Stretch Classification

### MVP Scope (Required for Full Marks)
- **Pages:** Home, Browse Skills, Skill Detail, reusable Create / Edit Skill, My Swaps, My Profile, Login / Register, 404 fallback.
- **Database:** `User`, `SkillListing`, `SwapRequest` + raw SQL partial unique index + `onDelete: SetNull` with `listingTitle` snapshot.
- **Backend:** 15 REST endpoints, Zod validation on all inputs, `bcrypt` + `httpOnly` JWT cookies, auto-login on register, ownership/participant authorization, Option A atomic delete guard, coordinated SQLite write strategies, atomic `updateMany` status transitions, UTC ISO 8601 strict datetime validation, optional-auth `GET /api/skills/:id` with `Cache-Control: no-store`.
- **Frontend:** Responsive Tailwind CSS layout, shadcn/ui components + MCP, React Router, `AuthContext` + `ProtectedRoute`, debounced server-side search/filter/sort/pagination, inline field validation errors, `AlertDialog` confirmations, `sonner` toasts, loading/empty/error states.
- **Weeks 13–14:** `helmet`, `express-rate-limit` on `/api/auth/*`, global error handler (no stack traces), `ErrorBoundary`, `Skeleton` loaders, dark/light mode, accessibility + Lighthouse score, **8+ Vitest/Supertest integration tests** using `.env.test` separate DB, code audit, `checklist.md`, complete `README.md`.
- **Week 15:** Fresh-clone verification, 3-min demo video, 5 slides, live demo, viva.

### Stretch Scope (Optional — Only After Weeks 1–12 Are Completed)
- Feedback & Ratings (`Review` table and UI)
- Public User Profile page (`/users/:id`) and `GET /api/users/:id`
- Real-time Chat / Messaging (`Message` table / Socket.IO)
- Notifications / Email reminders
- Avatar / Image uploads (Multer)
- Calendar sync / Video-call integration
- Admin panel / user roles
- Password reset / email change flows
- Optional free cloud deployment (Vercel + Render + Neon/Supabase Postgres with equivalent PostgreSQL partial unique index migration)

### High-Level 15-Week Build Roadmap
- **Week 1 (Done):** Monorepo (`client/` + `server/`), `GET /api/health`, API badge, `project-brief.md`, `README.md`.
- **Week 2 (Current):** Complete `plan.md` (pages, wireframes, ERD, API table, `/grill-me`, MVP vs Stretch).
- **Week 3:** Tailwind setup, shared `Layout` / `Navbar` / `Footer`, reusable `SkillCard`, temporary `GET /api/skills` route.
- **Week 4:** `shadcn/ui` + MCP, fetch `/api/skills` with loading/error states, client search/category filter, Quick View dialog.
- **Week 5:** React Router (all 7 pages + 404), `GET /api/skills/:id`, validated Login/Register & Skill forms, **Gate 1: FE-Lite Freeze** (`git tag v1-frontend`).
- **Week 6:** Prisma + SQLite setup, `SkillListing` model + seed (12+ listings), live DB reads, upgrade `GET /api/health` (keeping Week 1 fields + `ok` & `db`).
- **Week 7:** Server-side search/filter/sort/pagination (`{ items, total, page, pages }`) with debounced client queries.
- **Week 8:** Zod validators, `POST`/`PATCH`/`DELETE /api/skills` (Create/Edit form + `AlertDialog`), **Gate 2: Mid-Term** (`feedback.md`).
- **Week 9:** `User` model, `bcrypt`, `httpOnly` JWT cookies, auto-login register, `AuthContext`, `ProtectedRoute`, `cors({ credentials: true })`, `credentials: 'include'`.
- **Week 10:** `requireAuth`, `SkillListing` ↔ `User` ownership (`403`), `GET /api/skills/mine`, `PATCH /api/users/me`, `SwapRequest` model + custom SQLite partial unique index migration, security review.
- **Week 11:** Vertical slice for `POST /api/swaps`, `GET /api/swaps` (`counts.incomingPending`), optional-auth `GET /api/skills/:id` (`Cache-Control: no-store`), Skill Detail request form (`Request to Learn` / `Offer to Teach`, `inReturnSkill`).
- **Week 12:** `PATCH /api/swaps/:id` (atomic `updateMany`, UTC future validation, transitions), My Swaps dashboard & schedule dialog, atomic Option A `DELETE /api/skills/:id` + concurrency verification, **Gate 3: MVP Feature Freeze** (`git tag v2-mvp`).
- **Week 13:** Hardening (`helmet`, rate-limit, global error handler, JSON 404), `ErrorBoundary`, `Skeleton`, `sonner`, dark/light mode, accessibility & Lighthouse.
- **Week 14:** Separate `.env.test` DB, 8+ Vitest/Supertest tests (auth, 400/401/403, CRUD, Option A delete 409, duplicate active swap `P2002` → 409, concurrent `PATCH` 409, optional auth `200`/`no-store`), final audit, `checklist.md`, `README.md`, **Gate 4: Release Candidate**. *(Optional Postgres deployment w/ Postgres partial unique index migration.)*
- **Week 15:** Fresh-clone test, 3-min demo video, 5 slides, live demo & viva.

---

## 7. Fallback Cut Order (If Behind in Weeks 11–12)

Cut **only** in this strict order:
1. **`meetingNote`** (optional scheduling note field)
2. **`inReturnSkill`** (optional plain-text field on `SwapRequest`)
3. **Sorting (`sort`)** on Browse Skills
4. **Optional cloud deployment** (fresh-clone localhost run is sufficient for full marks)

**Never remove or weaken:**
- Authentication (`bcrypt` + `httpOnly` JWT cookies)
- Core Skill CRUD
- Core Swap Request functionality
- Database relationships & Option A safe deletion
- Concurrency protections (partial unique index, atomic delete guard, coordinated write locking, atomic `updateMany`)
- Automated integration tests

---

## 8. Security, Validation, Concurrency & Database Decisions

### Security Rules
- Passwords hashed with `bcrypt`; `passwordHash` **never** returned in any response.
- Private `email` returned **only** to the authenticated owner (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`, `PATCH /api/users/me`) — never on public skill listings, skill details, or swap responses.
- JWT stored in an `httpOnly` cookie (`sameSite: 'lax'`, `secure: true` in production); no JWT in `localStorage`.
- `cors({ origin: process.env.CLIENT_URL, credentials: true })` (Week 9+) and `credentials: 'include'` on frontend `fetch()` calls.
- Explicit field picking (mass-assignment protection) on all Prisma `create` / `update` calls — never pass raw `req.body` into Prisma.
- Server always assigns `userId = req.user.id`, `requesterId = req.user.id`, `receiverId = listing.userId`, `listingTitle = listing.title`, and initial `status = 'PENDING'`.
- Generic error responses on login (`401`), DB health failure (`503`), and global error middleware (Week 13) — never leak stack traces, SQL errors, or connection strings.
- `GET /api/skills/:id` sets **`Cache-Control: no-store`** and returns `200` with `myActiveRequest: null` when cookie is missing/invalid/expired.
- Rate-limiting (`express-rate-limit`) on `/api/auth/*` and security headers (`helmet`) added in Week 13.

### Validation Rules (Zod)
- All write endpoints return **`400`** with field-level errors on validation failure.
- `category` must be one of the 7 approved fixed categories.
- `type` must be `OFFER` or `WANT`; `level` must be `BEGINNER`, `INTERMEDIATE`, or `ADVANCED`; `format` must be `ONLINE` or `IN_PERSON`.
- `inReturnSkill` optional, max 200 chars; `meetingNote` optional, max 250 chars; `bio` optional, max 300 chars.
- **`proposedTime` strict rules:**
  - Must be a valid **UTC ISO 8601** datetime string containing an **explicit timezone** (e.g., `Z` or `±HH:MM`). Reject invalid strings and strings without an explicit timezone — **never guess the timezone**.
  - On `PATCH`, allow `null` to clear it.
  - Enforce **future date/time** only when `proposedTime` is explicitly present, non-null, and newly set or changed. Updating `status` or `meetingNote` alone is never blocked because an existing `proposedTime` is in the past.

### Coordinated SQLite Concurrency-Safe Write Strategies
Because **SQLite allows one writer at a time**, both `POST /api/swaps` and `DELETE /api/skills/:id` must coordinate writes so an active `PENDING` or `ACCEPTED` swap can **never** be attached to a deleted listing (`listingId = null`) and duplicate active swaps can **never** be created:

1. **Enable SQLite Foreign Keys:** Verify `PRAGMA foreign_keys = ON` is active on SQLite connections so `ON DELETE SET NULL` executes reliably on raw SQL `DELETE` statements.
2. **Coordinated Write Strategy for `POST /api/swaps`:**
   - Run inside a **write-locked SQLite transaction** (or `BEGIN IMMEDIATE` / serialized Prisma write queue) that:
     1. Reads `SkillListing` (`id`, `userId`, `title`) — returns `404` if missing (including if a concurrent `DELETE` just committed first!).
     2. Rejects self-swap (`listing.userId === req.user.id` → `400`).
     3. Inserts `SwapRequest` with `receiverId = listing.userId`, `listingTitle = listing.title`, `status = 'PENDING'`.
     4. Relies on the **raw SQL partial unique index** (`WHERE status IN ('PENDING', 'ACCEPTED')`) as the hard DB-level backstop; catches Prisma **`P2002`** → **`409 Conflict`**.
   - *(Optional Week 14 PostgreSQL equivalent: `SELECT ... FOR UPDATE` on the `SkillListing` row inside a transaction + PostgreSQL partial unique index.)*
3. **Coordinated Write Strategy for `DELETE /api/skills/:id` (Option A):**
   - Run inside a **write-locked SQLite transaction** (serialized with `POST /api/swaps`) using an **atomic conditional SQL deletion guard**:
     ```sql
     DELETE FROM SkillListing
     WHERE id = ? AND userId = ?
       AND NOT EXISTS (
         SELECT 1 FROM SwapRequest
         WHERE listingId = ? AND status IN ('PENDING', 'ACCEPTED')
       );
     ```
   - If `changes === 0`, inspect why inside the same transaction so the API returns the exact right status code:
     - Listing doesn't exist → **`404 Not Found`**
     - Listing belongs to another user → **`403 Forbidden`**
     - Active `PENDING` or `ACCEPTED` swap exists → **`409 Conflict`** (*"Decline or cancel active swap requests before deleting this skill."*)
   - If `changes === 1`, SQLite's `ON DELETE SET NULL` automatically sets `SwapRequest.listingId = NULL` on any old `DECLINED` / `CANCELLED` rows while preserving `listingTitle`.
   - *(Optional Week 14 PostgreSQL equivalent: same atomic `DELETE ... WHERE ... AND NOT EXISTS (...)` or `SELECT ... FOR UPDATE` inside a transaction.)*
4. **Atomic Conditional Update for `PATCH /api/swaps/:id`:**
   - Use `prisma.swapRequest.updateMany({ where: { id, status: expectedCurrentStatus, /* participant filter */ }, data: ... })`.
   - If `count === 0` → **`409 Conflict`** (*"This swap request was already updated — please refresh."*). Closed swaps (`DECLINED` / `CANCELLED`) can never reopen.

### Custom Database Migration Notes (Partial Unique Index)
- Prisma's `schema.prisma` DSL does not natively declare SQLite partial unique indexes.
- Add this custom SQL inside a dedicated Prisma migration (`npx prisma migrate dev --create-only --name active_swap_unique_index`, then apply):
  ```sql
  CREATE UNIQUE INDEX "SwapRequest_active_unique_idx"
  ON "SwapRequest" ("requesterId", "listingId")
  WHERE "status" IN ('PENDING', 'ACCEPTED') AND "listingId" IS NOT NULL;
  ```
- **Maintenance rule:** Document this index in `README.md`. After any `prisma migrate reset` or schema rebuild, verify the migration file is still applied and the index exists in SQLite (`PRAGMA index_list('SwapRequest')`).
- **Optional Week 14 PostgreSQL deployment:** Create an equivalent PostgreSQL migration:
  ```sql
  CREATE UNIQUE INDEX "SwapRequest_active_unique_idx"
  ON "SwapRequest" ("requesterId", "listingId")
  WHERE "status" IN ('PENDING', 'ACCEPTED') AND "listingId" IS NOT NULL;
  ```

---

## 9. Week 1 Notes Carried Forward (Not Modified in Week 2)

1. **`.gitignore`:** Currently ignores `.env` and `.env.*`, **but does not yet include `*.db`**. Add `*.db` (and SQLite journal files like `*.db-journal`) before Week 6.
2. **`server/src/index.js` CORS:** Currently uses `cors({ origin: CLIENT_URL })` without `credentials: true`. Add `credentials: true` when JWT cookie auth arrives in **Week 9** (and `credentials: 'include'` on client fetches).
3. **`GET /api/health`:** Left **unchanged** for Weeks 1–5; extend with Prisma DB check in **Week 6**, preserving `status`, `message`, `timestamp` while adding `ok` and `db`.
4. **Week 2 Offline Deliverables:** Keep rough paper or free Figma sketches of the 3 core screens if requested by your mentor, update the **FE+FSD Tracker** (`Weekly Tasks` & `Student Tracker` sheets), and note your Week 2 AI usage (planning + `/grill-me`) for the Week 15 viva.
5. **Commit Checklist (Week 2):**
   - Run `client/` (`:5173`) and `server/` (`:5000`) and confirm zero errors.
   - Commit & push `plan.md`: `git add plan.md`, `git commit -m "Week 2: add plan.md with wireframes, ERD, API table, and MVP scope"`, `git push`.
