---
id: ledgertray
order: 5
name: LedgerTray
card_summary: "BYOK receipt ledger in your Google Drive & Sheets with 5 languages (RTL), 11 tax profiles and MCP."
description: Multi-channel receipt and invoice workbench with customer-owned Google Drive and Google Sheets storage, BYOK AI OCR, 5 languages (Hebrew & Arabic RTL), 11 country tax profiles, scoped MCP server, HMAC webhooks, Paddle billing and Svelte 5 email templates.
role: Full-stack developer
site_url: https://ledgertray.com/
github_url: https://github.com/alex13slem/ledgertray
image_cover: /media/project/ledgertray-cover-4x3.png
image_preview: /media/project/ledgertray-preview-4x3.jpg
gallery:
  - image: /media/project/ledgertray-workbench-en.jpg
    caption: "Split-pane receipt workbench in English with queue, document preview, structured fields, Approve & record and Flag controls. Interactive demo."
    alt: The LedgerTray English demo workbench showing the receipt queue on the left, a document preview alongside extracted fields, and Approve & record or Flag controls.
  - image: /media/project/ledgertray-workbench-he-rtl.jpg
    caption: "Full Hebrew RTL layout mirroring navigation and panes while keeping amounts, currencies and invoice numbers LTR-isolated. Interactive demo."
    alt: The LedgerTray interactive demo in Hebrew right-to-left mode with mirrored panes and isolated numeric amounts and invoice identifiers.
  - image: /media/project/ledgertray-connections.jpg
    caption: "Connections and billing dialog with seven tabs: Google Drive, AI Key, Email & Telegram, Automations (MCP & webhooks), Country & Tax, Notifications and Billing. Interactive demo."
    alt: The LedgerTray Connections and billing modal displaying seven tabs for Google Drive, AI Key, Email & Telegram, Automations, Country & Tax, Notifications and Billing in the demo environment.
techs:
  - typescript
  - next-js
  - tailwind-css
  - google-cloud
  - react
  - ark-ui
  - corge
  - mcp
  - firebase
  - cloudflare
  - svelte
  - paddle
  - resend
---

## The task

Freelancers and small studios collect receipts and invoices across email, messengers and phone photos, then manually enter them into spreadsheets for accountants. They need structured intake, tax handling and automation without locking their financial archive inside yet another proprietary accounting database.

## Work completed

- **Customer-owned archive (no vendor lock-in):** built automatic Google Drive folder organization by month and status (`YYYY-MM/{In Review|Approved|Returned}`) and a 2-tab Google Sheet ledger (`Invoices & Expenses` + `Monthly Summary`) with real-time SSE updates.
- **Multi-channel intake:** connected web/PWA upload and camera with Android Web Share Target, personal inbound email forwarding via Cloudflare Email Workers, Telegram Bot and Meta WhatsApp Cloud API webhooks.
- **Strict BYOK AI & financial precision:** added OCR extraction powered by the user's own Google Gemini, OpenAI, Anthropic or OpenRouter API key (zero markup, plus manual entry), exact integer-millis currency math (`1000 = 1.000`) for 3-decimal currencies (`OMR`/`KWD`), and accountant period exports in CSV and multi-script PDF (`pdf-lib`, `fontkit` and `bidi-js` for Hebrew and Arabic shaping).
- **Multilingual i18n/RTL & 11 country tax profiles:** implemented 5 locales (`en`, `he` RTL, `ar` RTL, `es`, `de`) via `next-intl` with CSS logical properties and LTR bidi isolation for amounts, dates and invoice numbers. Configured 11 tax profiles (Israel VAT/Ma'am & Dealer ID, UAE/Oman/Saudi VAT & TRN, Germany MwSt/Kleinunternehmer, Austria USt, Switzerland MWST, Spain IVA, UK VAT, US Sales Tax, International) with country rate presets, default currencies and supplier tax ID labels.
- **AI-agent MCP server & signed automations:** built a native MCP endpoint (`/api/mcp`) exposing workspace receipt tools (filtered receipt listing, period tax summaries, approve/flag decisions) behind revocable personal scoped Bearer tokens (`read` / `read_write`) with ready-to-copy client configs, plus HMAC-SHA256 signed outbound webhooks (Make, Zapier, n8n, ERP) with SSRF checks and delivery logs.
- **Extracted design system & workbench:** created the split-pane review UI (`Approve & record` / `Flag`) with responsive mobile tabs and isolated reusable UI primitives in `@ledgertray/ui` (Tailwind CSS v4 + Ark UI, Light/Dark/System themes, zero Next.js or domain dependencies).
- **Monetization, email engine & compliance:** integrated Paddle Merchant of Record billing (monthly/yearly Pro subscriptions, one-time Pro Lifetime license, verified webhooks, customer portal), full GDPR account deletion, and `@ledgertray/emails` with 7 Svelte 5 templates rendered to dark-mode/RTL-safe HTML via Resend (double opt-in newsletter, billing notifications, inbound failure alerts and feedback routing).

## Technical decisions

The repository is a pnpm monorepo separating `@ledgertray/web` (Next.js 16 App Router, `next-intl`, TanStack Query), `@ledgertray/api` (`@corgelabs/corge` v5.3.0), `@ledgertray/ui`, `@ledgertray/emails` (Svelte 5 SSR to email HTML), `@ledgertray/shared` and the Cloudflare Email Worker. Both `@ledgertray/web` and `@ledgertray/api` are packaged as Docker containers and deployed to Google Cloud Run via GitHub Actions, alongside the Cloudflare Email Worker.

Firestore stores only account profiles, AES-256-GCM encrypted OAuth and BYOK credentials, bot bindings and subscription state. Source receipt files and ledger rows remain inside the user's own Google Drive and Google Sheets account.

## Explore the project

The marketing website, pricing, legal pages and a full interactive demo (no sign-in required) are live across all five languages, including Hebrew and Arabic RTL modes. The source code is published under the GNU AGPL-3.0 license on GitHub. The gallery captures the public demo environment.

[Visit LedgerTray](https://ledgertray.com/)

[Try interactive demo](https://app.ledgertray.com/en/demo)

[View source on GitHub](https://github.com/alex13slem/ledgertray)
