import { columns } from '@/components/columns'
import { DataTable } from '@/components/data-table'
import { supabase } from '@/lib/supabase'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import type { Shipment } from '@/types/shipment'
import Link from 'next/link'
import { History, LogOut } from 'lucide-react'

export default async function DashboardPage() {
  const { data: shipments } = await supabase.from('shipments').select('*')

  return (
    <div className='container mx-auto py-10 px-4 min-h-screen bg-black text-white'>
      <div className='mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6'>
        <div>
          <h1 className='text-3xl font-black tracking-tighter text-white'>Shipments</h1>
          <p className='text-slate-500 text-sm mt-1 uppercase tracking-widest font-medium italic'>
            Manage and track all active logistics shipments.
          </p>
        </div>

        {/* Action Buttons Area */}
        <div className='flex items-center gap-3'>
          <Link 
            href="/auditTrail" 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white hover:bg-white/[0.08] transition-all group"
          >
            <History size={16} className="text-blue-400 group-hover:rotate-[-12deg] transition-transform" />
            Audit Trail
          </Link>
          
          {/* Tombol Balik ke Login */}
          <Link 
            href="/login" 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-rose-500/20 bg-rose-500/5 text-xs font-bold uppercase tracking-widest text-rose-400 hover:bg-rose-500 hover:text-white transition-all duration-300 shadow-[0_0_15px_-5px_rgba(244,63,94,0.2)]"
          >
            <LogOut size={16} />
            Exit to Login
          </Link>
        </div>
      </div>

      <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-4 backdrop-blur-sm shadow-2xl">
        <DataTable columns={columns} data={(shipments ?? []) as Shipment[]} />
      </div>
    </div>
  )
}