import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data.dart';
import '../theme.dart';
import '../widgets.dart';

class _Orang {
  final String nama, nomor, nik, lahir, jk;
  final bool aktif;
  const _Orang(this.nama, this.nomor, this.nik, this.lahir, this.jk, {this.aktif = true});
  String get masked => '${nomor.substring(0, 2)}*********${nomor.substring(nomor.length - 2)}';
}

const _orang = [
  _Orang('Siti Rahayu', '0001234567890', '3573••••••••0001', '12 Maret 1970', 'Perempuan'),
  _Orang('Budi Santoso', '0001234567891', '3573••••••••0002', '3 Juni 1967', 'Laki-laki'),
  _Orang('Rina Santoso', '0001234567892', '3573••••••••0003', '20 Januari 2004', 'Perempuan'),
  _Orang('Agus Santoso', '0001234567893', '3573••••••••0004', '8 Agustus 2001', 'Laki-laki', aktif: false),
];

double? imtDari(double? bb, double? tb) => bb != null && tb != null ? bb / ((tb / 100) * (tb / 100)) : null;
bool imtNormal(double imt) {
  final r = (imt * 10).round() / 10;
  return r >= 18.5 && r <= 24.9;
}

/// Hasil bersama antar layar skrining.
class _Sesi {
  _Orang? orang;
  double? bb, tb;
  final Map<String, String> jawab = {};
  List<String> get risiko => [
        for (var k = 0; k < kategoriSkrining.length; k++)
          if (List.generate(kategoriSkrining[k].soal.length, (i) => jawab['$k-$i']).any((a) => a == 'Ya')) kategoriSkrining[k].nama,
      ];
  bool lengkap(int k) => List.generate(kategoriSkrining[k].soal.length, (i) => jawab['$k-$i']).every((a) => a != null);
}

class SkriningPage extends StatefulWidget {
  final List<String> jejakAwal;
  const SkriningPage({super.key, this.jejakAwal = const ['Beranda']});
  @override
  State<SkriningPage> createState() => _SkriningPageState();
}

class _SkriningPageState extends State<SkriningPage> {
  final sesi = _Sesi();
  bool _coba = false;

  Future<void> _pilihPeserta() async {
    final i = await showOptionSheet(
      context,
      title: 'Siapa yang akan mengikuti skrining?',
      subtitle: 'Hanya peserta berstatus Aktif.',
      count: _orang.length,
      itemBuilder: (i) => [
        Row(children: [
          Expanded(child: Text(_orang[i].nama, style: T.body.copyWith(fontWeight: FontWeight.w700))),
          StatusBadge(_orang[i].aktif ? 'Aktif' : 'Tidak Aktif', ok: _orang[i].aktif),
        ]),
        Text('Nomor kartu ${_orang[i].masked}', style: T.bodyMuted),
      ],
    );
    if (i != null) setState(() => sesi.orang = _orang[i]);
  }

  Future<void> _mulai() async {
    final o = sesi.orang;
    if (o == null) {
      setState(() => _coba = true);
      return;
    }
    await jalankanDenganMuat(context, 'Memeriksa kepesertaan', () => Future.delayed(const Duration(milliseconds: 1300)));
    if (!mounted) return;
    if (!o.aktif) {
      await tampilDialog(
        context,
        judul: 'Peserta Tidak Aktif',
        pesan: '${o.nama} berstatus Tidak Aktif sehingga belum dapat mengikuti skrining. Pilih peserta lain atau hubungi Care Center BPJS Kesehatan 165.',
        bahaya: true,
        aksi: [const AksiDialog('Pilih Peserta Lain')],
      );
      return;
    }
    bool setuju = false;
    await tampilDialog(
      context,
      judul: 'Persetujuan Skrining',
      pesan: 'Dengan menekan Setuju, Anda menyatakan akan menjawab sesuai kondisi Anda yang sebenarnya dan data Anda dipakai untuk skrining riwayat kesehatan.\n\nJika memilih Tidak, skrining tidak dilanjutkan.',
      aksi: [
        AksiDialog('Setuju', onTap: () => setuju = true),
        const AksiDialog('Tidak', gaya: Gaya.outline),
      ],
    );
    if (!setuju || !mounted) return;
    Navigator.push(context, MaterialPageRoute(builder: (_) => _DataDiriPage(sesi: sesi, jejakAwal: widget.jejakAwal)));
  }

