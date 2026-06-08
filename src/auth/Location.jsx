import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Location() {
  const navigate = useNavigate()
  const [location, setLocation] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!agreed) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/player-profile')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-[#0d1b2e] flex items-center justify-center p-4">
      <div className="auth-card w-full max-w-sm p-8 flex flex-col gap-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>

        {/* Header */}
        <div className="text-center flex flex-col gap-1.5">
          <h1 className="text-xl font-bold text-white">Share Your Location</h1>
          <p className="text-sm text-gray-400">Help us find padel courts near you.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="location-input" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Your Location
            </label>
            <input
              id="location-input"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Start typing your city or address"
              className="auth-input"
              required
            />
          </div>

          {/* Terms Checkbox */}
          <label
            htmlFor="location-terms-checkbox"
            className="flex items-start gap-3 cursor-pointer group"
          >
            <div className="relative mt-0.5">
              <input
                id="location-terms-checkbox"
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="sr-only"
              />
              <div
                className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-200
                  ${agreed ? 'bg-blue-600 border-blue-600' : 'border-gray-500 bg-transparent group-hover:border-blue-400'}`}
              >
                {agreed && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-xs text-gray-400 leading-relaxed">
              I've read and agree to the{' '}
              <a href="#" className="text-blue-400 hover:underline">Terms and Conditions</a>{' '}
              and the{' '}
              <a href="#" className="text-blue-400 hover:underline">Privacy Policy</a>.
            </span>
          </label>

          <button
            id="location-submit-btn"
            type="submit"
            disabled={loading || !agreed}
            className="btn-primary"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Saving...
              </span>
            ) : 'Continue'}
          </button>
        </form>
      </div>
    </div>
  )
}
