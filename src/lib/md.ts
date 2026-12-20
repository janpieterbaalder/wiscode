import katex from 'katex';
import { Marked } from 'marked';

// Markdown met wiskunde. $…$ = inline, $$…$$ = display.
// Wiskunde wordt eerst vervangen door placeholders zodat Markdown er niet aan komt.

const marked = new Marked({ gfm: true, breaks: false });
const cache = new Map<string, string>();

function renderMath(tex: string, display: boolean): string {
  try {
    return katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'htmlAndMathml' });
  } catch {
    return `<code>${tex}</code>`;
  }
}

export function mathHtml(tex: string, display = false): string {
  return renderMath(tex, display);
}

export function md(src: string, inline = false): string {
  const key = (inline ? 'i:' : 'b:') + src;
  const hit = cache.get(key);
  if (hit) return hit;
  const parts: string[] = [];
  const stash = (html: string) => `\uE000${parts.push(html) - 1}\uE001`;

  let s = src
    // codeblokken eerst beschermen zodat $ in code niet als wiskunde telt
    .replace(/```[\s\S]*?```|`[^`\n]+`/g, (m) => stash(m))
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => stash(`<div class="math-display">${renderMath(tex.trim(), true)}</div>`))
    .replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (_, pre, tex) => pre + stash(renderMath(tex.trim(), false)));

  // Codeblokken terugzetten vóór Markdown (die ze dan correct escapet), wiskunde pas erna.
  s = s.replace(/\uE000(\d+)\uE001/g, (m, i) => {
    const v = parts[Number(i)];
    return v.startsWith('`') ? v : m;
  });

  let html = inline ? (marked.parseInline(s) as string) : (marked.parse(s) as string);
  html = html.replace(/\uE000(\d+)\uE001/g, (_, i) => parts[Number(i)]);
  // Een display-blok mag niet in een <p> staan.
  html = html.replace(/<p>\s*(<div class="math-display">[\s\S]*?<\/div>)\s*<\/p>/g, '$1');
  cache.set(key, html);
  return html;
}
