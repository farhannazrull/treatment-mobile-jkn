import 'package:flutter/material.dart';
import '../data.dart';
import '../theme.dart';
import '../widgets.dart';
import 'info_peserta.dart';
import 'menu_lainnya.dart';
import 'pendaftaran.dart';
import 'skrining.dart';

/// Menjalankan aksi menu berdasarkan kode ('pp', 'ip', 'sk') atau tampilkan "belum tersedia".
void jalankanMenu(BuildContext context, String? aksi, {List<String> dariJejak = const ['Beranda']}) {
  switch (aksi) {
    case 'pp':
      bukaPendaftaran(context, dari: dariJejak);
    case 'ip':
      Navigator.push(context, MaterialPageRoute(builder: (_) => InfoPesertaPage(jejakAwal: dariJejak)));
    case 'sk':
      Navigator.push(context, MaterialPageRoute(builder: (_) => SkriningPage(jejakAwal: dariJejak)));
    default:
      belumTersedia(context);
  }
}

class BerandaPage extends StatelessWidget {
  const BerandaPage({super.key});

  static const _bantuan = [
    'Tekan "Ambil Antrean" untuk mendaftar ke fasilitas kesehatan.',
    'Tekan kotak menu untuk membuka layanan.',
    'Menu lain ada di "Menu Lainnya".',
    'Gulir ke bawah untuk melihat Informasi; tekan ‹ › untuk berganti informasi.',
  ];

  @override
  Widget build(BuildContext context) {
    final tiles = <(String, String, VoidCallback)>[
      ('Program JKN', 'Program', () => belumTersedia(context)),
      ('Riwayat Pelayanan', 'Riwayat', () => belumTersedia(context)),
      ('Info Peserta', 'Peserta', () => jalankanMenu(context, 'ip')),
      ('Telehealth', 'Telehealth', () => belumTersedia(context)),
      ('Tambah Peserta', 'PenambahanPeserta', () => belumTersedia(context)),
      (
        'Menu Lainnya',
        'Lainnya',
        () => Navigator.push(context, MaterialPageRoute(builder: (_) => const MenuLainnyaPage())),
      ),
    ];

    return Scaffold(
      backgroundColor: C.bg,
      body: SafeArea(
        child: ListView(padding: const EdgeInsets.fromLTRB(16, 8, 16, 24), children: [
          Row(children: [
            Image.asset('assets/images/logo-mobile-jkn-launcher.png', width: 44, height: 44),
            const SizedBox(width: 10),
            const Expanded(child: Text('Mobile JKN', style: TextStyle(fontFamily: 'Montserrat', fontSize: 18, fontWeight: FontWeight.w700, color: C.blue900))),
            Material(
              color: Colors.white,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16), side: const BorderSide(color: C.blue, width: 2)),
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: () => tampilBantuan(context, _bantuan),
                child: const SizedBox(
                  width: kTap,
                  height: kTap,
                  child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                    Icon(Icons.help_outline, color: C.blue, size: 28),
                    Text('Bantuan', style: TextStyle(fontFamily: 'Montserrat', fontSize: 16, fontWeight: FontWeight.w700, color: C.blue)),
                  ]),
                ),
              ),
            ),
          ]),
          const SizedBox(height: 16),
          const Text('Selamat malam,', style: T.body),
          Row(children: [
            const Flexible(child: Text('Siti Rahayu', style: TextStyle(fontFamily: 'Montserrat', fontSize: 28, fontWeight: FontWeight.w700, color: C.n900))),
            const SizedBox(width: 10),
            const StatusBadge('Aktif'),
          ]),
          const SizedBox(height: 16),
          // Pencarian layanan
          Material(
            color: Colors.white,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999), side: const BorderSide(color: C.n400, width: 2)),
            child: InkWell(
              borderRadius: BorderRadius.circular(999),
              onTap: () => cariLayanan(context),
              child: const SizedBox(
                height: kTap,
                child: Row(children: [
                  SizedBox(width: 16),
                  Icon(Icons.search, color: C.blue, size: 30),
                  SizedBox(width: 12),
                  Expanded(child: Text('Cari layanan, misal: Antrean', style: T.bodyMuted)),
                ]),
              ),
            ),
          ),
          const SizedBox(height: 16),
          // Antrean Online
          Kartu(
            border: C.blue,
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              Row(children: [
                const Ikon('Antrean', size: 56),
                const SizedBox(width: 12),
                const Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text('Antrean Online', style: T.h2),
                    Text('Ambil nomor dari rumah, lalu ke fasilitas kesehatan.', style: T.bodyMuted),
                  ]),
                ),
              ]),
              const SizedBox(height: 12),
              BigButton('Ambil Antrean', onTap: () => bukaPendaftaran(context)),
            ]),
          ),
          const SizedBox(height: 16),
          GridView.count(
            crossAxisCount: 3,
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            mainAxisSpacing: 10,
            crossAxisSpacing: 10,
            childAspectRatio: 0.82,
            children: [for (final t in tiles) _Petak(label: t.$1, ikon: t.$2, onTap: t.$3)],
          ),
          const SizedBox(height: 20),
          const Text('Informasi', style: T.h2),
          const SizedBox(height: 8),
          const _Berita(),
        ]),
      ),
      bottomNavigationBar: _NavBawah(),
    );
  }
}

