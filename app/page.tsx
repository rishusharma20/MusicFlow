"use client"

import { useState } from "react"
import MusicPlayer from "@/components/music-player"
import HomeMenu from "@/components/home-menu"
import Dashboard from "@/components/dashboard"
<<<<<<< HEAD
import SpotifyPlaylist from "@/components/SpotifyPlaylist";

export default function Home() {
  const [currentView, setCurrentView] = useState<"home" | "player" | "dashboard" | "spotify">("home");

  const handleStartListening = () => {
    setCurrentView("player");
  };

  const handleOpenSpotify = () => {
    setCurrentView("spotify");
  };

  const handleOpenDashboard = () => {
    setCurrentView("dashboard");
  };

  const handleBackToHome = () => {
    setCurrentView("home");
  };
=======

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
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e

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
<<<<<<< HEAD
    );
  }

  if (currentView === "spotify") {
    return (
      <main className="min-h-screen">
        <SpotifyPlaylist playlistId="37i9dQZEVXbMDoHDwVN2tF" />
      </main>
    );
=======
    )
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
  }

  return (
    <main className="min-h-screen">
<<<<<<< HEAD
      <HomeMenu
        onStartListening={handleStartListening}
        onOpenDashboard={handleOpenDashboard}
        onOpenSpotify={handleOpenSpotify}
      />
    </main>
  );
=======
      <HomeMenu onStartListening={handleStartListening} onOpenDashboard={handleOpenDashboard} />
    </main>
  )
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
}
