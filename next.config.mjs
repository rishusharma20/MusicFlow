/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
<<<<<<< HEAD
=======
    domains: ['i.scdn.co', 'mosaic.scdn.co', 'charts-images.scdn.co'], // Spotify image domains
  },
  env: {
    SPOTIFY_CLIENT_ID: process.env.SPOTIFY_CLIENT_ID,
    SPOTIFY_CLIENT_SECRET: process.env.SPOTIFY_CLIENT_SECRET,
    SPOTIFY_REDIRECT_URI: process.env.SPOTIFY_REDIRECT_URI,
>>>>>>> 25e018279cd1c0703f9a8154ad8b15bb8af2fa1e
  },
}

export default nextConfig
