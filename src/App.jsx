import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './auth/Login'
import ForgotPassword from './auth/ForgotPassword'
import VerifyEmail from './auth/VerifyEmail'
import ResetPassword from './auth/ResetPassword'
import SignUp from './auth/SignUp'
import Location from './auth/Location'
import PlayerProfile from './auth/PlayerProfile'
import Dashboard from './dashboard/Dashboard'
import CreateMatch from './dashboard/CreateMatch'
import FindMatch from './dashboard/FindMatch'
import MyBookings from './dashboard/MyBookings'
import MyStats from './dashboard/MyStats'
import Alerts from './dashboard/Alerts'
import Inbox from './dashboard/Inbox'
import Profile from './dashboard/Profile'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/location" element={<Location />} />
        <Route path="/player-profile" element={<PlayerProfile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-match" element={<CreateMatch />} />
        <Route path="/find-match" element={<FindMatch />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/my-stats" element={<MyStats />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}
