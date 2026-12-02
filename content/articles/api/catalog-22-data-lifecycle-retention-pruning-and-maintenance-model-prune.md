---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune
title: model:prune
summary: "Tra cứu model:prune: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, model-prune]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend, catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable-2]
updated: 2026-12-02
---
# model:prune

## Bản chất

`model:prune` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Mô hình data lifecycle / Prunable models**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan model:prune --model='App\\Models\\AuditLog'
# Output: command chạy lifecycle prune cho model đã chỉ định; output/count cần được lưu cùng run ID.
```

**Bản chất.** `model:prune` là orchestration command gọi candidate query và thực hiện prune theo semantics `Prunable`/`MassPrunable` của model. Nó không tự biết legal approval, external cleanup hay backup policy của domain.

**Khi dùng.** Chạy qua scheduler với lock/overlap control, giới hạn scope và log số lượng/range. Tách command theo retention class hoặc tenant khi policy không đồng nhất; không chạy một job vô hạn trong request.

> [!IMPORTANT]
> Mỗi run phải có run ID, candidate/deleted/failed count và exit status; command crash giữa batch phải resume/reconcile được mà không lặp external side effect.

## Khi dùng

Chạy qua scheduler với lock/overlap control, giới hạn scope và log số lượng/range. Tách command theo retention class hoặc tenant khi policy không đồng nhất; không chạy một job vô hạn trong request.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [prunable()](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable)
- [model:prune --pretend](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend)
- [Prunable](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable-2)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md`.
- Bài nguồn: **Retention, pruning và maintenance**; context: **Mô hình data lifecycle / Prunable models**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
