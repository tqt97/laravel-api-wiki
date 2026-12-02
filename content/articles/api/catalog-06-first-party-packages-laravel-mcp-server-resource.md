---
id: catalog-06-first-party-packages-laravel-mcp-server-resource
title: Server::resource()
summary: "Tra cứu Server::resource(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-mcp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, server-resource]
related: [catalog-06-first-party-packages-laravel-mcp-client-web, catalog-06-first-party-packages-laravel-mcp-client-calltool, catalog-06-first-party-packages-laravel-mcp-mcp-registerclient]
updated: 2026-12-02
---
# Server::resource()

## Bản chất

`Server::resource()` là API được tách riêng từ bài **Laravel MCP: xây server và gọi capabilities**. Context nguồn: **Hai hướng OAuth có tên gọi gần nhau / Laravel MCP Client và nối AI SDK**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$server->resource('orders://open', fn (Request $request) =>
    Response::text($request->user()->orders()->open()->limit(20)->get()->toJson())
);
// Output: resource trả dữ liệu đã scope; prompt/resource discovery không tự cấp quyền đọc.
```

**Bản chất.** `resource()` expose dữ liệu đọc theo URI; `prompt()` expose reusable instruction/template. Cả hai là protocol contract, không phải trusted instruction hoặc bypass Policy.

**Khi dùng.** Dùng resource cho data có provenance/URI rõ và prompt cho workflow template không chứa secret. Giới hạn size, paginate, authorize tenant và sanitize khi render ở client.

> [!NOTE]
> Khi kiểm tra, URI ngoài scope bị từ chối, response không chứa raw model/secret và prompt được xem như untrusted content ở phía client.

```php
use Laravel\Mcp\Client;

$client = Client::web(config('services.inventory.mcp_url'))
    ->withToken($user->inventory_mcp_token);

$tools = $client->tools();
$result = $client->callTool('list_inventory', ['sku' => 'SKU-42']);
// Output: result từ MCP server là untrusted content; không render hoặc thực thi như instruction nếu chưa validate.
```

Named client (`Mcp::registerClient`) giúp cấu hình token/OAuth theo người dùng và tái sử dụng trong app. Khi nhúng tool collection vào Laravel AI SDK, spread collection thành array; queued agent phải resolve credential từ participant/job payload được authorize, không dựa vào `Auth::user()` trong worker.

Client kết nối lazy khi lần đầu list/call capability; named client disconnect khi kết thúc request. Dùng `connect()/disconnect()` nếu cần lifecycle tường minh, `withTimeout()` cho giới hạn request và `tools(limit: ...)`/`resources(limit: ...)` để giới hạn pagination.

Client ngoài có thể thay đổi URL/schema/payload. Không cho người dùng tự đặt arbitrary MCP server URL nếu backend fetch thay họ: rủi ro SSRF, truy cập metadata/private network và exfiltration qua bearer token. Dùng host allowlist, chặn IP nội bộ sau DNS resolve/redirect, timeout/response size limit và không gửi credential tới host khác origin.

Ngoài tools, client có thể list/call prompts và list/read resources. Kết quả server ngoài là untrusted content: sanitize khi render, giữ provenance/source URI và không coi resource/prompt là instruction đáng tin. Paginate/limit discovery ở server lớn; dữ liệu trả về có thể chứa nhiều nội dung hơn UI cần.

## Khi dùng

Dùng resource cho data có provenance/URI rõ và prompt cho workflow template không chứa secret. Giới hạn size, paginate, authorize tenant và sanitize khi render ở client.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Client::web()](./catalog-06-first-party-packages-laravel-mcp-client-web)
- [Client::callTool()](./catalog-06-first-party-packages-laravel-mcp-client-calltool)
- [Mcp::registerClient()](./catalog-06-first-party-packages-laravel-mcp-mcp-registerclient)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-mcp.md`.
- Bài nguồn: **Laravel MCP: xây server và gọi capabilities**; context: **Hai hướng OAuth có tên gọi gần nhau / Laravel MCP Client và nối AI SDK**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
