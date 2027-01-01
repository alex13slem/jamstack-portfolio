---
id: openproject-mcp
order: 8
name: OpenProject MCP Server
card_summary: "Бесплатный MCP-сервер с записью: 41 инструмент OpenProject API v3 для Community и Enterprise."
description: Открытый stdio MCP-сервер (Model Context Protocol), предоставляющий 41 инструмент чтения и записи для OpenProject API v3 — проекты, задачи, вложения, связи, доски, наблюдатели и уведомления. Поддерживает Community и Enterprise редакции.
role: Автор и мейнтейнер
github_url: https://github.com/alex13slem/openproject-mcp
image_cover: /media/project/openproject-mcp-cover-4x3.png
image_preview: /media/project/openproject-mcp-preview-4x3.jpg
gallery:
  - image: /media/project/openproject-mcp-workflow.jpg
    caption: "Локальная stdio-архитектура: запуск на машине разработчика или в Docker, токен остаётся локально, права проверяет сам OpenProject API v3."
    alt: "Схема архитектуры: MCP-клиент общается по stdio с openproject-mcp, который валидирует запросы через Zod и вызывает OpenProject API v3."
  - image: /media/project/openproject-mcp-tools.jpg
    caption: "Карта 41 инструмента в 6 модулях: задачи, проекты, вложения, связи и наблюдатели, доски, уведомления и справочники."
    alt: "Схема 41 инструмента OpenProject MCP по модулям work-packages.ts, projects.ts, attachments.ts, relations-watchers.ts и workspace.ts."
techs:
  - typescript
  - mcp
  - zod
  - docker
---

## Задача

AI-ассистентам и агентам разработки нужно не только читать, но и обновлять задачи в OpenProject без ручного копирования. Официальный MCP-сервер OpenProject доступен на старших тарифах и ограничен чтением, поэтому командам на Community Edition нужна бесплатная альтернатива с поддержкой записи.

## Выполненная работа

- **41 инструмент чтения и записи (API v3):** проекты, рабочие пакеты (поиск, создание, обновление, удаление, комментарии, история), вложения, связи между задачами, наблюдатели, доски и колонки, версии, пользователи, типы, статусы, приоритеты и уведомления.
- **Поддержка Community и Enterprise:** работа поверх стандартных эндпоинтов OpenProject API v3 без платных дополнений.
- **Соответствие стандарту MCP:** строгая валидация через JSON Schema, явные аннотации инструментов (`readOnly`, признаки записи/удаления) и встроенные инструкции для корректной работы агентов.
- **Локальная граница безопасности:** транспорт `stdio` держит API-ключ на машине пользователя, а контроль прав полностью остаётся на стороне OpenProject.
- **Упаковка и CI:** автотесты, релизная сборка с нулевыми runtime-зависимостями для установки из npm, Dockerfile и манифесты каталогов (`server.json`, `glama.json`).

## Технические решения

Сервер написан на строгом TypeScript и разбит на шесть модулей инструментов (`work-packages.ts`, `projects.ts`, `attachments.ts`, `relations-watchers.ts`, `workspace.ts`, `shared.ts`) поверх типизированного клиента API v3 (`src/openproject-api.ts`). Zod валидирует входные параметры и формирует схемы для MCP-клиентов. Протокол и обработка ошибок API покрыты автоматическими тестами.

## Что можно посмотреть

Исходный код, релизы, настройка Docker, описание архитектуры и разбор частых проблем опубликованы на GitHub под лицензией MIT.

[Открыть код на GitHub](https://github.com/alex13slem/openproject-mcp)