  @override
  Widget build(BuildContext context) {
    final o = sesi.orang;
    return ScreenFrame(
      title: 'Skrining Riwayat Kesehatan',
      jejak: [...widget.jejakAwal, 'Skrining'],
      onBack: () => Navigator.pop(context),
      footer: BigButton('Mulai Skrining', onTap: _mulai),
      children: [
        Kartu(
          color: C.blue50,
          border: C.blue,
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [
              const Ikon('Skrining', size: 48),
              const SizedBox(width: 12),
              Expanded(child: Text('Apa itu skrining?', style: T.h2)),
            ]),
            const SizedBox(height: 8),
            Text('Cek awal risiko penyakit. Cukup jawab Ya atau Tidak pada setiap pertanyaan. Jawab sesuai kondisi Anda yang sebenarnya.', style: T.body),
          ]),
        ),
        const SizedBox(height: 16),
        Text('Siapa yang akan mengikuti skrining?', style: T.h2),
        const SizedBox(height: 4),
        Text('Pilih peserta terlebih dahulu.', style: T.bodyMuted),
        const SizedBox(height: 8),
        PickField(
          label: 'Peserta',
          value: o?.nama,
          placeholder: 'Pilih peserta',
          error: _coba && o == null,
          errorText: 'Belum dipilih: peserta',
          onTap: _pilihPeserta,
        ),
        if (o != null) ...[
          const SizedBox(height: 12),
          Kartu(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              StatusBadge(o.aktif ? 'Aktif' : 'Tidak Aktif', ok: o.aktif),
              const SizedBox(height: 8),
              Text('Nomor kartu', style: T.bodyMuted),
              Text(o.masked, style: T.body.copyWith(fontWeight: FontWeight.w600)),
              const SizedBox(height: 8),
              Text('NIK', style: T.bodyMuted),
              Text(o.nik, style: T.body.copyWith(fontWeight: FontWeight.w600)),
            ]),
          ),
        ],
      ],
    );
  }
}

// ---------------------------------------------------------------------------
class _DataDiriPage extends StatefulWidget {
  final _Sesi sesi;
  final List<String> jejakAwal;
  const _DataDiriPage({required this.sesi, required this.jejakAwal});
  @override
  State<_DataDiriPage> createState() => _DataDiriPageState();
}

class _DataDiriPageState extends State<_DataDiriPage> {
  _Sesi get s => widget.sesi;

