"use client"

import { WebGLShader } from "@/components/ui/web-gl-shader"
import { GradientButton } from "@/components/ui/gradient-button"

interface HomeMenuProps {
  onStartListening?: () => void
  onOpenDashboard?: () => void
<<<<<<< HEAD
  onOpenSpotify?: () => void
}

export default function HomeMenu({ onStartListening, onOpenDashboard, onOpenSpotify }: HomeMenuProps) {
=======
}

export default function HomeMenu({ onStartListening, onOpenDashboard }: HomeMenuProps) {
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
  return (
    <div className="relative flex w-full min-h-screen flex-col items-center justify-center overflow-hidden">
      <WebGLShader />

      <div className="relative z-10 w-full mx-auto max-w-4xl px-6">
        <main className="relative py-20 overflow-hidden text-center">
          <h1 className="mb-6 text-white text-center text-7xl font-extrabold tracking-tighter md:text-[clamp(3rem,10vw,8rem)] text-balance">
            MusicFlow
          </h1>
          <p className="text-white/70 px-6 text-center text-lg md:text-xl lg:text-2xl mb-12 text-pretty max-w-2xl mx-auto">
            Experience music like never before with dynamic visuals, seamless controls, and immersive soundscapes.
          </p>

          <div className="my-12 flex items-center justify-center gap-2">
            <span className="relative flex h-3 w-3 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </span>
            <p className="text-sm text-green-400 font-medium">Ready to Play</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
<<<<<<< HEAD
            <GradientButton onClick={onOpenDashboard}>Open Dashboard</GradientButton>
            <GradientButton variant="variant" onClick={onOpenSpotify}>
              Open Spotify
=======
            <GradientButton onClick={onOpenDashboard}>Start Listening</GradientButton>
            <GradientButton variant="variant" onClick={onStartListening}>
              Browse Library
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
            </GradientButton>
          </div>
        </main>
      </div>
    </div>
  )
}
