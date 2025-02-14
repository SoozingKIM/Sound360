import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en', 'ko'],
  defaultLocale: 'ko',
});

export const config = {
  // API 라우트는 제외하도록 수정
  matcher: ['/((?!api|_next|.*\\.).*)']
}; 