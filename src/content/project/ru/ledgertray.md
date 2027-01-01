---
id: ledgertray
order: 5
name: LedgerTray
card_summary: "Учёт чеков в Google Drive и Sheets: BYOK AI, 5 языков (RTL), 11 налоговых профилей и MCP-сервер."
description: Многоканальный сервис учёта чеков и счетов с хранением в Google Drive и Google Sheets клиента, BYOK AI-распознаванием, 5 языками (включая RTL для иврита и арабского), 11 налоговыми профилями, MCP-сервером, HMAC-вебхуками, биллингом Paddle и email-шаблонами на Svelte 5.
role: Full-stack разработчик
site_url: https://ledgertray.com/
github_url: https://github.com/alex13slem/ledgertray
image_cover: /media/project/ledgertray-cover-4x3.png
image_preview: /media/project/ledgertray-preview-4x3.jpg
gallery:
  - image: /media/project/ledgertray-workbench-en.jpg
    caption: "Рабочее место разбора чеков на английском: очередь документов, превью, распознанные поля и кнопки Approve & record и Flag. Интерактивное демо."
    alt: Рабочее место LedgerTray на английском с очередью чеков слева, превью документа рядом с полями и кнопками Approve & record и Flag.
  - image: /media/project/ledgertray-workbench-he-rtl.jpg
    caption: "Полноценный режим иврита (RTL): зеркальная навигация и панели с изоляцией сумм, валют и номеров счетов в LTR. Интерактивное демо."
    alt: Интерактивное демо LedgerTray на иврите с разметкой справа налево, зеркальными панелями и изолированными числовыми суммами и номерами счетов.
  - image: /media/project/ledgertray-connections.jpg
    caption: "Окно подключений и биллинга с семью вкладками: Google Drive, AI Key, Email & Telegram, Automations (MCP и вебхуки), Country & Tax, Notifications и Billing. Интерактивное демо."
    alt: Модальное окно подключений и биллинга LedgerTray с семью вкладками — Google Drive, AI Key, Email & Telegram, Automations, Country & Tax, Notifications и Billing — в демо-режиме.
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

## Задача

Фрилансеры и небольшие студии собирают чеки и счета из почты, мессенджеров и фотографий с телефона, а затем вручную заносят их в таблицы для бухгалтера. Нужен единый поток приёма, налогового учёта и автоматизации без привязки финансового архива к закрытой сторонней бухгалтерской базе.

## Выполненная работа

- **Архив на стороне клиента (без vendor lock-in):** реализовал автоматическую раскладку оригиналов в Google Drive по месяцам и статусам (`YYYY-MM/{In Review|Approved|Returned}`) и двухвкладочный реестр в Google Sheets (`Invoices & Expenses` и `Monthly Summary`) с обновлениями в реальном времени через SSE.
- **Многоканальный приём:** подключил загрузку через веб/PWA и камеру с поддержкой Android Web Share Target, персональный адрес пересылки через Cloudflare Email Workers, Telegram Bot и вебхуки Meta WhatsApp Cloud API.
- **Строгий BYOK AI и точность расчётов:** добавил распознавание через собственный API-ключ пользователя (Google Gemini, OpenAI, Anthropic, OpenRouter — без наценок, плюс ручной ввод), целочисленную арифметику в миллисах (`1000 = 1.000`) для валют с тремя знаками (`OMR`/`KWD`) и экспорт для бухгалтера в CSV и многоязычный PDF (`pdf-lib`, `fontkit`, `bidi-js` с корректным отображением иврита и арабского).
- **Мультиязычность (RTL) и 11 налоговых профилей стран:** реализовал 5 локалей (`en`, `he` RTL, `ar` RTL, `es`, `de`) через `next-intl` на базе логических CSS-свойств с LTR bidi-изоляцией сумм, дат и номеров счетов. Настроил 11 налоговых профилей (Израиль VAT/מע״מ и Dealer ID, ОАЭ/Оман/Саудовская Аравия VAT и TRN, Германия MwSt/Kleinunternehmer, Австрия USt, Швейцария MWST, Испания IVA, Великобритания VAT, США Sales Tax, международный) с пресетами ставок, валютами по умолчанию и полями налоговых номеров поставщиков.
- **MCP-сервер для AI-агентов и подписанные автоматизации:** встроил MCP-эндпоинт (`/api/mcp`) с инструментами работы с чеками (список с фильтрами, налоговая сводка по периоду и утверждение/возврат чеков) за отзывными персональными Bearer-токенами со скоупами (`read` / `read_write`) и готовыми конфигами подключения, а также исходящие вебхуки с подписью HMAC-SHA256 (Make, Zapier, n8n, ERP), защитой от SSRF и логами доставок.
- **Выделенная дизайн-система и рабочее место:** собрал двухпанельный интерфейс проверки (`Approve & record` / `Flag`) с мобильными вкладками и вынес переиспользуемые примитивы в пакет `@ledgertray/ui` (Tailwind CSS v4 + Ark UI, светлая/тёмная/системная темы, без зависимостей от Next.js и доменной логики).
- **Монетизация, почтовый движок и соответствие требованиям:** интегрировал биллинг Paddle (Merchant of Record: месячная/годовая подписки Pro, разовая лицензия Pro Lifetime, проверка подписи вебхуков, клиентский портал), полное удаление аккаунта по GDPR и пакет `@ledgertray/emails` с 7 шаблонами на Svelte 5 для рендера dark-mode/RTL HTML-писем через Resend (двойное подтверждение рассылки, уведомления о биллинге, алерты ошибок входящих писем и маршрутизация обратной связи).

## Технические решения

Проект организован как монорепозиторий pnpm: `@ledgertray/web` (Next.js 16 App Router, `next-intl`, TanStack Query), `@ledgertray/api` (`@corgelabs/corge` v5.3.0), `@ledgertray/ui`, `@ledgertray/emails` (SSR на Svelte 5 в HTML-письма), `@ledgertray/shared` и Cloudflare Email Worker. Оба сервиса (`@ledgertray/web` и `@ledgertray/api`) собираются в Docker-контейнеры и деплоятся на Google Cloud Run через GitHub Actions вместе с Cloudflare Email Worker.

В Firestore хранятся только профили аккаунтов, зашифрованные AES-256-GCM токены OAuth и BYOK-ключи, привязки ботов и состояние подписки. Исходные файлы чеков и строки реестра остаются в Google Drive и Google Sheets пользователя.

## Что можно посмотреть

В открытом доступе работают маркетинговый сайт, страница тарифов, юридические документы и полное интерактивное демо без входа на всех пяти языках, включая иврит и арабский (RTL). Исходный код опубликован под лицензией GNU AGPL-3.0 на GitHub. Скриншоты в галерее сняты в публичном демо-окружении.

[Открыть LedgerTray](https://ledgertray.com/)

[Открыть интерактивное демо](https://app.ledgertray.com/en/demo)

[Исходный код на GitHub](https://github.com/alex13slem/ledgertray)
