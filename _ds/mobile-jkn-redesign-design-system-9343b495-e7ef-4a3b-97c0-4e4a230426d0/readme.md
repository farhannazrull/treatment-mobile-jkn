# Mobile JKN Redesign — Design System (Treatment)

Design system for the **treatment** prototype of a thesis experiment redesigning three features of the Mobile JKN app (BPJS Kesehatan, v4.18.0) for pre-elderly users aged 45–59: **Pendaftaran Pelayanan** (online queue), **Info Peserta**, and **Skrining Riwayat Kesehatan**. Based on the mHealth Design Framework for Older Adults (Huang, Borycki & Lai). The control prototype (replica of the existing app) lives elsewhere; treatment screens must keep the same screens, flow and content and change only items marked "Belum Sesuai".

## Sources
- Figma: "Mobile JKN Redesign — Design System" (https://www.figma.com/design/e8t7295iKIbf8yI2RF2Sjy/Mobile-JKN-Redesign-%E2%80%94-Design-System) — pages Cover, Foundations, Icons, Actions, Forms, Navigation, Display, Overlays, Patterns.
- GitHub: https://github.com/farhannazrull/mobile-jkn-redesign (private) — `KONTEKS-REDESIGN.md` (source of truth), `data/belum-sesuai-per-halaman.md` (174 items to fix, copied into `data/`). Explore the repo for checklist detail before designing a page.
- Control prototype: https://mince-full-66833663.figma.site/
- Fonts: Montserrat TTFs (uploaded). Logo: `assets/logo-mobile-jkn-launcher.png` (Android launcher icon, uploaded).

## Hard rules
- Touch targets ≥ 88 dp (= 231 px @420 dpi = 14 mm). 1 dp = 2,625 px; 16,5 px = 1 mm. Screen 411 dp (65 mm), margin 24 dp.
- Text ≥ 16 dp, line height 1.5, Montserrat upright only (no italic, no custom styles). Emphasis = Bold.
- Contrast ≥ 4.5:1 text, ≥ 3:1 control borders. Brand blue darkened to #0B6CA3 (5,69:1); original #2496D2 fails (3,3:1). Green only for success.
- Tap-only: no typing (fields fill by tap / pick from sheet), no swipe/drag. Icons always with a text label. Never information by color alone.
- No Home button (B2 out of scope). Inner pages: Tombol Kembali + breadcrumb + title. Bottom nav 4 items (Beranda, Kartu, FAQ, Profil); Berita moved to Menu Lainnya.
- "Kontras Tinggi" is a token mode only (`:root[data-mode="kontras-tinggi"]`), not an on-screen setting.

## CONTENT FUNDAMENTALS
All UI copy in **Bahasa Indonesia**, formal-polite "Anda" (never "kamu"). Short, familiar words (C2): "Ambil Antrean", "Simpan", "Ya, Batalkan", "Kembali", "Tutup". Buttons are verbs; destructive confirms name the action ("Ya, Batalkan") with a safe outline alternative ("Kembali"). Sentence case for body, Title Case for page titles ("Pendaftaran Pelayanan"); participant names on Kartu Peserta in caps. Instructions as bullet points (C1). Errors state what happened + what to do ("Permintaan belum dapat diproses. Silakan coba lagi."). Explain abbreviations on first use (FKTP, IMT, PPOK). Use standard spelling ("berisiko", not "beresiko"). No emoji, no slang, no English UI terms where an Indonesian one exists.

## VISUAL FOUNDATIONS
- **Color**: white surfaces (#FFFFFF) on a near-white page (#F8F9FA); BPJS blue #0B6CA3 primary, #064A73 secondary, tint #E3F1FA; red #B3261E danger; amber text #7A4B00 on #FFF4D6 warning; green #0B7A3E success. Neutrals #1B1F23 / #424950 / #5C646C text, #8A9199 control border, #E1E5E8 subtle border.
- **No gradients** (the original gradient header is replaced by a white Top App Bar), no watermark/diagonal patterns, no imagery or illustrations; flat and calm.
- **Type**: Montserrat. Title/XL 28/42, Title/L 24/36, Title/M 20/30, Body/L 18/27, Label 18/27 Bold, Body/M 16/24, Caption 16/24.
- **Spacing** xs 4 · sm 8 · md 12 · lg 16 · xl 24 · 2xl 32 · 3xl 48. **Radius** sm 8 · md 12 (controls) · lg 16 (cards, dialogs) · sheet top 24 · full 999 (badges, circles).
- **Borders**: 2 dp inset strokes define controls/cards (no drop shadows anywhere); focus = 4 dp blue stroke.
- **States**: every tappable element has a Pressed color change (E1): fills darken one step (700→800/900), outline/tiles turn tint + blue stroke. Disabled = #E1E5E8 bg + #5C646C text. No hover reliance, no shrink, no animation beyond an 80 ms color change.
- **Overlays**: scrim = #1B1F23 at 60%; dialogs centred white radius 16; bottom sheets full width, radius 24 top, always closed by a visible "Tutup" button (handle is decorative). No transparency/blur on menus or search (D10).
- **Layout**: fixed Top App Bar on inner pages, fixed bottom nav only on Beranda; content column 363 dp; vertical scroll allowed, no carousels.
- **Icons**: 32 dp glyphs, solid fill, single color, inside 72 dp tinted circles on tiles/dialogs.

## ICONOGRAPHY
15 solid glyphs from the Figma "Icon/*" set (article, back, calendar, card, check, chevron-down, chevron-right, close, help, home, info, notifications, person, search, warning), exported as SVG path data in `components/icons/icon-data.js`; render with `<Icon name="IconHome" />` (32 dp, `currentColor`). Always pair with a visible text label (D1). No emoji, no unicode icons, no icon font. Original app's mixed illustrated menu icons are replaced with this single consistent set (D16).

## Logo
`assets/logo-mobile-jkn-launcher.png` (2000×2000 launcher icon) — the only brand mark provided. Do not redraw it.

## Index
- `styles.css` → `tokens/fonts.css`, `tokens/fig-tokens.css` (87 Figma Variables, Terang + Kontras Tinggi), `tokens/semantic.css` (px aliases), `tokens/base.css`.
- `components/` — actions, forms, navigation, display, overlays, icons (each with a card HTML).
- `ui_kits/mobile-jkn/` — treatment click-through with dp/mm annotation overlay (see its README).
- `guidelines/` — foundation specimen cards (colors, type, spacing, radius, touch target, states, logo).
- `thumbnail.html` — project tile.
- `data/` — checklist "Belum Sesuai" per page; `KONTEKS-REDESIGN.md` copy.
- `SKILL.md`, `github.md`.

## Components (22)
Actions: **Button** (primary/secondary/danger/outline × default/pressed/disabled), **TombolKembali**, **TombolBeranda** (in inventory, not used on screens).
Forms: **TextField**, **DropdownField**, **SearchField**, **PilihanJawaban**.
Navigation: **TopAppBar**, **BottomNavigation**, **ItemNavigasiBawah**, **MenuTile**.
Display: **BadgeStatus**, **Alert**, **Langkah**, **StepperLayanan**, **IndikatorProgres**, **KartuPeserta**.
Overlays: **Dialog**, **BottomSheet**, **OpsiDaftar**, **OverlayMemuat**.
Icons: **Icon** (15 glyphs).

## Intentional additions / deviations
- **Bantuan button** in TopAppBar (`onBantuan`): C8 (consistent help) is "Belum Sesuai" on all 13 pages but the Figma file defines no help button; built with the Tombol Kembali anatomy + Icon/help.
- **Icon** wrapper for the glyph set.
- Breadcrumb is a non-tappable position indicator (text links cannot reach 88 dp).
- Figma text layers export as Roboto 12 px (a plugin artifact); components use the file's own documented scale (Montserrat, Typography variables) instead.
- Icons on filled brand surfaces use white (`--icon-on-brand`) where the export showed black.
