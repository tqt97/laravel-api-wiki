---
id: catalog-14-local-development-tooling-tinker-and-data-inspection-db-transaction
title: DB::transaction()
summary: "Tra cứu DB::transaction(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/tinker-and-data-inspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, db-transaction]
related: [catalog-14-local-development-tooling-tinker-and-data-inspection-app-environment, catalog-14-local-development-tooling-tinker-and-data-inspection-db-connection-getdatabasename, catalog-14-local-development-tooling-tinker-and-data-inspection-model-query]
updated: 2026-12-02
---
# DB::transaction()

## Bản chất

`DB::transaction()` là API được tách riêng từ bài **Tinker và data inspection an toàn**. Context nguồn: **Environment và connection evidence / Query và rollback boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class PreviewRollback extends RuntimeException {}
$preview = null;

try {
    DB::transaction(function () use ($id, &$preview): void {
        $user = User::query()->lockForUpdate()->findOrFail($id);
        $user->update(['last_seen_at' => now()]);
        $preview = $user->fresh()->only(['id', 'last_seen_at']);
        throw new PreviewRollback;
    });
} catch (PreviewRollback) {
    // Cố ý throw để transaction manager rollback DB mutation.
}
// Output: preview được tạo trong transaction; mutation DB bị rollback bởi exception.
```

**Bản chất.** `DB::transaction()` quản lý commit/rollback trên connection hiện tại. Nó không hoàn tác email, HTTP, file, queue đã dispatch hoặc side effect của connection khác.

**Khi dùng.** Dùng để thử mutation an toàn trên fixture; để exception đi ra cho transaction manager xử lý, không gọi rollback thủ công rồi tiếp tục callback.

> [!IMPORTANT]
> Transaction không phải undo toàn hệ thống. Test connection, nested transaction/savepoint và external side effect riêng; production use case cần outbox/after-commit khi phù hợp.

## Khi dùng

Dùng để thử mutation an toàn trên fixture; để exception đi ra cho transaction manager xử lý, không gọi rollback thủ công rồi tiếp tục callback.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [app()->environment()](./catalog-14-local-development-tooling-tinker-and-data-inspection-app-environment)
- [DB::connection()->getDatabaseName()](./catalog-14-local-development-tooling-tinker-and-data-inspection-db-connection-getdatabasename)
- [Model::query()](./catalog-14-local-development-tooling-tinker-and-data-inspection-model-query)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/tinker-and-data-inspection.md`.
- Bài nguồn: **Tinker và data inspection an toàn**; context: **Environment và connection evidence / Query và rollback boundary**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
