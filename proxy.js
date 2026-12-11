import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { hasMarkdownPage } from './src/lib/agent-content';

const ALLOWED_ORIGINS = [
  'https://www.multigympremium.com',
  'https://multigympremium.com',
  'http://localhost:3000',
  'http://localhost:3001',
];

// Public, read-only, unauthenticated endpoints that any origin may call (AI agents / MCP clients).
const PUBLIC_API_PATHS = ['/api/mcp'];

function isValidToken(token) {
  if (!token || !process.env.JWT_SECRET) return false;
  try {
    jwt.verify(token, process.env.JWT_SECRET);
    return true;
  } catch {
    return false;
  }
}

function wantsMarkdown(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  return (request.headers.get('accept') || '').toLowerCase().includes('text/markdown');
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const origin = request.headers.get('origin');

  // 1. CORS Preflight & Security Headers for /api/ routes
  if (pathname.startsWith('/api/')) {
    if (PUBLIC_API_PATHS.includes(pathname)) {
      const publicCors = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version',
        'Access-Control-Max-Age': '86400',
      };
      if (request.method === 'OPTIONS') return new NextResponse(null, { status: 204, headers: publicCors });
      const response = NextResponse.next();
      for (const [key, value] of Object.entries(publicCors)) response.headers.set(key, value);
      return response;
    }

    const isAllowedOrigin = ALLOWED_ORIGINS.includes(origin) || !origin;
    const corsOrigin = isAllowedOrigin ? (origin || 'https://www.multigympremium.com') : 'https://www.multigympremium.com';

    // OPTIONS preflight response
    if (request.method === 'OPTIONS') {
      return new NextResponse(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': corsOrigin,
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Date, X-Api-Version',
          'Access-Control-Allow-Credentials': 'true',
          'Access-Control-Max-Age': '86400',
        },
      });
    }

    const response = NextResponse.next();
    response.headers.set('Access-Control-Allow-Origin', corsOrigin);
    response.headers.set('Access-Control-Allow-Credentials', 'true');
    return response;
  }

  // 2. Protect all /dashboard routes
  if (pathname.startsWith('/dashboard')) {
    const token = request.cookies.get('token')?.value;
    if (!isValidToken(token)) {
      const loginUrl = new URL('/webadmin', request.url);
      loginUrl.searchParams.set('from', pathname);
      const response = NextResponse.redirect(loginUrl);
      if (token) response.cookies.delete('token');
      return response;
    }
    return NextResponse.next();
  }

  // 3. Redirect logged-in users trying to access /webadmin
  if (pathname === '/webadmin') {
    if (isValidToken(request.cookies.get('token')?.value)) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    return NextResponse.next();
  }

  // 4. Markdown for agents: `Accept: text/markdown` on a page that has a Markdown version.
  if (wantsMarkdown(request) && hasMarkdownPage(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = '/api/agent-markdown';
    url.search = `?path=${encodeURIComponent(pathname)}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/:path*',
    '/dashboard/:path*',
    '/webadmin',
    // Pages (for Markdown negotiation). Skips Next internals and files with an extension.
    '/((?!_next/|api/|.*\\.[A-Za-z0-9]+$).*)',
  ],
};
