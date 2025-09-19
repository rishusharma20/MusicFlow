"use client"

import { useState } from "react"
import MusicPlayer from "@/components/music-player"
import HomeMenu from "@/components/home-menu"
import Dashboard from "@/components/dashboard"

export default function Home() {
  const [currentView, setCurrentView] = useState<"home" | "player" | "dashboard">("home")

  const handleStartListening = () => {
    setCurrentView("player")
  }

  const handleOpenDashboard = () => {
    setCurrentView("dashboard")
  }

  const handleBackToHome = () => {
    setCurrentView("home")
  }

  if (currentView === "player") {
    return (
      <main className="min-h-screen">
        <MusicPlayer onBackToHome={handleBackToHome} />
      </main>
    )
  }

  if (currentView === "dashboard") {
    return (
      <main className="min-h-screen">
        <Dashboard onBackToHome={handleBackToHome} />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <HomeMenu onStartListening={handleStartListening} onOpenDashboard={handleOpenDashboard} />
    </main>
  )
}
