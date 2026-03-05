Audit_Trail

merupakan fitur tambahan yang menampilkan user telah merubah shipment (berdasarkan UUID), dari status apa menjadi apa

unutuk ini dibutuhkan beberapa hal tambahan seperti login dan register untuk membuat akun, akun tersebut nantinya akan disimpan di Table profiles pada SUPABASE. lalu dengan session yang sudah ada, saat user membuat sebuah perubahan maka akan menambah data baru di table audit_logs dengan attribut : ID, shipment_id,change_by, changed_field, old_value, new_value, changed_at.


untuk menampilkan username user, diperlukan potongan code 

.select(`
  ...,
  profiles:changed_by (
    username
  )
`)


ini kita melakukan join pada table profiles dan audit_logs

selebihnya hanya kita ambil dengan 

potongan code ini:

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

untuk styling kita menggunakan gemini 
