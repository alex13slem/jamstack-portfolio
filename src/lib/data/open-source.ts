import type { Lang } from "@/i18n/locales";

export interface PullRequestItem {
  number: number;
  url: string;
  summary: string;
}

export interface OpenSourceRepo {
  id: string;
  name: string;
  url: string;
  category: string;
  countLabel: string;
  description: string;
  prs: PullRequestItem[];
}

export const OPEN_SOURCE_CONTRIBUTIONS: Record<Lang, OpenSourceRepo[]> = {
  en: [
    {
      id: "corge",
      name: "corgelabs/corge",
      url: "https://github.com/corgelabs/corge",
      category: "Backend framework",
      countLabel: "7 merged PRs",
      description:
        "Billing webhook hooks, checkout localization, local in-memory workflow execution, error-status preservation and Windows CLI reliability.",
      prs: [
        {
          number: 9,
          url: "https://github.com/corgelabs/corge/pull/9",
          summary:
            "Add onWebhookEvent hook, billing portal session and refund handling",
        },
        {
          number: 8,
          url: "https://github.com/corgelabs/corge/pull/8",
          summary:
            "Forward optional checkout locale to Paddle, Dodo and Stripe",
        },
        {
          number: 7,
          url: "https://github.com/corgelabs/corge/pull/7",
          summary: "Add opt-in in-memory workflow execution mode for local dev",
        },
        {
          number: 6,
          url: "https://github.com/corgelabs/corge/pull/6",
          summary:
            "Preserve CorgeHttpException status in inline workflow dispatch",
        },
        {
          number: 3,
          url: "https://github.com/corgelabs/corge/pull/3",
          summary:
            "Scaffold consumer AGENTS.md in corge init and document pnpm alias resolution",
        },
        {
          number: 2,
          url: "https://github.com/corgelabs/corge/pull/2",
          summary:
            "Handle CRLF line endings in spec-drift checks and rules merger",
        },
        {
          number: 1,
          url: "https://github.com/corgelabs/corge/pull/1",
          summary: "Resolve tsc, npm and npx without shell on Windows",
        },
      ],
    },
    {
      id: "zag",
      name: "chakra-ui/zag",
      url: "https://github.com/chakra-ui/zag",
      category: "UI state machines (Ark UI / Chakra UI)",
      countLabel: "1 merged PR",
      description:
        "Right-to-left positioning fix for toast notifications in the core state machine powering Ark UI and Chakra UI.",
      prs: [
        {
          number: 3919,
          url: "https://github.com/chakra-ui/zag/pull/3919",
          summary:
            "Show toast notifications on the correct side in RTL layouts",
        },
      ],
    },
  ],
  ru: [
    {
      id: "corge",
      name: "corgelabs/corge",
      url: "https://github.com/corgelabs/corge",
      category: "Бэкенд-фреймворк",
      countLabel: "7 принятых PR",
      description:
        "Хуки платёжных вебхуков, локализация checkout, in-memory режим workflow для локальной разработки, сохранение HTTP-статусов и стабильность CLI на Windows.",
      prs: [
        {
          number: 9,
          url: "https://github.com/corgelabs/corge/pull/9",
          summary: "Хук onWebhookEvent, портал биллинга и обработка возвратов",
        },
        {
          number: 8,
          url: "https://github.com/corgelabs/corge/pull/8",
          summary: "Передача локали checkout в Paddle, Dodo и Stripe",
        },
        {
          number: 7,
          url: "https://github.com/corgelabs/corge/pull/7",
          summary:
            "Опциональный in-memory режим выполнения workflow для локальной разработки",
        },
        {
          number: 6,
          url: "https://github.com/corgelabs/corge/pull/6",
          summary:
            "Сохранение статуса CorgeHttpException при inline-вызове workflow",
        },
        {
          number: 3,
          url: "https://github.com/corgelabs/corge/pull/3",
          summary:
            "Генерация AGENTS.md в corge init и документация alias-резолвинга pnpm",
        },
        {
          number: 2,
          url: "https://github.com/corgelabs/corge/pull/2",
          summary:
            "Поддержка окончаний строк CRLF в проверках spec-drift и слиянии правил",
        },
        {
          number: 1,
          url: "https://github.com/corgelabs/corge/pull/1",
          summary: "Корректный запуск tsc, npm и npx без shell на Windows",
        },
      ],
    },
    {
      id: "zag",
      name: "chakra-ui/zag",
      url: "https://github.com/chakra-ui/zag",
      category: "Машины состояний UI (Ark UI / Chakra UI)",
      countLabel: "1 принятый PR",
      description:
        "Исправление позиционирования toast-уведомлений в RTL-режиме для базовой библиотеки Ark UI и Chakra UI.",
      prs: [
        {
          number: 3919,
          url: "https://github.com/chakra-ui/zag/pull/3919",
          summary:
            "Корректная сторона показа toast-уведомлений в RTL-интерфейсах",
        },
      ],
    },
  ],
};
