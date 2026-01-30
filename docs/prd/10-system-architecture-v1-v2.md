## 🏗️ System Architecture (V1 → V2)

This section describes the recommended technical architecture for Cool Service. It is designed so **V1 can launch quickly**, while keeping the same structure to scale into **V2**.

---

### 1) High-Level Overview

**V1 Core:**
- **Frontend Web App (Bilingual):** Marketing pages + booking + order status page
- **Backend API:** Appointment intake + order status lookup
- **MySQL:** Source of truth for service orders
- **Chat Widget:** UI that calls the Order Status API
- **Email Notifications:** Sales + customer confirmation

**V2 Adds:**
- Admin dashboard + role-based access
- SMS/WhatsApp notifications
- Status timeline/history + automation
- Deeper analytics + SEO

---

### 2) Components

#### A) Frontend (Website)
- **Tech:** Next.js (recommended) or equivalent (WordPress/Webflow possible)
- **Responsibilities:**
  - Render bilingual content (ES/EN toggle)
  - Lead capture (appointment form / scheduler embed)
  - Order Status page (form: order # + phone/email)
  - Chat widget integration

**Key UI modules:**
- Header with language toggle
- Service cards + CTAs
- Booking section (form + optional scheduler embed)
- Order status form + results panel

#### B) Backend API
- **Tech:** Node.js/Express or Next.js API routes
- **Responsibilities:**
  - Validate appointment requests
  - Send notifications to sales + customer
  - Validate order status requests (order # + phone/email)
  - Query MySQL and return safe, public status info
  - Rate limiting + logging

**Recommended endpoints (V1):**
- `POST /api/appointments`
- `POST /api/order-status`

#### C) MySQL Database (Service Orders)
- **Source of truth** for work orders.
- Website should **never** expose full customer records.
- Order status responses must only return **public-safe fields**.

#### D) Notifications
- **Email (V1):**
  - Sales notification: new appointment request details
  - Customer confirmation: received + next steps
- **SMS/WhatsApp (V2):**
  - Appointment reminders
  - Status updates (scheduled / en route / completed)

#### E) Chatbot / Chat Widget
- **V1:** Decision-tree chatbot with language selection + secure status lookup.
- **V2:** Expanded assistant (FAQs, booking in chat, plan promotion).

---

### 3) Data Flow

#### Flow 1 — Booking / Appointment (Lead)
1. Customer submits booking form (ES/EN)
2. Frontend calls `POST /api/appointments`
3. Backend validates + stores lead (optional)
4. Backend notifies sales (email)
5. Backend sends confirmation to customer
6. (Optional V2) Auto-creates a work order in MySQL and returns Work Order #

#### Flow 2 — Order Status (Page)
1. Customer enters Work Order # + phone/email
2. Frontend calls `POST /api/order-status`
3. Backend validates, rate-limits, logs
4. Backend queries MySQL
5. Backend returns status + scheduled window + public notes

#### Flow 3 — Order Status (Chatbot)
1. User opens chat widget and selects language
2. Bot requests Work Order # + phone/email
3. Widget calls `POST /api/order-status`
4. Bot displays results and next actions

---

### 4) Security & Privacy Controls

**V1 Required:**
- Validate inputs (format + length)
- Require **(Work Order #) + (Phone OR Email)**
- Rate limit status checks (e.g., per IP + per order number)
- Return only public-safe fields:
  - status
  - scheduled window
  - public notes
  - updated time

**V2 Recommended:**
- Audit logs + anomaly detection
- Admin roles (Sales/Admin/Dispatcher/Tech)
- Masking rules and configurable disclosure

---

### 5) Hosting & Deployment (Recommended)

**Option 1 (Modern + simple):**
- Frontend: Vercel
- Backend: Vercel (API routes) or Render/Fly.io
- MySQL: Managed DB (or existing MySQL server)

**Option 2 (All-in-one VPS):**
- Nginx + Node backend + MySQL (managed separately)

---

### 6) V2 Expansion Path

Add these without breaking V1:
- **Admin Dashboard** (separate route/app)
- **Webhooks** to update status from internal tools
- **Status History** timeline endpoint
- **Notifications Service** (SMS/WhatsApp)
- **Analytics Events** (CTA clicks, booking drop-off)

---
