import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export async function middleware(request: NextRequest) {
   const token= await getToken({req:request})


if(token){

  if(request.nextUrl.pathname=='/login'||request.nextUrl.pathname=='/register'){
      return NextResponse.redirect(new URL('/', request.url))

  }else
    return NextResponse.next()
}

else{
  if(request.nextUrl.pathname=='/friends'||request.nextUrl.pathname=='/'||request.nextUrl.pathname=='/BookMarked'||request.nextUrl.pathname=='/HomeFeed'||request.nextUrl.pathname.includes('/profile')){
          return NextResponse.redirect(new URL('/login', request.url))

  }else

    return NextResponse.next()

}
}
 
export const config = {
  matcher: ['/login','/register','/friends','/BookMarked','/profile','/HomeFeed','/']
}
//'/cart','/products/:path*','/wishlist'