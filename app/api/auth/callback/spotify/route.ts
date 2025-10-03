import { NextRequest, NextResponse } from 'next/server'
import { exchangeCodeForToken } from '@/lib/spotify-api'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const code = searchParams.get('code')
    const error = searchParams.get('error')

    if (error) {
      console.error('Spotify auth error:', error)
      return NextResponse.redirect(new URL('/?error=auth_failed', request.url))
    }

    if (!code) {
      return NextResponse.redirect(new URL('/?error=no_code', request.url))
    }

    // Exchange code for tokens
    const tokens = await exchangeCodeForToken(code)
    
    // In a real app, you'd store these tokens securely (database, encrypted cookies, etc.)
    // For now, we'll redirect with the access token as a query parameter
    // WARNING: This is not secure for production!
    const redirectUrl = new URL('/', request.url)
    redirectUrl.searchParams.set('access_token', tokens.access_token)
    redirectUrl.searchParams.set('refresh_token', tokens.refresh_token)
    redirectUrl.searchParams.set('expires_in', tokens.expires_in.toString())

    return NextResponse.redirect(redirectUrl)
  } catch (error) {
    console.error('Error in Spotify callback:', error)
    return NextResponse.redirect(new URL('/?error=token_exchange_failed', request.url))
  }
}
