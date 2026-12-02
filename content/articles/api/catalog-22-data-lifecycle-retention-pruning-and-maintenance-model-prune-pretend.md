---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend
title: model:prune --pretend
summary: "Tra cứu model:prune --pretend: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, model-prune-pretend]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune, catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable-2]
updated: 2026-12-02
---
# model:prune --pretend

## Bản chất

`model:prune --pretend` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Mô hình data lifecycle / Prunable models**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan model:prune --model='App\\Models\\AuditLog' --pretend
# Output: ước lượng số model đủ điều kiện; không được coi là snapshot lock cho lần chạy thật.
```

**Bản chất.** `--pretend` hỗ trợ review candidate volume trước mutation. Trong lúc giữa pretend và thực thi, dữ liệu có thể insert/update/legal hold thay đổi.

**Khi dùng.** Dùng trong deploy/runbook approval, so sánh count theo tenant/class và phát hiện predicate quá rộng. Nếu cần guarantee chính xác, claim candidate trong transaction/batch có trạng thái thay vì dựa vào count pretend.

> [!NOTE]
> Pretend phải tạo evidence để review nhưng không mutate row hay external artifact. Count thay đổi trước run thật là race dự kiến, không phải snapshot lock.

## Khi dùng

Dùng trong deploy/runbook approval, so sánh count theo tenant/class và phát hiện predicate quá rộng. Nếu cần guarantee chính xác, claim candidate trong transaction/batch có trạng thái thay vì dựa vào count pretend.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [prunable()](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable)
- [model:prune](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune)
- [Prunable](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable-2)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md`.
- Bài nguồn: **Retention, pruning và maintenance**; context: **Mô hình data lifecycle / Prunable models**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
