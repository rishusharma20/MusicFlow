'use client'

import { useEffect, useRef, useState } from 'react'

interface SpotifyWebPlaybackProps {
  token: string
  onPlayerReady?: (player: Spotify.Player) => void
  onPlayerStateChanged?: (state: Spotify.PlaybackState) => void
}

declare global {
  interface Window {
    Spotify: any
    onSpotifyWebPlaybackSDKReady: () => void
  }
}

export function SpotifyWebPlayback({ token, onPlayerReady, onPlayerStateChanged }: SpotifyWebPlaybackProps) {
  const [player, setPlayer] = useState<Spotify.Player | null>(null)
  const [deviceId, setDeviceId] = useState<string | null>(null)
  const [isReady, setIsReady] = useState(false)
  const scriptLoaded = useRef(false)

  useEffect(() => {
    if (scriptLoaded.current) return

    // Load Spotify Web Playback SDK
    const script = document.createElement('script')
    script.src = 'https://sdk.scdn.co/spotify-player.js'
    script.async = true
    document.body.appendChild(script)

    window.onSpotifyWebPlaybackSDKReady = () => {
      const spotifyPlayer = new window.Spotify.Player({
        name: 'MusicFlow Player',
        getOAuthToken: (cb: (token: string) => void) => {
          cb(token)
        },
        volume: 0.5,
      })

      // Ready
      spotifyPlayer.addListener('ready', ({ device_id }: { device_id: string }) => {
        console.log('Ready with Device ID', device_id)
        setDeviceId(device_id)
        setIsReady(true)
        onPlayerReady?.(spotifyPlayer)
      })

      // Not Ready
      spotifyPlayer.addListener('not_ready', ({ device_id }: { device_id: string }) => {
        console.log('Device ID has gone offline', device_id)
        setIsReady(false)
      })

      // Player state changed
      spotifyPlayer.addListener('player_state_changed', (state: Spotify.PlaybackState) => {
        if (!state) return
        onPlayerStateChanged?.(state)
      })

      // Error handling
      spotifyPlayer.addListener('initialization_error', ({ message }: { message: string }) => {
        console.error('Failed to initialize:', message)
      })

      spotifyPlayer.addListener('authentication_error', ({ message }: { message: string }) => {
        console.error('Failed to authenticate:', message)
      })

      spotifyPlayer.addListener('account_error', ({ message }: { message: string }) => {
        console.error('Failed to validate Spotify account:', message)
      })

      spotifyPlayer.addListener('playback_error', ({ message }: { message: string }) => {
        console.error('Failed to perform playback:', message)
      })

      // Connect to the player
      spotifyPlayer.connect()

      setPlayer(spotifyPlayer)
    }

    scriptLoaded.current = true

    return () => {
      if (player) {
        player.disconnect()
      }
    }
  }, [token, onPlayerReady, onPlayerStateChanged])

  // Transfer playback to this device
  const transferPlayback = async () => {
    if (!deviceId) return

    try {
      const response = await fetch('https://api.spotify.com/v1/me/player', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          device_ids: [deviceId],
          play: false,
        }),
      })

      if (response.ok) {
        console.log('Playback transferred to this device')
      }
    } catch (error) {
      console.error('Failed to transfer playback:', error)
    }
  }

  // Play a track
  const playTrack = async (trackUri: string) => {
    if (!deviceId) return

    try {
      const response = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          uris: [trackUri],
        }),
      })

      if (response.ok) {
        console.log('Track started playing')
      }
    } catch (error) {
      console.error('Failed to play track:', error)
    }
  }

  // Pause playback
  const pausePlayback = async () => {
    if (!deviceId) return

    try {
      const response = await fetch('https://api.spotify.com/v1/me/player/pause', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        console.log('Playback paused')
      }
    } catch (error) {
      console.error('Failed to pause playback:', error)
    }
  }

  // Resume playback
  const resumePlayback = async () => {
    if (!deviceId) return

    try {
      const response = await fetch('https://api.spotify.com/v1/me/player/play', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        console.log('Playback resumed')
      }
    } catch (error) {
      console.error('Failed to resume playback:', error)
    }
  }

  return {
    player,
    deviceId,
    isReady,
    transferPlayback,
    playTrack,
    pausePlayback,
    resumePlayback,
  }
}
