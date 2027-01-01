---
id: openproject-mcp
order: 8
name: OpenProject MCP Server
card_summary: "Free write-capable MCP server with 41 OpenProject API v3 tools for Community & Enterprise."
description: Open-source stdio Model Context Protocol (MCP) server exposing 41 read and write OpenProject API v3 tools for projects, work packages, attachments, relations, boards, watchers and notifications — supporting both Community and Enterprise editions.
role: Creator & maintainer
github_url: https://github.com/alex13slem/openproject-mcp
image_cover: /media/project/openproject-mcp-cover-4x3.png
image_preview: /media/project/openproject-mcp-preview-4x3.jpg
gallery:
  - image: /media/project/openproject-mcp-workflow.jpg
    caption: "Stdio MCP architecture running locally or in Docker with credentials kept on the user's machine and permissions enforced by OpenProject API v3."
    alt: Architecture diagram showing an MCP client communicating over stdio with openproject-mcp, which validates requests with Zod and calls OpenProject API v3.
  - image: /media/project/openproject-mcp-tools.jpg
    caption: "Overview of all 41 tools grouped across 6 modules covering work packages, projects, attachments, relations, boards, notifications and metadata."
    alt: Module map showing 41 OpenProject MCP tools across work-packages.ts, projects.ts, attachments.ts, relations-watchers.ts, and workspace.ts.
techs:
  - typescript
  - mcp
  - zod
  - docker
---

## The task

AI coding agents and assistants need to read and update project tasks inside OpenProject without manual copy-pasting. OpenProject's official MCP server is tied to higher-tier plans and exposes read-only tools, leaving Community Edition teams without a free write-capable integration.

## Work completed

- **41 read & write API v3 tools:** covered projects, work packages (search, create, update, delete, comments, activities), file attachments, task relations, watchers, boards, board lanes, versions, users, types, statuses, priorities and notifications.
- **Community & Enterprise compatibility:** built against standard OpenProject API v3 endpoints with no Enterprise add-on requirement.
- **Standards-compliant MCP UX:** added full JSON Schema validation, explicit MCP tool annotations (`readOnly`, destructive/write hints), and built-in server instructions for reliable agent behavior.
- **Local security boundary:** runs over `stdio` so API credentials stay on the user's machine while OpenProject remains the sole source of truth for access control.
- **Packaging & CI:** configured automated tests, release builds, a zero-runtime-dependency npm bundle, Dockerfile, and Official MCP Registry metadata (`server.json` & `glama.json`).

## Technical decisions

The server is written in strict TypeScript and structured into six focused tool modules (`work-packages.ts`, `projects.ts`, `attachments.ts`, `relations-watchers.ts`, `workspace.ts`, `shared.ts`) over a typed API v3 client (`src/openproject-api.ts`). Zod validates inputs and generates schemas exposed to MCP clients. Bundled dependencies are compiled into the release artifact for clean installs, with automated unit and protocol tests covering tool registration, validation and API error mapping.

## Explore the project

The source code, release artifacts, Docker setup, architecture documentation and troubleshooting guide are available on GitHub under the MIT license.

[View source on GitHub](https://github.com/alex13slem/openproject-mcp)
