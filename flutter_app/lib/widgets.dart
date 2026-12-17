import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'theme.dart';

class Ikon extends StatelessWidget {
  final String name;
  final double size;
  const Ikon(this.name, {super.key, this.size = 48});
  @override
  Widget build(BuildContext context) =>
      SvgPicture.asset('assets/icons/Ikon$name.svg', width: size, height: size);
}

enum Gaya { primary, outline, danger, dangerOutline, grey }

class BigButton extends StatelessWidget {
  final String label;
  final VoidCallback? onTap;
  final Gaya gaya;
  final Widget? leading;
  const BigButton(this.label, {super.key, this.onTap, this.gaya = Gaya.primary, this.leading});

  @override
  Widget build(BuildContext context) {
    final off = onTap == null;
    Color bg, fg, border;
    switch (gaya) {
      case Gaya.primary:
        bg = off ? C.n200 : C.blue; fg = off ? C.n600 : Colors.white; border = bg;
      case Gaya.outline:
        bg = Colors.white; fg = C.blue; border = C.blue;
      case Gaya.danger:
        bg = C.red; fg = Colors.white; border = C.red;
      case Gaya.dangerOutline:
        bg = Colors.white; fg = C.red; border = C.red;
      case Gaya.grey:
        bg = C.n200; fg = C.n900; border = C.n200;
    }
    return Semantics(
      button: true,
      enabled: !off,
      label: label,
      excludeSemantics: true,
      child: Material(
        color: bg,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16), side: BorderSide(color: border, width: 2)),
        child: InkWell(
          borderRadius: BorderRadius.circular(16),
          onTap: onTap,
          child: ConstrainedBox(
            constraints: const BoxConstraints(minHeight: kTap),
            child: Center(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  if (leading != null) ...[leading!, const SizedBox(width: 8)],
                  Flexible(child: Text(label, textAlign: TextAlign.center, style: T.btn.copyWith(color: fg))),
                ]),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class StatusBadge extends StatelessWidget {
  final String label;
  final bool ok;
  const StatusBadge(this.label, {super.key, this.ok = true});
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
        decoration: BoxDecoration(color: ok ? C.green50 : C.red50, borderRadius: BorderRadius.circular(999)),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          Icon(ok ? Icons.check_circle : Icons.cancel, size: 18, color: ok ? C.green : C.red),
          const SizedBox(width: 6),
          Text(label, style: T.label.copyWith(color: ok ? C.green : C.red)),
        ]),
      );
}

/// Bingkai layar bagian dalam: header biru, tombol Kembali berlabel teks,
/// jejak (breadcrumb), isi yang bisa digulir, dan footer tetap.
class ScreenFrame extends StatelessWidget {
  final String title;
  final List<String> jejak;
  final VoidCallback onBack;
  final List<Widget> children;
  final Widget? footer;
  final ScrollController? controller;
  const ScreenFrame({
    super.key,
    required this.title,
    required this.onBack,
    required this.children,
    this.jejak = const [],
    this.footer,
    this.controller,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: C.bg,
      body: Column(children: [
        Container(
          width: double.infinity,
          color: C.blue,
          padding: EdgeInsets.fromLTRB(16, MediaQuery.of(context).padding.top + 8, 16, 16),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Semantics(
              button: true,
              label: 'Kembali',
              child: Material(
                color: Colors.white,
                borderRadius: BorderRadius.circular(999),
                child: InkWell(
                  borderRadius: BorderRadius.circular(999),
                  onTap: onBack,
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(minHeight: kTap, minWidth: 140),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 20),
                      child: Row(mainAxisSize: MainAxisSize.min, children: [
                        const Icon(Icons.arrow_back, color: C.blue, size: 24),
                        const SizedBox(width: 8),
                        Text('Kembali', style: T.btn.copyWith(color: C.blue)),
                      ]),
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 12),
            Text(title, style: T.title.copyWith(color: Colors.white)),
            if (jejak.isNotEmpty) ...[
              const SizedBox(height: 8),
              Wrap(children: [
                for (var i = 0; i < jejak.length; i++) ...[
                  Text(jejak[i],
                      style: T.bodyMuted.copyWith(
                          color: const Color(0xFFDCEBF5),
                          fontWeight: i == jejak.length - 1 ? FontWeight.w700 : FontWeight.w500)),
                  if (i != jejak.length - 1)
                    const Padding(
                        padding: EdgeInsets.symmetric(horizontal: 6),
                        child: Text('›', style: TextStyle(color: Color(0xFFDCEBF5), fontSize: 16))),
                ],
              ]),
            ],
          ]),
        ),
        Expanded(
          child: ListView(
            controller: controller,
            padding: const EdgeInsets.all(16),
            children: children,
          ),
        ),
        if (footer != null)
          Container(
            decoration: const BoxDecoration(color: Colors.white, border: Border(top: BorderSide(color: C.n200))),
            padding: EdgeInsets.fromLTRB(16, 12, 16, 12 + MediaQuery.of(context).padding.bottom),
            child: footer,
          ),
      ]),
    );
  }
}

