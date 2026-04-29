import React from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'

export default function App() {
  const songs = [
    { title: 'Midnight Soul', genre: 'R&B / Soul' },
    { title: 'Velvet Roads', genre: 'Country' },
    { title: 'Indie Nights', genre: 'Indie Pop' },
    { title: 'Golden Jazz', genre: 'Jazz' },
    { title: 'Royal Bars', genre: 'Rap' },
    { title: 'Symphony Noir', genre: 'Classical' },
  ]

  return (
    <div>
      <div className="hero">
        <div className="overlay">
          <h1 style={{ fontSize: 50, letterSpacing: 3 }}>Vallon Bell</h1>
          <p>Luxury Sound • Multi-Genre Artist</p>
          <button>Listen Now</button>
        </div>
      </div>

      <div style={{ padding: 40, textAlign: 'center' }}>
        <h2>Multi-Million Dollar Sound Experience</h2>
        <p style={{ color: '#aaa' }}>
          Jazz • Country • Indie Pop • Classical • R&B • Rap • Soul
        </p>
      </div>

      <div className="grid" style={{ padding: 40 }}>
        {songs.map((s, i) => (
          <div className="card" key={i}>
            <h3>{s.title}</h3>
            <p style={{ color: '#aaa' }}>{s.genre}</p>
            <button>Play</button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', padding: 40 }}>
        <h2>Connect</h2>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button>Apple Music</button>
          <button>Amazon Music</button>
          <button>iTunes</button>
          <button>Instagram</button>
        </div>
      </div>
      <SpeedInsights />
    </div>
  )
}
