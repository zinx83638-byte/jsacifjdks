import { useState } from 'react'
import './App.css'

// Configuración - Edita aquí tus datos
const config = {
  profile: {
    name: 'PR2',
    username: 'kzrhsiiiiii',
    pronouns: 'She/Her',
    bio: 'heavenly | 🖤',
    avatar: 'https://i.imgur.com/placeholder.jpg', // Cambia por tu imagen
    visitors: '9,093'
  },
  spotify: {
    enabled: true,
    song: 'cobain',
    artist: 'Artist Name',
    time: '0:07 / 1:42',
    albumArt: '🎵'
  },
  socials: [
    {
      name: 'Spotify',
      username: 'tu_usuario_spotify',
      url: 'https://open.spotify.com/user/YOUR_USER_ID',
      icon: (
        <svg viewBox="0 0 24 24" fill="#1ed760">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
        </svg>
      )
    },
    {
      name: 'TikTok',
      username: '@tuusuario',
      url: 'https://www.tiktok.com/@tuusuario',
      icon: (
        <svg viewBox="0 0 24 24" fill="#ffffff">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
        </svg>
      )
    },
    {
      name: 'YouTube',
      username: 'Tu canal',
      url: 'https://www.youtube.com/@tucanal',
      icon: (
        <svg viewBox="0 0 24 24" fill="#FF0000">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      )
    },
    {
      name: 'Roblox',
      username: 'Tu usuario',
      url: 'https://www.roblox.com/users/YOUR_USER_ID/profile',
      icon: (
        <svg viewBox="0 0 24 24" fill="#ffffff">
          <path d="M18.926 23.998L0.002 18.521 5.479 0l18.924 5.477-5.477 18.521zm-9.678-7.598l3.663 1.059 1.059-3.663-3.663-1.059-1.059 3.663z"/>
        </svg>
      )
    }
  ]
}

function App() {
  return (
    <div className="app">
      {/* Profile Section */}
      <div className="profile-section">
        <div className="profile-card">
          <div className="avatar-wrapper">
            <div className="avatar">
              <span className="avatar-text">PR</span>
            </div>
            <div className="status-indicator"></div>
          </div>
          
          <h1 className="profile-name">{config.profile.name}</h1>
          <p className="profile-username">{config.profile.username} • {config.profile.pronouns}</p>
          <p className="profile-bio">{config.profile.bio}</p>
          
          <div className="badges">
            <span className="badge" title="Verified">✓</span>
            <span className="badge" title="Staff">⚡</span>
            <span className="badge" title="Owner">👑</span>
            <span className="badge" title="Developer">💻</span>
          </div>
          
          <div className="visitor-counter">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
            </svg>
            <span>{config.profile.visitors}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="content-section">
        {/* Spotify Now Playing */}
        {config.spotify.enabled && (
          <div className="spotify-card">
            <div className="spotify-header">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#1ed760">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
              <span className="spotify-title">Escuchando en Spotify</span>
            </div>
            <div className="spotify-content">
              <div className="album-art">{config.spotify.albumArt}</div>
              <div className="song-info">
                <div className="song-name">{config.spotify.song}</div>
                <div className="song-time">{config.spotify.time}</div>
              </div>
            </div>
          </div>
        )}

        {/* Social Links */}
        <div className="social-links">
          {config.socials.map((social, index) => (
            <a 
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <div className="social-icon">{social.icon}</div>
              <div className="social-info">
                <div className="social-name">{social.name}</div>
                <div className="social-username">{social.username}</div>
              </div>
              <svg className="arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
