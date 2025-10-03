"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Minimize2,
  Maximize2,
  Heart,
  MoreHorizontal,
<<<<<<< HEAD
=======
  Search,
  Loader2,
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
} from "lucide-react"
import { cn } from "@/lib/utils"
import AlbumArt from "./album-art"
import Playlist from "./playlist"
import Visualizer from "./visualizer"
import { WebGLShader } from "@/components/ui/web-gl-shader"
<<<<<<< HEAD

// Dummy playlist data
const playlist = [
  {
    id: 1,
    title: "Shattered Reality",
    artist: "Neon Sonic",
    duration: "3:42",
    albumArt: "/abstract-neon-album-cover.jpg",
  },
  {
    id: 2,
    title: "Digital Dreams",
    artist: "Cyber Wave",
    duration: "4:15",
    albumArt: "/cyberpunk-digital-album-cover.jpg",
  },
  {
    id: 3,
    title: "Electric Pulse",
    artist: "Voltage",
    duration: "3:28",
    albumArt: "/electric-pulse-album-cover.jpg",
  },
  {
    id: 4,
    title: "Midnight Frequency",
    artist: "Dark Synth",
    duration: "5:03",
    albumArt: "/dark-synthwave-album-cover.jpg",
  },
  {
    id: 5,
    title: "Neon Nights",
    artist: "Retro Future",
    duration: "3:56",
    albumArt: "/neon-nights-retro-album-cover.jpg",
  },
]

interface MusicPlayerProps {
  onBackToHome?: () => void
}

export default function MusicPlayer({ onBackToHome }: MusicPlayerProps) {
=======
import { getTopTracks, searchTracks, convertSpotifyTrackToSong } from "@/lib/spotify-api"
import { SpotifyWebPlayback } from "./spotify-web-playback"

interface MusicPlayerProps {
  onBackToHome?: () => void
  spotifyToken?: string | null
}

interface Song {
  id: number
  title: string
  artist: string
  duration: string
  albumArt: string
  audioUrl?: string
  spotifyId?: string
  spotifyUrl?: string
}

export default function MusicPlayer({ onBackToHome, spotifyToken }: MusicPlayerProps) {
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState([75])
  const [isMuted, setIsMuted] = useState(false)
  const [isShuffled, setIsShuffled] = useState(false)
  const [repeatMode, setRepeatMode] = useState(0) // 0: off, 1: all, 2: one
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isMiniMode, setIsMiniMode] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
<<<<<<< HEAD

  const progressRef = useRef<HTMLDivElement>(null)
  const track = playlist[currentTrack]
  const totalDuration =
    Number.parseInt(track.duration.split(":")[0]) * 60 + Number.parseInt(track.duration.split(":")[1])

  // Simulate progress
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
=======
  const [playlist, setPlaylist] = useState<Song[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [useSpotifyData, setUseSpotifyData] = useState(false)
  const [audioError, setAudioError] = useState<string | null>(null)
  const [useSpotifySDK, setUseSpotifySDK] = useState(false)
  const [currentTrackInfo, setCurrentTrackInfo] = useState<any>(null)

  const progressRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const track = playlist[currentTrack] || { title: "No Track", artist: "Unknown", duration: "0:00", albumArt: "/placeholder.svg" }
  const totalDuration =
    Number.parseInt(track.duration.split(":")[0]) * 60 + Number.parseInt(track.duration.split(":")[1])

  // Load Spotify data on component mount
  useEffect(() => {
    loadSpotifyTracks()
  }, [spotifyToken])

  // Load Spotify tracks
  const loadSpotifyTracks = async () => {
    if (!spotifyToken) {
      // Fallback to dummy data if no Spotify token
      const dummyPlaylist: Song[] = [
        {
          id: 1,
          title: "Shattered Reality",
          artist: "Neon Sonic",
          duration: "3:42",
          albumArt: "/abstract-neon-album-cover.jpg",
        },
        {
          id: 2,
          title: "Digital Dreams",
          artist: "Cyber Wave",
          duration: "4:15",
          albumArt: "/cyberpunk-digital-album-cover.jpg",
        },
        {
          id: 3,
          title: "Electric Pulse",
          artist: "Voltage",
          duration: "3:28",
          albumArt: "/electric-pulse-album-cover.jpg",
        },
        {
          id: 4,
          title: "Midnight Frequency",
          artist: "Dark Synth",
          duration: "5:03",
          albumArt: "/dark-synthwave-album-cover.jpg",
        },
        {
          id: 5,
          title: "Neon Nights",
          artist: "Retro Future",
          duration: "3:56",
          albumArt: "/neon-nights-retro-album-cover.jpg",
        },
      ]
      setPlaylist(dummyPlaylist)
      return
    }

    setIsLoading(true)
    try {
      const tracks = await getTopTracks()
      if (tracks.length > 0) {
        const convertedSongs = tracks.map((track, index) => convertSpotifyTrackToSong(track, index))
        setPlaylist(convertedSongs)
        setUseSpotifyData(true)
        console.log(`Loaded ${tracks.length} Spotify tracks`)
      }
    } catch (error) {
      console.error("Failed to load Spotify tracks:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Search Spotify tracks
  const searchSpotifyTracks = async (query: string) => {
    if (!spotifyToken || !query.trim()) return

    setIsLoading(true)
    try {
      const tracks = await searchTracks(query)
      if (tracks.length > 0) {
        const convertedSongs = tracks.map((track, index) => convertSpotifyTrackToSong(track, index))
        setPlaylist(convertedSongs)
        setUseSpotifyData(true)
      }
    } catch (error) {
      console.error("Failed to search Spotify tracks:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Handle search input
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)
    
    if (query.trim()) {
      const timeoutId = setTimeout(() => {
        searchSpotifyTracks(query)
      }, 500)
      return () => clearTimeout(timeoutId)
    } else {
      loadSpotifyTracks()
    }
  }

  // Audio handling
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const handleEnded = () => {
      setIsPlaying(false)
      handleNext()
    }
    const handleError = () => {
      setAudioError("Failed to play audio. This track may not have a preview available.")
      setIsPlaying(false)
    }

    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("ended", handleEnded)
    audio.addEventListener("error", handleError)

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
      audio.removeEventListener("ended", handleEnded)
      audio.removeEventListener("error", handleError)
    }
  }, [])

  // Simulate progress for tracks without audio
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && !track.audioUrl) {
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalDuration) {
            handleNext()
            return 0
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
<<<<<<< HEAD
  }, [isPlaying, totalDuration])
=======
  }, [isPlaying, totalDuration, track.audioUrl])
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e

  // Theme toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode)
  }, [isDarkMode])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

