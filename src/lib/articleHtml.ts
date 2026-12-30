// Turns a guide's stored HTML into what the page shows: an id on every section
// title (for the "On this page" list) and a scroll box around every table, so
// a wide table never makes a phone page slide sideways.

const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#39;|&rsquo;/g, '’')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

export function renderArticle(content: string): { html: string; toc: { id: string; title: string }[] } {
  const toc: { id: string; title: string }[] = [];
  const html = content
    .replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
      const id = `s${toc.length + 1}`;
      toc.push({ id, title: plain(inner) });
      return `<h2 id="${id}">${inner}</h2>`;
    })
    .replace(/<table>/g, '<div class="scroll" tabindex="0" role="group" aria-label="Table"><table>')
    .replace(/<\/table>/g, '</table></div>');
  return { html, toc };
}

/** Everything a guide says, in one lower-case line, for the search box. */
export const articleText = (content: string): string => plain(content).toLowerCase();
