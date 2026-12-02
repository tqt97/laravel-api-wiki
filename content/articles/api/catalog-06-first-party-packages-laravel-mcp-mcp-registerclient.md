---
id: catalog-06-first-party-packages-laravel-mcp-mcp-registerclient
title: Mcp::registerClient()
summary: "Tra cứu Mcp::registerClient(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-mcp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, mcp-registerclient]
related: [catalog-06-first-party-packages-laravel-mcp-client-web, catalog-06-first-party-packages-laravel-mcp-client-calltool, catalog-06-first-party-packages-laravel-mcp-server-resource]
updated: 2026-12-02
---
# Mcp::registerClient()

## Bản chất

`Mcp::registerClient()` là API được tách riêng từ bài **Laravel MCP: xây server và gọi capabilities**. Context nguồn: **Hai hướng OAuth có tên gọi gần nhau / Laravel MCP Client và nối AI SDK**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mcp::registerClient('inventory', fn () => Client::web(
    config('services.inventory.mcp_url')
));
// Output: named client được đăng ký để resolve lại theo application lifecycle.
```

**Bản chất.** `Mcp::registerClient()` tạo named client/provider seam; credential và endpoint được resolve theo config/factory thay vì hard-code trong từng tool call.

**Khi dùng.** Dùng cho nhiều MCP server hoặc credential policy khác nhau. Với credential per-user/tenant, factory phải lấy actor đã authorize, không giữ token trong singleton lâu sống.

> [!WARNING]
> Khi kiểm tra, client name không cho phép caller đổi tùy ý thành arbitrary URL và token không bị chia giữa tenant; test cache/container scope trong queued agent.

## Khi dùng

Dùng cho nhiều MCP server hoặc credential policy khác nhau. Với credential per-user/tenant, factory phải lấy actor đã authorize, không giữ token trong singleton lâu sống.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Client::web()](./catalog-06-first-party-packages-laravel-mcp-client-web)
- [Client::callTool()](./catalog-06-first-party-packages-laravel-mcp-client-calltool)
- [Server::resource()](./catalog-06-first-party-packages-laravel-mcp-server-resource)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-mcp.md`.
- Bài nguồn: **Laravel MCP: xây server và gọi capabilities**; context: **Hai hướng OAuth có tên gọi gần nhau / Laravel MCP Client và nối AI SDK**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
