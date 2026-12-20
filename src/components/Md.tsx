import { memo } from 'react';
import { md } from '../lib/md';

function MdImpl({ src, inline = false, className }: { src: string; inline?: boolean; className?: string }) {
  const html = md(src, inline);
  return inline
    ? <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
    : <div className={className ?? 'prose'} dangerouslySetInnerHTML={{ __html: html }} />;
}
export const Md = memo(MdImpl);
