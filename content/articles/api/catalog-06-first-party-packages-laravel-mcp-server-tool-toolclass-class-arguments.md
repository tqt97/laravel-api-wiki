---
id: catalog-06-first-party-packages-laravel-mcp-server-tool-toolclass-class-arguments
title: Server::tool(ToolClass::class, $arguments)
summary: "Tra cứu Server::tool(ToolClass::class, $arguments): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-mcp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, server-tool-toolclass-class-arguments]
related: [catalog-06-first-party-packages-laravel-mcp-client-web, catalog-06-first-party-packages-laravel-mcp-client-calltool, catalog-06-first-party-packages-laravel-mcp-mcp-registerclient]
updated: 2026-12-02
---
# Server::tool(ToolClass::class, $arguments)

## Bản chất

`Server::tool(ToolClass::class, $arguments)` là API được tách riêng từ bài **Laravel MCP: xây server và gọi capabilities**. Context nguồn: **MCP Apps và ranh giới browser / Kiểm thử và vận hành**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = $server->tool(FindOpenOrders::class, [
    'tenant_id' => $tenantId,
    'status' => 'open',
]);

// Output: tool trả structured result sau validation/authorization; không expose raw model graph.
```

**Bản chất.** `Server::tool()` là capability boundary để MCP client gọi tool class. Arguments đến từ client không tin cậy; tool phải tự validate schema, authorize actor/tenant và kiểm soát side effect.

**Khi dùng.** Dùng test tool với input hợp lệ, thiếu field, oversized payload, unauthorized tenant và provider timeout. Write tool cần idempotency/audit; read tool cần field allowlist.

> [!NOTE]
> Khi kiểm tra, input sai/unauthorized bị reject trước side effect; structured response không được chứa raw model graph hoặc secret.

- Unit test tool bằng `Server::tool(ToolClass::class, $arguments)`; assert response, side effect và quyền cho actor/tenant khác nhau.
- Dùng `php artisan mcp:inspector <server>` để kiểm tra discovery, input schema, auth headers, resources và prompts trước khi nối client thật.
- Fake HTTP cho MCP client remote; test timeout, 401/403, malformed/oversized response, rate limit, token expiry và server unavailable.
- Ghi audit event ở domain layer cho write tool; log tool name, actor ID, tenant ID, correlation ID và outcome, tránh log raw arguments/results nếu chứa dữ liệu cá nhân.
- Theo dõi protocol/package version và compatibility từng MCP host; capability như OAuth, structured output, apps và transport không được mọi host hỗ trợ đồng nhất.

## Khi dùng

Dùng test tool với input hợp lệ, thiếu field, oversized payload, unauthorized tenant và provider timeout. Write tool cần idempotency/audit; read tool cần field allowlist.

## Khi không dùng

- Ghi audit event ở domain layer cho write tool; log tool name, actor ID, tenant ID, correlation ID và outcome, tránh log raw arguments/results nếu chứa dữ liệu cá nhân.

## API liên quan

- [Client::web()](./catalog-06-first-party-packages-laravel-mcp-client-web)
- [Client::callTool()](./catalog-06-first-party-packages-laravel-mcp-client-calltool)
- [Mcp::registerClient()](./catalog-06-first-party-packages-laravel-mcp-mcp-registerclient)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-mcp.md`.
- Bài nguồn: **Laravel MCP: xây server và gọi capabilities**; context: **MCP Apps và ranh giới browser / Kiểm thử và vận hành**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