class _Petak extends StatelessWidget {
  final String label, ikon;
  final VoidCallback onTap;
  const _Petak({required this.label, required this.ikon, required this.onTap});
  @override
  Widget build(BuildContext context) => Material(
        color: Colors.white,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16), side: const BorderSide(color: C.n200, width: 2)),
        child: InkWell(
          borderRadius: BorderRadius.circular(16),
          onTap: onTap,
          child: Padding(
            padding: const EdgeInsets.all(8),
            child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
              Ikon(ikon, size: 48),
              const SizedBox(height: 8),
              Text(label, textAlign: TextAlign.center, style: T.label.copyWith(color: C.n900)),
            ]),
          ),
        ),
      );
}

const _beritaAset = [
  ('assets/berita/autodebit.png', 'Autodebit Iuran JKN'),
  ('assets/berita/janji-layanan-fktp.png', 'Janji Layanan JKN – FKTP'),
  ('assets/berita/janji-layanan-fkrtl.png', 'Janji Layanan JKN – FKRTL'),
  ('assets/berita/pandawa.png', 'Dirumah Aja dengan Pandawa'),
  ('assets/berita/rehab.png', 'Program REHAB JKN-KIS'),
  ('assets/berita/mudik.png', 'Mudik Sehat bersama JKN'),
];

class _Berita extends StatefulWidget {
  const _Berita();
  @override
  State<_Berita> createState() => _BeritaState();
}

class _BeritaState extends State<_Berita> {
  int i = 0;
  void _go(int d) => setState(() => i = (i + d + _beritaAset.length) % _beritaAset.length);
  @override
  Widget build(BuildContext context) => Column(children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(16),
          child: AspectRatio(aspectRatio: 1.4, child: Image.asset(_beritaAset[i].$1, fit: BoxFit.cover)),
        ),
        const SizedBox(height: 8),
        Text(_beritaAset[i].$2, style: T.body, textAlign: TextAlign.center),
        const SizedBox(height: 8),
        Row(children: [
          Expanded(child: BigButton('‹ Sebelumnya', gaya: Gaya.outline, onTap: () => _go(-1))),
          const SizedBox(width: 12),
          Expanded(child: BigButton('Berikutnya ›', gaya: Gaya.outline, onTap: () => _go(1))),
        ]),
      ]);
}

class _NavBawah extends StatelessWidget {
  static const _item = [
    ('Beranda', 'assets/images/beranda_aktif.png'),
    ('Kartu', 'assets/images/kartu.png'),
    ('Berita', 'assets/images/berita.png'),
    ('FAQ', 'assets/images/faq.png'),
    ('Profil', 'assets/images/profil.png'),
  ];
  @override
  Widget build(BuildContext context) => Container(
        decoration: const BoxDecoration(color: Colors.white, border: Border(top: BorderSide(color: C.n200))),
        child: SafeArea(
          child: Row(children: [
            for (var i = 0; i < _item.length; i++)
              Expanded(
                child: InkWell(
                  onTap: i == 0 ? null : () => belumTersedia(context),
                  child: SizedBox(
                    height: kTap,
                    child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                      Image.asset(_item[i].$2, width: 30, height: 30),
                      Text(_item[i].$1,
                          style: TextStyle(
                              fontFamily: 'Montserrat',
                              fontSize: 16,
                              fontWeight: i == 0 ? FontWeight.w700 : FontWeight.w500,
                              color: i == 0 ? C.blue : C.n600)),
                    ]),
                  ),
                ),
              ),
          ]),
        ),
      );
}

/// Cari layanan: semua menu A–Z.
Future<void> cariLayanan(BuildContext context) async {
  final semua = [
    for (final g in menuLainnya) for (final m in g.$2) m,
  ]..sort((a, b) => a.$1.compareTo(b.$1));
  final pilih = await showOptionSheet(
    context,
    title: 'Cari layanan',
    subtitle: 'Semua layanan, urut A sampai Z.',
    count: semua.length,
    itemBuilder: (i) => [
      Row(children: [
        Ikon(semua[i].$2, size: 40),
        const SizedBox(width: 12),
        Expanded(child: Text(semua[i].$1, style: T.body)),
      ]),
    ],
  );
  if (pilih != null && context.mounted) jalankanMenu(context, semua[pilih].$3);
}
