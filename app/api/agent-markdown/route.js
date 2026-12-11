import { buildMarkdownPage, estimateTokens } from '../../../src/lib/agent-content';

// Markdown representation of a page. proxy.js rewrites page requests that send
// `Accept: text/markdown` here, with the original path in `?path=`.
export function GET(request) {
  const path = new URL(request.url).searchParams.get('path') || '/';
  const markdown = buildMarkdownPage(path);

  if (!markdown) {
    return new Response('No Markdown version of this page.\n', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'x-markdown-tokens': String(estimateTokens(markdown)),
      Vary: 'Accept',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
