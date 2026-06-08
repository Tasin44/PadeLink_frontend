import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'

// ─── Stat Card ───────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, icon }) {
  return (
    <div className="bg-[#112240] rounded-2xl p-4 flex flex-col gap-2 border border-white/5 hover:border-blue-500/20 transition-all duration-300 group">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400 font-medium">{label}</span>
        {icon && <div className="text-blue-400 opacity-70 group-hover:opacity-100 transition-opacity">{icon}</div>}
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      {sub && <div className="text-xs text-gray-500">{sub}</div>}
    </div>
  )
}

// ─── Match Card ──────────────────────────────────────────────────────────────
function MatchCard({ status, title, location, time, onJoin }) {
  const statusColor = status === 'Open' ? 'bg-green-500' : 'bg-yellow-500'
  return (
    <div className="bg-[#0d1b2e] border border-white/5 rounded-xl p-3 flex items-center gap-3 hover:border-blue-500/30 transition-all duration-200 group">
      <div className={`w-2 h-2 rounded-full ${statusColor} flex-shrink-0`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{title}</p>
        <p className="text-xs text-gray-500 truncate mt-0.5">
          <span className="mr-2">📍 {location}</span>
          <span>🕐 {time}</span>
        </p>
      </div>
      <button
        onClick={onJoin}
        className="flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
      >
        Join →
      </button>
    </div>
  )
}

// ─── Court Card ──────────────────────────────────────────────────────────────
function CourtCard({ name, address, price, onBook }) {
  return (
    <div className="bg-[#0d1b2e] border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/30 transition-all duration-200 group">
      <div className="h-28 overflow-hidden relative">
        <img
          src="/frontend_media/court.png"
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2e]/80 to-transparent" />
      </div>
      <div className="p-3">
        <p className="text-sm font-semibold text-white truncate">{name}</p>
        <p className="text-xs text-gray-500 mt-0.5 truncate">📍 {address}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs font-bold text-blue-400">{price}</span>
          <button
            onClick={onBook}
            className="text-xs bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white px-3 py-1 rounded-lg border border-blue-600/30 hover:border-blue-600 transition-all duration-200 font-medium"
          >
            Book
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Action Button ────────────────────────────────────────────────────────────
function ActionBtn({ icon, label, onClick, primary }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-all duration-200 flex-1
        ${primary
          ? 'bg-blue-600/20 border-blue-500/40 text-blue-300 hover:bg-blue-600 hover:text-white hover:border-blue-600'
          : 'bg-[#112240] border-white/5 text-gray-300 hover:border-blue-500/30 hover:text-white'
        }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-center leading-tight">{label}</span>
    </button>
  )
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const matches = [
    { status: 'Open', title: 'Team looking for player', location: 'No 88/10, Canvas Fields', time: '18:00' },
    { status: 'Open', title: 'Team looking for player', location: 'No 44/17, Granada Fields', time: '19:30' },
    { status: 'Open', title: 'Casual doubles match', location: 'Nexus Court, Whitefield', time: '08:00' },
  ]

  const courts = [
    { name: 'Visual Padel Center', address: '34110, Court 2 - 2.5m', price: 'CHF 15/hr' },
    { name: 'Nexus Padel Courts', address: 'Whitefield, Bengaluru', price: 'CHF 20/hr' },
  ]

  return (
    <div className="flex min-h-screen bg-[#0d1b2e] font-sans">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-y-auto pb-20 md:pb-0">
        {/* Top bar (mobile) */}
        <div className="sticky top-0 z-20 md:hidden bg-[#0d1b2e]/90 backdrop-blur border-b border-white/5 flex items-center justify-between px-4 py-3">
          <button onClick={() => setMobileOpen(true)} className="text-gray-400 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <img src="/frontend_media/paddle_link.png" alt="PadeLink" className="w-8 h-8 object-contain" />
          <img src="/frontend_media/olivia.jpg" alt="Olivia" className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/40" />
        </div>

        <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">

          {/* ── Header ── */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white">Welcome back, Olivia 👋</h1>
              <p className="text-sm text-gray-400 mt-0.5">Have a nice day</p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <button className="relative text-gray-400 hover:text-white p-2 rounded-xl hover:bg-white/5 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
              </button>
              <img src="/frontend_media/olivia.jpg" alt="Olivia" className="w-9 h-9 rounded-full object-cover ring-2 ring-blue-500/40 cursor-pointer" />
            </div>
          </div>

          {/* ── Stats ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
            <StatCard
              label="Current level"
              value="9"
              icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>}
            />
            <StatCard
              label="Matches played"
              value="52"
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
            />
            <StatCard
              label="Commitment score"
              value="88"
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
            />
            <StatCard
              label="Total XP earned"
              value="132 XP"
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
            />
          </div>

          {/* ── Find Me A Match CTA ── */}
          <button
            id="find-match-cta-btn"
            className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3.5 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 mb-5 text-sm shadow-lg shadow-blue-600/20"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Find Me A Match
          </button>

          {/* ── Quick Actions ── */}
          <div className="flex gap-3 mb-6">
            <ActionBtn icon="🏟️" label="Reserve a court" onClick={() => {}} />
            <ActionBtn icon="🎮" label="Create a game" onClick={() => navigate('/create-match')} primary />
            <ActionBtn icon="🤝" label="Join a game" onClick={() => {}} />
          </div>

          {/* ── Map + Right column ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-white/5 relative group" style={{ minHeight: '280px' }}>
              <img
                src="/frontend_media/map.png"
                alt="Map view"
                className="w-full h-full object-cover"
                style={{ minHeight: '280px' }}
              />
              {/* Map overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2e]/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3">
                <div className="bg-[#0d1b2e]/80 backdrop-blur-sm border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
                  <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span className="text-xs text-gray-300">Showing courts near you • Bangalore</span>
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="flex flex-col gap-4">

              {/* Available Matches */}
              <div className="bg-[#112240] rounded-2xl p-4 border border-white/5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-white">Available Matches</h2>
                  <button className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors">See all</button>
                </div>
                <div className="flex flex-col gap-2">
                  {matches.map((m, i) => (
                    <MatchCard
                      key={i}
                      status={m.status}
                      title={m.title}
                      location={m.location}
                      time={m.time}
                      onJoin={() => {}}
                    />
                  ))}
                </div>
              </div>

              {/* Available Courts */}
              <div className="bg-[#112240] rounded-2xl p-4 border border-white/5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-white">Available Courts</h2>
                  <button className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors">See all</button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {courts.map((c, i) => (
                    <CourtCard key={i} name={c.name} address={c.address} price={c.price} onBook={() => {}} />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  )
}