  Future<void> _angka(bool berat) async {
    final c = TextEditingController(text: (berat ? s.bb ?? 60 : s.tb ?? 155).toStringAsFixed(0));
    final hasil = await showModalBottomSheet<double>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(24))),
      builder: (ctx) => Padding(
        padding: EdgeInsets.fromLTRB(16, 24, 16, 16 + MediaQuery.of(ctx).viewInsets.bottom),
        child: StatefulBuilder(builder: (ctx, set) {
          void step(int d) {
            final v = (double.tryParse(c.text) ?? 0) + d;
            c.text = v.clamp(1, 300).toStringAsFixed(0);
            set(() {});
          }

          return Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Text(berat ? 'Berat badan (kg)' : 'Tinggi badan (cm)', style: T.h2),
            const SizedBox(height: 12),
            Row(children: [
              SizedBox(width: kTap, child: BigButton('', leading: const Icon(Icons.remove, color: C.blue, size: 32), gaya: Gaya.outline, onTap: () => step(-1))),
              const SizedBox(width: 12),
              Expanded(
                child: TextField(
                  controller: c,
                  autofocus: true,
                  textAlign: TextAlign.center,
                  keyboardType: TextInputType.number,
                  inputFormatters: [FilteringTextInputFormatter.digitsOnly, LengthLimitingTextInputFormatter(3)],
                  style: const TextStyle(fontFamily: 'Montserrat', fontSize: 24, fontWeight: FontWeight.w700),
                  decoration: InputDecoration(
                    contentPadding: const EdgeInsets.symmetric(vertical: 24),
                    enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: const BorderSide(color: C.blue, width: 2)),
                    focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: const BorderSide(color: C.blue, width: 4)),
                  ),
                ),
              ),
              const SizedBox(width: 12),
              SizedBox(width: kTap, child: BigButton('', leading: const Icon(Icons.add, color: C.blue, size: 32), gaya: Gaya.outline, onTap: () => step(1))),
            ]),
            const SizedBox(height: 16),
            BigButton('Simpan Nilai', onTap: () {
              final v = double.tryParse(c.text);
              if (v != null && v > 0) Navigator.pop(ctx, v);
            }),
            const SizedBox(height: 8),
            BigButton('Batal', gaya: Gaya.grey, onTap: () => Navigator.pop(ctx)),
          ]);
        }),
      ),
    );
    if (hasil != null) setState(() => berat ? s.bb = hasil : s.tb = hasil);
  }

  @override
  Widget build(BuildContext context) {
    final imt = imtDari(s.bb, s.tb);
    final ok = imt != null && imtNormal(imt);
    final siap = s.bb != null && s.tb != null;
    return ScreenFrame(
      title: 'Tinggi dan Berat Badan',
      jejak: [...widget.jejakAwal, 'Skrining', 'Data Diri'],
      onBack: () => Navigator.pop(context),
      footer: BigButton('Lanjut ke Pertanyaan', onTap: siap
          ? () => Navigator.push(context, MaterialPageRoute(builder: (_) => _FormPage(sesi: s, jejakAwal: widget.jejakAwal)))
          : null),
      children: [
        Text('Tekan kolom, lalu ketik angka atau pakai tombol + dan −.', style: T.bodyMuted),
        const SizedBox(height: 12),
        PickField(
          label: 'Berat badan',
          value: s.bb == null ? null : '${s.bb!.toStringAsFixed(0)} kg',
          placeholder: 'Isi berat badan',
          leading: const Ikon('Berat', size: 36),
          onTap: () => _angka(true),
        ),
        const SizedBox(height: 12),
        PickField(
          label: 'Tinggi badan',
          value: s.tb == null ? null : '${s.tb!.toStringAsFixed(0)} cm',
          placeholder: 'Isi tinggi badan',
          leading: const Ikon('Tinggi', size: 36),
          onTap: () => _angka(false),
        ),
        const SizedBox(height: 16),
        Kartu(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('IMT (Indeks Massa Tubuh)', style: T.label),
            Text(imt == null ? 'Terisi otomatis setelah berat dan tinggi dipilih' : imt.toStringAsFixed(1),
                style: T.title.copyWith(color: imt == null ? C.n600 : C.n900, fontSize: imt == null ? 16 : 28)),
            const SizedBox(height: 8),
            Text('Kesimpulan', style: T.label),
            Text(imt == null ? '–' : (ok ? 'Tidak berisiko' : 'Berisiko'),
                style: T.body.copyWith(fontWeight: FontWeight.w700, color: imt == null ? C.n600 : (ok ? C.green : C.red))),
          ]),
        ),
      ],
    );
  }
}

// ---------------------------------------------------------------------------
class _FormPage extends StatefulWidget {
  final _Sesi sesi;
  final List<String> jejakAwal;
  const _FormPage({required this.sesi, required this.jejakAwal});
  @override
  State<_FormPage> createState() => _FormPageState();
}

class _FormPageState extends State<_FormPage> {
  _Sesi get s => widget.sesi;
  int kat = 0;
  bool cek = false;
  final _scroll = ScrollController();

  void _ke(int k) {
    setState(() {
      kat = k;
      cek = false;
    });
    if (_scroll.hasClients) _scroll.jumpTo(0);
  }

