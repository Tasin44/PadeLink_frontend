import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Profile() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [name, setName]   = useState('Olivia Rhye')
  const [email]           = useState('olivia@untitledui.com')   // locked, read-only
  const [saved, setSaved] = useState(false)
  const [avatarSrc, setAvatarSrc] = useState('/frontend_media/olivia.jpg')

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  // Allow swapping avatar
  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setAvatarSrc(url)
  }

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
          <img src={avatarSrc} alt="Olivia" className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/40" />
        </div>

        <div className="p-4 md:p-6 lg:p-8 max-w-3xl mx-auto">

          {/* ── Page title ── */}
          <h1 className="text-xl md:text-2xl font-bold text-white mb-6">Profile</h1>

          {/* ── Main card ── */}
          <div className="bg-[#112240] border border-white/5 rounded-3xl overflow-hidden">

            {/* Card header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5">
              <button
                onClick={() => navigate('/dashboard')}
                className="text-gray-400 hover:text-white transition-colors group"
              >
                <svg className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="text-base font-semibold text-white">Personal Information</h2>
            </div>

            {/* Card body */}
            <div className="p-5 md:p-6">
              <form onSubmit={handleSave}>
                <div className="flex flex-col sm:flex-row gap-6">

                  {/* ── Avatar panel ── */}
                  <div className="flex-shrink-0">
                    <div className="w-full sm:w-44 h-44 bg-[#1a2f4a] rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-3 relative group overflow-hidden">
                      {/* Avatar image */}
                      <img
                        src={avatarSrc}
                        alt="Profile avatar"
                        className="w-28 h-28 rounded-full object-cover ring-4 ring-blue-500/20 group-hover:ring-blue-500/40 transition-all duration-300"
                      />

                      {/* Upload overlay */}
                      <label
                        htmlFor="avatar-upload"
                        className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200
                          flex flex-col items-center justify-center gap-2 cursor-pointer"
                      >
                        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-xs text-white font-medium">Change photo</span>
                      </label>
                      <input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleAvatarChange}
                      />
                    </div>
                  </div>

                  {/* ── Fields + Save ── */}
                  <div className="flex-1 flex flex-col gap-4">

                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="profile-name" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
                        Full Name
                      </label>
                      <input
                        id="profile-name"
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm
                          outline-none transition-all duration-200 focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10"
                      />
                    </div>

                    {/* Email (locked) */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="profile-email" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          id="profile-email"
                          type="email"
                          value={email}
                          readOnly
                          className="w-full bg-white/3 border border-white/8 text-gray-400 rounded-xl px-4 py-3 pr-12 text-sm
                            outline-none cursor-not-allowed select-none"
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                        </div>
                      </div>
                      <p className="text-[11px] text-gray-600">Email cannot be changed. Contact support for help.</p>
                    </div>

                    {/* Save button */}
                    <div className="flex justify-end mt-1">
                      <button
                        id="profile-save-btn"
                        type="submit"
                        className={`px-8 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2
                          ${saved
                            ? 'bg-green-600 text-white shadow-lg shadow-green-600/20'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20'
                          }`}
                      >
                        {saved ? (
                          <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                            Saved!
                          </>
                        ) : 'Save'}
                      </button>
                    </div>
                  </div>

                </div>
              </form>
            </div>
          </div>

          {/* ── Additional sections ── */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Change Password */}
            <div className="bg-[#112240] border border-white/5 rounded-2xl p-5 flex items-center justify-between hover:border-blue-500/20 transition-all duration-200 cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-blue-600/20 rounded-xl flex items-center justify-center group-hover:bg-blue-600/30 transition-colors">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Change Password</p>
                  <p className="text-xs text-gray-500">Update your security credentials</p>
                </div>
              </div>
              <svg className="w-4 h-4 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Notifications */}
            <div className="bg-[#112240] border border-white/5 rounded-2xl p-5 flex items-center justify-between hover:border-blue-500/20 transition-all duration-200 cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-purple-600/20 rounded-xl flex items-center justify-center group-hover:bg-purple-600/30 transition-colors">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Notifications</p>
                  <p className="text-xs text-gray-500">Manage alert preferences</p>
                </div>
              </div>
              <svg className="w-4 h-4 text-gray-500 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

          </div>

          {/* ── Danger Zone ── */}
          <div className="mt-4 bg-red-500/5 border border-red-500/15 rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-red-400">Delete Account</p>
              <p className="text-xs text-gray-500 mt-0.5">Permanently remove your account and all data</p>
            </div>
            <button
              id="delete-account-btn"
              className="px-4 py-2 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-semibold transition-all duration-200"
            >
              Delete
            </button>
          </div>

        </div>
      </main>
    </div>
  )
}
