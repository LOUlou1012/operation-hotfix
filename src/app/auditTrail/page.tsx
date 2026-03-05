import { createSupabaseServerClient } from "@/lib/supabase-server";
import Link from "next/link";
import { ArrowLeft, ArrowUpDown, Clock, User, Package, History, AlertCircle } from "lucide-react";

export default async function AuditPage({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string; desc?: string }>;
}) {
  const supabase = await createSupabaseServerClient();
  const params = await searchParams;

  const sort = params.sort || "changed_at";
  const desc = params.desc === "true";

  const { data, error } = await supabase
    .from("audit_logs")
    .select(`
      id,
      shipment_id,
      old_value,
      new_value,
      changed_at,
      profiles:changed_by (
        username
      )
    `)
    .order(sort, { ascending: !desc });

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px] bg-black">
        <div className="flex items-center gap-3 bg-red-950/30 border border-red-900/50 text-red-400 px-6 py-4 rounded-xl">
          <AlertCircle size={20} />
          <div>
            <p className="font-bold">System Error</p>
            <p className="text-sm opacity-80">{error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-slate-200 p-8 max-w-7xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <Link 
          href="/dashboard" 
          className="group inline-flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-all duration-200"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Kembali ke Dashboard
        </Link>
      </div>

      {/* Header Section */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div>
          <div className="flex items-center gap-2 text-blue-400 mb-2">
            <History size={20} />
            <span className="text-sm font-bold tracking-widest uppercase">System Logs</span>
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-white">Audit Trail</h1>
        </div>
        
        <div className="flex flex-col items-end gap-1">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">Total Logs</span>
          <span className="text-2xl font-mono font-bold text-white">{data?.length || 0}</span>
        </div>
      </div>

      {/* Table Section */}
      {!data || data.length === 0 ? (
        <div className="text-center py-24 bg-zinc-900/50 rounded-3xl border border-white/5">
          <p className="text-slate-500 font-medium italic">"No activity recorded yet."</p>
        </div>
      ) : (
        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.03] border-b border-white/10">
                  <th className="p-5">
                    <Link href={`/auditTrail?sort=shipment_id&desc=${!desc}`} className="group flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      <Package size={14} /> Shipment <ArrowUpDown size={12} />
                    </Link>
                  </th>
                  <th className="p-5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Previous</th>
                  <th className="p-5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Updated To</th>
                  <th className="p-5">
                    <Link href={`/auditTrail?sort=changed_at&desc=${!desc}`} className="group flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      <Clock size={14} /> Timestamp <ArrowUpDown size={12} />
                    </Link>
                  </th>
                  <th className="p-5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Operator</th>
                </tr>
              </thead>
              
              <tbody className="divide-y divide-white/[0.05]">
                {data.map((log: any) => (
                  <tr key={log.id} className="group hover:bg-white/[0.02] transition-all">
                    <td className="p-5 font-mono text-sm text-blue-400/80">{log.shipment_id}</td>
                    <td className="p-5">
                      <span className="text-xs px-2.5 py-1 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20 line-through opacity-70">
                        {log.old_value || "∅ NULL"}
                      </span>
                    </td>
                    <td className="p-5">
                      <span className="text-xs px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                        {log.new_value}
                      </span>
                    </td>
                    <td className="p-5 text-sm text-slate-500 font-medium">
                      {new Date(log.changed_at).toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center text-[10px] font-black text-white">
                          {log.profiles?.username?.substring(0, 2).toUpperCase() ?? "??"}
                        </div>
                        <span className="text-sm font-semibold text-slate-300">{log.profiles?.username ?? "System"}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}