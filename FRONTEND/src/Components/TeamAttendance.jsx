import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import {
  Check,
  Crown,
  Loader2,
  Lock,
  Save,
  ScanSearch,
  Search,
  ShieldCheck,
  Timer,
  Users,
  X,
} from 'lucide-react'
import { CompassWatermark, CornerBrackets, EXPO_EASE } from './CrossroadsUI'

const API = import.meta.env.VITE_BACKEND_URL

export default function TeamAttendance() {
  const { variant } = useOutletContext() || {}
  const [teamIdInput, setTeamIdInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [teamData, setTeamData] = useState(null)
  const [timeStr, setTimeStr] = useState('')

  const token = localStorage.getItem('techfest_token')
  const isVolunteer = variant === 'volunteer'

  // Countdown Timer logic
  useEffect(() => {
    if (!teamData || !teamData.attendanceMarkedAt || teamData.isLocked) {
      setTimeStr('')
      return
    }

    const markTime = new Date(teamData.attendanceMarkedAt).getTime()
    const lockTime = markTime + 4 * 60 * 60 * 1000

    const updateTimer = () => {
      const now = Date.now()
      const diff = lockTime - now

      if (diff <= 0) {
        setTeamData((prev) => ({ ...prev, isLocked: true }))
        setTimeStr('LOCKED')
        toast.error('Attendance has been locked (4 hours window expired).')
        return false
      }

      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      const pad = (n) => String(n).padStart(2, '0')
      setTimeStr(`${pad(hours)}h:${pad(minutes)}m:${pad(seconds)}s remaining`)
      return true
    }

    const active = updateTimer()
    if (!active) return

    const timerId = setInterval(updateTimer, 1000)
    return () => clearInterval(timerId)
  }, [teamData])

  const handleSearch = async (e) => {
    if (e) e.preventDefault()
    if (!teamIdInput.trim()) return toast.error('Please enter a Team ID')

    setLoading(true)
    try {
      const res = await axios.get(
        `${API}/api/students/team/${encodeURIComponent(teamIdInput.trim())}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )
      setTeamData(res.data)
      toast.success(`Team "${res.data.teamName}" loaded successfully!`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to find team')
      setTeamData(null)
    } finally {
      setLoading(false)
    }
  }

  const toggleMemberPresence = (studentId) => {
    if (teamData.isLocked) return
    setTeamData((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.studentId === studentId ? { ...m, isPresent: !m.isPresent } : m,
      ),
    }))
  }

  const handleSaveAttendance = async () => {
    if (teamData.isLocked) return
    setSaving(true)
    try {
      const payload = {
        members: teamData.members.map((m) => ({
          studentId: m.studentId,
          isPresent: m.isPresent,
        })),
      }
      const res = await axios.patch(
        `${API}/api/students/team/${encodeURIComponent(teamData.teamId)}/attendance`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setTeamData((prev) => ({
        ...prev,
        attendanceMarkedAt: res.data.attendanceMarkedAt,
        isLocked: res.data.isLocked,
        members: prev.members.map((m) => {
          const match = res.data.members.find((x) => x.studentId === m.studentId)
          return match ? { ...m, isPresent: match.isPresent, presentAt: match.presentAt } : m
        }),
      }))
      toast.success('Attendance saved successfully!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save attendance')
    } finally {
      setSaving(false)
    }
  }

  const presentCount = teamData ? teamData.members.filter((m) => m.isPresent).length : 0

  const scannerHeroClass = isVolunteer
    ? 'bg-gradient-to-r from-[#0F2117] via-[#0B1710] to-slate-900'
    : 'bg-gradient-to-r from-[#111c3a] via-[#0d152a] to-slate-900'

  return (
    <Motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EXPO_EASE }}
      className="space-y-6"
    >
      {/* Event / Scanner Hero Card */}
      <div
        className={`relative overflow-hidden ${scannerHeroClass} border border-amber-500/30 rounded-2xl p-5 sm:p-6 shadow-xl`}
      >
        <CornerBrackets tone="dark" />
        <div className="pointer-events-none absolute -bottom-16 -right-12 w-48 h-48 text-amber-200/[0.045]">
          <CompassWatermark className="w-full h-full" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-amber-300">
                Real-Time Check-In Desk · CROSSROADS 2k27
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
                Mark Team Attendance
              </h2>
              <p className="text-sm text-gray-300/85 mt-0.5">
                Look up a registered Team ID or Student ID to verify members and save attendance
              </p>
            </div>

            <span className="self-start sm:self-center font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-950/75 border border-emerald-500/30 text-emerald-300">
              LIVE CHECK-IN
            </span>
          </div>

          {/* Team ID Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-2.5 max-w-2xl items-stretch"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-800/85 border border-slate-700 rounded-xl text-sm text-white placeholder-gray-400 font-mono focus:outline-none focus:border-emerald-500 transition"
                placeholder="Enter unique Team ID or Student ID..."
                value={teamIdInput}
                onChange={(e) => setTeamIdInput(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl transition shrink-0 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Search Team</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Loaded Team Screen */}
      {teamData ? (
        <Motion.div
          key={teamData.teamId}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EXPO_EASE }}
          className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6"
        >
          {/* Team Info & Lock Timer Header */}
          <div className="pb-5 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-lg">
                  {teamData.teamId}
                </span>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-300 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-lg">
                  Theme: <span className="text-amber-300">{teamData.theme || 'NONE'}</span>
                </span>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-300 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-lg">
                  Team Size: <span className="text-indigo-300">{teamData.teamSize}</span>
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                {teamData.teamName}
              </h3>
            </div>

            {/* Lock / Modification Timer Info */}
            <div className="shrink-0">
              {teamData.isLocked ? (
                <div className="inline-flex items-center gap-2 bg-red-500/15 border border-red-500/35 text-red-300 px-4 py-2 rounded-xl text-xs font-bold">
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>ATTENDANCE FINALIZED &amp; LOCKED (Emailed to Admin)</span>
                </div>
              ) : teamData.attendanceMarkedAt ? (
                <div className="bg-amber-500/15 border border-amber-500/35 text-amber-300 px-4 py-2.5 rounded-xl">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em]">
                    <Timer className="w-3.5 h-3.5" />
                    <span>Modifications Lock Timer</span>
                  </div>
                  <div className="text-sm sm:text-base font-mono font-extrabold text-white mt-0.5 tabular-nums">
                    {timeStr || 'Calculating...'}
                  </div>
                  <div className="text-[10px] font-mono text-amber-200/80 mt-0.5">
                    First marked: {new Date(teamData.attendanceMarkedAt).toLocaleTimeString('en-IN')}
                  </div>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 px-4 py-2 rounded-xl text-xs font-bold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Ready to Mark (4-hour modification window starts on Save)</span>
                </div>
              )}
            </div>
          </div>

          {/* Member Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teamData.members.map((member) => (
              <div
                key={member.studentId}
                className={`rounded-2xl p-4 sm:p-5 border transition ${
                  member.isPresent
                    ? 'bg-emerald-950/20 border-emerald-500/35'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-3">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-white text-base break-words">
                        {member.name}
                      </span>
                      {member.role === 'Leader' ? (
                        <span className="inline-flex items-center gap-1 bg-amber-500/15 text-amber-300 border border-amber-500/35 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase shrink-0">
                          <Crown className="w-3 h-3" />
                          Leader
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-indigo-500/15 text-indigo-300 border border-indigo-500/35 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase shrink-0">
                          <Users className="w-3 h-3" />
                          Member
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-amber-300 font-mono font-bold break-all">
                      {member.studentId}
                    </div>
                    <div className="text-xs text-gray-400 break-all">{member.email}</div>
                  </div>

                  {/* Present/Absent Status Badge */}
                  <div className="shrink-0 mt-1 sm:mt-0">
                    {member.isPresent ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
                        Checked In
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-red-500/15 text-red-300 border border-red-500/35">
                        Absent
                      </span>
                    )}
                  </div>
                </div>

                {/* Toggle Action */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-mono text-gray-400 break-words">
                    {member.isPresent
                      ? `Checked-in: ${member.presentAt ? new Date(member.presentAt).toLocaleTimeString('en-IN') : 'Just now'}`
                      : 'Not checked in yet'}
                  </span>

                  <button
                    type="button"
                    disabled={teamData.isLocked}
                    onClick={() => toggleMemberPresence(member.studentId)}
                    className={`inline-flex items-center justify-center gap-1.5 text-xs px-4 py-2 rounded-xl w-full sm:w-auto transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      member.isPresent
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold'
                        : 'bg-red-950/50 hover:bg-red-900/60 border border-red-800/50 text-red-200 font-semibold'
                    }`}
                  >
                    {member.isPresent ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Present</span>
                      </>
                    ) : (
                      <>
                        <X className="w-3.5 h-3.5" />
                        <span>Absent</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <div className="text-xs font-mono text-gray-400">
              Selected present:{' '}
              <strong className="text-emerald-400">
                {presentCount} / {teamData.members.length}
              </strong>{' '}
              members
            </div>

            <button
              type="button"
              onClick={handleSaveAttendance}
              disabled={saving || teamData.isLocked}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : teamData.isLocked ? (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Attendance Locked</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Attendance</span>
                </>
              )}
            </button>
          </div>
        </Motion.div>
      ) : (
        /* Empty State */
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-10 sm:p-14 text-center flex flex-col items-center justify-center">
          <div className="w-14 h-14 rounded-2xl bg-[#223668]/40 border border-amber-500/30 flex items-center justify-center mb-4">
            <ScanSearch className="w-7 h-7 text-amber-300" />
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white mb-1.5">
            Look Up a Registered Team
          </h3>
          <p className="text-gray-400 text-sm max-w-md">
            Enter a valid registered Team ID or Student ID in the search bar above to fetch all
            member details and verify attendance.
          </p>
        </div>
      )}
    </Motion.div>
  )
}
