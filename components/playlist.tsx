"use client"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
// import { Play, Pause } from 'lucide-react'
import Image from "next/image"

interface Track {
  id: number
  title: string
  artist: string
  duration: string
  albumArt: string
}

interface PlaylistProps {
  tracks: Track[]
  currentTrack: number
  onTrackSelect: (index: number) => void
  isPlaying: boolean
}

export default function Playlist({ tracks, currentTrack, onTrackSelect, isPlaying }: PlaylistProps) {
  return (
    <Card className="glassmorphism h-full p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground">Now Playing</h3>
        <span className="text-sm text-muted-foreground">{tracks.length} tracks</span>
      </div>

      <div className="space-y-2">
        {tracks.map((track, index) => (
          <div
            key={track.id}
            className={cn(
              "group flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200",
              "hover:bg-secondary/50",
              index === currentTrack && "bg-primary/10 border border-primary/20",
            )}
            onClick={() => onTrackSelect(index)}
          >
            <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={track.albumArt || "/placeholder.svg"}
                alt={track.title}
                fill
                className="object-cover"
                sizes="48px"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                {index === currentTrack && isPlaying ? (
                  <div className="flex gap-1">
                    <div className="w-1 h-4 bg-white rounded-full"></div>
                    <div className="w-1 h-4 bg-white rounded-full"></div>
                  </div>
                ) : (
                  <div className="w-0 h-0 border-l-[8px] border-l-white border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent ml-1"></div>
                )}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <p className={cn("font-medium truncate", index === currentTrack ? "text-primary" : "text-foreground")}>
                {track.title}
              </p>
              <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{track.duration}</span>
              {index === currentTrack && isPlaying && (
                <div className="flex items-center gap-1">
                  <div className="w-1 h-3 bg-primary rounded-full animate-wave" />
                  <div className="w-1 h-2 bg-primary rounded-full animate-wave-delay-1" />
                  <div className="w-1 h-4 bg-primary rounded-full animate-wave-delay-2" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