<<<<<<< HEAD
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
=======
  // Spotify Web Playback SDK integration
  const spotifyPlayback = SpotifyWebPlayback({
    token: spotifyToken || '',
    onPlayerReady: (player) => {
      console.log('Spotify player ready')
      setUseSpotifySDK(true)
    },
    onPlayerStateChanged: (state) => {
      if (!state) return
      
      setCurrentTrackInfo(state.track_window.current_track)
      setIsPlaying(!state.paused)
      setCurrentTime(state.position / 1000) // Convert to seconds
    },
  })

  const handlePlayPause = () => {
    if (useSpotifySDK && spotifyPlayback.isReady && track.spotifyId) {
      // Use Spotify Web Playback SDK
      if (isPlaying) {
        spotifyPlayback.pausePlayback()
      } else {
        spotifyPlayback.resumePlayback()
      }
    } else {
      // Fallback to HTML5 audio
      const audio = audioRef.current
      if (!audio) return

      if (track.audioUrl) {
        // Play real audio
        if (audio.src !== track.audioUrl) {
          audio.src = track.audioUrl
          audio.load()
        }

        if (isPlaying) {
          audio.pause()
          setIsPlaying(false)
        } else {
          audio.play()
            .then(() => {
              setIsPlaying(true)
              setAudioError(null)
            })
            .catch((error) => {
              console.error("Audio play failed:", error)
              setAudioError("Failed to play audio. This track may not have a preview available.")
              setIsPlaying(false)
            })
        }
      } else {
        // Simulate play/pause for tracks without audio
        setIsPlaying(!isPlaying)
      }
    }
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
  }

  const handleNext = () => {
    if (isShuffled) {
      setCurrentTrack(Math.floor(Math.random() * playlist.length))
    } else {
      setCurrentTrack((prev) => (prev + 1) % playlist.length)
    }
    setCurrentTime(0)
  }

  const handlePrevious = () => {
    if (currentTime > 3) {
      setCurrentTime(0)
    } else {
      setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length)
      setCurrentTime(0)
    }
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect()
      const clickX = e.clientX - rect.left
      const newTime = (clickX / rect.width) * totalDuration
      setCurrentTime(Math.floor(newTime))
    }
  }

  const handleVolumeToggle = () => {
    setIsMuted(!isMuted)
  }

  const handleRepeatToggle = () => {
    setRepeatMode((prev) => (prev + 1) % 3)
  }

  const handleTrackSelect = (index: number) => {
    setCurrentTrack(index)
    setCurrentTime(0)
<<<<<<< HEAD
=======
    setAudioError(null)
    
    const selectedTrack = playlist[index]
    
    if (useSpotifySDK && spotifyPlayback.isReady && selectedTrack.spotifyId) {
      // Use Spotify Web Playback SDK
      const trackUri = `spotify:track:${selectedTrack.spotifyId}`
      spotifyPlayback.playTrack(trackUri)
    } else {
      // Fallback to HTML5 audio
      if (isPlaying && audioRef.current) {
        audioRef.current.pause()
        setIsPlaying(false)
      }
    }
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
  }

  if (isMiniMode) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Card className="glassmorphism p-4 w-80">
          <div className="flex items-center gap-3">
            <AlbumArt src={track.albumArt} alt={track.title} isPlaying={isPlaying} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{track.title}</p>
              <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={handlePlayPause} className="h-8 w-8 p-0">
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setIsMiniMode(false)} className="h-8 w-8 p-0">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <WebGLShader />
<<<<<<< HEAD
=======
      <audio ref={audioRef} preload="metadata" />
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e

      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />

      {/* Background blur effect based on album art */}
      <div
        className="absolute inset-0 opacity-10 blur-3xl"
        style={{
          backgroundImage: `url(${track.albumArt})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        {/* Main Player */}
        <div className="flex-1 flex flex-col justify-center items-center p-8">
          <Card className="glassmorphism w-full max-w-md p-8 text-center">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="ghost" size="sm" onClick={() => setIsDarkMode(!isDarkMode)} className="h-10 w-10 p-0">
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              <h1 className="text-lg font-bold text-foreground">MusicFlow</h1>
              <Button variant="ghost" size="sm" onClick={() => setIsMiniMode(true)} className="h-10 w-10 p-0">
                <Minimize2 className="h-5 w-5" />
              </Button>
            </div>

<<<<<<< HEAD
            {/* Album Art */}
            <div className="mb-8">
              <AlbumArt src={track.albumArt} alt={track.title} isPlaying={isPlaying} size="lg" />
=======
            {/* Search Bar */}
            {spotifyToken && (
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search Spotify..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full bg-secondary/50 border border-border rounded-full px-10 py-2 text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {isLoading && (
                    <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
                  )}
                </div>
              </div>
            )}

            {/* Error Message */}
            {audioError && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-sm">
                {audioError}
              </div>
            )}

            {/* Spotify Status */}
            {spotifyToken && (
              <div className="mb-4 text-xs text-muted-foreground">
                {useSpotifyData ? (
                  <span className="text-green-400">🎵 Connected to Spotify ({playlist.length} tracks)</span>
                ) : (
                  <span className="text-yellow-400">🎵 Using Demo Songs</span>
                )}
                {useSpotifySDK && spotifyPlayback.isReady && (
                  <div className="mt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={spotifyPlayback.transferPlayback}
                      className="text-xs h-6"
                    >
                      Transfer to This Device
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Album Art */}
            <div className="mb-8">
              <AlbumArt 
                src={currentTrackInfo?.album?.images?.[0]?.url || track.albumArt} 
                alt={currentTrackInfo?.name || track.title} 
                isPlaying={isPlaying} 
                size="lg" 
              />
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
            </div>

            {/* Track Info */}
            <div className="mb-8">
<<<<<<< HEAD
              <h2 className="text-2xl font-bold text-foreground mb-2 text-balance">{track.title}</h2>
              <p className="text-muted-foreground text-lg">{track.artist}</p>
=======
              <h2 className="text-2xl font-bold text-foreground mb-2 text-balance">
                {currentTrackInfo?.name || track.title}
              </h2>
              <p className="text-muted-foreground text-lg">
                {currentTrackInfo?.artists?.map((artist: any) => artist.name).join(', ') || track.artist}
              </p>
              {useSpotifySDK && spotifyPlayback.isReady && (
                <p className="text-xs text-green-400 mt-1">🎵 Playing via Spotify</p>
              )}
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div
                ref={progressRef}
                className="w-full h-2 bg-secondary rounded-full cursor-pointer mb-2"
                onClick={handleProgressClick}
              >
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${(currentTime / totalDuration) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{track.duration}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsShuffled(!isShuffled)}
                className={cn("h-10 w-10 p-0", isShuffled && "text-primary")}
              >
                <Shuffle className="h-5 w-5" />
              </Button>

              <Button variant="ghost" size="sm" onClick={handlePrevious} className="h-12 w-12 p-0">
                <SkipBack className="h-6 w-6" />
              </Button>

              <Button
                onClick={handlePlayPause}
                className={cn("h-16 w-16 p-0 rounded-full", isPlaying && "animate-pulse-glow")}
              >
                {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
              </Button>

              <Button variant="ghost" size="sm" onClick={handleNext} className="h-12 w-12 p-0">
                <SkipForward className="h-6 w-6" />
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleRepeatToggle}
                className={cn("h-10 w-10 p-0", repeatMode > 0 && "text-primary")}
              >
                <Repeat className="h-5 w-5" />
                {repeatMode === 2 && <span className="absolute -top-1 -right-1 text-xs">1</span>}
              </Button>
            </div>

            {/* Volume & Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={handleVolumeToggle} className="h-8 w-8 p-0">
                  {isMuted || volume[0] === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </Button>
                <Slider value={isMuted ? [0] : volume} onValueChange={setVolume} max={100} step={1} className="w-20" />
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsLiked(!isLiked)}
                  className={cn("h-8 w-8 p-0", isLiked && "text-red-500")}
                >
                  <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Visualizer */}
          <div className="mt-8">
            <Visualizer isPlaying={isPlaying} />
          </div>
        </div>

        {/* Playlist Sidebar */}
        <div className="lg:w-96 lg:border-l border-border">
          <Playlist
            tracks={playlist}
            currentTrack={currentTrack}
            onTrackSelect={handleTrackSelect}
            isPlaying={isPlaying}
          />
        </div>
      </div>
    </div>
  )
}
