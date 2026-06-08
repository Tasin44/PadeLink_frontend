import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'

// ─── Player images cycling through ply1–ply4 ─────────────────────────────────
const plyImages = ['/frontend_media/ply1.png', '/frontend_media/ply2.png', '/frontend_media/ply3.png', '/frontend_media/ply4.png']

const players = [
  { id: 1, name: 'Ralph Edwards',   level: 7, dist: '2km',  status: 'played', badge: 'Pro'       },
  { id: 2, name: 'Bessie Cooper',   level: 5, dist: '3km',  status: 'played', badge: 'Regular'   },
  { id: 3, name: 'Darrell Steward', level: 4, dist: '3km',  status: 'invite', badge: 'Intermediate'},
  { id: 4, name: 'Jacob Jones',     level: 3, dist: '2km',  status: 'invite', badge: 'Beginner'  },
  { id: 5, name: 'Theresa Webb',    level: 6, dist: '3km',  status: 'invite', badge: 'Advanced'  },
  { id: 6, name: 'Arlene McCoy',    level: 4, dist: '5km',  status: 'invite', badge: 'Regular'   },
  { id: 7, name: 'Jane Cooper',     level: 3, dist: '3km',  status: 'invite', badge: 'Beginner'  },
  { id: 8, name: 'Savannah Nguyen', level: 2, dist: '3km',  status: 'invite', badge: 'Beginner'  },
  { id: 9, name: 'Savannah Nguyen', level: 3, dist: '4km',  status: 'invite', badge: 'Regular'   },
  { id: 10, name: 'Savannah Nguyen',level: 2, dist: '6km',  status: 'invite', badge: 'Beginner'  },
]

// ─── Badge colour helper ──────────────────────────────────────────────────────
function badgeColor(badge) {
  return {
    Pro:          'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Advanced:     'bg-purple-500/20 text-purple-400 border-purple-500/30',
    Intermediate: 'bg-blue-500/20   text-blue-400   border-blue-500/30',
    Regular:      'bg-teal-500/20   text-teal-400   border-teal-500/30',
    Beginner:     'bg-gray-500/20   text-gray-400   border-gray-500/30',
  }[badge] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
}

