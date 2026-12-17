import 'package:flutter/material.dart';
import '../data.dart';
import '../theme.dart';
import '../widgets.dart';

class InfoPesertaPage extends StatefulWidget {
  final List<String> jejakAwal;
  const InfoPesertaPage({super.key, this.jejakAwal = const ['Beranda']});
  @override
  State<InfoPesertaPage> createState() => _InfoPesertaPageState();
}

class _InfoPesertaPageState extends State<InfoPesertaPage> {
  int tampilan = 0;
  bool _siap = false;

  @override
  void initState() {
    super.initState();
    // Memuat data peserta pertama kali.
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      await jalankanDenganMuat(context, 'Memuat data peserta', () => Future.delayed(const Duration(milliseconds: 1200)));
      if (mounted) setState(() => _siap = true);
    });
  }

  Future<void> _ganti() async {
    final i = await pilihTeks(context, 'Tampilkan peserta berdasarkan', [for (final t in tampilanInfoPeserta) t.$1], terpilih: tampilan);
    if (i == null || i == tampilan || !mounted) return;
    await jalankanDenganMuat(context, 'Memuat data peserta', () => Future.delayed(const Duration(milliseconds: 1200)));
    if (mounted) setState(() => tampilan = i);
  }

  @override
  Widget build(BuildContext context) {
    final kk = tampilan == 1;
    final list = kk ? keluarga : keluarga.where((p) => p.terdaftar).toList();
    final nAktif = list.where((p) => p.aktif).length;
    return ScreenFrame(
      title: 'Info Peserta',
      jejak: [...widget.jejakAwal, 'Info Peserta', if (kk) 'Nomor Kartu Keluarga'],
      onBack: () => Navigator.pop(context),
      children: !_siap
          ? const []
          : [
              PickField(
                label: 'Tampilkan peserta berdasarkan',
                value: tampilanInfoPeserta[tampilan].$1,
                placeholder: 'Pilih tampilan',
                onTap: _ganti,
                leading: Ikon(kk ? 'Keluarga' : 'Peserta', size: 36),
              ),
              const SizedBox(height: 4),
              Text(tampilanInfoPeserta[tampilan].$2, style: T.bodyMuted),
              const SizedBox(height: 16),
              Text(kk ? 'Anggota keluarga' : 'Peserta terdaftar (${list.length})', style: T.h2),
              const SizedBox(height: 8),
              Wrap(spacing: 8, runSpacing: 8, crossAxisAlignment: WrapCrossAlignment.center, children: [
                Text('${list.length} jiwa', style: T.label),
                StatusBadge('$nAktif Aktif'),
                if (list.length - nAktif > 0) StatusBadge('${list.length - nAktif} Tidak Aktif', ok: false),
              ]),
              const SizedBox(height: 12),
              for (final p in list) ...[_KartuPeserta(p), const SizedBox(height: 12)],
              BigButton('Data tidak sesuai?', gaya: Gaya.outline, onTap: () => tampilDialog(
                    context,
                    judul: 'Data tidak sesuai?',
                    pesan: 'Ubah data lewat menu Perubahan Data Peserta, atau hubungi Care Center BPJS Kesehatan 165.',
                    aksi: [const AksiDialog('Tutup')],
                  )),
            ],
      footer: null,
    );
  }
}

class _KartuPeserta extends StatelessWidget {
  final Peserta p;
  const _KartuPeserta(this.p);
  @override
  Widget build(BuildContext context) {
    final rows = [
      ('Nomor Kartu BPJS', p.nomor),
      ('Hubungan Keluarga', p.hubungan),
      ('Jenis Kepesertaan', p.jenis),
      ('Tanggal Lahir', p.lahir),
      ('FKTP (Fasilitas Kesehatan Tingkat Pertama)', p.fktp),
      ('Kelas Rawat Inap', p.kelas),
    ];
    return ClipRRect(
      borderRadius: BorderRadius.circular(16),
      child: Container(
        decoration: BoxDecoration(border: Border.all(color: C.n200, width: 2), borderRadius: BorderRadius.circular(16), color: Colors.white),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Container(
            color: p.aktif ? C.blue : C.n600,
            padding: const EdgeInsets.all(16),
            child: Row(children: [
              Expanded(child: Text(p.nama.toUpperCase(), style: T.h2.copyWith(color: Colors.white))),
              StatusBadge(p.aktif ? 'Aktif' : 'Tidak Aktif', ok: p.aktif),
            ]),
          ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              for (final r in rows) ...[
                Text(r.$1, style: T.bodyMuted),
                Text(r.$2, style: T.body.copyWith(fontWeight: FontWeight.w600)),
                const SizedBox(height: 10),
              ],
            ]),
          ),
        ]),
      ),
    );
  }
}
