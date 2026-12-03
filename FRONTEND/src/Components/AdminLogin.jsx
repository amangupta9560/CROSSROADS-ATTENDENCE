import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Compass,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  QrCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import {
  BrandEmblem,
  CompassWatermark,
  CornerBrackets,
  EXPO_EASE,
  OrnamentDivider,
} from './CrossroadsUI'

const API = import.meta.env.VITE_BACKEND_URL

export default function AdminLogin() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [role, setRole] = useState('superadmin')

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return toast.error('Enter email and password')
    setLoading(true)
    try {
      const res = await axios.post(`${API}/api/admin/login`, form)

      if (res.data.admin.role !== role) {
        setLoading(false)
        return toast.error(
          `Invalid credentials for ${role === 'superadmin' ? 'Super Admin' : 'Volunteer'}`,
        )
      }

      localStorage.setItem('techfest_token', res.data.token)
      localStorage.setItem('techfest_admin', JSON.stringify(res.data.admin))
      toast.success(`Welcome back, ${role === 'superadmin' ? 'Admin' : 'Volunteer'}! 👋`)

      if (role === 'volunteer') {
        navigate('/volunteer/dashboard')
      } else {
        navigate('/admin/dashboard')
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen ss-navy-hero relative overflow-hidden flex flex-col items-center justify-center px-4 py-10">
      {/* Subtle Background Atmosphere & Watermark */}
      <div className="pointer-events-none fixed inset-0 ss-dot-grid-dark opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none fixed -top-32 -left-24 w-[38rem] h-[38rem] rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(222, 200, 160, 0.25), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -bottom-36 -right-24 w-[38rem] h-[38rem] rounded-full blur-3xl opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(0, 119, 190, 0.35), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-x-0 top-1/2 -translate-y-1/2 text-center lc-watermark-text text-[11vw] leading-none whitespace-nowrap overflow-hidden"
        aria-hidden="true"
      >
        CROSSROADS 2K27
      </div>

      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EXPO_EASE }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Top Pill Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-7">
          <a
            href="https://crossroads-hiet.netlify.app/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 text-xs font-semibold text-white transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Main Registration Portal
          </a>

          <Link
            to="/scan"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#dec8a0]/15 hover:bg-[#dec8a0]/25 border border-[#dec8a0]/35 px-4 py-2 text-xs font-semibold text-[#dec8a0] transition"
          >
            <QrCode className="w-3.5 h-3.5" />
            Student Check-In
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dec8a0]/15 border border-[#dec8a0]/35 px-4 py-2 text-xs font-mono font-bold text-[#dec8a0]">
            <Compass className="w-3.5 h-3.5 text-[#c88c32]" />
            05–06 FEB 2027
          </span>
        </div>

        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-3 mb-4">
            <BrandEmblem size="lg" />
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-lg tracking-tight text-white">
                  CROSSROADS
                </span>
                <span className="font-mono font-bold text-sm text-[#dec8a0]">2k27</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#dec8a0]/85">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                HIET Ghaziabad × Sunstone
              </div>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#a6e3d8]/20 border border-[#a6e3d8]/40 text-[#a6e3d8] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Attendance Operations Portal
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Staff &amp; Admin <span className="text-[#dec8a0]">Sign In</span>
          </h1>
          <p className="mt-2 text-sm text-white/75">
            Verify teams &amp; manage live check-ins for CROSSROADS 2k27
          </p>
        </div>

        {/* Centered Light Login Card (Mode A) */}
        <div className="relative bg-white border border-[#223668]/15 rounded-2xl p-7 sm:p-8 shadow-2xl overflow-hidden">
          {/* Top 3px Brand Accent Stripe */}
          <div
            className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0077be] via-[#c88c32] to-[#dec8a0]"
            aria-hidden="true"
          />

          <CornerBrackets tone="light" />

          <div className="pointer-events-none absolute -bottom-14 -right-14 w-44 h-44 text-[#223668]/[0.05]">
            <CompassWatermark className="w-full h-full" />
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
            {/* Role Select */}
            <div>
              <label
                htmlFor="login-role"
                className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#223668] mb-1.5"
              >
                Access Role
              </label>
              <div className="relative">
                <ShieldCheck className="w-4 h-4 text-[#405791] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="login-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full appearance-none bg-white border border-[#9e9e9e] rounded-xl pl-10 pr-10 py-3 text-[#223668] text-sm font-semibold focus:outline-none focus:border-[#223668] focus:ring-2 focus:ring-[#223668]/15 cursor-pointer transition"
                >
                  <option value="superadmin">Super Admin</option>
                  <option value="volunteer">Volunteer</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#6e6e6e] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#223668] mb-1.5"
              >
                Portal Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#405791] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  placeholder="coordinator@hietgroup.org"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="username"
                  autoFocus
                  className="w-full bg-white border border-[#9e9e9e] rounded-xl pl-10 pr-4 py-3 text-[#223668] placeholder-[#64748b] text-sm focus:outline-none focus:border-[#223668] focus:ring-2 focus:ring-[#223668]/15 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#223668] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#405791] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  className="w-full bg-white border border-[#9e9e9e] rounded-xl pl-10 pr-11 py-3 text-[#223668] placeholder-[#64748b] text-sm focus:outline-none focus:border-[#223668] focus:ring-2 focus:ring-[#223668]/15 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#6e6e6e] hover:text-[#223668] transition cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#223668] hover:bg-[#16203a] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#dec8a0]" />
                  <span>Sign In to Attendance Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Institutional Partner Footer */}
        <div className="mt-6 space-y-4">
          <OrnamentDivider tone="dark" className="max-w-xs mx-auto" />

          <div className="flex items-center justify-center gap-3">
            <div className="bg-white/95 rounded-lg px-2.5 py-1.5 border border-white/30 shadow-sm flex items-center gap-2">
              <img src="/hiet.png" alt="HIET Ghaziabad" className="h-5 w-5 object-contain" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#223668]">
                HIET Ghaziabad
              </span>
            </div>
            <div className="bg-white/95 rounded-lg px-2.5 py-1.5 border border-white/30 shadow-sm flex items-center">
              <img src="/sunstone.jpg" alt="Sunstone" className="h-5 w-auto object-contain" />
            </div>
          </div>

          <p className="text-center font-mono text-[11px] uppercase tracking-[0.12em] text-[#dec8a0]/75">
            CROSSROADS 2k27 · 05–06 FEB 2027
          </p>
        </div>
      </Motion.div>
    </div>
  )
}
