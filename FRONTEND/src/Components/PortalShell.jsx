import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  UsersRound,
} from 'lucide-react'
import { BrandEmblem, DatePill, EXPO_EASE } from './CrossroadsUI'

const NAV_ITEMS = [
  { segment: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { segment: 'team-attendance', label: 'Team Attendance', icon: UsersRound },
  { segment: 'students', label: 'Registered Students', icon: GraduationCap },
  { segment: 'present', label: 'Present Students', icon: CheckCircle2 },
]

export default function PortalShell({ variant = 'admin' }) {
  const navigate = useNavigate()
  const [refreshKey, setRefreshKey] = useState(0)
  const [spinning, setSpinning] = useState(false)

  const admin = JSON.parse(localStorage.getItem('techfest_admin') || '{}')
  const isVolunteer = variant === 'volunteer'
  const basePath = isVolunteer ? '/volunteer' : '/admin'

  const handleLogout = () => {
    localStorage.removeItem('techfest_token')
    localStorage.removeItem('techfest_admin')
    toast.success('Logged out successfully')
    navigate('/admin/login')
  }

  const handleRefresh = () => {
    setSpinning(true)
    setRefreshKey((k) => k + 1)
    setTimeout(() => setSpinning(false), 550)
  }

  const pageSurfaceClass = isVolunteer
    ? 'bg-gradient-to-br from-[#060D09] via-[#0A1610] to-[#08100C]'
    : 'bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/40'

  const headerBorderClass = isVolunteer ? 'border-emerald-500/20' : 'border-slate-800'

  const titleGradientClass = isVolunteer
    ? 'bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-300 bg-clip-text text-transparent'
    : 'bg-gradient-to-r from-amber-300 via-yellow-200 to-indigo-300 bg-clip-text text-transparent'

  const rolePillClass = isVolunteer
    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
    : 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/35'

  return (
    <div className={`min-h-screen ${pageSurfaceClass} text-gray-100 relative overflow-x-hidden`}>
      {/* Subtle ambient atmosphere */}
      <div className="pointer-events-none fixed inset-0 ss-dot-grid-dark opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none fixed -top-40 left-1/4 w-[36rem] h-[36rem] rounded-full blur-3xl opacity-20"
        style={{
          background: isVolunteer
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.35), transparent 70%)'
            : 'radial-gradient(circle, rgba(99, 102, 241, 0.35), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto pt-6 pb-20 px-3 sm:px-6 lg:px-8 space-y-6">
        {/* Portal-style Header (Mode B Dark Command UI) */}
        <Motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EXPO_EASE }}
          className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b ${headerBorderClass}`}
        >
          <div className="flex items-start sm:items-center gap-3.5">
            <BrandEmblem size="lg" />
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${rolePillClass}`}
                >
                  {isVolunteer ? (
                    <UserCheck className="w-3.5 h-3.5" />
                  ) : (
                    <ShieldCheck className="w-3.5 h-3.5" />
                  )}
                  {isVolunteer ? 'Volunteer Field Desk' : 'Admin Control'}
                </span>

                <DatePill variant="dark" />

                <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-900/90 border border-slate-800 text-gray-300">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  HIET × SUNSTONE
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 className={`text-xl sm:text-2xl font-black tracking-tight ${titleGradientClass}`}>
                  CROSSROADS 2k27
                </h1>
                <span className="text-xs text-gray-400 font-mono truncate">
                  {isVolunteer ? 'Volunteer' : 'Admin'}:{' '}
                  <strong className="text-amber-300 font-semibold">{admin.email || variant}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Right-Aligned Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://crossroads-hiet.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-gray-200 rounded-xl transition cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              Registration Portal
            </a>

            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-gray-200 rounded-xl transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${spinning ? 'animate-spin' : ''}`} />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-red-950/40 hover:bg-red-900/50 border border-red-800/40 text-xs font-semibold text-red-300 rounded-xl transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </Motion.header>

        {/* Section Tabs Navigation */}
        <nav
          aria-label="Attendance portal sections"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.segment}
                to={`${basePath}/${item.segment}`}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/50 border border-emerald-500/40'
                      : 'bg-slate-900 text-gray-300 border border-slate-800 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        {/* Main Page Content */}
        <main>
          <Outlet key={refreshKey} context={{ variant }} />
        </main>

        {/* Portal Footer Strip */}
        <footer className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-gray-500">
          <span>
            CROSSROADS 2k27 · HIET GHAZIABAD × SUNSTONE · ATTENDANCE OPERATIONS
          </span>
          <span className="text-amber-400/80 font-semibold">EVENT DATES: 05–06 FEB 2027</span>
        </footer>
      </div>
    </div>
  )
}
