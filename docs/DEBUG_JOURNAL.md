# Debug Journal

Complete one entry per bug. All six entries are required for full marks.

---

## Bug 1 — Empty Dashboard Data

| Field          | Your Entry |
| -------------- | ---------- |
| **Symptom**    |Dashboard tidak menampilkan data yang ada pada SUPABASE|

| **Hypothesis** |Data sudah ada pada SUPABASE namun belum dihubungkan dengan code, dan tidak ada SELECT Policy pada supabase|

| **AI Prompt**  |buatkan sql untuk SELECT data dari supabase yang telah dikirim|

| **Fix**        |menambahkan SELECT pada SUPABASE, mengganti nama env.example menjadi env.local, menghubungan  SUPABASE dengan code meggunakan public URL dan anon key|

---

## Bug 2 — Ghost Mutation

| Field          | Your Entry |
| -------------- | ---------- |
| **Symptom**    |Status shipment dapat diubah di UI dan muncul pesan "Status updated successfully", tetapi setelah halaman di-refresh status kembali ke nilai sebelumnya. Perubahan tidak pernah tersimpan di database.|

| **Hypothesis** |setelah cek update-status.ts belum ada logicnya jadi harus kita kerjakan terlebih dahulu|

| **AI Prompt**  |"Code memiliki bug dimana saat melakukan update , ada tulisan berhasil namun setelah di refresh dan cek supabase data tidak terupdate. apakah code ini bermasalah?" //kirim code update-status.ts|

| **Fix**        |menggunakan code yang diberikan AI berserta memahami dan menaruh comment untuk future legacy|

---

## Bug 3 — Infinite Loop

| Field          | Your Entry |
| -------------- | ---------- |
| **Symptom**    |terjadi infinite loop GET/dashboard|
| **Hypothesis** |karena terjadi loop pada data-table.tsx |
| **AI Prompt**  |//kirim code "apakah bagian ini menyebabkan infinite loop? jika iya bagian mana dan jelaskan kenapa serta solusinya"|
| **Fix**        |
  ubah code lama:
  useEffect(() => {
     const params = new URLSearchParams(searchParams.toString())
     if (sorting.length > 0) {
       params.set('sort', sorting[0].id)
       params.set('desc', String(sorting[0].desc))
     } else {
       params.delete('sort')
       params.delete('desc')
     }
     router.push(`/dashboard?${params.toString()}`)
    }, [table.getState().sorting, searchParams, router])
  
  jadi
  Code Fix:
  useEffect(() => {
  const params = new URLSearchParams(searchParams.toString())

  if (sorting.length > 0) {
    params.set('sort', sorting[0].id)
    params.set('desc', String(sorting[0].desc))
  } else {
    params.delete('sort')
    params.delete('desc')
  }

  router.push(`/dashboard?${params.toString()}`)
}, [sorting])

|

---

## Bug 4 — The Invisible Cargo

| Field          | Your Entry |
| -------------- | ---------- |
| **Symptom**    |pada table row cargo tidak menampilkan informasi yang ada di SUPABASE|
| **Hypothesis** |

normalizeCargoDetails.ts → kode ini cuma ambil satu item cargo dari database, jadi kalau ada lebih dari satu item, yang lain nggak muncul di dashboard.

columns.tsx (Cargo Column) → kode ini langsung akses field cargo tanpa cek apakah kosong atau null, sehingga beberapa baris tampil kosong.

search-shipments.ts → kode filter search hanya cek cargo pertama, jadi kalau user cari nama item yang ada di posisi lain, row-nya nggak muncul.|

| **AI Prompt**  |kirim kode "di row cargo, data item tidak muncul apakah dari kode kode ini bermasalah?"|
| **Fix**        |
ganti code code berikut:


CODE 1:

export function normalizeCargoDetails(
  cargo: unknown
): Shipment['cargo_details'] {
  if (!cargo) return null
  if (Array.isArray(cargo))
    return (cargo[0] ?? null) as Shipment['cargo_details']
  return cargo as Shipment['cargo_details']
}


jadi 

export function normalizeCargoDetails(
  cargo: unknown
): Shipment['cargo_details'][] {
  if (!cargo) return []
  if (Array.isArray(cargo)) return cargo as Shipment['cargo_details'][]
  return [cargo as Shipment['cargo_details']]
}




CODE 2:

{
<p className='font-medium'>{cargo.item}</p>
<p className='text-muted-foreground'>{cargo.weight_kg} kg</p>

jadi 

{
  accessorKey: 'cargo_details',
  header: 'Cargo',
  cell: ({ row }) => {
    const cargos = normalizeCargoDetails(row.getValue('cargo_details'))
    if (!cargos.length)
      return <span className='text-sm text-muted-foreground'>—</span>

    return (
      <div className='text-sm'>
        {cargos.map((c, idx) => (
          <div key={idx}>
            <p className='font-medium'>{c?.item}</p>
            <p className='text-muted-foreground'>{c?.weight_kg} kg</p>
          </div>
        ))}
      </div>
    )
  },
}

|

---

## Bug 5 — The Unreliable Search

| Field          | Your Entry |
| -------------- | ---------- |
| **Symptom**    |saat mengetik secara cepat, search akan bug dan menampilkan hal tidak relevan|
| **Hypothesis** |ada kesalahan di logika search pada search-shipments.ts|
| **AI Prompt**  |kirim code "apakah ada yang salah dari ini?"|
| **Fix**        |

code lama:

normalized?.item?.toLowerCase().includes(query.toLowerCase()) ?? false

code baru: 

normalized.some((c) =>
  c.item?.toLowerCase().includes(query.toLowerCase())
)
|

---

## Bug 6 — The Persistent Ghost

| Field          | Your Entry |
| -------------- | ---------- |
| **Symptom**    |saat mengubah Delivered menjadi pending muncul message berhasil namun sebenernya tidak ter update|
| **Hypothesis** |sebenarnya ini sudah di rancang oleh supabasenya, jadi emang tidak boleh dari delivered ke pending|
| **AI Prompt**  |"apakah handle status update ini sudah benar?"|
| **Fix**        |

ubah handleStatusUpdate jadi:
const handleStatusUpdate = async (status: string) => {
  try {
    const result = await updateShipmentStatus(shipment.id, status)
    if (result.success) {
      toast.success('Status updated successfully')
    }
  } catch (err: any) {
    // tampilkan error dari server action
    toast.error(err.message) // misal: "Cannot revert a delivered shipment to pending status"
  }
}
|
