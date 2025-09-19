import { NextRequest, NextResponse } from 'next/server'
import { generateSpotifyAuthUrl } from '@/lib/spotify-api'

export async function GET(request: NextRequest) {
  try {
    const authUrl = generateSpotifyAuthUrl()
    return NextResponse.redirect(authUrl)
  } catch (error) {
    console.error('Error generating Spotify auth URL:', error)
    return NextResponse.json(
      { error: 'Failed to generate authentication URL' },
      { status: 500 }
    )
  }
}
