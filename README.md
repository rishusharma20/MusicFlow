# 🎵 MusicFlow - Advanced Music Player with Spotify Integration

A modern, feature-rich music player built with Next.js, React, and TypeScript, featuring seamless Spotify integration for real-time music playback.

## ✨ Features

### 🎧 Core Music Player
- **Real-time Audio Playback**: Play songs directly from Spotify
- **Spotify Web Playback SDK**: Full integration with Spotify's official playback system
- **Search Functionality**: Search and discover millions of songs on Spotify
- **Playlist Management**: Create and manage playlists
- **Audio Controls**: Play, pause, skip, shuffle, repeat modes
- **Volume Control**: Adjustable volume with mute functionality
- **Progress Tracking**: Real-time progress bar with seek functionality

### 🎨 Modern UI/UX
- **Glassmorphism Design**: Beautiful glass-like interface with backdrop blur effects
- **Dark/Light Theme**: Toggle between dark and light modes
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Animated Visualizations**: Real-time audio visualizations
- **Mini Player Mode**: Compact player for multitasking
- **Smooth Animations**: Fluid transitions and hover effects

### 🔌 Spotify Integration
- **OAuth Authentication**: Secure Spotify login with proper scopes
- **Top Tracks**: Access your personal top tracks
- **Search API**: Search for any song, artist, or album
- **Playlist Creation**: Create playlists directly in your Spotify account
- **Real-time Playback**: Control Spotify playback from the web app
- **Device Transfer**: Transfer playback between devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- Spotify Developer Account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd music-player2
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up Spotify API**
   - Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Create a new app
   - Set redirect URI to: `http://localhost:3000/api/auth/callback/spotify`
   - Copy your Client ID and Client Secret

4. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local`:
   ```env
   SPOTIFY_CLIENT_ID=your_spotify_client_id_here
   SPOTIFY_CLIENT_SECRET=your_spotify_client_secret_here
   SPOTIFY_REDIRECT_URI=http://localhost:3000/api/auth/callback/spotify
   ```

5. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎵 How to Use

### 1. Connect to Spotify
- Click the "Connect Spotify" button in the top-right corner
- Authorize the app with your Spotify account
- Your top tracks will automatically load

### 2. Play Music
- **Search**: Use the search bar to find any song on Spotify
- **Play**: Click the play button to start playback
- **Controls**: Use skip, shuffle, repeat, and volume controls
- **Transfer**: Click "Transfer to This Device" to control Spotify playback

### 3. Create Playlists
- Go to the Dashboard
- Click "Create Playlist" to add your current tracks to a Spotify playlist

## 🛠️ Technical Details

### Architecture
- **Frontend**: Next.js 14 with App Router
- **UI Components**: Radix UI with custom styling
- **Styling**: Tailwind CSS with custom animations
- **Audio**: HTML5 Audio + Spotify Web Playback SDK
- **API**: Spotify Web API v1

### Key Components
- `MusicPlayer`: Main player interface with controls
- `SpotifyAuth`: OAuth authentication component
- `SpotifyWebPlayback`: Spotify Web Playback SDK integration
- `Dashboard`: Music discovery and playlist management
- `Playlist`: Track listing and selection

### API Endpoints
- `/api/auth/spotify`: Initiates Spotify OAuth flow
- `/api/auth/callback/spotify`: Handles OAuth callback

## 🔧 Configuration

### Spotify Scopes
The app requests the following Spotify permissions:
- `user-read-private`: Access user's profile information
- `user-read-email`: Access user's email
- `user-top-read`: Access user's top tracks and artists
- `playlist-read-private`: Access user's private playlists
- `playlist-read-collaborative`: Access collaborative playlists
- `user-read-playback-state`: Access current playback state
- `user-modify-playback-state`: Control playback
- `user-read-currently-playing`: Access currently playing track

### Environment Variables
```env
# Required
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
SPOTIFY_REDIRECT_URI=http://localhost:3000/api/auth/callback/spotify

# Optional (for development)
SPOTIFY_ACCESS_TOKEN=your_temporary_token
```

## 🎨 Customization

### Themes
The app supports both dark and light themes. Toggle using the sun/moon icon in the player.

### Colors
Customize the color scheme by modifying the Tailwind CSS classes in the components.

### Audio Visualizations
The visualizer component can be customized in `components/visualizer.tsx`.

## 🐛 Troubleshooting

### Common Issues

1. **"Invalid client" error**
   - Check your Client ID and Client Secret
   - Ensure they match your Spotify app settings

2. **"Invalid redirect URI" error**
   - Verify the redirect URI in your Spotify app matches exactly
   - Check for trailing slashes or protocol differences

3. **Audio not playing**
   - Some tracks may not have preview URLs available
   - Try using the Spotify Web Playback SDK for full playback
   - Check browser console for error messages

4. **Spotify Web Playback SDK not working**
   - Ensure you're using HTTPS in production
   - Check that your Spotify app has the correct redirect URIs
   - Verify your token has the required scopes

### Debug Mode
Enable debug logging by checking the browser console and terminal output.

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Spotify Web API](https://developer.spotify.com/documentation/web-api/)
- [Spotify Web Playback SDK](https://developer.spotify.com/documentation/web-playback-sdk/)
- [Next.js](https://nextjs.org/)
- [Radix UI](https://www.radix-ui.com/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Search existing issues
3. Create a new issue with detailed information

---

**Happy listening! 🎵**
