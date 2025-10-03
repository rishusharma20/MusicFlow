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
} from "lucide-react"
import { cn } from "@/lib/utils"
import AlbumArt from "./album-art"
import Playlist from "./playlist"
import Visualizer from "./visualizer"
import { WebGLShader } from "@/components/ui/web-gl-shader"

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

  const progressRef = useRef<HTMLDivElement>(null)
  const track = playlist[currentTrack]
  const totalDuration =
    Number.parseInt(track.duration.split(":")[0]) * 60 + Number.parseInt(track.duration.split(":")[1])

  // Simulate progress
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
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
  }, [isPlaying, totalDuration])

  // Theme toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode)
  }, [isDarkMode])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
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

            {/* Album Art */}
            <div className="mb-8">
              <AlbumArt src={track.albumArt} alt={track.title} isPlaying={isPlaying} size="lg" />
            </div>

            {/* Track Info */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2 text-balance">{track.title}</h2>
              <p className="text-muted-foreground text-lg">{track.artist}</p>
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
