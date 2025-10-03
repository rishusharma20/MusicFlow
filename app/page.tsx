"use client"

import { useState } from "react"
import MusicPlayer from "@/components/music-player"
import HomeMenu from "@/components/home-menu"
import Dashboard from "@/components/dashboard"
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
    );
  }

  if (currentView === "spotify") {
    return (
      <main className="min-h-screen">
        <SpotifyPlaylist playlistId="37i9dQZEVXbMDoHDwVN2tF" />
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <HomeMenu
        onStartListening={handleStartListening}
        onOpenDashboard={handleOpenDashboard}
        onOpenSpotify={handleOpenSpotify}
      />
    </main>
  );
}
