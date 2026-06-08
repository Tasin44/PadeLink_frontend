import { useState } from 'react'
import Sidebar from './Sidebar'

// ─── Player avatar stack ──────────────────────────────────────────────────────
const plyImages = ['/frontend_media/ply1.png', '/frontend_media/ply2.png', '/frontend_media/ply3.png', '/frontend_media/ply4.png']

function AvatarStack({ count = 4 }) {
  return (
    <div className="flex items-center">
      {plyImages.slice(0, count).map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`Player ${i + 1}`}
          className="w-8 h-8 rounded-full object-cover border-2 border-[#112240] -ml-2 first:ml-0 ring-1 ring-white/10"
          style={{ zIndex: count - i }}
        />
      ))}
    </div>
  )
}

// ─── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const styles = {
    Confirmed: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    Pending:   'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
    Completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  }
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${styles[status] || styles.Confirmed}`}>
      {status}
    </span>
  )
}

// ─── Booking Card ─────────────────────────────────────────────────────────────
function BookingCard({ booking, onCancel, onViewDetails }) {
  const [cancelled, setCancelled] = useState(false)

  const handleCancel = () => {
    setCancelled(true)
    onCancel && onCancel(booking.id)
  }

  return (
    <div className={`bg-[#0d1b2e] border rounded-2xl p-4 flex flex-col gap-3 transition-all duration-300
      ${cancelled ? 'opacity-50 border-white/5' : 'border-white/5 hover:border-blue-500/20'}`}
    >
      {/* Top row: time + status */}
      <div className="flex items-center justify-between">
        <span className="text-base font-bold text-white tracking-tight">{booking.time}</span>
        <StatusBadge status={cancelled ? 'Cancelled' : booking.status} />
      </div>

      {/* Location */}
      <div className="flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
        <span className="text-sm font-medium text-blue-400 hover:text-blue-300 cursor-pointer transition-colors">
          {booking.location}
        </span>
      </div>

      {/* Court & price */}
      <p className="text-xs text-gray-400 -mt-1">
        {booking.court} · <span className="text-white font-semibold">{booking.price}</span>
      </p>

      {/* Players */}
      <AvatarStack count={booking.players} />

      {/* Action buttons */}
      <div className="flex gap-2 pt-1">
        <button
          id={`view-details-${booking.id}`}
          onClick={() => onViewDetails && onViewDetails(booking.id)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold
            py-2.5 rounded-xl transition-all duration-200 shadow-md shadow-blue-600/20"
        >
          View Details
        </button>
        <button
          id={`cancel-${booking.id}`}
          onClick={handleCancel}
          disabled={cancelled}
          className="flex-1 bg-transparent hover:bg-red-500/10 border border-white/15 hover:border-red-500/40
            text-gray-300 hover:text-red-400 text-sm font-semibold py-2.5 rounded-xl
            transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {cancelled ? 'Cancelled' : 'Cancel'}
        </button>
      </div>
    </div>
  )
}

// ─── Booking data ─────────────────────────────────────────────────────────────
const allBookings = [
  { id: 1,  time: '18:30 – 20:00', location: 'Geneva Padel', court: 'Court 1', price: 'CHF 15', status: 'Confirmed', players: 4, day: 'today' },
  { id: 2,  time: '18:30 – 20:00', location: 'Geneva Padel', court: 'Court 1', price: 'CHF 15', status: 'Confirmed', players: 4, day: 'today' },
  { id: 3,  time: '18:30 – 20:00', location: 'Geneva Padel', court: 'Court 1', price: 'CHF 15', status: 'Confirmed', players: 3, day: 'today' },
  { id: 4,  time: '18:30 – 20:00', location: 'Geneva Padel', court: 'Court 1', price: 'CHF 15', status: 'Confirmed', players: 4, day: 'today' },
  { id: 5,  time: '09:00 – 10:30', location: 'Visual Padel Center', court: 'Court 2', price: 'CHF 20', status: 'Confirmed', players: 4, day: 'week' },
  { id: 6,  time: '14:00 – 15:30', location: 'Nexus Courts',        court: 'Court A', price: 'CHF 18', status: 'Pending',   players: 2, day: 'week' },
  { id: 7,  time: '17:00 – 18:30', location: 'Geneva Padel',        court: 'Court 3', price: 'CHF 15', status: 'Confirmed', players: 3, day: 'week' },
  { id: 8,  time: '10:00 – 11:30', location: 'Arena Padel',         court: 'Court 1', price: 'CHF 22', status: 'Completed', players: 4, day: 'all'  },
  { id: 9,  time: '16:00 – 17:30', location: 'City Padel Club',     court: 'Court B', price: 'CHF 12', status: 'Completed', players: 4, day: 'all'  },
]

// ─── Tabs ─────────────────────────────────────────────────────────────────────
const tabs = [
  { key: 'today', label: 'Today' },
  { key: 'week',  label: 'This Week' },
  { key: 'all',   label: 'All' },
]

// ─── My Bookings Page ─────────────────────────────────────────────────────────
export default function MyBookings() {
  const [activeTab, setActiveTab]   = useState('today')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [detailModal, setDetailModal] = useState(null)

  const filtered = allBookings.filter(b =>
    activeTab === 'all'   ? true :
    activeTab === 'week'  ? b.day === 'week' || b.day === 'today' :
    b.day === activeTab
  )

  const todayCount = allBookings.filter(b => b.day === 'today').length
  const weekCount  = allBookings.filter(b => b.day === 'week' || b.day === 'today').length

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

          {/* ── Card container ── */}
          <div className="bg-[#112240] rounded-3xl border border-white/5 overflow-hidden">

            {/* Tab switcher */}
            <div className="flex border-b border-white/5 px-4 pt-4 gap-1">
              {tabs.map(({ key, label }) => {
                const count = key === 'today' ? todayCount : key === 'week' ? weekCount : allBookings.length
                return (
                  <button
                    key={key}
                    id={`bookings-tab-${key}`}
                    onClick={() => setActiveTab(key)}
                    className={`relative px-4 py-2.5 text-sm font-semibold rounded-t-xl transition-all duration-200
                      ${activeTab === key
                        ? 'text-blue-400'
                        : 'text-gray-400 hover:text-gray-200'}`}
                  >
                    {label}
                    {/* count pill */}
                    {activeTab !== key && (
                      <span className="ml-1.5 text-[10px] bg-white/10 text-gray-400 px-1.5 py-0.5 rounded-full">
                        {count}
                      </span>
                    )}
                    {/* Active indicator */}
                    {activeTab === key && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Booking list */}
            <div className="p-4 flex flex-col gap-3 animate-fadeIn">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-gray-500 text-sm">No bookings found</p>
                </div>
              ) : (
                filtered.map(b => (
                  <BookingCard
                    key={b.id}
                    booking={b}
                    onViewDetails={(id) => setDetailModal(b)}
                  />
                ))
              )}
            </div>
          </div>

        </div>
      </main>

      {/* ── Detail Modal ── */}
      {detailModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setDetailModal(null)}
        >
          <div
            className="bg-[#112240] border border-white/10 rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-fadeIn"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-white">Booking Details</h2>
              <button
                onClick={() => setDetailModal(null)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Details */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Status</span>
                <StatusBadge status={detailModal.status} />
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Time</span>
                <span className="text-sm font-semibold text-white">{detailModal.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Venue</span>
                <span className="text-sm font-semibold text-blue-400">{detailModal.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Court</span>
                <span className="text-sm font-semibold text-white">{detailModal.court}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Price</span>
                <span className="text-sm font-bold text-white">{detailModal.price}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Players</span>
                <AvatarStack count={detailModal.players} />
              </div>
            </div>

            <button
              onClick={() => setDetailModal(null)}
              className="btn-primary mt-6"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
