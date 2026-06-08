import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'

// ─── Badge SVG mapping (4 real SVGs, cycle for 10 levels) ─────────────────────
const badgeSvgs = [
  '/frontend_media/Camada_1.svg',
  '/frontend_media/Camada_1(1).svg',
  '/frontend_media/Camada_1(2).svg',
  '/frontend_media/Camada_1(3).svg',
]

const BADGE_LEVELS = [
  { level: 1,  name: 'Rookie',    svgIdx: 0, tier: 'iron'     },
  { level: 2,  name: 'Initiate',  svgIdx: 0, tier: 'iron'     },
  { level: 3,  name: 'Amateur',   svgIdx: 1, tier: 'silver'   },
  { level: 4,  name: 'Regular',   svgIdx: 1, tier: 'silver'   },
  { level: 5,  name: 'Confirmed', svgIdx: 2, tier: 'gold'     },
  { level: 6,  name: 'Advanced',  svgIdx: 2, tier: 'gold'     },
  { level: 7,  name: 'Expert',    svgIdx: 3, tier: 'platinum' },
  { level: 8,  name: 'Elite',     svgIdx: 3, tier: 'platinum' },
  { level: 9,  name: 'Pro',       svgIdx: 3, tier: 'diamond'  },
  { level: 10, name: 'Legend',    svgIdx: 3, tier: 'legend'   },
]

// tier → visual treatment
const tierStyle = {
  iron:     { filter: 'grayscale(1) brightness(0.6)',   glow: '' },
  silver:   { filter: 'grayscale(0.4) brightness(0.9)', glow: '' },
  gold:     { filter: 'sepia(0.8) saturate(2) brightness(1.1) hue-rotate(-10deg)', glow: '' },
  platinum: { filter: 'saturate(1.5) brightness(1.2)',  glow: 'drop-shadow(0 0 6px #818cf8)' },
  diamond:  { filter: 'saturate(2) brightness(1.3)',    glow: 'drop-shadow(0 0 8px #38bdf8)' },
  legend:   { filter: 'saturate(3) brightness(1.4)',    glow: 'drop-shadow(0 0 12px #f59e0b)' },
}

const tierBorder = {
  iron:     'border-gray-600/40',
  silver:   'border-gray-400/50',
  gold:     'border-yellow-500/60',
  platinum: 'border-indigo-400/60',
  diamond:  'border-sky-400/60',
  legend:   'border-amber-400/80',
}

// ─── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ value, label }) {
  return (
    <div className="bg-[#0d1b2e] border border-white/5 rounded-2xl p-5 flex flex-col items-center justify-center gap-1 hover:border-blue-500/20 transition-all duration-200">
      <span className="text-2xl font-bold text-white">{value}</span>
      <span className="text-xs text-gray-400">{label}</span>
    </div>
  )
}

