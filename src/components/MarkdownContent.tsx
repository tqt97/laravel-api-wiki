import DOMPurify from 'dompurify';
import type { MouseEvent } from 'react';

export function MarkdownContent({ html }: { html: string }) {
  const handleClick = async (event: MouseEvent<HTMLDivElement>) => {
    const copyButton = (event.target as HTMLElement).closest<HTMLButtonElement>('.code-copy');
    if (!copyButton) return;
    const code = copyButton.closest('.code-block')?.querySelector('code')?.textContent ?? '';
    try {
      await navigator.clipboard.writeText(code);
      copyButton.classList.add('copied');
      copyButton.innerHTML = '<span class="copy-success"><span>✓</span> Copied</span>';
      window.setTimeout(() => {
        copyButton.classList.remove('copied');
        copyButton.innerHTML = '<span>Copy</span>';
      }, 1600);
    } catch {
      copyButton.innerHTML = '<span>Chọn mã</span>';
      window.setTimeout(() => {
        copyButton.innerHTML = '<span>Copy</span>';
      }, 1600);
    }
  };

  return (
    <div
      className="markdown-body"
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }}
    />
  );
}
