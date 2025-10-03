"use client"

import { cn } from "@/lib/utils"

interface VisualizerProps {
  isPlaying: boolean
}

export default function Visualizer({ isPlaying }: VisualizerProps) {
  const bars = Array.from({ length: 20 }, (_, i) => i)

  return (
    <div className="flex items-end justify-center gap-1 h-16">
      {bars.map((bar) => (
        <div
          key={bar}
          className={cn(
            "w-1 bg-gradient-to-t from-primary to-accent rounded-full transition-all duration-300",
            isPlaying ? "animate-wave" : "h-2",
          )}
          style={{
            height: isPlaying ? `${Math.random() * 40 + 10}px` : "8px",
            animationDelay: `${bar * 0.1}s`,
            animationDuration: `${0.5 + Math.random() * 0.5}s`,
          }}
        />
      ))}
    </div>
  )
}