// ─── Simple SVG Line Chart ─────────────────────────────────────────────────────
function LineChart({ data }) {
  const W = 600, H = 160, PAD = 30
  const maxVal = Math.max(...data.map(d => d.value)) + 3
  const minVal = Math.max(0, Math.min(...data.map(d => d.value)) - 3)
  const range  = maxVal - minVal || 1

  const pts = data.map((d, i) => ({
    x: PAD + (i / (data.length - 1)) * (W - PAD * 2),
    y: PAD + ((maxVal - d.value) / range) * (H - PAD * 2),
    ...d,
  }))

  const polyline = pts.map(p => `${p.x},${p.y}`).join(' ')

  // area fill path
  const area = `M${pts[0].x},${pts[0].y} ` +
    pts.slice(1).map(p => `L${p.x},${p.y}`).join(' ') +
    ` L${pts[pts.length-1].x},${H - PAD} L${pts[0].x},${H - PAD} Z`

  const yTicks = [5, 7, 10, 15, 20]

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H + 24}`}
        className="w-full"
        style={{ minWidth: '300px' }}
      >
        {/* Y-axis grid lines & labels */}
        {yTicks.map(t => {
          const y = PAD + ((maxVal - t) / range) * (H - PAD * 2)
          if (y < PAD || y > H - PAD) return null
          return (
            <g key={t}>
              <line x1={PAD} y1={y} x2={W - PAD} y2={y} stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4 4" />
              <text x={PAD - 4} y={y + 4} textAnchor="end" fill="#6b7280" fontSize="10">{t}</text>
            </g>
          )
        })}

        {/* Bars (match points) */}
        {pts.map((p, i) => (
          <rect
            key={i}
            x={p.x - 8}
            y={p.y}
            width={16}
            height={H - PAD - p.y}
            rx="4"
            fill="url(#barGrad)"
            opacity="0.5"
          />
        ))}

        {/* Gradient area under line */}
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1e3a5f" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#areaGrad)" />

        {/* Line */}
        <polyline
          points={polyline}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Dots */}
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={5} fill="#0d1b2e" stroke="#3b82f6" strokeWidth="2.5" />
            <circle cx={p.x} cy={p.y} r={2.5} fill="#60a5fa" />
          </g>
        ))}

        {/* X-axis labels */}
        {pts.map((p, i) => (
          <text key={i} x={p.x} y={H + 16} textAnchor="middle" fill="#6b7280" fontSize="11">
            {p.label}
          </text>
        ))}
      </svg>
    </div>
  )
}

// ─── MY STATS PAGE ─────────────────────────────────────────────────────────────
export default function MyStats() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [chartTab, setChartTab]     = useState('last10')

  // ── Simulated API response ──────────────────────────────────────────────────
  // In production, replace this with: const [stats, setStats] = useState(null)
  // then fetch('/api/stats') in useEffect and setStats(res.json())
  const stats = {
    name:          'Lucas Paul',
    avatar:        '/frontend_media/ply1.png',
    currentLevel:  3,
    currentXP:     368,
    nextLevelXP:   500,
    nextLevelName: 'Regular',
    badges: [1, 2, 3], // unlocked badge levels (from API)
    matches:       52,
    winRate:       '63%',
    level:         6.7,
    totalTime:     '56h',
    avgMatch:      '2h02',
    partners:      147,
    progression: {
      last10: [
        { label: 'M1', value: 17 },
        { label: 'M2', value: 16 },
        { label: 'M3', value: 14 },
        { label: 'M4', value: 14 },
        { label: 'M5', value: 15 },
        { label: 'M6', value: 9  },
      ],
      '3month': [
        { label: 'W1', value: 12 },
        { label: 'W2', value: 15 },
        { label: 'W3', value: 10 },
        { label: 'W4', value: 18 },
        { label: 'W5', value: 14 },
        { label: 'W6', value: 16 },
      ],
      alltime: [
        { label: 'Jan', value: 8  },
        { label: 'Feb', value: 11 },
        { label: 'Mar', value: 15 },
        { label: 'Apr', value: 13 },
        { label: 'May', value: 17 },
        { label: 'Jun', value: 20 },
      ],
    },
  }

  const xpProgress = Math.round((stats.currentXP / stats.nextLevelXP) * 100)
  const xpRemaining = stats.nextLevelXP - stats.currentXP

  const chartData = chartTab === 'last10'   ? stats.progression.last10
                  : chartTab === '3month'   ? stats.progression['3month']
                  : stats.progression.alltime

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

          {/* ── Profile + Level Card ── */}
          <div className="bg-[#112240] border border-white/5 rounded-3xl p-5 md:p-6 mb-5">

            {/* Profile row */}
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={stats.avatar}
                    alt={stats.name}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover ring-2 ring-blue-500/30"
                  />
                  {/* level badge overlay */}
                  <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-[#112240]">
                    Lv{stats.currentLevel}
                  </div>
                </div>
                <div>
                  <h2 className="text-lg md:text-xl font-bold text-white">{stats.name}</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Current Level</p>
                  <p className="text-base font-bold text-blue-400 mt-0.5">Level {stats.currentLevel}</p>
                </div>
              </div>

              {/* Current badge shield */}
              <div className="flex-shrink-0">
                <div className="relative w-16 h-16 md:w-20 md:h-20">
                  <img
                    src={badgeSvgs[BADGE_LEVELS[stats.currentLevel - 1].svgIdx]}
                    alt="Current badge"
                    className="w-full h-full object-contain"
                    style={{
                      filter: tierStyle[BADGE_LEVELS[stats.currentLevel - 1].tier].filter
                        + ' ' + tierStyle[BADGE_LEVELS[stats.currentLevel - 1].tier].glow,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-black text-xl drop-shadow-lg">{stats.currentLevel}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Next level + progress */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">
                  Next Level :{' '}
                  <span className="text-blue-400 font-semibold">{stats.nextLevelName}</span>
                </span>
                <span className="font-bold text-blue-400">{xpProgress}%</span>
              </div>

              {/* Bar */}
              <div className="relative h-2.5 bg-[#0d1b2e] rounded-full overflow-hidden border border-white/5">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-700"
                  style={{ width: `${xpProgress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>
                  <span className="text-white font-semibold">{stats.currentXP}</span>
                  {' / '}{stats.nextLevelXP}
                  {' '}<span className="text-blue-400 font-medium">XP</span>
                </span>
                <span>{xpRemaining} XP to next level</span>
              </div>
            </div>
          </div>

          {/* ── Badge Row ── */}
          <div className="bg-[#112240] border border-white/5 rounded-3xl p-4 md:p-5 mb-5 overflow-x-auto">
            <div className="flex gap-2 min-w-max md:min-w-0 md:flex-wrap md:justify-between">
              {BADGE_LEVELS.map((badge) => {
                const unlocked = stats.badges.includes(badge.level)
                const isCurrent = badge.level === stats.currentLevel
                const ts = tierStyle[badge.tier]

                return (
                  <div
                    key={badge.level}
                    className={`flex flex-col items-center gap-1.5 px-2 py-2 rounded-2xl border transition-all duration-200 min-w-[56px]
                      ${isCurrent
                        ? 'border-blue-500/70 bg-blue-600/10 shadow-lg shadow-blue-500/10'
                        : unlocked
                          ? `${tierBorder[badge.tier]} bg-white/3`
                          : 'border-white/5 opacity-40'
                      }`}
                  >
                    {/* Badge image */}
                    <div className="relative w-10 h-10">
                      <img
                        src={badgeSvgs[badge.svgIdx]}
                        alt={badge.name}
                        className="w-full h-full object-contain"
                        style={{
                          filter: unlocked
                            ? `${ts.filter} ${ts.glow}`
                            : 'grayscale(1) brightness(0.4)',
                        }}
                      />
                      {/* Level number overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className={`font-black text-xs drop-shadow-sm
                            ${isCurrent ? 'text-blue-200' : unlocked ? 'text-white' : 'text-gray-600'}`}
                        >
                          {badge.level}
                        </span>
                      </div>
                      {/* Lock icon for locked badges */}
                      {!unlocked && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gray-700 rounded-full flex items-center justify-center border border-gray-600">
                          <svg className="w-2 h-2 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                          </svg>
                        </div>
                      )}
                    </div>
                    {/* Label */}
                    <span className={`text-[10px] font-medium text-center leading-tight
                      ${isCurrent ? 'text-blue-300' : unlocked ? 'text-gray-300' : 'text-gray-600'}`}>
                      {badge.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Stats Grid ── */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            <StatCard value={stats.matches}   label="Matches"    />
            <StatCard value={stats.winRate}   label="Win Rate"   />
            <StatCard value={stats.level}     label="Level"      />
            <StatCard value={stats.totalTime} label="Total Time" />
            <StatCard value={stats.avgMatch}  label="Avg/match"  />
            <StatCard value={stats.partners}  label="Partners"   />
          </div>

          {/* ── Level Progression ── */}
          <div className="bg-[#112240] border border-white/5 rounded-3xl p-4 md:p-5">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <h2 className="text-sm font-semibold text-white">Level progression</h2>
              <div className="flex gap-1.5 bg-[#0d1b2e] rounded-xl p-1 border border-white/5">
                {[
                  { key: 'last10',  label: 'Last 10'  },
                  { key: '3month',  label: '3 month'  },
                  { key: 'alltime', label: 'All time' },
                ].map(({ key, label }) => (
                  <button
                    key={key}
                    id={`chart-tab-${key}`}
                    onClick={() => setChartTab(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200
                      ${chartTab === key
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                        : 'text-gray-400 hover:text-gray-200'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart */}
            <div className="animate-fadeIn">
              <LineChart data={chartData} />
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}
