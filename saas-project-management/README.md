# Aura Project Management Suite

Aura is a secure, state-of-the-art SaaS collaboration platform engineered using **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Prisma ORM with PostgreSQL**.

## Modern Architecture Highlights

- **Complete App Separation:** Strictly structured directories and views mapping to over 20 integrated application templates (Gantt plotting, Kanban cards streams, operational calendars, telemetry tracking, workspace switcher workflows).
- **Hardened Dynamic Query Protections:** Incorporates strict static validation templates to prevent path traversals and features dynamic SQL generation templates validated securely against SQL injection.
- **SSRF Safety Protections:** Validation layer checks outbound URL scopes before resolution to block connections against restricted IP ranges (loopback, private, cloud metadata servers).
- **Secure Isolation Modules:** Compiles and cleanses templated notifications dynamically to prevent server-side template injection (SSTI) risks.

## Setup Requirements

Deploy database engines and key-value instances using Docker Compose:
