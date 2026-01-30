## 3) Core Components

### A) Frontend Website
**Recommended:** Next.js + Tailwind (or equivalent)

**Responsibilities**
- Render bilingual pages (ES/EN toggle)
- Collect appointment requests
- Provide order status lookup UI
- Host chat widget for order status

**Key Pages (V1)**
- Home, Services, Commercial, Maintenance Plans, About, Contact, Booking
- Optional: Order Status page (recommended)

---

### B) Backend API
**Recommended:** Node.js/Express or Next.js API routes

**Responsibilities**
- Validate and process booking requests
- Send sales notifications + customer confirmations
- Validate order status lookups securely
- Query MySQL and return public-safe status info
- Rate limit + log requests

**Endpoints (V1)**
- `POST /api/appointments`
- `POST /api/order-status`

---

### C) MySQL (Service Orders)
MySQL is the **source of truth** for work orders.

**Security rule:** the website must only return **public-safe fields**.

**Public-safe fields (V1)**
- Status
- Scheduled window (if present)
- Public notes
- Last updated timestamp

**Internal-only (never exposed in V1)**
- Full address
- Pricing / invoices
- Internal notes
- Sensitive customer metadata

---

### D) Notifications
**V1:** Email notifications
- To Sales: appointment request summary
- To Customer: confirmation and next steps

**V2:** Add SMS/WhatsApp
- Appointment reminders
- Status updates

---

### E) Chat Widget / Chatbot
**V1:** Decision-tree chatbot
- Language selection (ES/EN)
- Collect: Work Order # + phone or email
- Calls `/api/order-status` and displays results

**V2:** Enhanced assistant
- Booking inside chat
- FAQs, maintenance plan promotion
- Proactive notifications

---
