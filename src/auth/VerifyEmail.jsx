import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function VerifyEmail() {
  const navigate = useNavigate()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const inputRefs = useRef([])

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    // Auto-focus next
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    const newOtp = [...otp]
    for (let i = 0; i < pasted.length; i++) {
      newOtp[i] = pasted[i]
    }
    setOtp(newOtp)
    inputRefs.current[Math.min(pasted.length, 5)]?.focus()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (otp.join('').length < 6) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/reset-password')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-[#0d1b2e] flex items-center justify-center p-4">
      <div className="auth-card w-full max-w-sm p-8 flex flex-col gap-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm w-fit"
          id="verify-back-btn"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        {/* Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          {/* Email icon */}
          <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-white">Verify Email</h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            We sent a 6-digit code to your email. Enter it below.
          </p>
        </div>

        {/* OTP Inputs */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex gap-3 justify-center">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => (inputRefs.current[i] = el)}
                id={`otp-input-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={handlePaste}
                className={`w-11 h-12 text-center text-xl font-bold rounded-xl border
                  bg-[#1a2f4a] outline-none transition-all duration-200
                  ${digit ? 'border-blue-500 text-white' : 'border-[#1e3a5f] text-gray-400'}
                  focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 caret-blue-400`}
              />
            ))}
          </div>

          {/* Resend */}
          <p className="text-center text-xs text-gray-400">
            Didn't receive the code?{' '}
            <button type="button" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Resend
            </button>
          </p>

          <button
            id="verify-submit-btn"
            type="submit"
            disabled={loading || otp.join('').length < 6}
            className="btn-primary"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Verifying...
              </span>
            ) : 'Verify'}
          </button>
        </form>
      </div>
    </div>
  )
}
