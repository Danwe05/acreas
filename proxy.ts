import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';

export default function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Public routes that don't require authentication
  const isPublicRoute = pathname.startsWith('/api/auth/login') || 
                        pathname === '/admin/login';

  // Protected admin routes
  const isProtectedRoute = pathname.startsWith('/admin') && 
                           pathname !== '/admin/login';

  // If accessing protected route without token, redirect to login
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/admin/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  // If accessing protected route, verify token
  if (isProtectedRoute && token) {
    const payload = verifyToken(token);
    
    if (!payload) {
      // Invalid token, redirect to login
      const loginUrl = new URL('/admin/login', request.url);
      const response = NextResponse.redirect(loginUrl);
      
      // Clear invalid token
      response.cookies.delete('token');
      return response;
    }
  }

  // If accessing login page while authenticated, redirect to dashboard
  if (pathname === '/admin/login' && token) {
    const payload = verifyToken(token);
    
    if (payload) {
      const dashboardUrl = new URL('/admin/dashboard', request.url);
      return NextResponse.redirect(dashboardUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/auth/:path*'
  ]
};