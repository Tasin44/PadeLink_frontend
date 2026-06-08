import { useState } from 'react'
import Sidebar from './Sidebar'

// ─── Alert type → icon + color ────────────────────────────────────────────────
const typeStyle = {
  match:   { bg: 'bg-blue-600',   icon: '🎮' },
  booking: { bg: 'bg-green-600',  icon: '📅' },
  invite:  { bg: 'bg-purple-600', icon: '🤝' },
  system:  { bg: 'bg-blue-500',   icon: '🔔' },
  xp:      { bg: 'bg-yellow-600', icon: '⚡' },
}

// ─── Sample alerts (replace data fetch from API) ───────────────────────────────
const initialAlerts = [
  { id: 1,  type: 'match',   title: 'New match available near you',      body: 'A Duo match at Geneva Padel is looking for players. Join now!',         time: '10:42 AM', read: false },
  { id: 2,  type: 'invite',  title: 'You received a game invitation',    body: 'Iva Ryan invited you to play at Visual Padel Center on Saturday.',      time: '10:42 AM', read: false },
  { id: 3,  type: 'booking', title: 'Booking confirmed',                 body: 'Your court reservation at Geneva Padel (Court 1) is confirmed.',        time: '09:15 AM', read: true  },
  { id: 4,  type: 'xp',      title: 'You earned 50 XP!',                body: 'Great game! You gained 50 XP and moved closer to the next level.',      time: '08:30 AM', read: true  },
  { id: 5,  type: 'match',   title: 'Match reminder in 1 hour',          body: 'Your match at Visual Padel Center starts at 18:30. Don\'t be late!',   time: 'Yesterday', read: true },
  { id: 6,  type: 'system',  title: 'Profile setup complete',            body: 'Your player profile is all set. Start finding matches near you.',       time: 'Yesterday', read: true },
  { id: 7,  type: 'invite',  title: 'Ralph Edwards wants to play again', body: 'Ralph Edwards sent you a play-again request for this weekend.',         time: 'Mon',       read: true },
  { id: 8,  type: 'booking', title: 'Upcoming booking tomorrow',         body: 'Reminder: you have a court booked at Nexus Courts at 14:00 tomorrow.',  time: 'Mon',       read: true },
]

// ─── Single Alert Row ─────────────────────────────────────────────────────────
function AlertRow({ alert, onRead, onDelete }) {
  const style = typeStyle[alert.type] || typeStyle.system

  return (
    <div
      className={`flex items-start gap-4 px-5 py-4 border-b border-white/5 last:border-0
        transition-all duration-200 cursor-pointer group
        ${!alert.read ? 'bg-[#112240]' : 'bg-transparent hover:bg-white/3'}`}
      onClick={() => onRead(alert.id)}
    >
      {/* Bell icon */}
      <div className={`w-9 h-9 rounded-full ${style.bg} flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg`}>
        <span className="text-base leading-none">{style.icon}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold truncate ${!alert.read ? 'text-white' : 'text-gray-300'}`}>
          {alert.title}
        </p>
        <p className="text-xs text-gray-400 mt-0.5 line-clamp-2 leading-relaxed">
          {alert.body}
        </p>
      </div>

      {/* Right side: time + unread dot + delete */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <span className="text-[11px] text-gray-500 whitespace-nowrap">{alert.time}</span>
        <div className="flex items-center gap-2">
          {!alert.read && (
            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-sm shadow-blue-500/50" />
          )}
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(alert.id) }}
            className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-400 transition-all duration-200"
            title="Dismiss"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── ALERTS PAGE ──────────────────────────────────────────────────────────────
export default function Alerts() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [alerts, setAlerts]         = useState(initialAlerts)
  const [filter, setFilter]         = useState('all')   // all | unread

  const unreadCount = alerts.filter(a => !a.read).length

  const markRead    = (id) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a))
  const deleteAlert = (id) => setAlerts(prev => prev.filter(a => a.id !== id))
  const markAllRead = ()   => setAlerts(prev => prev.map(a => ({ ...a, read: true })))

  const visible = filter === 'unread' ? alerts.filter(a => !a.read) : alerts

  return (
    <div className="flex min-h-screen bg-[#0d1b2e] font-sans">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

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

        <div className="p-4 md:p-6 lg:p-8 max-w-3xl mx-auto">

          {/* ── Header ── */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h1 className="text-xl md:text-2xl font-bold text-white">Alerts</h1>
              {unreadCount > 0 && (
                <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {/* Filter */}
              <div className="flex bg-[#112240] rounded-xl p-1 border border-white/5">
                {[{ key: 'all', label: 'All' }, { key: 'unread', label: 'Unread' }].map(({ key, label }) => (
                  <button
                    key={key}
                    id={`alert-filter-${key}`}
                    onClick={() => setFilter(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200
                      ${filter === key ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {/* Mark all read */}
              {unreadCount > 0 && (
                <button
                  id="mark-all-read-btn"
                  onClick={markAllRead}
                  className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors whitespace-nowrap"
                >
                  Mark all read
                </button>
              )}
            </div>
          </div>

          {/* ── Alerts Card ── */}
          <div className="bg-[#112240] border border-white/5 rounded-3xl overflow-hidden animate-fadeIn">
            {visible.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <p className="text-gray-500 text-sm">You're all caught up!</p>
              </div>
            ) : (
              visible.map(alert => (
                <AlertRow
                  key={alert.id}
                  alert={alert}
                  onRead={markRead}
                  onDelete={deleteAlert}
                />
              ))
            )}
          </div>

        </div>
      </main>
    </div>
  )
}
