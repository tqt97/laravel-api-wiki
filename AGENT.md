# Repository Agent Guide

## Mission
Maintain a fast, accurate, Vietnamese-first reference wiki for Laravel, PHP and later other languages. Each entry should let a developer choose an API correctly, understand its semantics and avoid common failures. Accuracy and distinctions between similarly named APIs outrank article count.

## Source of truth
- Articles live in `content/articles/*.md` and are the canonical content source.
- UI metadata is parsed from YAML-like frontmatter in `src/content/index.ts`; keep fields and parser conventions synchronized.
- `docs/CONTENT_RULES.md` governs article quality. `docs/ARTICLE_TEMPLATE.md` is the required starting point for new entries.
- Update `CHANGELOG.md` for user-visible changes and `docs/INFORMATION_ARCHITECTURE.md` when navigation/taxonomy changes.

## Hard requirements for content
- State the exact owner/API surface (for example Collection vs Eloquent Builder), source package, version range, return behavior, and failure behavior.
- Give a minimal, coherent PHP example with output or exception behavior. Mark pseudocode explicitly.
- Explain where work occurs (PHP memory, DB, filesystem, network), ordering, side effects, and material performance implications.
- Include when to use, when not to use, close alternatives, pitfalls and related entries.
- Cite official docs or source paths in the article; avoid unsupported claims and invented methods.
- Never present same-named APIs from different classes as semantically interchangeable.
- Keep prose concise, Vietnamese, technically precise, and understandable without surrounding articles.

## Hard requirements for implementation
- Preserve static, client-side article loading and local search unless an ADR documents a reason to change it.
- Avoid adding runtime network calls or large UI libraries without measuring their value.
- Keep semantic HTML, keyboard access, focus visibility, reduced-motion support and responsive behavior.
- Sanitize HTML produced from content before rendering; keep DOMPurify or equivalent reviewed sanitizer in the rendering path.
- Keep bundle and search-index growth visible; lazy-load long-form article bodies if the library grows substantially.
- Add or update docs and changelog for behavior changes.

## Workflow
1. Read this guide, relevant `docs/` standards and current article before editing.
2. Confirm API claims against official docs/source for declared versions.
3. Make the smallest cohesive change and preserve established metadata fields.
4. Run `npm run lint` and `npm run build` after implementation changes; do not claim success unless executed.
5. Review generated output, links, mobile layout and search behavior when UI/content indexing changes.
6. Summarize changed files, verification, and unresolved limitations.

## Do not
- Inflate article count with shallow paraphrases of API references.
- Claim an API exists across versions without checking compatibility.
- Treat `null`, false, empty string, missing rows and exceptions as equivalent.
- publish secrets, private data, credentials, or real production identifiers.
