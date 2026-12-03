import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Loader2,
  UsersRound,
} from 'lucide-react'
import { CompassWatermark, CornerBrackets, EXPO_EASE } from './CrossroadsUI'

const API = import.meta.env.VITE_BACKEND_URL

const KPI_CARDS = [
  {
    key: 'totalStudents',
    label: 'Total Registered',
    sub: 'Participants',
    icon: GraduationCap,
    labelColor: 'text-indigo-400',
    iconBox: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300',
  },
  {
    key: 'presentStudents',
    label: 'Present Today',
    sub: 'Checked In',
    icon: CheckCircle2,
    labelColor: 'text-emerald-400',
    iconBox: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
  },
  {
    key: 'absentStudents',
    label: 'Yet to Arrive',
    sub: 'Pending Arrival',
    icon: Clock,
    labelColor: 'text-amber-400',
    iconBox: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
  },
]

export default function Dashboard() {
  const { variant } = useOutletContext() || {}
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const token = localStorage.getItem('techfest_token')
  const admin = JSON.parse(localStorage.getItem('techfest_admin') || '{}')
  const basePath = admin.role === 'volunteer' ? 'volunteer' : 'admin'
  const isVolunteer = variant === 'volunteer' || admin.role === 'volunteer'

  useEffect(() => {
    ;(async () => {
      try {
        const res = await axios.get(`${API}/api/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        setStats(res.data)
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load stats')
      } finally {
        setLoading(false)
      }
    })()
  }, [token])

  const attendance = stats
    ? stats.totalStudents > 0
      ? Math.round((stats.presentStudents / stats.totalStudents) * 100)
      : 0
    : 0

  const heroGradientClass = isVolunteer
    ? 'bg-gradient-to-r from-[#0F2117] via-[#0B1710] to-slate-900'
    : 'bg-gradient-to-r from-[#111c3a] via-[#0e172e] to-slate-900'

  return (
    <Motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EXPO_EASE }}
      className="space-y-6"
    >
      {/* Event Overview Hero Card */}
      <div
        className={`relative overflow-hidden ${heroGradientClass} border border-amber-500/30 rounded-2xl p-5 sm:p-6 shadow-xl`}
      >
        <CornerBrackets tone="dark" />
        <div className="pointer-events-none absolute -bottom-16 -right-12 w-48 h-48 text-amber-200/[0.05]">
          <CompassWatermark className="w-full h-full" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-amber-300">
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              Live Overview · CROSSROADS 2k27
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Attendance Dashboard
            </h2>
            <p className="text-sm text-gray-300/85">
              Real-time check-in status across registered participants at HIET Ghaziabad × Sunstone
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-center shrink-0">
            <div className="rounded-xl bg-slate-950/70 border border-emerald-500/30 px-4 py-2.5 text-right">
              <div className="text-[10px] font-mono font-bold uppercase tracking-[0.12em] text-emerald-300">
                Turnout Rate
              </div>
              <div className="text-xl sm:text-2xl font-mono font-extrabold text-white tabular-nums">
                {loading ? '—' : `${attendance}%`}
              </div>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl py-20 flex flex-col items-center justify-center gap-3 text-gray-400">
          <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
          <span className="text-xs font-mono uppercase tracking-[0.14em]">
            Loading attendance telemetry...
          </span>
        </div>
      ) : (
        <>
          {/* KPI Cards Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {KPI_CARDS.map((card, index) => {
              const Icon = card.icon
              return (
                <Motion.div
                  key={card.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05, ease: EXPO_EASE }}
                  className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 hover:border-amber-500/30 transition"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-[0.12em] ${card.labelColor}`}
                    >
                      {card.label}
                    </span>
                    <span className={`p-2 rounded-xl border ${card.iconBox}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white mt-2 tabular-nums">
                    {stats?.[card.key] ?? '—'}
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mt-1">
                    {card.sub}
                  </div>
                </Motion.div>
              )
            })}

            {/* 4th KPI: Attendance Rate */}
            <Motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15, ease: EXPO_EASE }}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 hover:border-emerald-500/30 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-cyan-400">
                  Attendance Rate
                </span>
                <span className="p-2 rounded-xl border bg-cyan-500/15 border-cyan-500/30 text-cyan-300">
                  <Activity className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white mt-2 tabular-nums">
                {attendance}%
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mt-1">
                Live Ratio
              </div>
            </Motion.div>
          </div>

          {/* Attendance Progress Bar */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <div className="text-sm font-bold text-white">Overall Check-In Progress</div>
                <div className="text-xs text-gray-400 mt-0.5">
                  <span className="font-mono font-bold text-emerald-400">
                    {stats?.presentStudents ?? 0}
                  </span>{' '}
                  of{' '}
                  <span className="font-mono font-bold text-gray-200">
                    {stats?.totalStudents ?? 0}
                  </span>{' '}
                  registered participants checked in
                </div>
              </div>
              <div className="text-2xl font-mono font-extrabold text-emerald-400 tabular-nums">
                {attendance}%
              </div>
            </div>

            <div className="h-3 bg-slate-950 border border-slate-800 rounded-full overflow-hidden">
              <Motion.div
                initial={{ width: 0 }}
                animate={{ width: `${attendance}%` }}
                transition={{ duration: 0.85, ease: EXPO_EASE }}
                className="h-full rounded-full bg-gradient-to-r from-[#c88c32] via-emerald-400 to-emerald-500"
              />
            </div>
          </div>

          {/* Quick Stats & Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-amber-300 mb-4">
                Quick Stats Breakdown
              </h3>
              <div className="divide-y divide-slate-800/80">
                {[
                  {
                    label: 'Registered Participants',
                    val: stats?.totalStudents ?? 0,
                    color: 'text-indigo-400',
                  },
                  {
                    label: 'Present (Checked In)',
                    val: stats?.presentStudents ?? 0,
                    color: 'text-emerald-400',
                  },
                  {
                    label: 'Yet to Arrive',
                    val: stats?.absentStudents ?? 0,
                    color: 'text-amber-400',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-3 first:pt-1 last:pb-1"
                  >
                    <span className="text-sm text-gray-300">{item.label}</span>
                    <span className={`font-mono font-bold text-base tabular-nums ${item.color}`}>
                      {item.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-300 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-2.5">
                {[
                  {
                    label: 'Mark Team Attendance',
                    path: `/${basePath}/team-attendance`,
                    icon: UsersRound,
                    accent: 'text-amber-400',
                  },
                  {
                    label: 'View All Students',
                    path: `/${basePath}/students`,
                    icon: GraduationCap,
                    accent: 'text-indigo-400',
                  },
                  {
                    label: 'Present Students',
                    path: `/${basePath}/present`,
                    icon: CheckCircle2,
                    accent: 'text-emerald-400',
                  },
                ].map((action) => {
                  const Icon = action.icon
                  return (
                    <Link
                      key={action.path}
                      to={action.path}
                      className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/30 text-sm font-semibold text-gray-200 transition"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${action.accent}`} />
                        <span>{action.label}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </Motion.div>
  )
}