  Future<void> _lanjut() async {
    if (!s.lengkap(kat)) {
      setState(() => cek = true);
      return;
    }
    if (kat < kategoriSkrining.length - 1) {
      _ke(kat + 1);
      return;
    }
    bool simpan = false;
    await tampilDialog(
      context,
      judul: 'Simpan Hasil Skrining?',
      pesan: 'Jawaban tidak dapat diubah setelah disimpan.',
      aksi: [AksiDialog('Ya, Simpan', onTap: () => simpan = true), const AksiDialog('Kembali', gaya: Gaya.outline)],
    );
    if (!simpan || !mounted) return;
    await jalankanDenganMuat(context, 'Menyimpan hasil skrining', () => Future.delayed(const Duration(milliseconds: 1300)));
    if (!mounted) return;
    Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => _HasilPage(sesi: s, jejakAwal: widget.jejakAwal)));
  }

  @override
  Widget build(BuildContext context) {
    final k = kategoriSkrining[kat];
    final terakhir = kat == kategoriSkrining.length - 1;
    return ScreenFrame(
      controller: _scroll,
      title: 'Pertanyaan Skrining',
      jejak: [...widget.jejakAwal, 'Skrining', 'Pertanyaan'],
      onBack: () => kat == 0 ? Navigator.pop(context) : _ke(kat - 1),
      footer: Row(children: [
        if (kat > 0) ...[
          Expanded(child: BigButton('Sebelumnya', gaya: Gaya.outline, onTap: () => _ke(kat - 1))),
          const SizedBox(width: 12),
        ],
        Expanded(child: BigButton(terakhir ? 'Selesai' : 'Selanjutnya', onTap: _lanjut)),
      ]),
      children: [
        Text('Kategori ${kat + 1} dari ${kategoriSkrining.length}', style: T.label),
        const SizedBox(height: 6),
        LinearProgressIndicator(
          value: (kat + 1) / kategoriSkrining.length,
          minHeight: 10,
          borderRadius: BorderRadius.circular(8),
          color: C.blue,
          backgroundColor: C.n200,
        ),
        const SizedBox(height: 16),
        Text(k.nama, style: T.h2),
        if (k.awam.isNotEmpty) Text('Disebut juga: ${k.awam}.', style: T.bodyMuted),
        const SizedBox(height: 4),
        Text('Jawab semua pertanyaan di halaman ini.', style: T.bodyMuted),
        const SizedBox(height: 12),
        for (var i = 0; i < k.soal.length; i++) ...[
          _Soal(
            nomor: i + 1,
            teks: k.soal[i],
            nilai: s.jawab['$kat-$i'],
            galat: cek && s.jawab['$kat-$i'] == null,
            onPilih: (v) => setState(() => s.jawab['$kat-$i'] = v),
          ),
          const SizedBox(height: 12),
        ],
      ],
    );
  }
}

class _Soal extends StatelessWidget {
  final int nomor;
  final String teks;
  final String? nilai;
  final bool galat;
  final ValueChanged<String> onPilih;
  const _Soal({required this.nomor, required this.teks, required this.nilai, required this.galat, required this.onPilih});

  @override
  Widget build(BuildContext context) => Kartu(
        border: galat ? C.red : C.n200,
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text('$nomor. $teks', style: T.body),
          const SizedBox(height: 12),
          Row(children: [
            for (final v in const ['Ya', 'Tidak']) ...[
              Expanded(
                child: Semantics(
                  button: true,
                  selected: nilai == v,
                  label: v,
                  excludeSemantics: true,
                  child: Material(
                    color: nilai == v ? C.blue : Colors.white,
                    shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16), side: BorderSide(color: nilai == v ? C.blue : C.n400, width: 2)),
                    child: InkWell(
                      borderRadius: BorderRadius.circular(16),
                      onTap: () => onPilih(v),
                      child: SizedBox(
                        height: kTap,
                        child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                          if (nilai == v) const Icon(Icons.check, color: Colors.white, size: 26),
                          if (nilai == v) const SizedBox(width: 6),
                          Text(v, style: T.btn.copyWith(color: nilai == v ? Colors.white : C.n900)),
                        ]),
                      ),
                    ),
                  ),
                ),
              ),
              if (v == 'Ya') const SizedBox(width: 12),
            ],
          ]),
          if (galat)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Row(children: [
                const Icon(Icons.error, color: C.red, size: 20),
                const SizedBox(width: 6),
                Text('Belum dijawab', style: T.bodyMuted.copyWith(color: C.red, fontWeight: FontWeight.w700)),
              ]),
            ),
        ]),
      );
}

// ---------------------------------------------------------------------------
class _HasilPage extends StatelessWidget {
  final _Sesi sesi;
  final List<String> jejakAwal;
  const _HasilPage({required this.sesi, required this.jejakAwal});

