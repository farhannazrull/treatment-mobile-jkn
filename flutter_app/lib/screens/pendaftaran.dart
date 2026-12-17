import 'package:flutter/material.dart';
import '../data.dart';
import '../theme.dart';
import '../widgets.dart';

/// Langkah 1: pilih jenis antrean (hanya FKTP yang aktif di prototipe).
Future<void> bukaPendaftaran(BuildContext context, {List<String> dari = const ['Beranda']}) async {
  final jenis = <(String, String, String)>[
    ('Fasilitas Kesehatan Tingkat Pertama (FKTP)', 'Puskesmas, klinik, atau dokter praktik tempat Anda terdaftar.', 'Faskes'),
    ('Fasilitas Kesehatan Rujukan Tingkat Lanjut (FKRTL)', 'Rumah sakit, dengan surat rujukan dari FKTP.', 'RumahSakit'),
    ('Kantor Cabang BPJS Kesehatan', 'Layanan administrasi kepesertaan.', 'KantorCabang'),
  ];
  final i = await showOptionSheet(
    context,
    title: 'Pilih Jenis Antrean',
    subtitle: 'Pilih tempat Anda akan berobat atau mengurus layanan.',
    count: jenis.length,
    itemBuilder: (i) => [
      Row(children: [
        Ikon(jenis[i].$3, size: 48),
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(jenis[i].$1, style: T.body.copyWith(fontWeight: FontWeight.w700)),
            Text(jenis[i].$2, style: T.bodyMuted),
          ]),
        ),
      ]),
    ],
  );
  if (i == null || !context.mounted) return;
  if (i == 0) {
    Navigator.push(context, MaterialPageRoute(builder: (_) => FormAntreanPage(jejakAwal: dari)));
  } else {
    belumTersedia(context);
  }
}

class FormAntreanPage extends StatefulWidget {
  final List<String> jejakAwal;
  const FormAntreanPage({super.key, required this.jejakAwal});
  @override
  State<FormAntreanPage> createState() => _FormAntreanPageState();
}

class _FormAntreanPageState extends State<FormAntreanPage> {
  int peserta = 0;
  int? poli, tanggal, jadwal;
  final keluhan = TextEditingController();
  bool _coba = false; // sudah mencoba menyimpan → tampilkan galat

  static const _pesertaList = [('Siti Rahayu', '0001234567890'), ('Budi Santoso', '0001234567891'), ('Rina Santoso', '0001234567892')];

  List<String> get _kurang => [
        if (poli == null) 'Poli',
        if (tanggal == null) 'Tanggal Kunjungan',
        if (jadwal == null) 'Jadwal Tenaga Medis',
        if (keluhan.text.trim().isEmpty) 'Keluhan',
      ];

  Future<void> _pilihPeserta() async {
    final i = await showOptionSheet(
      context,
      title: 'Siapa yang membutuhkan pelayanan?',
      count: _pesertaList.length,
      itemBuilder: (i) => [
        Text(_pesertaList[i].$1, style: T.body.copyWith(fontWeight: i == peserta ? FontWeight.w700 : FontWeight.w500)),
        Text(_pesertaList[i].$2, style: T.bodyMuted),
      ],
    );
    if (i != null) setState(() => peserta = i);
  }

  Future<void> _pilihJadwal() async {
    final i = await showOptionSheet(
      context,
      title: 'Jadwal Tenaga Medis',
      subtitle: 'Pilih jadwal yang berstatus Buka.',
      count: jadwalList.length,
      enabled: (i) => jadwalList[i].buka,
      itemBuilder: (i) {
        final j = jadwalList[i];
        return [
          Row(children: [
            Expanded(child: Text(j.dokter, style: T.body.copyWith(fontWeight: FontWeight.w700, color: j.buka ? C.n900 : C.n600))),
            StatusBadge(j.buka ? 'Buka' : 'Tutup', ok: j.buka),
          ]),
          Text('Jam praktik ${j.jam}', style: T.bodyMuted),
          Text(j.buka ? 'Sisa kuota ${j.sisa}' : 'Jadwal tutup, tidak dapat dipilih.', style: T.bodyMuted),
        ];
      },
    );
    if (i != null) setState(() => jadwal = i);
  }