class Kartu extends StatelessWidget {
  final Widget child;
  final EdgeInsets padding;
  final Color? color;
  final Color? border;
  const Kartu({super.key, required this.child, this.padding = const EdgeInsets.all(16), this.color, this.border});
  @override
  Widget build(BuildContext context) => Container(
        width: double.infinity,
        padding: padding,
        decoration: BoxDecoration(
          color: color ?? Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: border ?? C.n200, width: 2),
        ),
        child: child,
      );
}

/// Kolom isian yang dipilih lewat sheet (tanpa mengetik).
class PickField extends StatelessWidget {
  final String label;
  final String? value;
  final String placeholder;
  final VoidCallback? onTap;
  final bool error;
  final String? errorText;
  final bool readOnly;
  final Widget? leading;
  const PickField({
    super.key,
    required this.label,
    required this.value,
    required this.placeholder,
    this.onTap,
    this.error = false,
    this.errorText,
    this.readOnly = false,
    this.leading,
  });

  @override
  Widget build(BuildContext context) {
    final filled = value != null;
    final bc = error ? C.red : (readOnly ? C.n200 : (filled ? C.blue : const Color(0xFF5E92BD)));
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text(label, style: T.label),
      const SizedBox(height: 8),
      Semantics(
        button: !readOnly,
        label: '$label: ${value ?? placeholder}',
        excludeSemantics: true,
        child: Material(
          color: readOnly ? C.n100 : Colors.white,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16), side: BorderSide(color: bc, width: error ? 3 : 2)),
          child: InkWell(
            borderRadius: BorderRadius.circular(16),
            onTap: readOnly ? null : onTap,
            child: ConstrainedBox(
              constraints: const BoxConstraints(minHeight: kTap),
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                child: Row(children: [
                  if (leading != null) ...[leading!, const SizedBox(width: 12)],
                  Expanded(
                    child: Text(value ?? placeholder,
                        style: T.body.copyWith(
                            color: filled ? C.n900 : C.n600, fontWeight: filled ? FontWeight.w600 : FontWeight.w400)),
                  ),
                  Icon(readOnly ? Icons.lock_outline : Icons.keyboard_arrow_down, color: C.n600, size: 28),
                ]),
              ),
            ),
          ),
        ),
      ),
      if (error && errorText != null)
        Padding(
          padding: const EdgeInsets.only(top: 6),
          child: Row(children: [
            const Icon(Icons.error, color: C.red, size: 20),
            const SizedBox(width: 6),
            Expanded(child: Text(errorText!, style: T.bodyMuted.copyWith(color: C.red, fontWeight: FontWeight.w600))),
          ]),
        ),
    ]);
  }
}

/// Sheet bawah berisi pilihan, ditutup lewat satu tombol "Tutup".
Future<int?> showOptionSheet(
  BuildContext context, {
  required String title,
  String? subtitle,
  required List<Widget> Function(int i) itemBuilder,
  required int count,
  bool Function(int i)? enabled,
}) {
  return showModalBottomSheet<int>(
    context: context,
    isScrollControlled: true,
    backgroundColor: Colors.white,
    showDragHandle: true,
    shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(24))),
    builder: (ctx) => SafeArea(
      child: ConstrainedBox(
        constraints: BoxConstraints(maxHeight: MediaQuery.of(ctx).size.height * 0.85),
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
            child: Align(
              alignment: Alignment.centerLeft,
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(title, style: T.h2),
                if (subtitle != null) Text(subtitle, style: T.bodyMuted),
              ]),
            ),
          ),
          Flexible(
            child: ListView.separated(
              shrinkWrap: true,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              itemCount: count,
              separatorBuilder: (_, __) => const SizedBox(height: 8),
              itemBuilder: (_, i) {
                final on = enabled?.call(i) ?? true;
                return Material(
                  color: on ? Colors.white : C.n100,
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16), side: const BorderSide(color: C.n200, width: 2)),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(16),
                    onTap: on ? () => Navigator.pop(ctx, i) : null,
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(minHeight: kTap),
                      child: Align(
                        alignment: Alignment.centerLeft,
                        child: Padding(
                          padding: const EdgeInsets.all(16),
                          child: Column(
                              mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: itemBuilder(i)),
                        ),
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: SizedBox(width: double.infinity, child: BigButton('Tutup', gaya: Gaya.grey, onTap: () => Navigator.pop(ctx))),
          ),
        ]),
      ),
    ),
  );
}

