---
id: catalog-06-first-party-packages-precognition-pennant-scout-sanctum-within
title: within()
summary: "Tra cứu within(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, within]
related: [catalog-06-first-party-packages-precognition-pennant-scout-sanctum-withheader, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-define]
updated: 2026-12-02
---
# within()

## Bản chất

`within()` là API được tách riêng từ bài **Precognition, Pennant, Scout và Sanctum**. Context nguồn: **Sanctum: SPA cookie hay personal access token / Scout: đồng bộ Eloquent với search engine**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$hits = Article::search($query)
    ->within('articles_'.$tenant->id)
    ->take(20)
    ->get();
// Output: kết quả đến từ search projection/index; tenant filter và authorization vẫn phải được kiểm tra ở app.
```

**Bản chất.** `search()` gửi query tới engine Scout và `within()` chọn index/index alias. Kết quả có thể stale hoặc khác database; search engine không tự kế thừa Eloquent Policy.

**Khi dùng.** Dùng cho full-text/search ranking sau khi tenant/index scope đã rõ. Reconcile index khi model thay đổi và fallback khi engine unavailable.

> [!NOTE]
> Khi kiểm tra, document ngoài tenant không xuất hiện dù search query rộng; test index lag, delete propagation, engine timeout và hydration query budget.

```php
use Laravel\Scout\Searchable;

class Article extends Model
{
    use Searchable;

    public function toSearchableArray(): array
    {
        return [
            'id' => (string) $this->getKey(),
            'title' => $this->title,
            'body' => $this->body,
            'tenant_id' => $this->tenant_id,
        ];
    }

    public function shouldBeSearchable(): bool
    {
        return $this->isPublished();
    }
}

$articles = Article::search($term)
    ->where('tenant_id', $tenant->getKey())
    ->get();
// Output: Scout trả kết quả từ search index; tenant filter và resource authorization vẫn thuộc application.
```

`database` engine phù hợp khi muốn full-text/LIKE không có dịch vụ riêng; engine ngoài hỗ trợ typo tolerance/facets/semantic tùy driver. Collection engine nạp candidates vào PHP, chỉ dành cho test/prototype/dataset rất nhỏ.

- Search index là projection eventual-consistent, không phải nguồn dữ liệu chuẩn. Queue hóa sync cho engine ngoài; sau save, search có thể chưa thấy bản ghi ngay.
- `shouldBeSearchable()` không áp dụng với `database` engine; ở đó filter bằng query database. Gọi `searchable()` trực tiếp trên model/collection có thể override điều kiện này.
- Search engine có thể trả ID/stale document ngoài quyền hiện tại. Áp tenant/filter trong query và authorize/serialize kết quả theo database policy trước khi trả dữ liệu; đừng coi index filter là security boundary duy nhất.
- Dùng `withoutSyncingToSearch()` khi bulk maintenance có chủ đích, sau đó reindex; không quên rằng index sẽ stale.
- `searchable()` trên query import theo chunk; `scout:import`, `scout:flush`, queue và engine-specific sync cần kế hoạch rebuild/rollback, rate limit và monitoring.
- PostgreSQL full-text `searchable()` schema, trigram/GIN và semantic/hybrid search phụ thuộc engine/extensions; đo query plan và relevance trên dữ liệu thật.
- Với Meilisearch, Scout có thể dùng native embedder của engine cho `semantic()`/`hybrid()` bằng embedding driver `meilisearch` và cấu hình `embedder`; khi đó Meilisearch tạo embedding cho document/query. Không trộn corpus được embed bởi model khác nếu chưa xác nhận cùng dimension/semantics, và vẫn áp quyền tenant ở query ứng dụng.
- Typesense hỗ trợ `semantic()`/`hybrid()` với embedding do Laravel AI SDK tạo từ `toSearchableEmbedding()`, embedding native của Typesense hoặc vector đã tính sẵn. Database engine cũng có semantic/hybrid search khi chạy PostgreSQL + `pgvector`; khai báo vector column nullable vì Scout ghi embedding sau khi model persist. `minSimilarity` chỉ khả dụng theo engine; validate backend capability, dimensions, full-text/vector schema và query plan trước khi bật.
- Chỉ bật unique indexing jobs khi muốn gộp job trùng cho cùng model: đăng ký `MakeSearchableUniquely`/`RemoveFromSearchUniquely`; chúng dựa trên cache lock, nên cache store và lock lifecycle là một phần của semantics. Unique dispatch giảm tải queue nhưng không thay việc xử lý eventual consistency hoặc reconcile index.
- `searchIndexShouldBeUpdated()` có thể bỏ reindex khi cột không liên quan đổi; phải tính cả create và các field quan hệ ảnh hưởng document. Sau khi dùng `withoutSyncingToSearch()`, có thể cần reindex/import có kiểm soát vì database và index đã lệch.
- Soft delete mặc định loại model khỏi index; `soft_delete => true` giữ bản ghi với cờ `__soft_deleted`, rồi `withTrashed()`/`onlyTrashed()` thay đổi tập kết quả. Xem đây là quyết định về dữ liệu nhạy cảm/retention, không chỉ là tùy chọn tiện lợi.

## Khi dùng

Dùng cho full-text/search ranking sau khi tenant/index scope đã rõ. Reconcile index khi model thay đổi và fallback khi engine unavailable.

## Khi không dùng

Áp tenant/filter trong query và authorize/serialize kết quả theo database policy trước khi trả dữ liệu; đừng coi index filter là security boundary duy nhất.

## API liên quan

- [withHeader()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-withheader)
- [postJson()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson)
- [Feature::define()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-define)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md`.
- Bài nguồn: **Precognition, Pennant, Scout và Sanctum**; context: **Sanctum: SPA cookie hay personal access token / Scout: đồng bộ Eloquent với search engine**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