// ─── FIND A COURT tab ─────────────────────────────────────────────────────────
function FindCourtTab() {
  const [search, setSearch]     = useState('')
  const [date, setDate]         = useState('')
  const [time, setTime]         = useState('')
  const [duration, setDuration] = useState('1hr')
  const [radius, setRadius]     = useState(15)
  const [players, setPlayers]   = useState(3)

  const durations = ['45 min', '1hr', '2hr']
  const playerCounts = [1, 2, 3, '4+']

  return (
    <div className="flex flex-col gap-5">

      {/* Search */}
      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          id="find-court-search"
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search court or city..."
          className="auth-input pl-10"
        />
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="find-date" className="text-xs text-gray-400 uppercase tracking-widest font-medium">Select Date</label>
          <div className="relative">
            <input
              id="find-date"
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="auth-input pr-8 [color-scheme:dark] text-sm"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="find-time" className="text-xs text-gray-400 uppercase tracking-widest font-medium">Select Time</label>
          <div className="relative">
            <input
              id="find-time"
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
              className="auth-input pr-8 [color-scheme:dark] text-sm"
            />
          </div>
        </div>
      </div>

      {/* Duration */}
      <div className="flex flex-col gap-2">
        <span className="text-xs text-gray-400 uppercase tracking-widest font-medium">Select Duration</span>
        <div className="flex gap-2">
          {durations.map(d => (
            <button
              key={d}
              id={`duration-${d.replace(' ', '-')}`}
              type="button"
              onClick={() => setDuration(d)}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all duration-200
                ${duration === d
                  ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/20'
                  : 'bg-[#0d1b2e] border-white/10 text-gray-400 hover:border-blue-500/30 hover:text-white'}`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Radius */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-400 uppercase tracking-widest font-medium">Radius</span>
          <span className="text-xs font-bold text-blue-400">{radius} km</span>
        </div>
        <div className="relative">
          <input
            id="radius-slider"
            type="range"
            min={1}
            max={50}
            value={radius}
            onChange={e => setRadius(Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-4
              [&::-webkit-slider-thumb]:h-4
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-blue-500
              [&::-webkit-slider-thumb]:border-2
              [&::-webkit-slider-thumb]:border-white
              [&::-webkit-slider-thumb]:shadow-lg"
            style={{
              background: `linear-gradient(to right, #3b82f6 ${(radius / 50) * 100}%, #1a2f4a ${(radius / 50) * 100}%)`
            }}
          />
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-gray-600">1km</span>
            <span className="text-[10px] text-gray-600">50km</span>
          </div>
        </div>
      </div>

      {/* Players */}
      <div className="flex flex-col gap-2">
        <span className="text-xs text-gray-400 uppercase tracking-widest font-medium">Players</span>
        <div className="flex gap-2">
          {playerCounts.map(p => (
            <button
              key={p}
              id={`players-${p}`}
              type="button"
              onClick={() => setPlayers(p)}
              className={`w-10 h-10 rounded-full text-sm font-bold border transition-all duration-200
                ${players === p
                  ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/20 scale-110'
                  : 'bg-[#0d1b2e] border-white/10 text-gray-400 hover:border-blue-500/30 hover:text-white'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Map Preview */}
      <div className="rounded-2xl overflow-hidden border border-white/5 relative" style={{ height: '200px' }}>
        <img
          src="/frontend_media/map.png"
          alt="Map preview"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2e]/70 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2 left-2 right-2">
          <div className="bg-[#0d1b2e]/80 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center gap-2 border border-white/10">
            <svg className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
            </svg>
            <span className="text-[11px] text-gray-300">Showing courts within {radius}km</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <button
        id="find-me-match-btn"
        className="btn-primary py-3.5 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        Find Me A Match
      </button>
    </div>
  )
}

// ─── INVITE TO PLAY tab ───────────────────────────────────────────────────────
function InviteToPlayTab() {
  const [invited, setInvited] = useState([])

  const toggleInvite = (id) =>
    setInvited(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])

  return (
    <div className="flex flex-col gap-3">
      {/* Search */}
      <div className="relative mb-1">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          id="invite-search"
          type="text"
          placeholder="Search players..."
          className="auth-input pl-10 text-sm"
        />
      </div>

      {/* Player list */}
      <div className="flex flex-col gap-2">
        {players.map((player, i) => {
          const isPlayed   = player.status === 'played'
          const isInvited  = invited.includes(player.id)
          const imgSrc     = plyImages[i % 4]

          return (
            <div
              key={player.id}
              className="flex items-center gap-3 bg-[#0d1b2e] border border-white/5 rounded-2xl px-4 py-3
                hover:border-blue-500/20 transition-all duration-200 group"
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <img
                  src={imgSrc}
                  alt={player.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-white/5 group-hover:ring-blue-500/30 transition-all"
                />
                {/* Online dot */}
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0d1b2e]" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{player.name}</p>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <span className="text-[11px] text-gray-500">Level {player.level}</span>
                  <span className="text-gray-700">·</span>
                  <span className="text-[11px] text-gray-500">{player.dist}</span>
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full border ${badgeColor(player.badge)}`}>
                    {player.badge}
                  </span>
                </div>
              </div>

              {/* Action button */}
              {isPlayed ? (
                <button
                  id={`play-again-${player.id}`}
                  className="flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold
                    px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                >
                  Play again
                </button>
              ) : (
                <button
                  id={`invite-${player.id}`}
                  onClick={() => toggleInvite(player.id)}
                  className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all duration-200 whitespace-nowrap
                    ${isInvited
                      ? 'bg-green-500/20 border-green-500/50 text-green-400'
                      : 'bg-transparent border-white/20 text-gray-300 hover:border-blue-500/50 hover:text-blue-300'}`}
                >
                  {isInvited ? '✓ Invited' : 'Invite'}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Send invites CTA */}
      {invited.length > 0 && (
        <div className="sticky bottom-0 pt-2">
          <button
            id="send-invites-btn"
            className="btn-primary py-3.5 text-sm font-semibold shadow-lg shadow-blue-600/20"
          >
            Send Invites ({invited.length})
          </button>
        </div>
      )}
    </div>
  )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function FindMatch() {
  const navigate   = useNavigate()
  const [tab, setTab]             = useState('court')    // 'court' | 'invite'
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-[#0d1b2e] font-sans">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-y-auto pb-24 md:pb-0">

        {/* Mobile top bar */}
        <div className="sticky top-0 z-20 md:hidden bg-[#0d1b2e]/90 backdrop-blur border-b border-white/5 flex items-center justify-between px-4 py-3">
          <button onClick={() => setMobileOpen(true)} className="text-gray-400 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <img src="/frontend_media/paddle_link.png" alt="PadeLink" className="w-8 h-8 object-contain" />
          <img src="/frontend_media/olivia.jpg" alt="Olivia" className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/40" />
        </div>

        <div className="p-4 md:p-6 lg:p-8 max-w-2xl mx-auto">

          {/* ── Page Header ── */}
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

          {/* ── Tab switcher ── */}
          <div className="flex bg-[#112240] rounded-2xl p-1 mb-6 border border-white/5">
            <button
              id="tab-find-court"
              onClick={() => setTab('court')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200
                ${tab === 'court'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                  : 'text-gray-400 hover:text-gray-200'}`}
            >
              Find a court
            </button>
            <button
              id="tab-invite-to-play"
              onClick={() => setTab('invite')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200
                ${tab === 'invite'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                  : 'text-gray-400 hover:text-gray-200'}`}
            >
              Invite to play
            </button>
          </div>

          {/* ── Tab content ── */}
          <div className="animate-fadeIn">
            {tab === 'court'  && <FindCourtTab />}
            {tab === 'invite' && <InviteToPlayTab />}
          </div>

        </div>
      </main>
    </div>
  )
}