  @override
  Widget build(BuildContext context) {
    final r = sesi.risiko;
    final imt = imtDari(sesi.bb, sesi.tb);
    final ok = imt != null && imtNormal(imt);
    return ScreenFrame(
      title: 'Hasil Skrining',
      jejak: [...jejakAwal, 'Skrining', 'Hasil'],
      onBack: () => Navigator.of(context).popUntil((x) => x.isFirst),
      footer: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        BigButton('Lihat Jawaban Skrining', onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => _JawabanPage(sesi: sesi, jejakAwal: jejakAwal)))),
        const SizedBox(height: 8),
        BigButton('Halaman Utama', gaya: Gaya.outline, onTap: () => Navigator.of(context).popUntil((x) => x.isFirst)),
      ]),
      children: [
        Kartu(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Info Pelaksanaan Skrining', style: T.h2),
            const SizedBox(height: 8),
            Text(sesi.orang?.nama ?? '', style: T.body.copyWith(fontWeight: FontWeight.w700)),
            const SizedBox(height: 6),
            Text('Tanggal skrining', style: T.bodyMuted),
            Text('24 November 2026', style: T.body.copyWith(fontWeight: FontWeight.w600)),
            const SizedBox(height: 6),
            Text('Skrining berikutnya', style: T.bodyMuted),
            Text('1 Januari 2027', style: T.body.copyWith(fontWeight: FontWeight.w600)),
            const SizedBox(height: 6),
            Text('Fasilitas Kesehatan Tingkat Pertama (FKTP)', style: T.bodyMuted),
            Text('Puskesmas Contoh', style: T.body.copyWith(fontWeight: FontWeight.w600)),
          ]),
        ),
        const SizedBox(height: 12),
        Kartu(
          color: r.isEmpty ? C.green50 : C.amber50,
          border: r.isEmpty ? C.green : C.amber800,
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(r.isEmpty ? 'Risiko rendah' : 'Anda berisiko pada ${r.length} penyakit', style: T.h2),
            const SizedBox(height: 4),
            Text(r.isEmpty ? 'Tidak ditemukan risiko dari jawaban Anda.' : 'Berdasarkan jawaban Anda:', style: T.body),
            const SizedBox(height: 4),
            for (final n in r)
              Padding(
                padding: const EdgeInsets.only(top: 6),
                child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const Icon(Icons.warning_amber_rounded, color: C.amber800, size: 24),
                  const SizedBox(width: 8),
                  Expanded(child: Text(n, style: T.body.copyWith(fontWeight: FontWeight.w700))),
                ]),
              ),
            const SizedBox(height: 10),
            Text('Hasil ini menunjukkan risiko, bukan diagnosis. Konsultasikan dengan dokter di FKTP Anda.', style: T.bodyMuted),
          ]),
        ),
        const SizedBox(height: 12),
        Kartu(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Tinggi dan Berat Badan', style: T.h2),
            const SizedBox(height: 6),
            Text('Berat badan ${sesi.bb?.toStringAsFixed(0)} kg · Tinggi badan ${sesi.tb?.toStringAsFixed(0)} cm', style: T.body),
            Text('IMT ${imt?.toStringAsFixed(1)}', style: T.body),
            Text(ok ? 'Tidak berisiko' : 'Berisiko', style: T.body.copyWith(fontWeight: FontWeight.w700, color: ok ? C.green : C.red)),
          ]),
        ),
      ],
    );
  }
}

class _JawabanPage extends StatelessWidget {
  final _Sesi sesi;
  final List<String> jejakAwal;
  const _JawabanPage({required this.sesi, required this.jejakAwal});
  @override
  Widget build(BuildContext context) => ScreenFrame(
        title: 'Jawaban Skrining',
        jejak: [...jejakAwal, 'Hasil', 'Jawaban'],
        onBack: () => Navigator.pop(context),
        footer: BigButton('Kembali ke Hasil', onTap: () => Navigator.pop(context)),
        children: [
          Text('Halaman ini hanya menampilkan jawaban; jawaban tidak dapat diubah.', style: T.bodyMuted),
          for (var k = 0; k < kategoriSkrining.length; k++) ...[
            const SizedBox(height: 16),
            Text(kategoriSkrining[k].nama, style: T.h2),
            const SizedBox(height: 8),
            for (var i = 0; i < kategoriSkrining[k].soal.length; i++) ...[
              Kartu(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('${i + 1}. ${kategoriSkrining[k].soal[i]}', style: T.body),
                  const SizedBox(height: 6),
                  Text('Jawaban: ${sesi.jawab['$k-$i'] ?? '-'}', style: T.body.copyWith(fontWeight: FontWeight.w700, color: C.blue900)),
                ]),
              ),
              const SizedBox(height: 8),
            ],
          ],
        ],
      );
}
