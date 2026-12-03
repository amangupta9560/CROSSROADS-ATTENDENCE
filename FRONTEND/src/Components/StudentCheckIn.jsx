import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useSearchParams } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  Loader2,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import {
  BrandEmblem,
  CompassWatermark,
  CornerBrackets,
  DatePill,
  EXPO_EASE,
  OrnamentDivider,
} from './CrossroadsUI'

const API = import.meta.env.VITE_BACKEND_URL

export default function StudentCheckIn() {
  const [searchParams] = useSearchParams()
  const initialQueryId = searchParams.get('id') || searchParams.get('studentId') || ''

  const [studentId, setStudentId] = useState(initialQueryId)
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [marking, setMarking] = useState(false)
  const [inputError, setInputError] = useState('')
  const [step, setStep] = useState('input') // 'input' | 'confirm' | 'done'

  const lookupStudent = useCallback(async (idValue) => {
    const trimmed = idValue.trim()
    if (!trimmed) {
      setInputError('Please enter your registered Student ID')
      return
    }
    setInputError('')
    setLoading(true)
    try {
      const res = await axios.get(`${API}/api/students/id/${encodeURIComponent(trimmed)}`)
      setStudent(res.data.student)
      setStep('confirm')
    } catch (err) {
      const msg = err.response?.data?.message || 'Student not found'
      setInputError(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (initialQueryId.trim()) {
      lookupStudent(initialQueryId)
    }
  }, [initialQueryId, lookupStudent])

  const handleSearch = async (e) => {
    e.preventDefault()
    await lookupStudent(studentId)
  }

  const handleMarkPresent = async () => {
    if (!student) return
    setMarking(true)
    try {
      const res = await axios.patch(
        `${API}/api/students/id/${encodeURIComponent(student.studentId)}/present`,
      )
      if (res.data?.student) {
        setStudent(res.data.student)
      }
      setStep('done')
      toast.success('Attendance marked! ✅')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error marking attendance')
    } finally {
      setMarking(false)
    }
  }

  const resetToInput = () => {
    setStep('input')
    setStudent(null)
    setInputError('')
  }

  return (
    <div className="min-h-screen ss-navy-hero relative overflow-hidden flex flex-col">
      {/* Subtle Background Atmosphere */}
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

      {/* Public Floating Header (Mode A Pattern) */}
      <header className="relative z-20 px-3 sm:px-6 pt-4">
        <div className="relative max-w-7xl mx-auto rounded-xl backdrop-blur-xl bg-white/95 border border-[#223668]/12 shadow-[0_8px_26px_rgba(13,13,13,0.12)] overflow-hidden">
          <div
            className="h-[2px] w-full bg-gradient-to-r from-[#223668] via-[#c88c32] to-[#223668]"
            aria-hidden="true"
          />

          <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <BrandEmblem size="md" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-black text-base sm:text-lg tracking-tight text-[#223668]">
                    CROSSROADS
                  </span>
                  <DatePill variant="light" />
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[#6e6e6e]">
                  <span className="font-bold text-[#c88c32]">2k27</span>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>HIET Ghaziabad × Sunstone</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href="https://crossroads-hiet.netlify.app/"
                target="_blank"
                rel="noreferrer"
                aria-label="Main Portal"
                className="lc-stone-btn px-3 py-1.5 text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#c88c32]" />
                <span>Main Portal</span>
              </a>
              <Link to="/admin/login" className="lc-gold-btn px-3.5 py-1.5 text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#dec8a0]" />
                <span>Staff Login</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-10">
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXPO_EASE }}
          className="w-full max-w-xl"
        >
          {/* Hero Eyebrow & Title */}
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#a6e3d8]/20 border border-[#a6e3d8]/40 text-[#a6e3d8] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest mb-3">
              <QrCode className="w-3.5 h-3.5" />
              Participant Self Check-In · 05–06 Feb 2027
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Event <span className="text-[#dec8a0]">Attendance</span>
            </h1>
            <p className="mt-1.5 text-sm text-white/75">
              Verify your CROSSROADS 2k27 registration and mark your attendance
            </p>
          </div>

          {/* Step: Input */}
          {step === 'input' && (
            <div className="relative bg-white border border-[#223668]/15 shadow-[0_18px_50px_rgba(34,54,104,0.28)] rounded-xl p-6 sm:p-9 overflow-hidden">
              <div
                className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0077be] via-[#c88c32] to-[#dec8a0]"
                aria-hidden="true"
              />
              <CornerBrackets tone="light" />

              <div className="pointer-events-none absolute -bottom-14 -right-14 w-44 h-44 text-[#223668]/[0.05]">
                <CompassWatermark className="w-full h-full" />
              </div>

              <div className="relative z-10">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-[#223668]/8 border border-[#223668]/15 flex items-center justify-center">
                    <UserCheck className="w-6 h-6 text-[#223668]" />
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0d0d0d] tracking-tight">
                    Student Check-In
                  </h2>
                  <p className="text-sm text-[#6e6e6e] mt-1">
                    Enter your Student ID to pull your registration details
                  </p>
                </div>

                <form onSubmit={handleSearch} className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkin-student-id"
                      className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#223668] mb-1.5"
                    >
                      Student / Participant ID
                    </label>
                    <div className="relative">
                      <Search className="w-4 h-4 text-[#405791] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="checkin-student-id"
                        type="text"
                        placeholder="e.g. CR27-001"
                        value={studentId}
                        onChange={(e) => {
                          setStudentId(e.target.value)
                          if (inputError) setInputError('')
                        }}
                        autoFocus
                        className={`w-full pl-10 pr-4 py-2.5 rounded border text-sm font-mono font-semibold focus:outline-none focus:ring-2 transition ${
                          inputError
                            ? 'border-red-500 bg-red-50/40 text-red-900 placeholder-red-400 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-[#9e9e9e] bg-white text-[#0d0d0d] placeholder-[#64748b] focus:border-[#223668] focus:ring-[#223668]/20'
                        }`}
                      />
                    </div>
                    {inputError && (
                      <p className="mt-1.5 text-xs font-semibold text-red-600">{inputError}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="lc-gold-btn w-full py-3.5 text-sm shadow-md cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Searching...</span>
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4 text-[#dec8a0]" />
                        <span>Find My Registration</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Step: Confirm */}
          {step === 'confirm' && student && (
            <div className="relative bg-white border border-[#223668]/15 shadow-[0_18px_50px_rgba(34,54,104,0.28)] rounded-xl p-6 sm:p-9 overflow-hidden">
              <div
                className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0077be] via-[#c88c32] to-[#dec8a0]"
                aria-hidden="true"
              />
              <CornerBrackets tone="light" />

              <div className="relative z-10 space-y-5">
                <div className="text-center">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-2 ${
                      student.isPresent
                        ? 'bg-amber-500/15 text-amber-800 border border-amber-500/35'
                        : 'bg-[#a6e3d8]/70 text-[#006064] border border-[#006064]/20'
                    }`}
                  >
                    {student.isPresent ? (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Already Checked In
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Registration Verified
                      </>
                    )}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0d0d0d] tracking-tight">
                    Registration Details
                  </h2>
                </div>

                {student.isPresent && (
                  <div className="bg-amber-50 border border-amber-300 rounded-xl px-4 py-3 text-center text-xs sm:text-sm font-semibold text-amber-900">
                    Attendance already marked at{' '}
                    <span className="font-mono font-bold">
                      {student.presentAt ? new Date(student.presentAt).toLocaleString('en-IN') : '—'}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    ['Student ID', student.studentId, true],
                    ['Team Name', student.teamName, false],
                    ['Participant / Leader', student.name || student.teamLeaderName, false],
                    ['Event / Theme', student.eventName || student.theme, false],
                    ['College', student.college, false],
                    ['Branch', student.branch, false],
                    ['Year', student.year, true],
                    ['Team Size', student.teamSize, true],
                    ['Mobile', student.leaderMobile, true],
                    ['Email', student.email || student.leaderEmail, false],
                  ].map(([label, val, isMono]) => (
                    <div
                      key={label}
                      className="bg-[#f5f6fa] border border-[#223668]/10 rounded-lg px-3.5 py-2.5"
                    >
                      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#405791] mb-0.5">
                        {label}
                      </div>
                      <div
                        className={`text-sm font-semibold text-[#0d0d0d] break-all ${
                          isMono ? 'font-mono font-bold text-[#223668]' : ''
                        }`}
                      >
                        {val || '—'}
                      </div>
                    </div>
                  ))}
                </div>

                {student.teamMembers?.length > 0 && (
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#405791] mb-2">
                      Team Members
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {student.teamMembers.map((m, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#223668]/10 text-[#223668] border border-[#223668]/20"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetToInput}
                    className="lc-stone-btn px-4 py-3 text-sm sm:flex-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  {!student.isPresent && (
                    <button
                      type="button"
                      onClick={handleMarkPresent}
                      disabled={marking}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition sm:flex-[2] cursor-pointer disabled:opacity-60"
                    >
                      {marking ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Marking...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Mark Present</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step: Done */}
          {step === 'done' && (
            <div className="relative bg-white border border-[#223668]/15 shadow-[0_18px_50px_rgba(34,54,104,0.28)] rounded-xl p-8 sm:p-10 text-center overflow-hidden">
              <div
                className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0077be] via-[#c88c32] to-[#dec8a0]"
                aria-hidden="true"
              />
              <CornerBrackets tone="light" />

              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9 text-emerald-600" />
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#a6e3d8]/70 text-[#006064] px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  Check-In Confirmed
                </span>

                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0d0d0d]">
                  Attendance Marked!
                </h2>
                <p className="text-sm text-[#222222] mt-2">
                  Welcome to <strong className="text-[#223668]">CROSSROADS 2k27</strong> · HIET
                  Ghaziabad × Sunstone
                </p>
                <p className="font-mono text-xs font-bold text-[#c88c32] mt-1.5">
                  {student?.teamName}
                  {(student?.eventName || student?.theme) &&
                    ` — ${student?.eventName || student?.theme}`}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStudentId('')
                      resetToInput()
                    }}
                    className="lc-gold-btn px-7 py-3 text-sm cursor-pointer"
                  >
                    <span>Done</span>
                    <Compass className="w-4 h-4 text-[#dec8a0]" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Institutional Footer */}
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
      </main>
    </div>
  )
}
