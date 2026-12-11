import { buildLlmsTxt } from '../../src/lib/agent-content';

// https://llmstxt.org – a Markdown summary of the site for AI agents.
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
