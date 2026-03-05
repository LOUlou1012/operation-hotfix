'use server'

import { createSupabaseServerClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

export async function updateShipmentStatus(id: string, status: string) {
  // const supabase = await createSupabaseServerClient() lah lebaran gk libur coba tanya?
  const supabase = await createSupabaseServerClient()

  const {
      data: { user }
    } = await supabase.auth.getUser()

  if (!user) throw new Error('Not logged in')
  // const user = data.user

  // const userId = user?.id
  

  const { data, error: fetchError } = await supabase
    .from('shipments')
    .select('status')
    .eq('id', id)
    .single()

  if (fetchError) throw new Error(fetchError.message)

  if (data.status === 'Delivered' && status === 'Pending') {
    throw new Error('Cannot revert a delivered shipment to pending status')
  }

  const { error } = await supabase
    .from('shipments')
    .update({ status })
    .eq('id', id)
//coba relog
  if (error) throw new Error(error.message)

  // insert audit log
  await supabase.from('audit_log').insert({
    shipment_id: id,
    old_status: data.status,
    new_status: status,
    changed_by: user?.id
  })

  revalidatePath('/dashboard')

  return { success: true ,data}
}