  Future<void> _simpan() async {
    setState(() => _coba = true);
    final k = _kurang;
    if (k.isNotEmpty) {
      final j = k.first;
      await tampilDialog(
        context,
        judul: j == 'Keluhan' ? 'Keluhan Belum Diisi' : '$j Belum Dipilih',
        pesan: j == 'Keluhan' ? 'Tuliskan keluhan Anda agar petugas dapat membantu.' : 'Pilih "$j" sebelum menyimpan.',
        aksi: [const AksiDialog('Mengerti')],
      );
      return;
    }
    await jalankanDenganMuat(context, 'Menyimpan pendaftaran', () => Future.delayed(const Duration(milliseconds: 1500)));
    if (!mounted) return;
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(
        builder: (_) => KarcisPage(
          jejakAwal: widget.jejakAwal,
          peserta: _pesertaList[peserta].$1,
          poli: poliList[poli!],
          jadwal: jadwalList[jadwal!],
          tanggal: tanggalList[tanggal!],
          keluhan: keluhan.text.trim(),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final kurang = _kurang;
    return ScreenFrame(
      title: 'Pendaftaran Pelayanan',
      jejak: [...widget.jejakAwal, 'Jenis Antrean', 'Formulir'],
      onBack: () => Navigator.pop(context),
      footer: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        if (kurang.isNotEmpty)
          Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: Text('Belum diisi: ${kurang.join(', ')}', style: T.bodyMuted.copyWith(color: C.amber800, fontWeight: FontWeight.w600)),
          ),
        BigButton('Simpan', gaya: kurang.isEmpty ? Gaya.primary : Gaya.grey, onTap: _simpan),
      ]),
      children: [
        PickField(label: 'Data Peserta', value: '${_pesertaList[peserta].$1} · ${_pesertaList[peserta].$2}', placeholder: '', onTap: _pilihPeserta),
        const SizedBox(height: 16),
        Text('Fasilitas Kesehatan', style: T.h2),
        const SizedBox(height: 8),
        const Kartu(
          color: C.n100,
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Fasilitas Kesehatan Tingkat Pertama (FKTP)', style: T.bodyMuted),
            Text('Puskesmas Contoh', style: T.body),
            Text('Jl. Contoh No. 1, Kota Malang', style: T.bodyMuted),
            SizedBox(height: 6),
            Text('Ubah FKTP lewat menu Perubahan Data Peserta.', style: T.bodyMuted),
          ]),
        ),
        const SizedBox(height: 16),
        Text('Jadwal Kunjungan', style: T.h2),
        const SizedBox(height: 8),
        PickField(
          label: 'Poli (bagian layanan)',
          value: poli == null ? null : poliList[poli!],
          placeholder: 'Pilih poli',
          error: _coba && poli == null,
          errorText: 'Poli belum dipilih',
          onTap: () async {
            final i = await pilihTeks(context, 'Poli (bagian layanan)', poliList, terpilih: poli);
            if (i != null) setState(() => poli = i);
          },
        ),
        const SizedBox(height: 12),
        PickField(
          label: 'Tanggal Kunjungan',
          value: tanggal == null ? null : tanggalList[tanggal!],
          placeholder: 'Pilih tanggal',
          error: _coba && tanggal == null,
          errorText: 'Tanggal belum dipilih',
          onTap: () async {
            final i = await pilihTeks(context, 'Tanggal Kunjungan', tanggalList, terpilih: tanggal);
            if (i != null) setState(() => tanggal = i);
          },
        ),
        const SizedBox(height: 12),
        PickField(
          label: 'Jadwal Tenaga Medis',
          value: jadwal == null ? null : '${jadwalList[jadwal!].dokter} · ${jadwalList[jadwal!].jam}',
          placeholder: 'Pilih tenaga medis',
          error: _coba && jadwal == null,
          errorText: 'Pilih jadwal yang berstatus Buka',
          onTap: _pilihJadwal,
        ),
        const SizedBox(height: 16),
        Text('Keluhan', style: T.h2),
        const SizedBox(height: 8),
        Text('Keluhan Anda', style: T.label),
        const SizedBox(height: 8),
        TextField(
          controller: keluhan,
          onChanged: (_) => setState(() {}),
          style: T.body,
          minLines: 1,
          maxLines: 3,
          decoration: InputDecoration(
            hintText: 'Tuliskan keluhan Anda',
            hintStyle: T.bodyMuted,
            filled: true,
            fillColor: Colors.white,
            contentPadding: const EdgeInsets.all(16),
            constraints: const BoxConstraints(minHeight: kTap),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(16),
              borderSide: BorderSide(color: _coba && keluhan.text.trim().isEmpty ? C.red : const Color(0xFF5E92BD), width: 2),
            ),
            focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: const BorderSide(color: C.blue, width: 4)),
          ),
        ),
        if (_coba && keluhan.text.trim().isEmpty)
          const Padding(
            padding: EdgeInsets.only(top: 6),
            child: Text('Keluhan belum diisi', style: TextStyle(color: C.red, fontWeight: FontWeight.w600, fontSize: 16)),
          ),
        const SizedBox(height: 12),
      ],
    );
  }
}

