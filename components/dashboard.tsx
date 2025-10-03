"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import {
  getTopTracks,
  searchTracks,
  convertSpotifyTrackToSong,
  createPlaylist,
  getCurrentPlayback,
} from "../lib/spotify-api"

interface DashboardProps {
  onBackToHome?: () => void
}

export default function Dashboard({ onBackToHome }: DashboardProps) {
  const [activeCategory, setActiveCategory] = useState("All")
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isPlaylistExpanded, setIsPlaylistExpanded] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [currentSongIndex, setCurrentSongIndex] = useState(5)
  const [spotifySongs, setSpotifySongs] = useState<any[]>([])
  const [isLoadingSpotify, setIsLoadingSpotify] = useState(false)
  const [useSpotifyData, setUseSpotifyData] = useState(false)
  const [isCreatingPlaylist, setIsCreatingPlaylist] = useState(false)
  const [playlistMessage, setPlaylistMessage] = useState("")
  const audioRef = useRef<HTMLAudioElement>(null)

  const [currentSong, setCurrentSong] = useState({
    title: "Echoes of Midnight",
    artist: "Jon Hickman",
    cover: "/abstract-neon-album-cover.jpg",
    audioUrl: "",
    duration: "3:58",
    currentTime: "0:53",
  })

  useEffect(() => {
    loadSpotifyTracks()
    checkCurrentPlayback()
  }, [])

  useEffect(() => {
    if (useSpotifyData && spotifySongs.length > 0) {
      const firstSong = spotifySongs[0]
      setCurrentSong({
        title: firstSong.title,
        artist: firstSong.artist,
        cover: firstSong.cover,
        audioUrl: firstSong.audioUrl,
        duration: firstSong.duration,
        currentTime: "0:00",
      })
      setCurrentSongIndex(0)
    }
  }, [useSpotifyData, spotifySongs])

  const checkCurrentPlayback = async () => {
    try {
      const playback = await getCurrentPlayback()
      if (playback && playback.item) {
        console.log("[v0] Current Spotify playback:", playback.item.name)
      }
    } catch (error) {
      console.log("[v0] No current playback or error:", error)
    }
  }

  const loadSpotifyTracks = async () => {
    setIsLoadingSpotify(true)
    try {
      const tracks = await getTopTracks()
      if (tracks.length > 0) {
        const convertedSongs = tracks.map((track, index) => convertSpotifyTrackToSong(track, index))
        const songsWithAudio = convertedSongs.filter((song) => song.audioUrl && song.audioUrl.trim() !== "")
        console.log(`[v0] Loaded ${tracks.length} Spotify tracks, ${songsWithAudio.length} with preview audio`)

        setSpotifySongs(convertedSongs)
        setUseSpotifyData(true)

        if (songsWithAudio.length > 0) {
          const firstSongWithAudio = songsWithAudio[0]
          setCurrentSong({
            title: firstSongWithAudio.title,
            artist: firstSongWithAudio.artist,
            cover: firstSongWithAudio.cover,
            audioUrl: firstSongWithAudio.audioUrl,
            duration: firstSongWithAudio.duration,
            currentTime: "0:00",
          })
          setCurrentSongIndex(convertedSongs.findIndex((song) => song.id === firstSongWithAudio.id))
        }
      } else {
        console.log("[v0] No Spotify tracks found, using default songs")
      }
    } catch (error) {
      console.error("[v0] Failed to load Spotify tracks:", error)
    } finally {
      setIsLoadingSpotify(false)
    }
  }

  const searchSpotifyTracks = async (query: string) => {
    if (!query.trim()) {
      setUseSpotifyData(true)
      return
    }

    setIsLoadingSpotify(true)
    try {
      const tracks = await searchTracks(query)
      if (tracks.length > 0) {
        const convertedSongs = tracks.map((track, index) => convertSpotifyTrackToSong(track, index))
        setSpotifySongs(convertedSongs)
      } else {
        setSpotifySongs([])
      }
    } catch (error) {
      console.error("[v0] Failed to search Spotify tracks:", error)
    } finally {
      setIsLoadingSpotify(false)
    }
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)

    if (query.trim()) {
      const timeoutId = setTimeout(() => {
        searchSpotifyTracks(query)
      }, 500)
      return () => clearTimeout(timeoutId)
    } else {
      setUseSpotifyData(true)
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => {
      setIsPlaying(false)
      nextSong()
    }

    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("loadedmetadata", updateDuration)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
      audio.removeEventListener("loadedmetadata", updateDuration)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [])

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) {
      console.log("[v0] Audio element not found")
      return
    }

    if (!currentSong.audioUrl || currentSong.audioUrl.trim() === "") {
      console.log("[v0] No audio URL available for current song:", currentSong.title)

      const songWithAudio = songsToDisplay.find((song) => song.audioUrl && song.audioUrl.trim() !== "")
      if (songWithAudio) {
        console.log("[v0] Switching to song with audio:", songWithAudio.title)
        handleSongSelect(songWithAudio)
        return
      } else {
        console.log("[v0] No songs with audio URLs available")
        alert(
          "This track doesn't have a preview available. Spotify preview URLs are only available for some songs. Try selecting a different track or check if your Spotify integration is working properly.",
        )
        return
      }
    }

    console.log("[v0] Attempting to play:", currentSong.title, "URL:", currentSong.audioUrl)

    if (audio.src !== currentSong.audioUrl) {
      audio.src = currentSong.audioUrl
      audio.load()
    }

    if (isPlaying) {
      audio.pause()
      console.log("[v0] Audio paused")
      setIsPlaying(false)
    } else {
      audio
        .play()
        .then(() => {
          console.log("[v0] Audio playing successfully")
          setIsPlaying(true)
        })
        .catch((error) => {
          console.log("[v0] Audio play failed:", error)
          setIsPlaying(false)
          alert(
            "Unable to play this track. This might be due to an expired Spotify preview URL or network issues. Please try another song.",
          )
        })
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number.parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return

    const newTime = (Number.parseFloat(e.target.value) / 100) * duration
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const categories = ["All", "Relax", "Sad", "Party", "Romance", "Energetic", "Relaxing", "Jazz", "Alternative"]

  const popularSongs = [
    {
      id: 1,
      title: "Golden Days",
      artist: "Felix Carter",
      cover: "/electric-pulse-album-cover.jpg",
      color: "from-orange-600 to-red-700",
      audioUrl: "/placeholder.mp3?duration=30&tone=440",
      duration: "4:12",
    },
    {
      id: 2,
      title: "Fading Horizon",
      artist: "Ella Hunt",
      cover: "/neon-nights-retro-album-cover.jpg",
      color: "from-teal-600 to-green-700",
      audioUrl: "/placeholder.mp3?duration=30&tone=523",
      duration: "3:45",
    },
    {
      id: 3,
      title: "Waves of Time",
      artist: "Lana Rivers",
      cover: "/cyberpunk-digital-album-cover.jpg",
      color: "from-blue-600 to-purple-700",
      audioUrl: "/placeholder.mp3?duration=30&tone=659",
      duration: "5:20",
    },
    {
      id: 4,
      title: "Electric Dreams",
      artist: "Mia Lowell",
      cover: "/dark-synthwave-album-cover.jpg",
      color: "from-yellow-600 to-orange-700",
      audioUrl: "/placeholder.mp3?duration=30&tone=784",
      duration: "3:58",
    },
    {
      id: 5,
      title: "Shadows & Light",
      artist: "Ryan Miles",
      cover: "/abstract-neon-album-cover.jpg",
      color: "from-gray-600 to-blue-700",
      audioUrl: "/placeholder.mp3?duration=30&tone=880",
      duration: "4:33",
    },
    {
      id: 6,
      title: "Echoes of Midnight",
      artist: "Jon Hickman",
      cover: "/electric-pulse-album-cover.jpg",
      color: "from-red-600 to-pink-700",
      audioUrl: "/placeholder.mp3?duration=30&tone=988",
      duration: "3:58",
    },
  ]

  const playlists = [
    { id: 1, name: "Vibes & Chill", tracks: 24, cover: "/abstract-neon-album-cover.jpg" },
    { id: 2, name: "Morning Boost", tracks: 18, cover: "/electric-pulse-album-cover.jpg" },
    { id: 3, name: "Rhythm & Energy", tracks: 32, cover: "/dark-synthwave-album-cover.jpg" },
  ]

  const songsToDisplay = useSpotifyData && spotifySongs.length > 0 ? spotifySongs : popularSongs

  const handleSongSelect = (song: (typeof songsToDisplay)[0]) => {
    console.log("[v0] Song selected:", song.title, "Audio URL:", song.audioUrl)

    if (isPlaying && audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }

    const songIndex = songsToDisplay.findIndex((s) => s.id === song.id)
    setCurrentSongIndex(songIndex)

    setCurrentSong({
      title: song.title,
      artist: song.artist,
      cover: song.cover,
      audioUrl: song.audioUrl,
      duration: song.duration,
      currentTime: "0:00",
    })

    setCurrentTime(0)

    if (audioRef.current) {
      if (song.audioUrl && song.audioUrl.trim() !== "") {
        audioRef.current.src = song.audioUrl
        audioRef.current.load()

        setTimeout(() => {
          if (audioRef.current && song.audioUrl) {
            audioRef.current
              .play()
              .then(() => {
                console.log("[v0] Auto-play successful")
                setIsPlaying(true)
              })
              .catch((error) => {
                console.log("[v0] Auto-play failed:", error)
                setIsPlaying(false)
              })
          }
        }, 100)
      } else {
        audioRef.current.src = ""
        console.log("[v0] No audio URL for selected song")
      }
    }
  }

  const previousSong = () => {
    const prevIndex = currentSongIndex > 0 ? currentSongIndex - 1 : songsToDisplay.length - 1
    const prevSong = songsToDisplay[prevIndex]

    if (isPlaying && audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }

    setCurrentSongIndex(prevIndex)
    setCurrentSong({
      title: prevSong.title,
      artist: prevSong.artist,
      cover: prevSong.cover,
      audioUrl: prevSong.audioUrl,
      duration: prevSong.duration,
      currentTime: "0:00",
    })
    setCurrentTime(0)
  }

  const nextSong = () => {
    const nextIndex = currentSongIndex < songsToDisplay.length - 1 ? currentSongIndex + 1 : 0
    const nextSongData = songsToDisplay[nextIndex]

    if (isPlaying && audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }

    setCurrentSongIndex(nextIndex)
    setCurrentSong({
      title: nextSongData.title,
      artist: nextSongData.artist,
      cover: nextSongData.cover,
      audioUrl: nextSongData.audioUrl,
      duration: nextSongData.duration,
      currentTime: "0:00",
    })
    setCurrentTime(0)
  }

  const filteredSongs = songsToDisplay.filter(
    (song) =>
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleCreatePlaylist = async () => {
    if (spotifySongs.length === 0) {
      setPlaylistMessage("No Spotify tracks available to create playlist")
      return
    }

    setIsCreatingPlaylist(true)
    setPlaylistMessage("")

    try {
      const tracksUri = spotifySongs
        .filter((song) => song.spotifyId)
        .slice(0, 5)
        .map((song) => `spotify:track:${song.spotifyId}`)

      if (tracksUri.length === 0) {
        setPlaylistMessage("No valid Spotify tracks to add to playlist")
        return
      }

      const playlist = await createPlaylist(tracksUri)
      setPlaylistMessage(`✅ Created playlist "${playlist.name}" with ${tracksUri.length} tracks!`)
      console.log("[v0] Created playlist:", playlist.name, playlist.id)
    } catch (error) {
      console.error("[v0] Failed to create playlist:", error)
      setPlaylistMessage("❌ Failed to create playlist. Check your Spotify permissions.")
    } finally {
      setIsCreatingPlaylist(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex">
      <audio ref={audioRef} preload="metadata" />
      <div className="w-72 bg-[#111111] border-r border-gray-800 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">🎵</span>
            </div>
            <span className="text-xl font-bold text-white">Music Flow</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-1 mb-8">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-800 text-white font-medium">
              <span className="text-lg">🏠</span>
              <span>Home</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800/50 transition-colors text-gray-300 hover:text-white">
              <span className="text-lg">📂</span>
              <span>Categories</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800/50 transition-colors text-gray-300 hover:text-white">
              <span className="text-lg">👤</span>
              <span>Artists</span>
            </button>
            <button
              onClick={() => setIsPlaylistExpanded(!isPlaylistExpanded)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800/50 transition-colors text-gray-300 hover:text-white"
            >
              <span className="text-lg">🎵</span>
              <span>Playlists</span>
              <span className={`ml-auto transition-transform duration-300 ${isPlaylistExpanded ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>
            {useSpotifyData && spotifySongs.length > 0 && (
              <button
                onClick={handleCreatePlaylist}
                disabled={isCreatingPlaylist}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800/50 transition-colors text-gray-300 hover:text-white disabled:opacity-50"
              >
                <span className="text-lg">➕</span>
                <span>{isCreatingPlaylist ? "Creating..." : "Create Playlist"}</span>
              </button>
            )}
            <div className="px-4 py-2 text-xs text-gray-500">
              {useSpotifyData && spotifySongs.length > 0 ? (
                <span className="text-green-400">🎵 Spotify Connected ({spotifySongs.length} tracks)</span>
              ) : (
                <span className="text-yellow-400">🎵 Using Demo Songs</span>
              )}
              {playlistMessage && <div className="mt-2 text-xs">{playlistMessage}</div>}
            </div>
          </div>

          {/* Playlists Section */}
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              isPlaylistExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="space-y-2">
              {playlists.map((playlist, index) => (
                <button
                  key={playlist.id}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-800/30 transition-all text-left transform ${
                    isPlaylistExpanded ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  }`}
                  style={{
                    transitionDelay: isPlaylistExpanded ? `${index * 100}ms` : "0ms",
                    transitionDuration: "400ms",
                  }}
                >
                  <div className="w-8 h-8 rounded overflow-hidden flex-shrink-0">
                    <img
                      src={playlist.cover || "/placeholder.svg"}
                      alt={playlist.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-300 truncate">{playlist.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-800">
          <button
            onClick={onBackToHome}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800/50 transition-colors text-gray-300 hover:text-white"
          >
            <span className="text-lg">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="p-6 bg-[#0a0a0a] border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder={useSpotifyData ? "Search Spotify..." : "Search for a song"}
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded-full px-4 py-3 pl-12 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  {isLoadingSpotify ? (
                    <div className="w-4 h-4 border-2 border-gray-400 border-t-orange-500 rounded-full animate-spin"></div>
                  ) : (
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 010 14.142L12 20.364l7.682-7.682a4.5 4.5 0 01-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 01-6.364 0z"
                      />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-white">Molly Hunter</p>
                  <p className="text-xs text-orange-400 font-semibold">Premium</p>
                </div>
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <img src="/diverse-user-avatars.png" alt="User" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 overflow-y-auto pb-32">
          <section className="mb-8 relative h-80 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600"></div>
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle at 25% 25%, #000 15%, transparent 15%), 
                                 radial-gradient(circle at 75% 25%, #000 15%, transparent 15%), 
                                 radial-gradient(circle at 25% 75%, #000 15%, transparent 15%), 
                                 radial-gradient(circle at 75% 75%, #000 15%, transparent 15%)`,
                backgroundSize: "120px 120px",
              }}
            ></div>
            <div className="relative z-10 p-8 h-full flex items-center justify-between">
              <div className="flex items-center gap-8">
                <div className="w-40 h-40 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-PqxaqzIP3o67OE39xK8QzSyC5EdYJB.png"
                    alt="Featured"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-4xl font-bold text-white mb-2">{currentSong.title}</h2>
                  <p className="text-xl text-white/80 mb-6">{currentSong.artist}</p>
                  <button
                    onClick={togglePlayPause}
                    className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold hover:bg-white/30 transition-all flex items-center gap-3"
                  >
                    {isPlaying ? (
                      <div className="flex gap-1">
                        <div className="w-1.5 h-3 bg-white"></div>
                        <div className="w-1.5 h-3 bg-white"></div>
                      </div>
                    ) : (
                      <div className="w-0 h-0 border-l-[12px] border-l-white border-y-[8px] border-y-transparent ml-1"></div>
                    )}
                    {isPlaying ? "Pause" : "Play Now"}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Select Categories</h3>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    activeCategory === category
                      ? "bg-teal-600 text-white"
                      : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <section className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">
                {searchQuery
                  ? `Search results for "${searchQuery}"`
                  : useSpotifyData
                    ? "Your Top Tracks"
                    : "Popular songs"}
              </h3>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
            {filteredSongs.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {filteredSongs.map((song) => (
                  <div key={song.id} className="group cursor-pointer" onClick={() => handleSongSelect(song)}>
                    <div className="relative mb-3 overflow-hidden rounded-2xl">
                      <div className={`absolute inset-0 bg-gradient-to-br ${song.color} opacity-90`}></div>
                      <img
                        src={song.cover || "/placeholder.svg"}
                        alt={song.title}
                        className="w-full aspect-square object-cover mix-blend-overlay"
                      />
                      <div className="absolute inset-0 flex flex-col justify-between p-4">
                        <div></div>
                        <div>
                          <h4 className="font-bold text-white text-sm mb-1">{song.title}</h4>
                          <p className="text-white/80 text-xs">{song.artist}</p>
                        </div>
                      </div>
                      <button className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-0 h-0 border-l-[6px] border-l-white border-y-[4px] border-y-transparent ml-0.5"></div>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : searchQuery ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-2">
                  <svg
                    className="w-16 h-16 mx-auto mb-4 opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold text-gray-300 mb-2">No songs found</h4>
                <p className="text-gray-500">Try searching for a different song or artist</p>
              </div>
            ) : null}
          </section>
        </main>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#111111] border-t border-gray-800 p-4">
        <div className="flex items-center justify-between">
          {/* Song Info */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-500 ease-in-out">
              <img
                src={currentSong.cover || "/placeholder.svg"}
                alt={currentSong.title}
                className="w-full h-full object-cover transition-all duration-500 ease-in-out"
              />
            </div>
            <div className="min-w-0 transition-all duration-500 ease-in-out">
              <p className="font-semibold text-white truncate transition-all duration-500 ease-in-out">
                {currentSong.title}
              </p>
              <p className="text-sm text-gray-400 truncate transition-all duration-500 ease-in-out">
                {currentSong.artist}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-2 flex-1">
            <div className="flex items-center gap-4">
              <button onClick={previousSong} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={togglePlayPause}
                className="p-3 bg-white text-black rounded-full hover:scale-105 transition-transform"
              >
                {isPlaying ? (
                  <div className="flex gap-1">
                    <div className="w-1 h-4 bg-black"></div>
                    <div className="w-1 h-4 bg-black"></div>
                  </div>
                ) : (
                  <div className="w-0 h-0 border-l-[8px] border-l-black border-y-[6px] border-y-transparent ml-0.5"></div>
                )}
              </button>
              <button onClick={nextSong} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="flex items-center gap-3 w-full max-w-md">
              <span className="text-xs text-gray-400 w-8 text-right">{formatTime(currentTime)}</span>
              <div className="flex-1 h-1 bg-gray-700 rounded-full overflow-hidden relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={duration ? (currentTime / duration) * 100 : 0}
                  onChange={handleProgressChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div
                  className="h-full bg-white rounded-full transition-all"
                  style={{ width: duration ? `${(currentTime / duration) * 100}%` : "0%" }}
                ></div>
              </div>
              <span className="text-xs text-gray-400 w-8">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Volume & Extra */}
          <div className="flex items-center gap-3 flex-1 justify-end">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 14.142M6.343 6.343a9 9 0 000 12.728m2.829-9.9a5 5 0 000 7.072"
                />
              </svg>
            </button>
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 14.142M6.343 6.343a9 9 0 000 12.728m2.829-9.9a5 5 0 000 7.072"
                />
              </svg>
            </button>
            <div className="w-20 h-1 bg-gray-700 rounded-full overflow-hidden relative">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="h-full bg-white rounded-full" style={{ width: `${volume * 100}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