/// Sheet pilihan teks sederhana.
Future<int?> pilihTeks(BuildContext context, String title, List<String> opsi, {String? subtitle, int? terpilih}) =>
    showOptionSheet(
      context,
      title: title,
      subtitle: subtitle,
      count: opsi.length,
      itemBuilder: (i) => [
        Row(children: [
          Expanded(child: Text(opsi[i], style: T.body.copyWith(fontWeight: i == terpilih ? FontWeight.w700 : FontWeight.w500))),
          if (i == terpilih) const Icon(Icons.check, color: C.blue),
        ]),
      ],
    );

class AksiDialog {
  final String label;
  final Gaya gaya;
  final VoidCallback? onTap;
  const AksiDialog(this.label, {this.gaya = Gaya.primary, this.onTap});
}

/// Dialog dengan judul jelas, pesan penjelas, aksi utama di atas dan alternatif di bawah.
Future<void> tampilDialog(
  BuildContext context, {
  required String judul,
  required String pesan,
  bool bahaya = false,
  required List<AksiDialog> aksi,
}) {
  return showDialog(
    context: context,
    builder: (ctx) => Dialog(
      backgroundColor: Colors.white,
      insetPadding: const EdgeInsets.all(16),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Icon(bahaya ? Icons.error_outline : Icons.info_outline, size: 48, color: bahaya ? C.red : C.blue),
          const SizedBox(height: 12),
          Text(judul, textAlign: TextAlign.center, style: T.h2),
          const SizedBox(height: 8),
          Text(pesan, textAlign: TextAlign.center, style: T.bodyMuted),
          const SizedBox(height: 20),
          for (final a in aksi) ...[
            BigButton(a.label, gaya: a.gaya, onTap: () {
              Navigator.pop(ctx);
              a.onTap?.call();
            }),
            const SizedBox(height: 8),
          ],
        ]),
      ),
    ),
  );
}

/// Layar memuat yang menjelaskan apa yang sedang terjadi.
Future<void> jalankanDenganMuat(BuildContext context, String judul, Future<void> Function() kerja) async {
  showDialog(
    context: context,
    barrierDismissible: false,
    builder: (_) => PopScope(
      canPop: false,
      child: Dialog(
        backgroundColor: Colors.white,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            Stack(alignment: Alignment.center, children: [
              const SizedBox(width: 112, height: 112, child: CircularProgressIndicator(strokeWidth: 6, color: C.blue)),
              Image.asset('assets/images/logo-mobile-jkn-launcher.png', width: 64, height: 64),
            ]),
            const SizedBox(height: 16),
            Text(judul, textAlign: TextAlign.center, style: T.h2),
            const SizedBox(height: 4),
            Text('Mohon tunggu sebentar. Jangan tutup aplikasi.', textAlign: TextAlign.center, style: T.bodyMuted),
          ]),
        ),
      ),
    ),
  );
  await kerja();
  if (context.mounted) Navigator.of(context, rootNavigator: true).pop();
}

Future<void> tampilBantuan(BuildContext context, List<String> butir) => showDialog(
      context: context,
      builder: (ctx) => Dialog(
        backgroundColor: Colors.white,
        insetPadding: const EdgeInsets.all(16),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Text('Bantuan', style: T.h2),
            const SizedBox(height: 12),
            for (final b in butir)
              Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const Padding(padding: EdgeInsets.only(top: 6, right: 10), child: Icon(Icons.circle, size: 8, color: C.blue)),
                  Expanded(child: Text(b, style: T.body)),
                ]),
              ),
            Text('Butuh bantuan lain? Hubungi Care Center BPJS Kesehatan 165.', style: T.bodyMuted),
            const SizedBox(height: 16),
            BigButton('Tutup', gaya: Gaya.grey, onTap: () => Navigator.pop(ctx)),
          ]),
        ),
      ),
    );

/// Dialog standar untuk layanan yang belum tersedia di prototipe.
Future<void> belumTersedia(BuildContext context) => tampilDialog(
      context,
      judul: 'Layanan Belum Tersedia',
      pesan: 'Layanan ini belum ada di prototipe treatment. Silakan pilih layanan lain.',
      aksi: [const AksiDialog('Tutup', gaya: Gaya.primary)],
    );
