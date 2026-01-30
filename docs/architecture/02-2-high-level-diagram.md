## 2) High-Level Diagram

```
                ┌──────────────────────────┐
                │     Customers (Web)      │
                └───────────┬──────────────┘
                            │ HTTPS
                            v
                ┌──────────────────────────┐
                │  Frontend Website (ES/EN)│
                │  - Marketing pages       │
                │  - Booking page          │
                │  - Order Status page     │
                │  - Chat widget           │
                └───────────┬──────────────┘
                            │ API calls
                            v
                ┌──────────────────────────┐
                │        Backend API        │
                │  - /api/appointments      │
                │  - /api/order-status      │
                │  - Validation + security  │
                │  - Notifications (email)  │
                └───────────┬──────────────┘
                            │ SQL
                            v
                ┌──────────────────────────┐
                │     MySQL Work Orders     │
                │  - status, schedule, etc. │
                └──────────────────────────┘

   V2 additions:
   - Admin Dashboard (role-based)
   - SMS/WhatsApp notifications
   - Status history timeline
```

---
