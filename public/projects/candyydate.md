# Candyydate

Event booking and payment workflows for a community platform, keeping reservations, payment settlement and financial records consistent.

- **Context:** Wealthskey project · Backend Engineering · Transactional Systems · 2026
- **Live website:** https://candyydate.com/
- **Case study:** https://haidangtrih.me/projects/candyydate/

## Product
- **Gallery views:** Event discovery, Booking overview.
- **The challenge:** Public and member event registrations share limited capacity across asynchronous external checkout, delayed payment confirmations and existing registration flows.
- **My contribution:** Built the Events booking, payment reconciliation and financial reporting workflows within the existing platform, preserving compatibility with legacy registrations and waitlists. Delivered across merged Events workstreams; live database migration and publication are separate release gates.

## Engineering decisions
- **Atomic seat reservations:** Treated availability, temporary holds and confirmed bookings as distinct states. Transactional capacity checks protect competing registrations while keeping legacy registrations, duplicate checks and complimentary waitlists coherent across old and new flows.
- **Payment reconciliation and exception recovery:** External payment settlement does not always align with seat availability. If a hold expires and another attendee claims the final seat before a late payment arrives, the system rechecks eligibility and capacity, records the received funds and routes the case for staff review and refund instead of confirming a second booking.
- **Auditable financial records:** Retained payment and refund records independently of booking status. Supported settlement and refund reconciliation, currency-specific totals, GST-inclusive calculations, partial-refund allocation and operational financial reporting without mixing currencies.

## Transaction flow
Reserve seat → External checkout → Verified payment → Recheck booking eligibility and capacity:
- **Valid:** Confirm booking and retain settlement record.
- **Conflict:** Do not create an extra booking; retain payment record and route to staff review and refund workflow.

Both outcomes retain the financial record independently of booking status; only the valid branch confirms the booking and releases private venue details.

## Tech Stack
TypeScript, React, PostgreSQL, Stripe.
