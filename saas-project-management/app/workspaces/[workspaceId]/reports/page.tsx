import React from 'react'
import { PrismaClient } from '@prisma/client'
import { getAuditReportSafe } from '@/lib/safe-sql'
import { FileSpreadsheet, ShieldAlert } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ReportsPage({
  params,
  searchParams,
}: {
  params: { workspaceId: string }
  searchParams?: { query?: string }
}) {
  const searchQuery = searchParams?.query || ''

  // Execute parameterized clean SQL query preventing execution injection vectors
  const records = await getAuditReportSafe(params.workspaceId, searchQuery, 20, 0)

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <div className="flex justify-between items-center border-b border-slate-800 pb-5">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2.5">
            <FileSpreadsheet className="w-5.5 h-5.5 text-indigo-500" />
            <span>Regulatory Platform Audit Logs</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">Direct system execution records queryable for compliance verification</p>
        </div>
      </div>

      <form method="GET" className="flex gap-4">
        <input
          type="text"
          name="query"
          defaultValue={searchQuery}
          placeholder="Filter security events (e.g. WORKSPACE)"
          className="flex-1 px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-600 transition text-sm"
        />
        <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-sm transition">
          Filter Log Feed
        </button>
      </form>

      {records.length === 0 ? (
        <p className="text-slate-500 text-sm py-8 text-center bg-slate-950 rounded-xl border border-slate-850">
          No compliance telemetry matched this parameters filter.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-850">
          <table className="w-full text-left text-sm text-slate-400 bg-slate-950">
            <thead className="text-xs uppercase bg-slate-900/50 text-slate-500 font-bold border-b border-slate-800">
              <tr>
                <th className="px-6 py-4">Action Identifier</th>
                <th className="px-6 py-4">Operator Target</th>
                <th className="px-6 py-4">Execution Epoch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-900/20 transition">
                  <td className="px-6 py-4 font-bold text-white font-mono text-xs">{rec.action}</td>
                  <td className="px-6 py-4">{rec.user_email}</td>
                  <td className="px-6 py-4 font-mono text-xs">{new Date(rec.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
