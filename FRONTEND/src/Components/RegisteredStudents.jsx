import { useCallback, useEffect, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import axios from 'axios'
import toast from 'react-hot-toast'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  GraduationCap,
  Loader2,
  Search,
} from 'lucide-react'
import { EXPO_EASE } from './CrossroadsUI'

const API = import.meta.env.VITE_BACKEND_URL

export default function RegisteredStudents() {
  const [students, setStudents] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('') // '' | 'true' | 'false'
  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)
  const token = localStorage.getItem('techfest_token')
  const admin = JSON.parse(localStorage.getItem('techfest_admin') || '{}')
  const LIMIT = 15

  const fetchStudents = useCallback(async () => {
    setLoading(true)
    try {
      const params = { page, limit: LIMIT, search }
      if (filter) params.present = filter
      const res = await axios.get(`${API}/api/students`, {
        params,
        headers: { Authorization: `Bearer ${token}` },
      })
      setStudents(res.data.students)
      setTotal(res.data.total)
      setTotalPages(res.data.totalPages)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load students')
    } finally {
      setLoading(false)
    }
  }, [page, search, filter, token])

  useEffect(() => {
    fetchStudents()
  }, [fetchStudents])

  const handleExport = async () => {
    setExporting(true)
    try {
      const res = await axios.get(`${API}/api/students/export/all`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob',
      })
      const url = URL.createObjectURL(res.data)
      const a = document.createElement('a')
      a.href = url
      a.download = 'all_students.xlsx'
      a.click()
      URL.revokeObjectURL(url)
      toast.success('Export downloaded!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load stats')
    } finally {
      setExporting(false)
    }
  }

  return (
    <Motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EXPO_EASE }}
      className="space-y-5"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-indigo-300">
            <GraduationCap className="w-3.5 h-3.5" />
            Participants Roster · CROSSROADS 2k27
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white mt-1">
            Registered Students
          </h2>
          <p className="text-sm text-gray-400 mt-0.5">
            Total records:{' '}
            <strong className="font-mono text-white tabular-nums">{total}</strong>
          </p>
        </div>

        {admin.role !== 'volunteer' && (
          <button
            type="button"
            onClick={handleExport}
            disabled={exporting}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-md transition cursor-pointer disabled:opacity-60 self-start sm:self-center"
          >
            {exporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Exporting...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Export to Excel</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-800/85 border border-slate-700 rounded-xl text-sm text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500 transition"
              placeholder="Search by ID, name, college, event..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
            />
          </div>

          <div className="relative sm:w-48">
            <Filter className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              className="w-full pl-9 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs sm:text-sm text-white font-semibold focus:outline-none focus:border-emerald-500 cursor-pointer"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value)
                setPage(1)
              }}
            >
              <option value="">All Status</option>
              <option value="true">Present</option>
              <option value="false">Absent</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl py-16 flex flex-col items-center justify-center gap-3 text-gray-400">
          <Loader2 className="w-7 h-7 text-amber-400 animate-spin" />
          <span className="text-xs font-mono uppercase tracking-[0.14em]">
            Loading student roster...
          </span>
        </div>
      ) : (
        <>
          {/* Responsive Table + Mobile Cards */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-gray-400">
              <span>
                Showing <strong className="text-gray-200 font-mono">{students.length}</strong> of{' '}
                <strong className="text-gray-200 font-mono">{total}</strong> students
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-300">
                REGISTRATION DIRECTORY
              </span>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950/60 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    {[
                      '#',
                      'Team ID',
                      'Team Leader',
                      'Team Name',
                      'Event',
                      'College',
                      'Year',
                      'Status',
                      'Checked In',
                    ].map((h) => (
                      <th key={h} className="px-4 py-3 whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-sm">
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="text-center text-gray-400 py-12">
                        No students found
                      </td>
                    </tr>
                  ) : (
                    students.map((s, i) => (
                      <tr key={s._id} className="hover:bg-slate-800/35 transition">
                        <td className="px-4 py-3.5 text-gray-500 font-mono text-xs">
                          {(page - 1) * LIMIT + i + 1}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs font-bold text-amber-300 whitespace-nowrap">
                          {s.studentId}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-white">
                          {s.teamLeaderName || s.name || '—'}
                        </td>
                        <td className="px-4 py-3.5 text-gray-200">{s.teamName || '—'}</td>
                        <td className="px-4 py-3.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/35 whitespace-nowrap">
                            {s.eventName || s.theme || '—'}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-gray-300 max-w-[180px] truncate">
                          {s.college || '—'}
                        </td>
                        <td className="px-4 py-3.5 text-gray-300 font-mono text-xs">
                          {s.year || '—'}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          {s.isPresent ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
                              Present
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-red-500/15 text-red-300 border border-red-500/35">
                              Absent
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-gray-400 font-mono text-xs whitespace-nowrap">
                          {s.presentAt ? new Date(s.presentAt).toLocaleString('en-IN') : '—'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-slate-800/80">
              {students.length === 0 ? (
                <div className="text-center text-gray-400 py-12 px-4 text-sm">
                  No students found
                </div>
              ) : (
                students.map((s, i) => (
                  <div key={s._id} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] text-gray-500 mr-2">
                          #{(page - 1) * LIMIT + i + 1}
                        </span>
                        <span className="font-mono text-xs font-bold text-amber-300">
                          {s.studentId}
                        </span>
                        <div className="font-bold text-white text-sm mt-1">
                          {s.teamLeaderName || s.name || '—'}
                        </div>
                        <div className="text-xs text-gray-400">{s.teamName || '—'}</div>
                      </div>

                      {s.isPresent ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 shrink-0">
                          Present
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-red-500/15 text-red-300 border border-red-500/35 shrink-0">
                          Absent
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-300">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/35">
                        {s.eventName || s.theme || '—'}
                      </span>
                      {s.college && <span className="text-gray-400">{s.college}</span>}
                      {s.year && <span className="font-mono text-gray-400">· Yr {s.year}</span>}
                    </div>

                    <div className="text-[11px] font-mono text-gray-400">
                      Checked In:{' '}
                      {s.presentAt ? new Date(s.presentAt).toLocaleString('en-IN') : '—'}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-1 flex-wrap">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-gray-200 rounded-xl transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>
              <span className="font-mono text-xs text-gray-400">
                Page <strong className="text-white">{page}</strong> of{' '}
                <strong className="text-white">{totalPages}</strong>
              </span>
              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-gray-200 rounded-xl transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </>
      )}
    </Motion.div>
  )
}
