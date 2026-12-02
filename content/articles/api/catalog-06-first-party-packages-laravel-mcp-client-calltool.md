---
id: catalog-06-first-party-packages-laravel-mcp-client-calltool
title: Client::callTool()
summary: "Tra cứu Client::callTool(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-mcp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, client-calltool]
related: [catalog-06-first-party-packages-laravel-mcp-client-web, catalog-06-first-party-packages-laravel-mcp-mcp-registerclient, catalog-06-first-party-packages-laravel-mcp-server-resource]
updated: 2026-12-02
---
# Client::callTool()

## Bản chất

`Client::callTool()` là API được tách riêng từ bài **Laravel MCP: xây server và gọi capabilities**. Context nguồn: **Hai hướng OAuth có tên gọi gần nhau / Laravel MCP Client và nối AI SDK**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Laravel\Mcp\Client;

$client = Client::web(config('services.inventory.mcp_url'))
    ->withToken($user->inventory_mcp_token);

$tools = $client->tools();
$result = $client->callTool('list_inventory', ['sku' => 'SKU-42']);
// Output: client discover tools rồi gọi list_inventory với token đã allowlist host; timeout/response limit vẫn cần áp dụng.
```

**Bản chất.** Named client (`Mcp::registerClient`) giúp cấu hình token/OAuth theo người dùng và tái sử dụng trong app. Khi nhúng tool collection vào Laravel AI SDK, spread collection thành array; queued agent phải resolve credential từ participant/job payload được authorize, không dựa vào `Auth::user()` trong worker.

**Khi dùng.** Dùng `Client::web()` cho MCP server remote đã allowlist; gọi `callTool()` sau khi actor/tenant đã authorize và giới hạn timeout, pagination, response bytes.

> [!NOTE]
> Khi kiểm tra, credential được resolve theo actor/tenant và URL allowlist; không gửi bearer token tới arbitrary MCP host.

## Khi dùng

Dùng `Client::web()` cho MCP server remote đã allowlist; gọi `callTool()` sau khi actor/tenant đã authorize và giới hạn timeout, pagination, response bytes.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Client::web()](./catalog-06-first-party-packages-laravel-mcp-client-web)
- [Mcp::registerClient()](./catalog-06-first-party-packages-laravel-mcp-mcp-registerclient)
- [Server::resource()](./catalog-06-first-party-packages-laravel-mcp-server-resource)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-mcp.md`.
- Bài nguồn: **Laravel MCP: xây server và gọi capabilities**; context: **Hai hướng OAuth có tên gọi gần nhau / Laravel MCP Client và nối AI SDK**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
