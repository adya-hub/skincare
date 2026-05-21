// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // Assume session is stored in a cookie named 'session'
  const sessionCookie = request.cookies.get('session');
  if (!sessionCookie) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }
  try {
    const session = JSON.parse(decodeURIComponent(sessionCookie.value));
    if (session?.user?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
  } catch {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
