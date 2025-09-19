'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Music, LogOut, Loader2 } from 'lucide-react'

interface SpotifyAuthProps {
  onAuthSuccess?: (accessToken: string) => void
  onAuthError?: (error: string) => void
}

export function SpotifyAuth({ onAuthSuccess, onAuthError }: SpotifyAuthProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [accessToken, setAccessToken] = useState<string | null>(null)

  useEffect(() => {
    // Check if we have tokens in URL params (from OAuth callback)
    const urlParams = new URLSearchParams(window.location.search)
    const token = urlParams.get('access_token')
    const error = urlParams.get('error')

    if (token) {
      setAccessToken(token)
      setIsAuthenticated(true)
      onAuthSuccess?.(token)
      
      // Clean up URL
      const newUrl = window.location.pathname
      window.history.replaceState({}, document.title, newUrl)
    } else if (error) {
      onAuthError?.(error)
    }

    // Check if we have a token in localStorage (for persistence)
    const storedToken = localStorage.getItem('spotify_access_token')
    if (storedToken) {
      setAccessToken(storedToken)
      setIsAuthenticated(true)
    }
  }, [onAuthSuccess, onAuthError])

  const handleLogin = async () => {
    setIsLoading(true)
    try {
      // Redirect to our Spotify auth endpoint
      window.location.href = '/api/auth/spotify'
    } catch (error) {
      console.error('Login error:', error)
      onAuthError?.('Failed to initiate login')
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    setAccessToken(null)
    setIsAuthenticated(false)
    localStorage.removeItem('spotify_access_token')
    localStorage.removeItem('spotify_refresh_token')
  }

  const handleAuthSuccess = (token: string) => {
    setAccessToken(token)
    setIsAuthenticated(true)
    localStorage.setItem('spotify_access_token', token)
    onAuthSuccess?.(token)
  }

  if (isAuthenticated) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 text-green-600">
          <Music className="h-4 w-4" />
          <span className="text-sm font-medium">Connected to Spotify</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className="h-8"
        >
          <LogOut className="h-3 w-3 mr-1" />
          Disconnect
        </Button>
      </div>
    )
  }

  return (
    <Button
      onClick={handleLogin}
      disabled={isLoading}
      className="bg-green-600 hover:bg-green-700 text-white"
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
      ) : (
        <Music className="h-4 w-4 mr-2" />
      )}
      {isLoading ? 'Connecting...' : 'Connect Spotify'}
    </Button>
  )
}
