# Spotify API Integration Setup

This guide will help you set up Spotify API integration for your music player application.

## Prerequisites

- A Spotify account
- A Spotify Developer account (free)

## Step 1: Create a Spotify App

1. Go to the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click "Create App"
4. Fill in the app details:
   - **App name**: Your music player app name
   - **App description**: Brief description of your app
   - **Website**: Your app's website (can be localhost for development)
   - **Redirect URI**: `http://localhost:3000/api/auth/callback/spotify`
   - **API/SDKs**: Select "Web API"
5. Click "Save"
6. Note down your **Client ID** and **Client Secret**

## Step 2: Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and replace the placeholder values:
   ```env
   SPOTIFY_CLIENT_ID=your_actual_client_id_here
   SPOTIFY_CLIENT_SECRET=your_actual_client_secret_here
   SPOTIFY_REDIRECT_URI=http://localhost:3000/api/auth/callback/spotify
   ```

## Step 3: Get a Temporary Access Token (Development)

For development and testing, you can get a temporary access token:

1. Go to the [Spotify Web API Console](https://developer.spotify.com/console/get-current-user/)
2. Click "Get Token"
3. Select the following scopes:
   - `user-read-private`
   - `user-read-email`
   - `user-top-read`
   - `playlist-read-private`
   - `playlist-read-collaborative`
   - `user-read-playback-state`
   - `user-modify-playback-state`
   - `user-read-currently-playing`
4. Click "Request Token"
5. Copy the generated token and add it to your `.env.local`:
   ```env
   SPOTIFY_ACCESS_TOKEN=your_temporary_token_here
   ```

**Note**: This token expires after 1 hour. For production, use the OAuth flow instead.

## Step 4: Test the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open your browser and go to `http://localhost:3000`

3. You should see a "Connect Spotify" button. Click it to test the OAuth flow.

## Step 5: Production Setup

For production deployment:

1. Update your Spotify app settings in the dashboard:
   - Add your production domain to "Redirect URIs"
   - Update the website URL

2. Set environment variables in your hosting platform:
   - `SPOTIFY_CLIENT_ID`
   - `SPOTIFY_CLIENT_SECRET`
   - `SPOTIFY_REDIRECT_URI` (your production callback URL)

3. Remove the `SPOTIFY_ACCESS_TOKEN` from production environment variables

## Available Features

With the Spotify API integrated, your music player can:

- ✅ Authenticate users with Spotify OAuth
- ✅ Fetch user's top tracks
- ✅ Search for tracks
- ✅ Create playlists
- ✅ Get current playback state
- ✅ Access featured playlists
- ✅ Play 30-second previews of tracks

## Troubleshooting

### Common Issues

1. **"Invalid client" error**: Check that your Client ID and Client Secret are correct
2. **"Invalid redirect URI" error**: Ensure the redirect URI in your Spotify app matches exactly
3. **"Token expired" error**: The temporary token has expired. Get a new one or use OAuth flow
4. **CORS errors**: Make sure your domain is added to the Spotify app settings

### Debug Mode

To see detailed error messages, check your browser's console and the terminal where your Next.js app is running.

## Security Notes

- Never commit your `.env.local` file to version control
- Keep your Client Secret secure
- In production, implement proper token storage (database, encrypted cookies)
- Use HTTPS for all production URLs
- Implement proper state parameter validation in OAuth flow

## API Rate Limits

Spotify has rate limits for API calls:
- 10,000 requests per hour per user
- 1,000 requests per hour for search endpoints

Make sure to implement proper error handling and retry logic for production use.