class KarcisPage extends StatefulWidget {
  final List<String> jejakAwal;
  final String peserta, poli, tanggal, keluhan;
  final Jadwal jadwal;
  const KarcisPage({
    super.key,
    required this.jejakAwal,
    required this.peserta,
    required this.poli,
    required this.tanggal,
    required this.keluhan,
    required this.jadwal,
  });
  @override
  State<KarcisPage> createState() => _KarcisPageState();
}

class _KarcisPageState extends State<KarcisPage> {
  bool batal = false;
  String? alasan;
  DateTime diperbarui = DateTime.now();

  String _jam(DateTime t) => '${t.hour.toString().padLeft(2, '0')}.${t.minute.toString().padLeft(2, '0')}';

  Future<void> _perbarui() async {
    await jalankanDenganMuat(context, 'Memperbarui data antrean', () => Future.delayed(const Duration(milliseconds: 1000)));
    if (mounted) setState(() => diperbarui = DateTime.now());
  }

  Future<void> _batalkan() async {
    await tampilDialog(
      context,
      judul: 'Batalkan Antrean?',
      pesan: 'Nomor antrean Anda akan dibatalkan dan tidak dapat dipakai lagi.',
      aksi: [
        AksiDialog('Ya, Batalkan', gaya: Gaya.danger, onTap: () async {
          final i = await pilihTeks(context, 'Alasan membatalkan', alasanBatal, subtitle: 'Pilih salah satu alasan.');
          if (i != null && mounted) setState(() {
            alasan = alasanBatal[i];
            batal = true;
          });
        }),
        const AksiDialog('Kembali', gaya: Gaya.outline),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final w = widget;
    final rows = [
      ('Peserta', w.peserta),
      ('Poli', w.poli),
      ('Tenaga medis', w.jadwal.dokter),
      ('Fasilitas kesehatan', 'Puskesmas Contoh\nJl. Contoh No. 1, Malang'),
      ('Keluhan', w.keluhan),
      ('Tahap layanan', batal ? 'Dibatalkan' : 'Menunggu dipanggil. Tunjukkan nomor antrean kepada petugas di loket pendaftaran.'),
    ];
    return ScreenFrame(
      title: batal ? 'Antrean Dibatalkan' : 'Pendaftaran Berhasil',
      jejak: [...w.jejakAwal, 'Formulir', 'Karcis Antrean'],
      onBack: () => Navigator.of(context).popUntil((r) => r.isFirst),
      footer: batal
          ? BigButton('Kembali ke Beranda', onTap: () => Navigator.of(context).popUntil((r) => r.isFirst))
          : Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              BigButton('Batalkan Antrean', gaya: Gaya.dangerOutline, onTap: _batalkan),
            ]),
      children: [
        if (!batal)
          Text('Nomor antrean Anda sudah dibuat. Tunjukkan nomor antrean kepada petugas di loket pendaftaran.', style: T.bodyMuted)
        else
          Kartu(color: C.red50, border: C.red, child: Text('Antrean dibatalkan. Alasan: $alasan. Anda dapat mendaftar lagi kapan saja.', style: T.body)),
        const SizedBox(height: 12),
        Kartu(
          border: batal ? C.n200 : C.blue,
          child: Column(children: [
            Text('Nomor Antrean', style: T.label),
            Text(batal ? 'Dibatalkan' : 'A-013',
                style: TextStyle(fontFamily: 'Montserrat', fontSize: batal ? 28 : 48, fontWeight: FontWeight.w700, color: batal ? C.red : C.blue)),
            const Divider(height: 24),
            _Baris('Tanggal kunjungan', w.tanggal),
            _Baris('Jam praktik', w.jadwal.jam),
            _Baris('Sisa antrean', '0 orang'),
            _Baris('Perkiraan waktu tunggu', 'Belum tersedia'),
          ]),
        ),
        if (!batal) ...[
          const SizedBox(height: 12),
          BigButton('Klik untuk memperbarui data antrean', gaya: Gaya.outline, onTap: _perbarui),
          const SizedBox(height: 6),
          Center(child: Text('Terakhir diperbarui pukul ${_jam(diperbarui)}', style: T.bodyMuted)),
        ],
        const SizedBox(height: 16),
        Kartu(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            for (final r in rows) ...[
              Text(r.$1, style: T.bodyMuted),
              Text(r.$2, style: T.body.copyWith(fontWeight: FontWeight.w600)),
              const SizedBox(height: 10),
            ],
          ]),
        ),
      ],
    );
  }
}

class _Baris extends StatelessWidget {
  final String a, b;
  const _Baris(this.a, this.b);
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Expanded(child: Text(a, style: T.bodyMuted)),
          const SizedBox(width: 12),
          Flexible(child: Text(b, textAlign: TextAlign.right, style: T.body.copyWith(fontWeight: FontWeight.w700))),
        ]),
      );
}
