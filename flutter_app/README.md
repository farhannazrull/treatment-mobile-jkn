# Mobile JKN Treatment (Flutter)

Port dari prototipe HTML `treatment-mobile-jkn` ke Flutter. Data masih contoh (mock).

Layar: Beranda, Menu Lainnya, Info Peserta, Pendaftaran Pelayanan (formulir + karcis antrean),
Skrining Riwayat Kesehatan (11 kategori, IMT, hasil, jawaban).

Prinsip desain mengikuti checklist Huang: area sentuh minimal 88 dp, teks minimal 16 dp,
tombol Kembali berlabel teks, dialog menyebut masalah dan langkah berikutnya.

Jalankan:

    flutter pub get
    flutter run -d chrome      # atau -d windows / perangkat Android
