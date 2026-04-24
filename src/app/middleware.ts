import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const locales = ['th', 'en', 'zh']
const defaultLocale = 'th'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // เช็กว่า URL ปัจจุบันมีภาษา (th, en, zh) อยู่แล้วหรือยัง
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return // ถ้ามีอยู่แล้วให้ผ่านไปได้เลย

  // ถ้ายังไม่มี ให้เติมภาษา default (/th) เข้าไป
  request.nextUrl.pathname = `/${defaultLocale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

// กำหนดว่าให้ Middleware ทำงานกับทุก URL ยกเว้นไฟล์ระบบของ Next.js และรูปภาพ
export const config = {
  matcher: [
    '/((?!_next|api|favicon.ico).*)',
  ],
}