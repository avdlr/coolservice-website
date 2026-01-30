## 🧭 Product Management Plan

This section defines ownership, goals, roadmap, and success metrics for the Cool Service website.

---

### Product Goal
Launch a **professional, bilingual service platform** that:
- Generates qualified service appointments
- Allows customers to securely check service order status
- Scales into automation and operational efficiency (V2)

---

### Success Metrics (KPIs)

**V1 (Launch KPIs):**
- Appointment conversion rate (visits → bookings)
- Average time for sales to contact customer
- Order status self-service usage rate
- Reduction in inbound status inquiry calls

**V2 (Scale KPIs):**
- SMS / WhatsApp engagement rate
- Repeat customers (maintenance plans)
- Technician utilization efficiency
- Funnel analytics and drop-off reduction

---

### Roadmap & Milestones

#### Phase 0 — Discovery
- Confirm service scope and coverage areas
- Validate MySQL work order fields
- Define public-safe vs internal-only data
- Lock bilingual tone and branding

**Exit Criteria:** Requirements frozen

---

#### Phase 1 — V1 Build
- Bilingual website pages
- Appointment booking flow
- Order Status page
- Chatbot (decision-tree)
- MySQL-backed order status API

**Acceptance Criteria:**
- Booking completed in ≤ 2 minutes
- Order status requires Order # + Phone/Email
- API response < 2 seconds
- No private data exposed

---

#### Phase 2 — V1 Launch
- Production deployment
- Analytics enabled
- Sales workflow training
- Soft launch and monitoring

**Exit Criteria:** Live traffic + first appointments

---

#### Phase 3 — V2 Planning
- Review V1 metrics
- Prioritize automation features
- Define ROI for admin dashboard and notifications

---

### Core User Stories

**Customer:**
- Book a service appointment quickly
- Check service order status without calling

**Sales:**
- Receive complete booking details
- Reduce time spent on status inquiries

**Admin (V2):**
- Update order status via UI instead of MySQL

---

### Risks & Mitigations

| Risk | Mitigation |
|----|-----------|
| Customers forget order number | Confirmation emails/SMS |
| Data exposure | Strict public-safe API fields |
| Sales overload | Auto-confirmations |
| Scope creep | Feature Matrix enforcement |

---

### Scope Control Rule
Any feature not explicitly listed in **V1** is deferred to **V2**.

---

**Document Status:** Locked (Baseline v1.0)
