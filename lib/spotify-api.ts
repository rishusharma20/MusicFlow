// Authorization token that must have been created previously. See : https://developer.spotify.com/documentation/web-api/concepts/authorization
const token =
  "BQDMjb4VyXZLDGqUhtberQaZTrA_5jtSr0z2LMGNVp-aryA2dvCOxiBFwERAJ1QdmOz5wH7BPuRpov9zGVMw04qVR3LxlnRrJJWWfkmmCq5hIruXFiCYgIlhjY4yWhbY2VNvR57eN6ONtbR9q2OnEQQR_OgbRV_AhG4v7ibSZoMMox8J1lAXIqLB5wzAL85dR3JlnkW_x7Yvj91nwUevAOEZ9j9wPUZuWUvL_7JMfITHlIKSymqDjGoc-5MTfwDTHomI6J-CEb6YV2PGMLkEucsZEq2txVWGyvUxP12wD2vJsG9AI38chIJrpoXDod-u"

interface SpotifyArtist {
  name: string
  id: string
}

interface SpotifyImage {
  url: string
  height: number
  width: number
}

interface SpotifyTrack {
  id: string
  name: string
  artists: SpotifyArtist[]
  album: {
    name: string
    images: SpotifyImage[]
  }
  duration_ms: number
  preview_url: string | null
  external_urls: {
    spotify: string
  }
}

interface SpotifyTopTracksResponse {
  items: SpotifyTrack[]
}

interface SpotifyPlaylist {
  id: string
}

interface SpotifyFeaturedPlaylistsResponse {
  playlists: {
    items: SpotifyPlaylist[]
  }
}

async function fetchWebApi(endpoint: string, method: string, body?: any): Promise<any> {
  try {
    const res = await fetch(`https://api.spotify.com/${endpoint}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      method,
      body: body ? JSON.stringify(body) : undefined,
    })

    if (!res.ok) {
      throw new Error(`Spotify API error: ${res.status} ${res.statusText}`)
    }

    return await res.json()
  } catch (error) {
    console.error("Spotify API fetch error:", error)
    throw error
  }
}

export async function getTopTracks(): Promise<SpotifyTrack[]> {
  try {
    // Endpoint reference : https://developer.spotify.com/documentation/web-api/reference/get-users-top-artists-and-tracks
    const response: SpotifyTopTracksResponse = await fetchWebApi(
      "v1/me/top/tracks?time_range=medium_term&limit=20",
      "GET",
    )
    return response.items
  } catch (error) {
    console.error("Error fetching top tracks:", error)
    return []
  }
}

export async function searchTracks(query: string, limit = 20): Promise<SpotifyTrack[]> {
  try {
    const response = await fetchWebApi(`v1/search?q=${encodeURIComponent(query)}&type=track&limit=${limit}`, "GET")
    return response.tracks.items
  } catch (error) {
    console.error("Error searching tracks:", error)
    return []
  }
}

export async function createPlaylist(tracksUri: string[]): Promise<any> {
  try {
    // Get current user ID
    const { id: user_id } = await fetchWebApi("v1/me", "GET")

    // Create the playlist
    const playlist = await fetchWebApi(`v1/users/${user_id}/playlists`, "POST", {
      name: "My top tracks playlist",
      description: "Playlist created by the music player app",
      public: false,
    })

    // Add tracks to the playlist
    await fetchWebApi(`v1/playlists/${playlist.id}/tracks?uris=${tracksUri.join(",")}`, "POST")

    return playlist
  } catch (error) {
    console.error("Error creating playlist:", error)
    throw error
  }
}

export async function getCurrentPlayback(): Promise<any> {
  try {
    const response = await fetchWebApi("v1/me/player", "GET")
    return response
  } catch (error) {
    console.error("Error getting current playback:", error)
    return null
  }
}

export async function getFeaturedPlaylists(limit = 20): Promise<any> {
  try {
    const response: SpotifyFeaturedPlaylistsResponse = await fetchWebApi(
      `v1/browse/featured-playlists?limit=${limit}`,
      "GET",
    )
    return response.playlists.items
  } catch (error) {
    console.error("Error getting featured playlists:", error)
    return []
  }
}

export function convertSpotifyTrackToSong(track: SpotifyTrack, index: number) {
  const colors = [
    "from-orange-600 to-red-700",
    "from-teal-600 to-green-700",
    "from-blue-600 to-purple-700",
    "from-yellow-600 to-orange-700",
    "from-gray-600 to-blue-700",
    "from-red-600 to-pink-700",
    "from-purple-600 to-indigo-700",
    "from-cyan-600 to-blue-700",
    "from-green-600 to-emerald-700",
    "from-pink-600 to-rose-700",
  ]

  return {
    id: index + 1,
    title: track.name,
    artist: track.artists.map((artist) => artist.name).join(", "),
    cover: track.album.images[0]?.url || "/abstract-neon-album-cover.jpg",
    color: colors[index % colors.length],
    audioUrl: track.preview_url || "", // Spotify preview URL (30 seconds)
    duration: formatDuration(track.duration_ms),
    spotifyId: track.id,
    spotifyUrl: track.external_urls.spotify,
  }
}

function formatDuration(durationMs: number): string {
  const minutes = Math.floor(durationMs / 60000)
  const seconds = Math.floor((durationMs % 60000) / 1000)
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
}
