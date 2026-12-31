import { NextResponse } from 'next/server';

// Redirecionamentos exatos (case-sensitive) das URLs antigas para evitar loop no Next.js
const CASE_SENSITIVE_REDIRECTS = {
  '/Produtos/calhas': '/produtos/calhas',
  '/Produtos/rufos': '/produtos/rufos',
};

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const target = CASE_SENSITIVE_REDIRECTS[pathname];

  if (target) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/Produtos/:path*'],
};
