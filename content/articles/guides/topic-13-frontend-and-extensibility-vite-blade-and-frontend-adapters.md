---
id: topic-13-frontend-and-extensibility-vite-blade-and-frontend-adapters
title: Vite, Blade và frontend adapters
summary: "Bài viết chuyên sâu về Vite, Blade và frontend adapters: mental model, trade-off, API liên quan và giới hạn áp dụng."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, article, frontend-and-extensibility]
related: [topic-13-frontend-and-extensibility-package-macros-contracts-and-prompts, topic-13-frontend-and-extensibility-prompts-and-cli, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-asset, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-content, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-js-from]
updated: 2026-12-02
---
# Vite, Blade và frontend adapters

## Bảng tổng quan API

| API | Contract | Rủi ro chính |
| --- | --- | --- |
| `Vite::asset()` | Lấy URL asset từ manifest/dev server | Missing manifest/chunk và rolling deploy mismatch |
| `@vite()` | Inject entrypoint/dependency graph vào Blade | Dev server/prod manifest/HMR lifecycle khác nhau |
| `Vite::content()` | Đọc bytes asset để inline | Response size/memory/CSP và cache |
| `@json` / `Js::from()` | Serialize data vào JavaScript context | Escaping không thay authorization/schema allowlist |
| Inertia/Livewire adapter | Frontend state/hydration boundary | Props, navigation, reconnect và browser runtime |

## Asset URL và entrypoint

#### `Vite::asset()`

```php
$scriptUrl = Vite::asset('resources/js/app.js');
return response()->json(['script' => $scriptUrl]);
// Output: URL asset theo manifest/build hash hoặc dev-server configuration.
```

**Bản chất.** `Vite::asset()` tra một asset cụ thể và trả URL. Nó không inject thẻ script/style, không đảm bảo dependency graph và không tự authorize asset path.

**Khi dùng.** Dùng URL trong JSON, header, meta hoặc integration cần một asset cụ thể. Asset key phải nằm trong build contract.

> [!WARNING]
> HTML/manifest/chunk phải cùng deployment window. Rolling deploy xóa chunk cũ quá sớm có thể làm HTML cache nhận 404 dù manifest mới đúng.

#### `@vite()`

```blade
@vite(['resources/css/app.css', 'resources/js/app.js'])
{{-- Output: local dùng dev-server/HMR metadata; production dùng URL từ manifest và inject tags. --}}
```

**Bản chất.** `@vite()` là Blade integration cho entrypoint và dependency graph. Local/prod có lifecycle khác: dev server có thể phục vụ HMR, production đọc manifest/build output.

**Khi dùng.** Dùng trong layout/page entrypoint. Không thay bằng `Vite::asset()` nếu cần CSS/JS graph hoặc HMR.

> [!IMPORTANT]
> Test missing manifest, dev server unavailable, base URL, proxy/TLS và stale HTML trong rolling deploy. Hash chỉ giúp cache-busting khi artifact cũ còn được phục vụ tương thích.

## Inline asset và JavaScript data

#### `Vite::content()`

```php
$inlineCss = Vite::content('resources/css/critical.css');
return response($inlineCss)->header('Content-Type', 'text/css; charset=UTF-8');
// Output: response chứa bytes asset đã build; memory/response size tăng theo file.
```

**Bản chất.** `Vite::content()` đọc nội dung asset để inline/đưa vào response. Nó không tự thêm CSP nonce, không sanitize nội dung và không tối ưu memory cho file lớn.

**Khi dùng.** Dùng cho critical CSS/inline asset nhỏ có policy rõ. Asset lớn nên dùng URL để browser cache riêng.

> [!WARNING]
> Inline content phải tương thích CSP, cache và response size. Không inline asset chứa secret/config nhạy cảm; test missing manifest và memory limit.

#### `Js::from()` và `@json`

```php
$config = Js::from([
    'locale' => app()->getLocale(),
    'csrf' => csrf_token(),
]);
// Output: JavaScript expression được escape/serialize để đưa vào Blade context.
```

**Bản chất.** `Js::from()`/`@json` serialize data cho JavaScript context với escaping phù hợp hơn nối chuỗi thủ công. Chúng không authorize field, validate schema hoặc biến dữ liệu thành secret-safe.

**Khi dùng.** Dùng cho bootstrap data nhỏ đã allowlist; version schema và tách public props khỏi server config.

> [!IMPORTANT]
> Escape chống injection không đồng nghĩa được phép expose field. Test `</script>`, Unicode, null/number type và sensitive-field allowlist; không dùng `{!! !!}` để sửa lỗi serialize.

## Frontend adapter boundary

```php
return Inertia::render('Orders/Show', [
    'order' => OrderResource::make($order),
]);
// Output: server trả page/props contract cho adapter; browser hydration/navigation cần test riêng.
```

Inertia, Livewire và Blade khác nhau về props, hydration, navigation, validation error và reconnect. Backend authorization vẫn chạy ở server; view test chỉ chứng minh render server, không chứng minh browser đã tải chunk hoặc hydrate thành công.

## Flow tham khảo

```php
$assetUrl = Vite::asset('resources/js/app.js');
return response()->json([
    'asset' => $assetUrl,
    'props' => ['locale' => app()->getLocale()],
]);
// Output: asset URL theo build contract và props đã allowlist; browser/provider behavior chưa được chứng minh.
```

## So sánh để chọn API

| Tình huống | Chọn | Vì sao không chọn API khác |
| --- | --- | --- |
| URL của một asset | `Vite::asset()` | Không inject entrypoint/dependency graph |
| Entry point trong Blade | `@vite()` | Có dev-server/prod manifest lifecycle |
| Inline asset nhỏ | `Vite::content()` | Tăng response/memory và cần CSP policy |
| Dữ liệu bootstrap JS | `Js::from()`/`@json` | Không thay authorization/schema allowlist |
| Frontend navigation/state | Inertia/Livewire adapter | Có hydration/reconnect/client contract riêng |

## Giới hạn bằng chứng

- **Static evidence:** asset, inline, serialization và adapter cards được đối chiếu với rule và Laravel docs.
- **Chưa có runtime evidence:** chưa chạy Vite build/dev server, manifest mismatch, rolling deploy, browser hydration, CSP nonce hoặc adapter reconnect.
- **Khi tích hợp:** test manifest/chunk retention, base URL/proxy, CSP, escaped payload, props authorization, browser navigation và hydration.

## Tham khảo

- [Vite Laravel](https://laravel.com/docs/13.x/vite)
- [Blade JavaScript](https://laravel.com/docs/13.x/blade#rendering-json)
- [Inertia Laravel](https://inertiajs.com/server-side-setup)
- Quy ước nguồn và version của repo

## API liên quan

- [Macros, contracts và Laravel Prompts](./topic-13-frontend-and-extensibility-package-macros-contracts-and-prompts)
- [Laravel Prompts và CLI ergonomics](./topic-13-frontend-and-extensibility-prompts-and-cli)
- [Vite::asset()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-asset)
- [@vite()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite)
- [Vite::content()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-content)
- [Js::from()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-js-from)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md`.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Nội dung và snippet được giữ từ catalog, chưa chạy trong ứng dụng này trừ khi bài ghi rõ bằng chứng runtime.
- Bài viết này là lớp tổng quan; các API đơn được tách riêng và được liên kết trong matrix.
