import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'

// ─── Match Type Button ────────────────────────────────────────────────────────
function MatchTypeBtn({ icon, label, selected, onClick, id }) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      className={`flex-1 flex flex-col items-center gap-2 py-4 px-3 rounded-xl border transition-all duration-200
        ${selected
          ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/25'
          : 'bg-[#0d1b2e] border-white/10 text-gray-400 hover:border-blue-500/40 hover:text-gray-200'
        }`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-xs font-semibold tracking-wide">{label}</span>
    </button>
  )
}

// ─── Form Field Wrapper ───────────────────────────────────────────────────────
function Field({ label, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-xs font-medium text-gray-400 uppercase tracking-widest">
        {label}
      </label>
      {children}
    </div>
  )
}

// ─── Create Match Page ────────────────────────────────────────────────────────
export default function CreateMatch() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [matchType, setMatchType] = useState('Duo')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [location, setLocation] = useState('')
  const [visibility, setVisibility] = useState('Public')
  const [loading, setLoading] = useState(false)
  const [published, setPublished] = useState(false)

  const handlePublish = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setPublished(true)
    }, 1200)
  }

  if (published) {
    return (
      <div className="flex min-h-screen bg-[#0d1b2e] font-sans">
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center flex flex-col items-center gap-4 max-w-xs">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-white">Match Published!</h2>
            <p className="text-sm text-gray-400">Your match is now live. Players can join it from the match board.</p>
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-primary mt-2"
            >
              Back to Dashboard
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#0d1b2e] font-sans">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-y-auto pb-20 md:pb-0">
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
          <div className="flex items-center gap-3 mb-8">
            <button
              onClick={() => navigate('/dashboard')}
              id="create-match-back-btn"
              className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm font-medium group"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-white">Create A Match</h1>
          </div>

          <form onSubmit={handlePublish} className="flex flex-col gap-7">

            {/* ── Match Type ── */}
            <div className="flex flex-col gap-3">
              <h2 className="text-sm font-semibold text-white">Match type</h2>
              <div className="flex gap-3">
                {[
                  { id: 'match-type-solo', type: 'Solo', icon: '🧍' },
                  { id: 'match-type-duo', type: 'Duo', icon: '👥' },
                  { id: 'match-type-full', type: 'Full Match', icon: '🏟️' },
                ].map(({ id, type, icon }) => (
                  <MatchTypeBtn
                    key={type}
                    id={id}
                    icon={icon}
                    label={type}
                    selected={matchType === type}
                    onClick={() => setMatchType(type)}
                  />
                ))}
              </div>
            </div>

            {/* ── Date & Time ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Select Date" htmlFor="match-date">
                <div className="relative">
                  <input
                    id="match-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="auth-input pr-10 [color-scheme:dark]"
                  />
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </Field>

              <Field label="Select Time" htmlFor="match-time">
                <div className="relative">
                  <input
                    id="match-time"
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="auth-input pr-10 [color-scheme:dark]"
                  />
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </Field>
            </div>

            {/* ── Location ── */}
            <Field label="Select Location" htmlFor="match-location">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  id="match-location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Search court or address..."
                  className="auth-input pl-10"
                />
              </div>
            </Field>

            {/* ── Visibility ── */}
            <div className="flex flex-col gap-3">
              <h2 className="text-sm font-semibold text-white">Visibility</h2>
              <div className="flex gap-3">
                {['Public', 'Invite only'].map((v) => (
                  <button
                    key={v}
                    type="button"
                    id={`visibility-${v.toLowerCase().replace(' ', '-')}`}
                    onClick={() => setVisibility(v)}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200
                      ${visibility === v
                        ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20'
                        : 'bg-[#0d1b2e] border-white/10 text-gray-400 hover:border-blue-500/30 hover:text-gray-200'
                      }`}
                  >
                    {v === 'Public' ? '🌐' : '🔒'} {v}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Additional options ── */}
            <div className="bg-[#112240] rounded-2xl p-4 border border-white/5 flex flex-col gap-4">
              <h2 className="text-sm font-semibold text-white">Match details</h2>

              <Field label="Max Players" htmlFor="match-max-players">
                <select
                  id="match-max-players"
                  className="auth-input appearance-none cursor-pointer"
                  defaultValue="4"
                >
                  {[2, 3, 4].map((n) => (
                    <option key={n} value={n} className="bg-[#112240]">{n} players</option>
                  ))}
                </select>
              </Field>

              <Field label="Skill Level" htmlFor="match-skill-level">
                <select
                  id="match-skill-level"
                  className="auth-input appearance-none cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-[#112240]">Select skill level</option>
                  {['Beginner', 'Intermediate', 'Advanced', 'Competitive'].map((l) => (
                    <option key={l} value={l} className="bg-[#112240]">{l}</option>
                  ))}
                </select>
              </Field>

              <Field label="Notes (optional)" htmlFor="match-notes">
                <textarea
                  id="match-notes"
                  rows={3}
                  placeholder="Any notes for players who want to join..."
                  className="auth-input resize-none"
                />
              </Field>
            </div>

            {/* ── Publish Button ── */}
            <button
              id="publish-match-btn"
              type="submit"
              disabled={loading}
              className="btn-primary py-4 text-base shadow-lg shadow-blue-600/25"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Publishing...
                </span>
              ) : '🚀 Publish Match'}
            </button>

          </form>
        </div>
      </main>
    </div>
  )
}
