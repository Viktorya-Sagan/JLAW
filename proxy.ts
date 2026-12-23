
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { defaultLocale, isLocale, type Locale } from '@/lib/locales'

function requestHeaders(request: NextRequest, locale: Locale) {
  const headers = new Headers(request.headers)
  headers.set('x-locale', locale)
  headers.set('x-pathname', request.nextUrl.pathname)
  return headers
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const segments = pathname.split('/').filter(Boolean)
  const first = segments[0]

  // Если язык указан в URL
  if (first && isLocale(first)) {
    const rest = segments.slice(1).join('/')
    const url = request.nextUrl.clone()

    // Для языка по умолчанию убираем префикс
    if (first === defaultLocale) {
      url.pathname = rest ? `/${rest}` : '/'
      return NextResponse.redirect(url)
    }

    // Для остальных языков сохраняем URL,
    // но направляем запрос на существующую страницу
    url.pathname = rest ? `/${rest}` : '/'

    return NextResponse.rewrite(url, {
      request: {
        headers: requestHeaders(request, first),
      },
    })
  }

  // Если префикса языка нет, используем язык по умолчанию
  return NextResponse.next({
    request: {
      headers: requestHeaders(request, defaultLocale),
    },
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|.*\\..*).*)'],
}
