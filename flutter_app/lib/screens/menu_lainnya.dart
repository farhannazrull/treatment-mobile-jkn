import 'package:flutter/material.dart';
import '../data.dart';
import '../theme.dart';
import '../widgets.dart';
import 'beranda.dart';

class MenuLainnyaPage extends StatelessWidget {
  const MenuLainnyaPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ScreenFrame(
      title: 'Menu Lainnya',
      jejak: const ['Beranda', 'Menu Lainnya'],
      onBack: () => Navigator.pop(context),
      children: [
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
        for (final g in menuLainnya) ...[
          const SizedBox(height: 20),
          Text(g.$1, style: T.h2),
          const SizedBox(height: 8),
          GridView.count(
            crossAxisCount: 3,
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            mainAxisSpacing: 10,
            crossAxisSpacing: 10,
            childAspectRatio: 0.78,
            children: [
              for (final m in g.$2)
                Material(
                  color: Colors.white,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16), side: const BorderSide(color: C.n200, width: 2)),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(16),
                    onTap: () => jalankanMenu(context, m.$3, dariJejak: const ['Beranda', 'Menu Lainnya']),
                    child: Padding(
                      padding: const EdgeInsets.all(8),
                      child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                        Ikon(m.$2, size: 44),
                        const SizedBox(height: 6),
                        Text(m.$1, textAlign: TextAlign.center, style: T.label.copyWith(color: C.n900, fontSize: 16, height: 1.25)),
                      ]),
                    ),
                  ),
                ),
            ],
          ),
        ],
      ],
    );
  }
}
