import type { SectionHeading } from '../app/types';

type TableOfContentsProps = {
  headings: SectionHeading[];
  activeSectionId: string;
  onSelect: (id: string) => void;
  tags: string[];
  onTagFilter: (tag: string) => void;
};

export function TableOfContents({
  headings,
  activeSectionId,
  onSelect,
  tags,
  onTagFilter,
}: TableOfContentsProps) {
  return (
    <aside className="toc">
      <div className="toc-title">
        TRONG BÀI VIẾT <span>ON THIS PAGE</span>
      </div>
      <nav>
        {headings.map((heading) => (
          <a
            className={activeSectionId === heading.id ? 'active' : ''}
            href={`#${heading.id}`}
            key={heading.id}
            onClick={(event) => {
              event.preventDefault();
              onSelect(heading.id);
            }}
          >
            {heading.title}
          </a>
        ))}
      </nav>
      <div className="toc-note">
        <span>◎</span>
        <p>Đọc theo tình huống để tìm đúng API — không chỉ nhớ tên hàm.</p>
      </div>
      <div className="all-tags">
        <div>CHỦ ĐỀ KHÁC</div>
        {tags.map((tag) => (
          <button key={tag} onClick={() => onTagFilter(tag)}>
            {tag}
          </button>
        ))}
      </div>
    </aside>
  );
}
