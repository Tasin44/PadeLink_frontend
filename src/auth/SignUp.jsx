import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function SignUp() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    dob: '',
    gender: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/location')
    }, 1000)
  }

  const EyeIcon = ({ show, onClick, id }) => (
    <button
      type="button"
      id={id}
      onClick={onClick}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
    >
      {show ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )}
    </button>
  )

  return (
    <div className="min-h-screen bg-[#0d1b2e] flex items-center justify-center p-4 py-10">
      <div className="auth-card w-full max-w-sm p-8 flex flex-col gap-5">
        {/* Header */}
        <h1 className="text-xl font-bold text-white text-center">Sign Up</h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-name" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Name
            </label>
            <input
              id="signup-name"
              type="text"
              required
              value={form.name}
              onChange={handleChange('name')}
              placeholder="Please enter your name"
              className="auth-input"
            />
          </div>

          {/* Date of Birth */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-dob" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Date of Birth
            </label>
            <input
              id="signup-dob"
              type="text"
              value={form.dob}
              onChange={handleChange('dob')}
              placeholder="DD / MM / YYYY"
              className="auth-input"
            />
          </div>

          {/* Gender */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-gender" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Gender
            </label>
            <select
              id="signup-gender"
              value={form.gender}
              onChange={handleChange('gender')}
              className="auth-input appearance-none cursor-pointer"
            >
              <option value="" disabled className="bg-[#112240]">Select your gender</option>
              <option value="male" className="bg-[#112240]">Male</option>
              <option value="female" className="bg-[#112240]">Female</option>
              <option value="other" className="bg-[#112240]">Other</option>
              <option value="prefer_not" className="bg-[#112240]">Prefer not to say</option>
            </select>
          </div>

          {/* Phone Number */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-phone" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Phone Number
            </label>
            <input
              id="signup-phone"
              type="tel"
              value={form.phone}
              onChange={handleChange('phone')}
              placeholder="Enter a valid phone number"
              className="auth-input"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-email" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              required
              value={form.email}
              onChange={handleChange('email')}
              placeholder="Enter your email address"
              className="auth-input"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-password" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Password
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={form.password}
                onChange={handleChange('password')}
                placeholder="Create a password"
                className="auth-input pr-12"
              />
              <EyeIcon id="signup-password-toggle" show={showPassword} onClick={() => setShowPassword(!showPassword)} />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-confirm-password" className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="signup-confirm-password"
                type={showConfirm ? 'text' : 'password'}
                required
                value={form.confirmPassword}
                onChange={handleChange('confirmPassword')}
                placeholder="Repeat your password"
                className="auth-input pr-12"
              />
              <EyeIcon id="signup-confirm-toggle" show={showConfirm} onClick={() => setShowConfirm(!showConfirm)} />
            </div>
          </div>

          <button
            id="signup-submit-btn"
            type="submit"
            disabled={loading}
            className="btn-primary mt-2"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Creating account...
              </span>
            ) : 'Continue'}
          </button>
        </form>

        {/* Sign In Link */}
        <p className="text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}
