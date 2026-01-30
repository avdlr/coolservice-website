## 4) Data Flows

### Flow 1 — Booking / Appointment
1. Customer submits booking form
2. Frontend calls `POST /api/appointments`
3. Backend validates fields and stores lead (optional)
4. Backend emails sales + sends customer confirmation
5. (Optional V2) Create Work Order in MySQL and return Work Order #

---

### Flow 2 — Order Status (Page)
1. Customer enters Work Order # + phone/email
2. Frontend calls `POST /api/order-status`
3. Backend validates + rate-limits + logs
4. Backend queries MySQL
5. Backend returns status + schedule window + public notes

---

### Flow 3 — Order Status (Chatbot)
1. User opens chat widget and selects language
2. Bot asks for Work Order # + phone/email
3. Widget calls `POST /api/order-status`
4. Bot displays status + next actions (call/WhatsApp/reschedule)

---
