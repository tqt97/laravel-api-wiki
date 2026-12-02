---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherevectordistancelessthan
title: whereVectorDistanceLessThan()
summary: "Tra cứu whereVectorDistanceLessThan(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherevectordistancelessthan]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereVectorDistanceLessThan()

## Bản chất

`whereVectorDistanceLessThan()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$matches = Document::query()
    ->where('tenant_id', $tenantId)
    ->whereVectorSimilarTo('embedding', $queryVector, minSimilarity: 0.82)
    ->limit(10)
    ->get(['id', 'title']);
// Output: document gần vector truy vấn; ACL/tenant filter vẫn do query định nghĩa.
```

**Bản chất.** `whereVectorSimilarTo()` tạo predicate/ranking theo metric vector của driver; `selectVectorDistance()` và `orderByVectorDistance()` làm việc theo distance. Đây là retrieval signal, không phải authorization.

**Khi dùng.** Dùng khi column, dimension, index và embedding provider đã thống nhất; lọc tenant/ACL trước khi rerank và đặt tie-breaker nếu cần pagination ổn định.


`whereVectorSimilarTo()` lọc theo cosine similarity và mặc định sắp xếp gần nhất trước; `minSimilarity` nằm trong `[0.0, 1.0]`, với `1.0` là giống hệt. Có thể truyền `order: false` nếu muốn tự chọn thứ tự khác, nhưng khi đó hãy tự thêm tie-breaker ổn định (`created_at`, khóa chính) nếu phân trang/độ lặp kết quả quan trọng. Query Builder còn có `selectVectorDistance()`, `whereVectorDistanceLessThan()` và `orderByVectorDistance()` để chọn theo **distance** thay vì similarity; không đảo ngưỡng similarity thành distance mà chưa kiểm tra metric/driver.


Laravel hỗ trợ vector column/query trên PostgreSQL với `pgvector` và MariaDB 11.7+. Dimension phải khớp embedding model ở cả ingest/query; vector index mặc định dùng cosine distance. Kiểm tra extension, index operator class/plan và migration trên engine production. Nếu truyền plain text thay vì vector, Laravel có thể gọi Laravel AI SDK để tạo embedding—điều đó thêm provider dependency, latency, chi phí và khả năng gửi nội dung ra ngoài; trong đường request quan trọng, cân nhắc tạo embedding tường minh trước và truyền vector.

Đặt tenant/authorization filters trong cùng query và vẫn authorize record trước khi trả nội dung. Vector similarity chỉ là xếp hạng retrieval, không phải quyền truy cập hay bằng chứng nguồn đúng; cân nhắc lọc ACL trước khi rerank và giới hạn candidate count.

> [!WARNING]
> Không suy ra distance threshold từ similarity threshold bằng phép đảo số học; metric, normalization và driver quyết định semantics thực tế.

## Khi dùng

Dùng khi column, dimension, index và embedding provider đã thống nhất; lọc tenant/ACL trước khi rerank và đặt tie-breaker nếu cần pagination ổn định.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
