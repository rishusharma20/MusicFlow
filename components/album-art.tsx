"use client"

import { cn } from "@/lib/utils"
import Image from "next/image"

interface AlbumArtProps {
  src: string
  alt: string
  isPlaying: boolean
  size?: "sm" | "md" | "lg"
}

export default function AlbumArt({ src, alt, isPlaying, size = "md" }: AlbumArtProps) {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-32 h-32",
    lg: "w-64 h-64",
  }

  return (
    <div
      className={cn(
        "relative rounded-full overflow-hidden shadow-2xl",
        sizeClasses[size],
        isPlaying && "animate-rotate",
      )}
    >
      <Image
        src={src || "/placeholder.svg"}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

      {/* Center dot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className={cn(
            "bg-background rounded-full border-2 border-foreground/20",
            size === "sm" ? "w-2 h-2" : size === "md" ? "w-4 h-4" : "w-6 h-6",
          )}
        />
      </div>
    </div>
  )
}
