/* @ds-bundle: {"format":4,"namespace":"MobileJKNRedesignDesignSystem_9343b4","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"TombolBeranda","sourcePath":"components/actions/TombolBeranda.jsx"},{"name":"TombolKembali","sourcePath":"components/actions/TombolKembali.jsx"},{"name":"Alert","sourcePath":"components/display/Alert.jsx"},{"name":"BadgeStatus","sourcePath":"components/display/BadgeStatus.jsx"},{"name":"IndikatorProgres","sourcePath":"components/display/IndikatorProgres.jsx"},{"name":"KartuPeserta","sourcePath":"components/display/KartuPeserta.jsx"},{"name":"Langkah","sourcePath":"components/display/Langkah.jsx"},{"name":"StepperLayanan","sourcePath":"components/display/StepperLayanan.jsx"},{"name":"DropdownField","sourcePath":"components/forms/DropdownField.jsx"},{"name":"PilihanJawaban","sourcePath":"components/forms/PilihanJawaban.jsx"},{"name":"SearchField","sourcePath":"components/forms/SearchField.jsx"},{"name":"TextField","sourcePath":"components/forms/TextField.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"BottomNavigation","sourcePath":"components/navigation/BottomNavigation.jsx"},{"name":"ItemNavigasiBawah","sourcePath":"components/navigation/ItemNavigasiBawah.jsx"},{"name":"MenuTile","sourcePath":"components/navigation/MenuTile.jsx"},{"name":"TopAppBar","sourcePath":"components/navigation/TopAppBar.jsx"},{"name":"BottomSheet","sourcePath":"components/overlays/BottomSheet.jsx"},{"name":"Dialog","sourcePath":"components/overlays/Dialog.jsx"},{"name":"OpsiDaftar","sourcePath":"components/overlays/OpsiDaftar.jsx"},{"name":"OverlayMemuat","sourcePath":"components/overlays/OverlayMemuat.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"5a396ebb6c58","components/actions/TombolBeranda.jsx":"b2489b8f1626","components/actions/TombolKembali.jsx":"d6204ff290f9","components/display/Alert.jsx":"592eb118716b","components/display/BadgeStatus.jsx":"ad1374cc29d5","components/display/IndikatorProgres.jsx":"b89f5d9833ab","components/display/KartuPeserta.jsx":"17ef10276962","components/display/Langkah.jsx":"f811e8645d91","components/display/StepperLayanan.jsx":"17e50123ffce","components/forms/DropdownField.jsx":"06e724aa634f","components/forms/PilihanJawaban.jsx":"9f515d261c73","components/forms/SearchField.jsx":"3cd3668dccf1","components/forms/TextField.jsx":"39dfce0aa927","components/icons/Icon.jsx":"403ae588fb59","components/icons/icon-data.js":"8830927c5aaf","components/navigation/BottomNavigation.jsx":"4c86f871ff81","components/navigation/ItemNavigasiBawah.jsx":"22bae8d8fbf8","components/navigation/MenuTile.jsx":"f3e2645f05c6","components/navigation/TopAppBar.jsx":"b15c6956dd54","components/overlays/BottomSheet.jsx":"d000d36d6217","components/overlays/Dialog.jsx":"af1b83e101b2","components/overlays/OpsiDaftar.jsx":"85de78cfb416","components/overlays/OverlayMemuat.jsx":"5a130ec9aae6","ui_kits/mobile-jkn/ScreensInfoPeserta.jsx":"15808f9d7375","ui_kits/mobile-jkn/ScreensPendaftaran.jsx":"0c34bdff3f73","ui_kits/mobile-jkn/ScreensSkrining.jsx":"cd1c92659806","ui_kits/mobile-jkn/kit.jsx":"c195092ecf2a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MobileJKNRedesignDesignSystem_9343b4 = window.MobileJKNRedesignDesignSystem_9343b4 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/display/IndikatorProgres.jsx
try { (() => {
/** Figma "Indikator Progres" — Awal / Tengah / Akhir. 363×60 dp. */
function IndikatorProgres({
  posisi = 'awal',
  nilai,
  total = 11,
  teks,
  style,
  className
}) {
  const n = nilai ?? (posisi === 'akhir' ? total : posisi === 'tengah' ? Math.ceil(total / 2) : 1);
  const pct = posisi === 'awal' && nilai == null ? 33 / 363 * 100 : Math.max(0, Math.min(1, n / total)) * 100;
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 363,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-primary)'
    }
  }, teks ?? `Halaman ${n} dari ${total}`), /*#__PURE__*/React.createElement("div", {
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": total,
    "aria-valuenow": n,
    style: {
      height: 16,
      borderRadius: 'var(--radius-full)',
      backgroundColor: 'var(--state-disabled-bg)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: pct + '%',
      height: '100%',
      backgroundColor: 'var(--brand-primary)',
      borderRadius: 'var(--radius-full)'
    }
  })));
}
Object.assign(__ds_scope, { IndikatorProgres, __ds_default_components_display_IndikatorProgres_vmw7k6: IndikatorProgres });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/IndikatorProgres.jsx", error: String((e && e.message) || e) }); }

// components/display/KartuPeserta.jsx
try { (() => {
const KARTU_DEFAULT_ROWS = [['Nomor BPJS', '0000000000000'], ['Kelas', 'Kelas 3'], ['Jenis Kepesertaan', 'PBI APBN'], ['Tanggal Lahir', '01 Januari 1960'], ['FKTP', 'Puskesmas Contoh']];

/** Figma "Kartu Peserta" — Aktif / Tidak Aktif. 363 dp, radius 16. */
function KartuPeserta({
  nama = 'NAMA PESERTA',
  status = 'aktif',
  baris = KARTU_DEFAULT_ROWS,
  children,
  style,
  className
}) {
  const c = status === 'tidak aktif' ? 'var(--status-danger)' : 'var(--brand-primary)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 363,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      backgroundColor: 'var(--bg-surface)',
      boxShadow: `inset 0 0 0 var(--stroke) ${c}`,
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: c,
      padding: 'var(--space-lg)',
      display: 'flex',
      gap: 'var(--space-md)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontWeight: 700,
      fontSize: 'var(--fs-title-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-on-brand)',
      textTransform: 'uppercase'
    }
  }, nama)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-lg)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-md)'
    }
  }, children, baris.map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-muted)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-primary)'
    }
  }, v)))));
}
Object.assign(__ds_scope, { KartuPeserta, __ds_default_components_display_KartuPeserta_1xt2byy: KartuPeserta });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/KartuPeserta.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextField.jsx
try { (() => {
/** Figma "Text Field" — Default / Fokus / Error / Disabled. Tap-only: the box is a tap target, no keyboard. */
function TextField({
  label = 'Label',
  isi = 'Isi kolom',
  bantuan,
  status = 'default',
  terisi = false,
  onClick,
  style,
  className
}) {
  const dis = status === 'disabled';
  const ring = status === 'fokus' ? 'inset 0 0 0 var(--stroke-f) var(--border-focus)' : status === 'error' ? 'inset 0 0 0 var(--stroke) var(--status-danger)' : 'inset 0 0 0 var(--stroke) var(--border-default)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 363,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: dis ? 'var(--state-disabled-text)' : 'var(--text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: dis,
    onClick: onClick,
    style: {
      minHeight: 'var(--touch)',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      boxShadow: ring,
      cursor: dis ? 'not-allowed' : 'pointer',
      backgroundColor: dis ? 'var(--state-disabled-bg)' : 'var(--bg-surface)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-md)',
      padding: 'var(--space-md) var(--space-lg)',
      textAlign: 'left',
      fontFamily: 'inherit',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh)',
      color: dis ? 'var(--state-disabled-text)' : terisi ? 'var(--text-primary)' : 'var(--text-secondary)',
      fontWeight: terisi ? 700 : 400
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, isi)), bantuan && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-caption)',
      lineHeight: 'var(--lh)',
      color: status === 'error' ? 'var(--text-danger)' : 'var(--text-muted)'
    }
  }, bantuan));
}
Object.assign(__ds_scope, { TextField, __ds_default_components_forms_TextField_epy789: TextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextField.jsx", error: String((e && e.message) || e) }); }

// components/icons/icon-data.js
try { (() => {
// Generated by fig_materialize (moduleFormat: 'icon-data') — 15 icon(s)
// as { viewBox, body } SVG-markup entries. Render via the sibling Icon.jsx
// (<Icon name="IconArticle" />), or consume the path data directly.
let __ds_default_components_icons_icon_data_12stud1;
try {
  __ds_default_components_icons_icon_data_12stud1 = {
    "IconArticle": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 21.333 0 L 2.667 0 C 1.2 0 0 1.2 0 2.667 L 0 21.333 C 0 22.8 1.2 24 2.667 24 L 21.333 24 C 22.8 24 24 22.8 24 21.333 L 24 2.667 C 24 1.2 22.8 0 21.333 0 Z M 14.667 18.667 L 5.333 18.667 L 5.333 16 L 14.667 16 L 14.667 18.667 Z M 18.667 13.333 L 5.333 13.333 L 5.333 10.667 L 18.667 10.667 L 18.667 13.333 Z M 18.667 8 L 5.333 8 L 5.333 5.333 L 18.667 5.333 L 18.667 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 4)\"/>"
    },
    "IconBack": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 21.333 9.333 L 5.107 9.333 L 12.56 1.88 L 10.667 0 L 0 10.667 L 10.667 21.333 L 12.547 19.453 L 5.107 12 L 21.333 12 L 21.333 9.333 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.333 5.333)\"/>"
    },
    "IconCalendar": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 21.333 2.667 L 20 2.667 L 20 0 L 17.333 0 L 17.333 2.667 L 6.667 2.667 L 6.667 0 L 4 0 L 4 2.667 L 2.667 2.667 C 1.187 2.667 0.013 3.867 0.013 5.333 L 0 24 C 0 25.467 1.187 26.667 2.667 26.667 L 21.333 26.667 C 22.8 26.667 24 25.467 24 24 L 24 5.333 C 24 3.867 22.8 2.667 21.333 2.667 Z M 21.333 24 L 2.667 24 L 2.667 9.333 L 21.333 9.333 L 21.333 24 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 2.667)\"/>"
    },
    "IconCard": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 24 0 L 2.667 0 C 1.187 0 0.013 1.187 0.013 2.667 L 0 18.667 C 0 20.147 1.187 21.333 2.667 21.333 L 24 21.333 C 25.48 21.333 26.667 20.147 26.667 18.667 L 26.667 2.667 C 26.667 1.187 25.48 0 24 0 Z M 24 18.667 L 2.667 18.667 L 2.667 10.667 L 24 10.667 L 24 18.667 Z M 24 5.333 L 2.667 5.333 L 2.667 2.667 L 24 2.667 L 24 5.333 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.667 5.333)\"/>"
    },
    "IconCheck": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 7.453 14.107 L 1.893 8.547 L 0 10.427 L 7.453 17.88 L 23.453 1.88 L 21.573 0 L 7.453 14.107 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.273 7.060)\"/>"
    },
    "IconChevronDown": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 1.88 0 L 8 6.107 L 14.12 0 L 16 1.88 L 8 9.88 L 0 1.88 L 1.88 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 8 11.060)\"/>"
    },
    "IconChevronRight": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 1.88 0 L 0 1.88 L 6.107 8 L 0 14.12 L 1.88 16 L 9.88 8 L 1.88 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 11.060 8)\"/>"
    },
    "IconClose": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 18.667 1.88 L 16.787 0 L 9.333 7.453 L 1.88 0 L 0 1.88 L 7.453 9.333 L 0 16.787 L 1.88 18.667 L 9.333 11.213 L 16.787 18.667 L 18.667 16.787 L 11.213 9.333 L 18.667 1.88 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6.667 6.667)\"/>"
    },
    "IconHelp": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 13.333 0 C 5.973 0 0 5.973 0 13.333 C 0 20.693 5.973 26.667 13.333 26.667 C 20.693 26.667 26.667 20.693 26.667 13.333 C 26.667 5.973 20.693 0 13.333 0 Z M 14.667 22.667 L 12 22.667 L 12 20 L 14.667 20 L 14.667 22.667 Z M 17.427 12.333 L 16.227 13.56 C 15.267 14.533 14.667 15.333 14.667 17.333 L 12 17.333 L 12 16.667 C 12 15.2 12.6 13.867 13.56 12.893 L 15.213 11.213 C 15.707 10.733 16 10.067 16 9.333 C 16 7.867 14.8 6.667 13.333 6.667 C 11.867 6.667 10.667 7.867 10.667 9.333 L 8 9.333 C 8 6.387 10.387 4 13.333 4 C 16.28 4 18.667 6.387 18.667 9.333 C 18.667 10.507 18.187 11.573 17.427 12.333 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.667 2.667)\"/>"
    },
    "IconHome": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 10.667 22.667 L 10.667 14.667 L 16 14.667 L 16 22.667 L 22.667 22.667 L 22.667 12 L 26.667 12 L 13.333 0 L 0 12 L 4 12 L 4 22.667 L 10.667 22.667 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.667 4.667)\"/>"
    },
    "IconInfo": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 13.333 0 C 5.973 0 0 5.973 0 13.333 C 0 20.693 5.973 26.667 13.333 26.667 C 20.693 26.667 26.667 20.693 26.667 13.333 C 26.667 5.973 20.693 0 13.333 0 Z M 14.667 20 L 12 20 L 12 12 L 14.667 12 L 14.667 20 Z M 14.667 9.333 L 12 9.333 L 12 6.667 L 14.667 6.667 L 14.667 9.333 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.667 2.667)\"/>"
    },
    "IconNotifications": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 10.667 26 C 12.133 26 13.333 24.8 13.333 23.333 L 8 23.333 C 8 24.8 9.187 26 10.667 26 Z M 18.667 18 L 18.667 11.333 C 18.667 7.24 16.48 3.813 12.667 2.907 L 12.667 2 C 12.667 0.893 11.773 0 10.667 0 C 9.56 0 8.667 0.893 8.667 2 L 8.667 2.907 C 4.84 3.813 2.667 7.227 2.667 11.333 L 2.667 18 L 0 20.667 L 0 22 L 21.333 22 L 21.333 20.667 L 18.667 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.333 3)\"/>"
    },
    "IconPerson": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 10.667 10.667 C 13.613 10.667 16 8.28 16 5.333 C 16 2.387 13.613 0 10.667 0 C 7.72 0 5.333 2.387 5.333 5.333 C 5.333 8.28 7.72 10.667 10.667 10.667 Z M 10.667 13.333 C 7.107 13.333 0 15.12 0 18.667 L 0 21.333 L 21.333 21.333 L 21.333 18.667 C 21.333 15.12 14.227 13.333 10.667 13.333 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.333 5.333)\"/>"
    },
    "IconSearch": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 16.667 14.667 L 15.613 14.667 L 15.24 14.307 C 16.592 12.739 17.335 10.737 17.333 8.667 C 17.333 6.953 16.825 5.277 15.873 3.852 C 14.92 2.427 13.567 1.316 11.983 0.66 C 10.4 0.004 8.657 -0.168 6.976 0.167 C 5.295 0.501 3.75 1.326 2.538 2.538 C 1.326 3.75 0.501 5.295 0.167 6.976 C -0.168 8.657 0.004 10.4 0.66 11.983 C 1.316 13.567 2.427 14.92 3.852 15.873 C 5.277 16.825 6.953 17.333 8.667 17.333 C 10.813 17.333 12.787 16.547 14.307 15.24 L 14.667 15.613 L 14.667 16.667 L 21.333 23.32 L 23.32 21.333 L 16.667 14.667 Z M 8.667 14.667 C 5.347 14.667 2.667 11.987 2.667 8.667 C 2.667 5.347 5.347 2.667 8.667 2.667 C 11.987 2.667 14.667 5.347 14.667 8.667 C 14.667 11.987 11.987 14.667 8.667 14.667 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.340 4.340)\"/>"
    },
    "IconWarning": {
      viewBox: "0 0 32 32",
      body: "<path d=\"M 0 25.333 L 29.333 25.333 L 14.667 0 L 0 25.333 Z M 16 21.333 L 13.333 21.333 L 13.333 18.667 L 16 18.667 L 16 21.333 Z M 16 16 L 13.333 16 L 13.333 10.667 L 16 10.667 L 16 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.333 3.333)\"/>"
    }
  };
} catch {}
Object.assign(__ds_scope, { __ds_default_components_icons_icon_data_12stud1 });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/icon-data.js", error: String((e && e.message) || e) }); }

__ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 = __ds_scope.__ds_default_components_icons_icon_data_12stud1;

// components/icons/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Glyph from the Figma icon set (15 glyphs, 32 dp grid). Always pair with a visible text label. */
function Icon({
  name,
  size = 32,
  style,
  ...rest
}) {
  const d = __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1[name];
  if (!d) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: d.viewBox,
    fill: "none",
    "aria-hidden": "true",
    style: {
      display: 'block',
      flexShrink: 0,
      color: 'var(--icon-default)',
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: d.body
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon, __ds_default_components_icons_Icon_fio49a: Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
const BTN_STYLES = {
  primary: {
    def: ['var(--brand-primary)', 'var(--text-on-brand)', null],
    pr: ['var(--brand-primary-pressed)', 'var(--text-on-brand)', null]
  },
  secondary: {
    def: ['var(--brand-secondary)', 'var(--text-on-brand)', null],
    pr: ['var(--brand-secondary-pressed)', 'var(--text-on-brand)', null]
  },
  danger: {
    def: ['var(--status-danger)', 'var(--text-on-brand)', null],
    pr: ['var(--status-danger-pressed)', 'var(--text-on-brand)', null]
  },
  outline: {
    def: ['var(--bg-surface)', 'var(--text-brand)', 'var(--brand-primary)'],
    pr: ['var(--brand-primary-tint)', 'var(--text-brand)', 'var(--brand-primary)']
  }
};

/** Figma "Button" — 4 Gaya × 3 Status. 363×88 dp, radius 12, label 18/27 Bold. */
function Button({
  label = 'Label',
  gaya = 'primary',
  status = 'default',
  ikon,
  ikonTampil = false,
  onClick,
  style,
  className
}) {
  const [pressed, setPressed] = React.useState(false);
  const disabled = status === 'disabled';
  const isPressed = status === 'pressed' || pressed && !disabled;
  const g = BTN_STYLES[gaya] || BTN_STYLES.primary;
  let [bg, fg, border] = isPressed ? g.pr : g.def;
  if (disabled) {
    bg = 'var(--state-disabled-bg)';
    fg = 'var(--state-disabled-text)';
    border = gaya === 'outline' ? 'var(--border-default)' : null;
  }
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: className,
    disabled: disabled,
    onClick: onClick,
    onPointerDown: () => setPressed(true),
    onPointerUp: () => setPressed(false),
    onPointerLeave: () => setPressed(false),
    style: {
      width: 363,
      minHeight: 'var(--touch)',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      backgroundColor: bg,
      boxShadow: border ? `inset 0 0 0 var(--stroke) ${border}` : 'none',
      display: 'flex',
      flexDirection: 'row',
      gap: 'var(--space-md)',
      padding: '0 var(--space-xl)',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 'var(--fs-label)',
      lineHeight: 'var(--lh)',
      color: fg,
      textAlign: 'center',
      transition: 'background-color 80ms linear',
      boxSizing: 'border-box',
      ...style
    }
  }, ikonTampil && (ikon ?? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconCheck",
    style: {
      color: fg
    }
  })), /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Button, __ds_default_components_actions_Button_8qpwqe: Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/TombolBeranda.jsx
try { (() => {
/** Figma "Tombol Beranda" — defined in the file but NOT used in treatment screens (B2 out of scope). */
function TombolBeranda({
  label = 'Beranda',
  onClick,
  style,
  className
}) {
  const [p, setP] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: className,
    onClick: onClick,
    onPointerDown: () => setP(true),
    onPointerUp: () => setP(false),
    onPointerLeave: () => setP(false),
    style: {
      width: 'fit-content',
      height: 'var(--touch)',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: p ? 'var(--brand-primary-tint)' : 'var(--brand-secondary-tint)',
      boxShadow: p ? 'inset 0 0 0 var(--stroke) var(--brand-primary)' : 'none',
      display: 'flex',
      gap: 'var(--space-sm)',
      padding: '0 var(--space-lg)',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 'var(--fs-label)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-link)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconHome"
  }), /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { TombolBeranda, __ds_default_components_actions_TombolBeranda_up0p1w: TombolBeranda });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/TombolBeranda.jsx", error: String((e && e.message) || e) }); }

// components/actions/TombolKembali.jsx
try { (() => {
/** Figma "Tombol Kembali" — 88 dp tall, tint bg, back icon + "Kembali". */
function TombolKembali({
  label = 'Kembali',
  onClick,
  style,
  className
}) {
  const [p, setP] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: className,
    onClick: onClick,
    onPointerDown: () => setP(true),
    onPointerUp: () => setP(false),
    onPointerLeave: () => setP(false),
    style: {
      width: 'fit-content',
      minWidth: 'var(--touch)',
      height: 'var(--touch)',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: p ? 'var(--brand-primary-tint)' : 'var(--brand-secondary-tint)',
      boxShadow: p ? 'inset 0 0 0 var(--stroke) var(--brand-primary)' : 'none',
      display: 'flex',
      gap: 'var(--space-sm)',
      padding: '0 var(--space-lg)',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 'var(--fs-label)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-link)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconBack"
  }), /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { TombolKembali, __ds_default_components_actions_TombolKembali_9qboe4: TombolKembali });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/TombolKembali.jsx", error: String((e && e.message) || e) }); }

// components/display/Alert.jsx
try { (() => {
const ALERT_TIPE = {
  sukses: {
    bg: 'var(--status-success-tint)',
    bd: 'var(--status-success)',
    fg: 'var(--text-success)',
    ic: 'IconCheck',
    j: 'Berhasil',
    p: 'Data Anda berhasil disimpan.'
  },
  bahaya: {
    bg: 'var(--status-danger-tint)',
    bd: 'var(--status-danger)',
    fg: 'var(--text-danger)',
    ic: 'IconClose',
    j: 'Gagal',
    p: 'Permintaan belum dapat diproses. Silakan coba lagi.'
  },
  peringatan: {
    bg: 'var(--status-warning-tint)',
    bd: 'var(--text-warning)',
    fg: 'var(--text-warning)',
    ic: 'IconWarning',
    j: 'Perhatian',
    p: 'Jadwal yang dipilih sedang tutup.'
  },
  info: {
    bg: 'var(--brand-secondary-tint)',
    bd: 'var(--brand-secondary)',
    fg: 'var(--text-link)',
    ic: 'IconInfo',
    j: 'Informasi',
    p: 'Skrining dapat dilakukan satu kali setiap tahun.'
  }
};

/** Figma "Alert" — Sukses / Bahaya / Peringatan / Info. */
function Alert({
  tipe = 'sukses',
  judul,
  pesan,
  children,
  style,
  className
}) {
  const s = ALERT_TIPE[tipe] || ALERT_TIPE.sukses;
  return /*#__PURE__*/React.createElement("div", {
    role: tipe === 'bahaya' ? 'alert' : 'status',
    className: className,
    style: {
      width: 363,
      borderRadius: 'var(--radius-md)',
      backgroundColor: s.bg,
      boxShadow: `inset 0 0 0 var(--stroke) ${s.bd}`,
      display: 'flex',
      gap: 'var(--space-md)',
      padding: 'var(--space-lg)',
      alignItems: 'flex-start',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: s.ic,
    style: {
      color: tipe === 'sukses' ? 'var(--status-success)' : 'var(--icon-default)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xs)',
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh)',
      color: s.fg
    }
  }, judul ?? s.j), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-primary)'
    }
  }, pesan ?? s.p), children));
}
Object.assign(__ds_scope, { Alert, __ds_default_components_display_Alert_1hxhjr: Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Alert.jsx", error: String((e && e.message) || e) }); }

// components/display/BadgeStatus.jsx
try { (() => {
const BADGE_TIPE = {
  sukses: {
    bg: 'var(--status-success-tint)',
    bd: 'var(--status-success)',
    fg: 'var(--text-success)',
    ic: 'IconCheck',
    t: 'Aktif'
  },
  bahaya: {
    bg: 'var(--status-danger-tint)',
    bd: 'var(--status-danger)',
    fg: 'var(--text-danger)',
    ic: 'IconClose',
    t: 'Tidak Aktif'
  },
  peringatan: {
    bg: 'var(--status-warning-tint)',
    bd: 'var(--text-warning)',
    fg: 'var(--text-warning)',
    ic: 'IconWarning',
    t: 'Menunggu'
  },
  info: {
    bg: 'var(--brand-secondary-tint)',
    bd: 'var(--brand-secondary)',
    fg: 'var(--text-link)',
    ic: 'IconInfo',
    t: 'Info'
  }
};

/** Figma "Badge Status" — Sukses / Bahaya / Peringatan / Info. */
function BadgeStatus({
  tipe = 'sukses',
  label,
  style,
  className
}) {
  const s = BADGE_TIPE[tipe] || BADGE_TIPE.sukses;
  return /*#__PURE__*/React.createElement("span", {
    className: className,
    style: {
      display: 'inline-flex',
      width: 'fit-content',
      alignItems: 'center',
      gap: 'var(--space-sm)',
      padding: 'var(--space-xs) var(--space-md)',
      borderRadius: 'var(--radius-full)',
      backgroundColor: s.bg,
      boxShadow: `inset 0 0 0 var(--stroke) ${s.bd}`,
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: s.fg,
      whiteSpace: 'nowrap',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: s.ic,
    style: {
      color: tipe === 'peringatan' || tipe === 'info' ? 'var(--icon-default)' : s.fg
    }
  }), /*#__PURE__*/React.createElement("span", null, label ?? s.t));
}
Object.assign(__ds_scope, { BadgeStatus, __ds_default_components_display_BadgeStatus_1tf4oly: BadgeStatus });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/BadgeStatus.jsx", error: String((e && e.message) || e) }); }

// components/display/Langkah.jsx
try { (() => {
/** Figma "Langkah" — Selesai / Aktif / Menunggu / Dibatalkan. 104 dp wide, 48 dp circle. */
function Langkah({
  label = 'Ruang Tunggu',
  status = 'selesai',
  nomor = 2,
  style,
  className
}) {
  const circle = {
    selesai: {
      bg: 'var(--brand-primary)',
      bd: null,
      inner: /*#__PURE__*/React.createElement(__ds_scope.Icon, {
        name: "IconCheck",
        style: {
          color: 'var(--icon-on-brand)'
        }
      })
    },
    aktif: {
      bg: 'var(--brand-secondary)',
      bd: null,
      inner: /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--text-on-brand)'
        }
      }, nomor)
    },
    menunggu: {
      bg: 'var(--bg-surface)',
      bd: 'var(--border-default)',
      inner: /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'var(--text-secondary)'
        }
      }, nomor)
    },
    dibatalkan: {
      bg: 'var(--status-danger)',
      bd: null,
      inner: /*#__PURE__*/React.createElement(__ds_scope.Icon, {
        name: "IconClose",
        style: {
          color: 'var(--icon-on-brand)'
        }
      })
    }
  }[status] || {};
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 104,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-full)',
      backgroundColor: circle.bg,
      boxShadow: circle.bd ? `inset 0 0 0 var(--stroke) ${circle.bd}` : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 'var(--fs-label)',
      lineHeight: 'var(--lh)',
      flexShrink: 0
    }
  }, circle.inner), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      textAlign: 'center',
      color: status === 'menunggu' ? 'var(--text-secondary)' : 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Langkah, __ds_default_components_display_Langkah_ckuqlx: Langkah });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Langkah.jsx", error: String((e && e.message) || e) }); }

// components/display/StepperLayanan.jsx
try { (() => {
/** Figma "Stepper Layanan" — 3 Langkah, 363 dp, space-between. */
function StepperLayanan({
  langkah = [{
    label: 'Ruang Tunggu',
    status: 'selesai'
  }, {
    label: 'Poli Umum 5',
    status: 'aktif'
  }, {
    label: 'Selesai',
    status: 'menunggu'
  }],
  style,
  className
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 363,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      ...style
    }
  }, langkah.map((l, i) => /*#__PURE__*/React.createElement(__ds_scope.Langkah, {
    key: i,
    label: l.label,
    status: l.status,
    nomor: i + 1
  })));
}
Object.assign(__ds_scope, { StepperLayanan, __ds_default_components_display_StepperLayanan_8zdmme: StepperLayanan });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/StepperLayanan.jsx", error: String((e && e.message) || e) }); }

// components/forms/DropdownField.jsx
try { (() => {
/** Figma "Dropdown Field" — Default / Fokus / Error / Disabled / Hanya Baca. */
function DropdownField({
  label = 'Label',
  isi = 'Pilih',
  bantuan,
  status = 'default',
  terisi = false,
  onClick,
  style,
  className
}) {
  const dis = status === 'disabled',
    ro = status === 'hanya baca';
  const ring = status === 'fokus' ? 'inset 0 0 0 var(--stroke-f) var(--border-focus)' : status === 'error' ? 'inset 0 0 0 var(--stroke) var(--status-danger)' : 'inset 0 0 0 var(--stroke) var(--border-default)';
  const valColor = dis ? 'var(--state-disabled-text)' : ro || terisi ? 'var(--text-primary)' : 'var(--text-secondary)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 363,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: dis ? 'var(--state-disabled-text)' : 'var(--text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: dis || ro,
    onClick: onClick,
    style: {
      minHeight: 'var(--touch)',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      boxShadow: ring,
      cursor: dis || ro ? 'default' : 'pointer',
      backgroundColor: dis || ro ? 'var(--state-disabled-bg)' : 'var(--bg-surface)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-md)',
      padding: 'var(--space-md) var(--space-lg)',
      textAlign: 'left',
      fontFamily: 'inherit',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh)',
      color: valColor,
      fontWeight: terisi ? 700 : 400
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, isi), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronDown",
    style: {
      color: dis ? 'var(--state-disabled-text)' : 'var(--icon-default)'
    }
  })), bantuan && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-caption)',
      lineHeight: 'var(--lh)',
      color: status === 'error' ? 'var(--text-danger)' : 'var(--text-muted)'
    }
  }, bantuan));
}
Object.assign(__ds_scope, { DropdownField, __ds_default_components_forms_DropdownField_aca6ip: DropdownField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/DropdownField.jsx", error: String((e && e.message) || e) }); }

// components/forms/PilihanJawaban.jsx
try { (() => {
/** Figma "Pilihan Jawaban" — Default / Terpilih / Disabled. YA/TIDAK answer tile for Skrining. */
function PilihanJawaban({
  opsi = 'Ya',
  status = 'default',
  onClick,
  style,
  className
}) {
  const sel = status === 'terpilih',
    dis = status === 'disabled';
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: className,
    disabled: dis,
    onClick: onClick,
    "aria-pressed": sel,
    style: {
      width: 171,
      minHeight: 'var(--touch)',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      cursor: dis ? 'not-allowed' : 'pointer',
      backgroundColor: sel ? 'var(--brand-primary)' : dis ? 'var(--state-disabled-bg)' : 'var(--bg-surface)',
      boxShadow: sel ? 'none' : 'inset 0 0 0 var(--stroke) var(--border-default)',
      display: 'flex',
      gap: 'var(--space-md)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '0 var(--space-md)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 'var(--fs-label)',
      lineHeight: 'var(--lh)',
      color: sel ? 'var(--text-on-brand)' : dis ? 'var(--state-disabled-text)' : 'var(--text-primary)',
      ...style
    }
  }, sel && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconCheck",
    style: {
      color: 'var(--icon-on-brand)'
    }
  }), /*#__PURE__*/React.createElement("span", null, opsi));
}
Object.assign(__ds_scope, { PilihanJawaban, __ds_default_components_forms_PilihanJawaban_r73mll: PilihanJawaban });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/PilihanJawaban.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchField.jsx
try { (() => {
/** Figma "Search Field" — Default / Fokus. Opaque (D10), tap opens a list; no typing. */
function SearchField({
  isi = 'Cari layanan',
  status = 'default',
  onClick,
  style,
  className
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: className,
    onClick: onClick,
    style: {
      width: 363,
      minHeight: 'var(--touch)',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      cursor: 'pointer',
      boxShadow: status === 'fokus' ? 'inset 0 0 0 var(--stroke-f) var(--border-focus)' : 'inset 0 0 0 var(--stroke) var(--border-default)',
      backgroundColor: 'var(--bg-surface)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-md)',
      padding: '0 var(--space-lg)',
      textAlign: 'left',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-secondary)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconSearch"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, isi));
}
Object.assign(__ds_scope, { SearchField, __ds_default_components_forms_SearchField_13t7kne: SearchField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchField.jsx", error: String((e && e.message) || e) }); }

// components/navigation/ItemNavigasiBawah.jsx
try { (() => {
/** Figma "Item Navigasi Bawah" — Default / Aktif. 102×96 dp. */
function ItemNavigasiBawah({
  label = 'Beranda',
  ikon = 'IconHome',
  status = 'default',
  onClick,
  style,
  className
}) {
  const on = status === 'aktif';
  const [p, setP] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: className,
    onClick: onClick,
    "aria-current": on ? 'page' : undefined,
    onPointerDown: () => setP(true),
    onPointerUp: () => setP(false),
    onPointerLeave: () => setP(false),
    style: {
      width: 102,
      height: 96,
      borderRadius: 'var(--radius-md)',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: on || p ? 'var(--brand-secondary-tint)' : 'transparent',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xs)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      fontWeight: on ? 700 : 400,
      color: on ? 'var(--text-link)' : 'var(--text-secondary)',
      ...style
    }
  }, typeof ikon === 'string' ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ikon,
    style: {
      color: on ? 'var(--text-link)' : 'var(--icon-default)'
    }
  }) : ikon, /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { ItemNavigasiBawah, __ds_default_components_navigation_ItemNavigasiBawah_1sz557h: ItemNavigasiBawah });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/ItemNavigasiBawah.jsx", error: String((e && e.message) || e) }); }

// components/navigation/BottomNavigation.jsx
try { (() => {
const NAV_ITEMS = [{
  id: 'beranda',
  label: 'Beranda',
  ikon: 'IconHome'
}, {
  id: 'kartu',
  label: 'Kartu',
  ikon: 'IconCard'
}, {
  id: 'faq',
  label: 'FAQ',
  ikon: 'IconHelp'
}, {
  id: 'profil',
  label: 'Profil',
  ikon: 'IconPerson'
}];

/** Figma "Bottom Navigation" — 4 items, 411×112 dp. */
function BottomNavigation({
  aktif = 'beranda',
  onPilih,
  style,
  className
}) {
  return /*#__PURE__*/React.createElement("nav", {
    className: className,
    style: {
      width: 411,
      height: 112,
      backgroundColor: 'var(--bg-surface)',
      borderTop: 'var(--stroke) solid var(--border-subtle)',
      display: 'flex',
      padding: 'var(--space-sm) 0',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxSizing: 'border-box',
      ...style
    }
  }, NAV_ITEMS.map(it => /*#__PURE__*/React.createElement(__ds_scope.ItemNavigasiBawah, {
    key: it.id,
    label: it.label,
    ikon: it.ikon,
    status: aktif === it.id ? 'aktif' : 'default',
    onClick: () => onPilih && onPilih(it.id)
  })));
}
Object.assign(__ds_scope, { BottomNavigation, __ds_default_components_navigation_BottomNavigation_1b8y84e: BottomNavigation });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/BottomNavigation.jsx", error: String((e && e.message) || e) }); }

// components/navigation/MenuTile.jsx
try { (() => {
/** Figma "Menu Tile" — Default / Pressed. 175×152 dp. */
function MenuTile({
  label = 'Info Program JKN',
  ikon = 'IconArticle',
  status = 'default',
  onClick,
  style,
  className
}) {
  const [p, setP] = React.useState(false);
  const pr = status === 'pressed' || p;
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: className,
    onClick: onClick,
    onPointerDown: () => setP(true),
    onPointerUp: () => setP(false),
    onPointerLeave: () => setP(false),
    style: {
      width: 175,
      minHeight: 152,
      borderRadius: 'var(--radius-md)',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: pr ? 'var(--brand-primary-tint)' : 'var(--bg-surface)',
      boxShadow: `inset 0 0 0 var(--stroke) ${pr ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-md)',
      padding: 'var(--space-lg) var(--space-md)',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-primary)',
      textAlign: 'center',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 72,
      height: 72,
      borderRadius: 'var(--radius-full)',
      backgroundColor: 'var(--brand-primary-tint)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, typeof ikon === 'string' ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ikon
  }) : ikon), /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { MenuTile, __ds_default_components_navigation_MenuTile_1snhoos: MenuTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/MenuTile.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TopAppBar.jsx
try { (() => {
/** Help button (C8) — same anatomy as Tombol Kembali. Intentional addition: see readme. */
function TombolBantuan({
  onClick
}) {
  const [p, setP] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    onPointerDown: () => setP(true),
    onPointerUp: () => setP(false),
    onPointerLeave: () => setP(false),
    style: {
      height: 'var(--touch)',
      minWidth: 'var(--touch)',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      cursor: 'pointer',
      padding: '0 var(--space-lg)',
      backgroundColor: p ? 'var(--brand-primary-tint)' : 'var(--brand-secondary-tint)',
      boxShadow: p ? 'inset 0 0 0 var(--stroke) var(--brand-primary)' : 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-sm)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 'var(--fs-label)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-link)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconHelp"
  }), /*#__PURE__*/React.createElement("span", null, "Bantuan"));
}

/** Figma "Top App Bar" — Breadcrumb Ya / Tidak. Inner-page header: Kembali + breadcrumb + title. */
function TopAppBar({
  judul = 'Judul Halaman',
  breadcrumb = 'ya',
  jejak = ['Beranda', 'Pendaftaran Pelayanan'],
  onKembali,
  onBantuan,
  style,
  className
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 411,
      backgroundColor: 'var(--bg-surface)',
      borderBottom: 'var(--stroke) solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      padding: 'var(--space-md) var(--space-xl) var(--space-lg)',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TombolKembali, {
    onClick: onKembali
  }), onBantuan && /*#__PURE__*/React.createElement(TombolBantuan, {
    onClick: onBantuan
  })), breadcrumb === 'ya' && /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Breadcrumb",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 'var(--space-xs)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)'
    }
  }, jejak.map((j, i) => {
    const last = i === jejak.length - 1;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, /*#__PURE__*/React.createElement("span", {
      "aria-current": last ? 'page' : undefined,
      style: {
        color: last ? 'var(--text-secondary)' : 'var(--text-link)'
      }
    }, j), !last && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "IconChevronRight",
      size: 24,
      style: {
        color: 'var(--text-secondary)'
      }
    }));
  })), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontWeight: 700,
      fontSize: 'var(--fs-title-l)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-primary)'
    }
  }, judul));
}
Object.assign(__ds_scope, { TopAppBar, __ds_default_components_navigation_TopAppBar_15mh3z6: TopAppBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TopAppBar.jsx", error: String((e && e.message) || e) }); }

// components/overlays/Dialog.jsx
try { (() => {
const DIALOG_TIPE = {
  konfirmasi: {
    ic: 'IconInfo',
    circ: 'var(--brand-secondary-tint)',
    j: 'Simpan hasil skrining?',
    p: 'Pastikan jawaban Anda sudah benar. Anda dapat melihat kembali jawaban setelah disimpan.',
    a: [['Ya, Simpan', 'primary'], ['Tidak', 'outline']]
  },
  informasi: {
    ic: 'IconInfo',
    circ: 'var(--brand-secondary-tint)',
    j: 'Bukan Peserta JKN',
    p: 'Nomor kartu ini tidak terdaftar sebagai peserta JKN.',
    a: [['OK', 'primary']]
  },
  bahaya: {
    ic: 'IconWarning',
    circ: 'var(--status-danger-tint)',
    j: 'Batalkan antrean?',
    p: 'Antrean yang dibatalkan tidak dapat dikembalikan.',
    a: [['Ya, Batalkan', 'danger'], ['Kembali', 'outline']]
  }
};

/** Figma "Dialog" — Konfirmasi / Informasi / Bahaya. 363 dp, radius 16, padding 24. */
function Dialog({
  tipe = 'konfirmasi',
  judul,
  pesan,
  aksi,
  onAksi,
  children,
  style,
  className
}) {
  const s = DIALOG_TIPE[tipe] || DIALOG_TIPE.konfirmasi;
  const btns = aksi ?? s.a.map(([label, gaya]) => ({
    label,
    gaya
  }));
  return /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    className: className,
    style: {
      width: 363,
      borderRadius: 'var(--radius-lg)',
      backgroundColor: 'var(--bg-surface)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)',
      padding: 'var(--space-xl)',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 72,
      height: 72,
      borderRadius: 'var(--radius-full)',
      backgroundColor: s.circ,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: s.ic
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 'var(--fs-title-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-primary)',
      textAlign: 'center'
    }
  }, judul ?? s.j), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-secondary)',
      textAlign: 'center'
    }
  }, pesan ?? s.p), children, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-md)',
      alignSelf: 'stretch'
    }
  }, btns.map((b, i) => /*#__PURE__*/React.createElement(__ds_scope.Button, {
    key: i,
    label: b.label,
    gaya: b.gaya,
    style: {
      width: 'auto'
    },
    onClick: () => onAksi && onAksi(i, b.label)
  }))));
}
Object.assign(__ds_scope, { Dialog, __ds_default_components_overlays_Dialog_yxmby: Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/overlays/OpsiDaftar.jsx
try { (() => {
/** Figma "Opsi Daftar" — Default / Terpilih. 363×88 dp list option. */
function OpsiDaftar({
  label = 'Fasilitas Kesehatan Tingkat Pertama',
  keterangan,
  status = 'default',
  onClick,
  style,
  className
}) {
  const sel = status === 'terpilih';
  const [p, setP] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: className,
    onClick: onClick,
    "aria-pressed": sel,
    onPointerDown: () => setP(true),
    onPointerUp: () => setP(false),
    onPointerLeave: () => setP(false),
    style: {
      width: 363,
      minHeight: 'var(--touch)',
      borderRadius: 'var(--radius-md)',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: sel || p ? 'var(--brand-primary-tint)' : 'var(--bg-surface)',
      boxShadow: `inset 0 0 0 var(--stroke) ${sel || p ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
      display: 'flex',
      gap: 'var(--space-md)',
      padding: 'var(--space-md) var(--space-lg)',
      alignItems: 'center',
      textAlign: 'left',
      fontFamily: 'var(--font-sans)',
      color: 'var(--text-primary)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh)'
    }
  }, label), keterangan && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-secondary)'
    }
  }, keterangan)), sel && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconCheck"
  }));
}
Object.assign(__ds_scope, { OpsiDaftar, __ds_default_components_overlays_OpsiDaftar_6gvk97: OpsiDaftar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/OpsiDaftar.jsx", error: String((e && e.message) || e) }); }

// components/overlays/BottomSheet.jsx
try { (() => {
/** Figma "Bottom Sheet" — 411 dp, top radius 24, handle 48×6, title, Opsi Daftar list, Tutup button. */
function BottomSheet({
  judul = 'Pilih Jenis Antrean',
  opsi = [{
    label: 'Fasilitas Kesehatan Tingkat Pertama (FKTP)'
  }, {
    label: 'Fasilitas Kesehatan Rujukan (FKRTL)'
  }, {
    label: 'Kantor Cabang'
  }],
  terpilih = 0,
  onPilih,
  onTutup,
  labelTutup = 'Tutup',
  children,
  style,
  className
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    className: className,
    style: {
      width: 411,
      borderRadius: 'var(--radius-sheet) var(--radius-sheet) 0 0',
      backgroundColor: 'var(--bg-surface)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)',
      padding: 'var(--space-md) var(--space-xl) var(--space-xl)',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 6,
      borderRadius: 3,
      backgroundColor: 'var(--border-default)',
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      fontWeight: 700,
      fontSize: 'var(--fs-title-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-primary)'
    }
  }, judul), children, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-md)',
      alignSelf: 'stretch'
    }
  }, opsi.map((o, i) => /*#__PURE__*/React.createElement(__ds_scope.OpsiDaftar, {
    key: i,
    label: o.label,
    keterangan: o.keterangan,
    status: i === terpilih ? 'terpilih' : 'default',
    style: {
      width: 'auto'
    },
    onClick: () => onPilih && onPilih(i, o)
  }))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    label: labelTutup,
    gaya: "outline",
    style: {
      width: 'auto',
      alignSelf: 'stretch'
    },
    onClick: onTutup
  }));
}
Object.assign(__ds_scope, { BottomSheet, __ds_default_components_overlays_BottomSheet_1oxcdjg: BottomSheet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/BottomSheet.jsx", error: String((e && e.message) || e) }); }

// components/overlays/OverlayMemuat.jsx
try { (() => {
/** Figma "Overlay Memuat" — scrim 60% + card with indicator, title and explanation. */
function OverlayMemuat({
  judul = 'Sedang memproses…',
  pesan = 'Mohon tunggu, jangan tutup aplikasi.',
  style,
  className
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    role: "status",
    "aria-live": "polite",
    style: {
      width: 411,
      height: 360,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundColor: 'var(--bg-scrim)',
      opacity: 'var(--scrim-opacity)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '50%',
      top: '50%',
      transform: 'translate(-50%,-50%)',
      width: 'calc(100% - 84px)',
      borderRadius: 'var(--radius-lg)',
      backgroundColor: 'var(--bg-surface)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)',
      padding: 'var(--space-2xl)',
      alignItems: 'center',
      boxSizing: 'border-box',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 64,
      borderRadius: '50%',
      backgroundColor: 'var(--brand-primary)',
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-primary)'
    }
  }, judul), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh)',
      color: 'var(--text-secondary)'
    }
  }, pesan)));
}
Object.assign(__ds_scope, { OverlayMemuat, __ds_default_components_overlays_OverlayMemuat_ojfoqx: OverlayMemuat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/OverlayMemuat.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-jkn/ScreensInfoPeserta.jsx
try { (() => {
// Info Peserta: Kepesertaan Terdaftar / Satu Kartu Keluarga.
function InfoPeserta({
  ui
}) {
  const {
    DropdownField,
    KartuPeserta,
    BadgeStatus,
    Alert
  } = window.MobileJKNRedesignDesignSystem_9343b4;
  const s = ui.st.ip;
  React.useEffect(() => {
    if (!s.infoShown) {
      ui.set('ip', {
        infoShown: true
      });
      ui.dialog({
        tipe: 'informasi',
        judul: 'Data tidak sesuai?',
        pesan: 'Jika data Anda tidak sesuai:',
        aksi: [{
          label: 'Mengerti',
          gaya: 'primary'
        }],
        onAksi: ui.close,
        children: /*#__PURE__*/React.createElement(Bullets, {
          items: ['Datang ke Kantor Cabang BPJS Kesehatan.', 'Bawa KTP dan Kartu Keluarga terbaru.']
        })
      });
    }
  }, []);
  const opsi = ['Kepesertaan Terdaftar', 'Satu Kartu Keluarga'];
  const kk = s.tampilan === 1;
  const list = kk ? JKN.keluarga : JKN.keluarga.filter(k => k.terdaftar);
  const aktif = list.filter(k => k.aktif).length;
  return /*#__PURE__*/React.createElement(Screen, {
    judul: "Info Peserta",
    jejak: kk ? ['Beranda', 'Info Peserta', 'Satu Kartu Keluarga'] : ['Beranda', 'Info Peserta'],
    ui: ui,
    help: "peserta"
  }, /*#__PURE__*/React.createElement(DropdownField, {
    label: "Tampilkan peserta",
    isi: opsi[s.tampilan],
    terisi: true,
    style: {
      width: '100%'
    },
    onClick: () => ui.sheet({
      judul: 'Tampilkan peserta',
      opsi: [{
        label: opsi[0],
        keterangan: 'Peserta yang terdaftar di akun Anda'
      }, {
        label: opsi[1],
        keterangan: 'Semua anggota dalam satu Kartu Keluarga'
      }],
      terpilih: s.tampilan,
      onPilih: i => {
        ui.set('ip', {
          tampilan: i
        });
        ui.close();
      },
      onTutup: ui.close
    })
  }), kk && /*#__PURE__*/React.createElement(Card, {
    style: {
      background: 'var(--brand-secondary-tint)',
      boxShadow: 'inset 0 0 0 2px var(--brand-secondary)'
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, null, "Ringkasan Kartu Keluarga"), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Total anggota keluarga",
    value: `${list.length} jiwa`
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(BadgeStatus, {
    tipe: "sukses",
    label: `${aktif} Aktif`
  }), /*#__PURE__*/React.createElement(BadgeStatus, {
    tipe: "bahaya",
    label: `${list.length - aktif} Tidak Aktif`
  }))), list.map(p => /*#__PURE__*/React.createElement(KartuPeserta, {
    key: p.nomor,
    nama: p.nama,
    status: p.aktif ? 'aktif' : 'tidak aktif',
    style: {
      width: '100%'
    },
    baris: [['Nomor Kartu BPJS', p.nomor], ['Hubungan', p.hubungan], ['Jenis Kepesertaan', p.jenis], ['Tanggal Lahir', p.lahir], ['FKTP (Faskes Tingkat Pertama)', p.fktp], ['Kelas Rawat', p.kelas]]
  }, /*#__PURE__*/React.createElement(BadgeStatus, {
    tipe: p.aktif ? 'sukses' : 'bahaya',
    label: p.aktif ? 'Aktif' : 'Tidak Aktif (nonaktif akhir bulan)'
  }))));
}
Object.assign(window, {
  InfoPeserta
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-jkn/ScreensInfoPeserta.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-jkn/ScreensPendaftaran.jsx
try { (() => {
// Pendaftaran Pelayanan: Beranda, Menu Lainnya, Formulir, Karcis.
const NSP = window.MobileJKNRedesignDesignSystem_9343b4;
function Beranda({
  ui
}) {
  const {
    SearchField,
    MenuTile,
    Button,
    BottomNavigation,
    Icon
  } = NSP;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      padding: '24px 24px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("h1", {
    "data-ann": "",
    style: {
      margin: 0,
      fontSize: 24,
      lineHeight: 1.5,
      fontWeight: 700
    }
  }, "Hai, ", JKN.peserta.nama), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => ui.help('beranda'),
    style: {
      height: 88,
      minWidth: 88,
      borderRadius: 12,
      border: 'none',
      background: 'var(--brand-secondary-tint)',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '0 16px',
      font: '700 18px/1.5 var(--font-sans)',
      color: 'var(--text-link)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "IconHelp"
  }), "Bantuan")), /*#__PURE__*/React.createElement(SearchField, {
    isi: "Cari layanan",
    onClick: () => ui.go('menu'),
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    "data-ann": "",
    style: {
      borderRadius: 16,
      background: 'var(--brand-primary-tint)',
      boxShadow: 'inset 0 0 0 2px var(--brand-primary)',
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 20,
      lineHeight: 1.5,
      fontWeight: 700
    }
  }, "Antrean Online"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      color: 'var(--text-secondary)'
    }
  }, "Untuk kunjungan lebih efisien tanpa harus menunggu lama."), /*#__PURE__*/React.createElement(Button, {
    label: "Ambil Antrean",
    onClick: () => ui.jenisAntrean(),
    style: {
      width: '100%'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(MenuTile, {
    label: "Info Peserta",
    ikon: "IconPerson",
    onClick: () => ui.go('ip'),
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(MenuTile, {
    label: "Skrining Riwayat Kesehatan",
    ikon: "IconArticle",
    onClick: () => ui.go('sk-awal'),
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(MenuTile, {
    label: "Info Riwayat Pelayanan",
    ikon: "IconCalendar",
    onClick: ui.outOfScope,
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(MenuTile, {
    label: "Info Program JKN",
    ikon: "IconInfo",
    onClick: ui.outOfScope,
    style: {
      width: '100%'
    }
  })), /*#__PURE__*/React.createElement(Button, {
    label: "Menu Lainnya",
    gaya: "outline",
    onClick: () => ui.go('menu'),
    style: {
      width: '100%'
    }
  })), /*#__PURE__*/React.createElement(BottomNavigation, {
    aktif: "beranda",
    onPilih: id => id !== 'beranda' && ui.outOfScope(),
    style: {
      width: '100%',
      flexShrink: 0
    }
  }));
}

// 24 menu from PP22 (Menu Pilihanmu 11 + Menu Lainnya 13) + Berita (moved from bottom nav). Grouped (B6), none removed.
const MENU_GROUPS = [['Berobat dan Antrean', [['Pendaftaran Pelayanan (Antrean)', 'IconCalendar', 'pp'], ['Info Lokasi Faskes', 'IconSearch'], ['Telehealth (Konsultasi Online)', 'IconHelp'], ['Info Ketersediaan Tempat Tidur', 'IconInfo'], ['Info Jadwal Tindakan Operasi', 'IconCalendar'], ['BPJS Keliling', 'IconSearch']]], ['Data Peserta', [['Info Peserta', 'IconPerson', 'ip'], ['Penambahan Peserta', 'IconPerson'], ['Perubahan Data Peserta', 'IconCard'], ['Info Riwayat Pelayanan', 'IconCalendar']]], ['Kesehatan Saya', [['Skrining Riwayat Kesehatan', 'IconArticle', 'sk-awal'], ['Bugar', 'IconPerson'], ['Minum Obat', 'IconNotifications'], ['Prolanis Muda', 'IconPerson'], ['Tren Penyakit Daerah', 'IconInfo']]], ['Iuran dan Pembayaran', [['Info Iuran', 'IconCard'], ['Info Riwayat Pembayaran', 'IconCard'], ['Info Virtual Account', 'IconCard'], ['Pendaftaran Auto Debit', 'IconCard'], ['Cicilan Tunggakan (REHAB)', 'IconCard'], ['E-Commerce', 'IconCard']]], ['Informasi dan Bantuan', [['Info Program JKN', 'IconInfo'], ['Berita', 'IconArticle'], ['Pengaduan Layanan JKN', 'IconWarning'], ['SOS (Darurat)', 'IconWarning']]]];
function MenuLainnya({
  ui
}) {
  const {
    MenuTile,
    Alert
  } = NSP;
  return /*#__PURE__*/React.createElement(Screen, {
    judul: "Menu Lainnya",
    jejak: ['Beranda', 'Menu Lainnya'],
    ui: ui,
    help: "menu"
  }, MENU_GROUPS.map(([g, items]) => /*#__PURE__*/React.createElement("section", {
    key: g,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, null, g), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, items.map(([l, ic, to]) => /*#__PURE__*/React.createElement(MenuTile, {
    key: l,
    label: l,
    ikon: ic,
    style: {
      width: '100%'
    },
    onClick: () => to === 'pp' ? ui.jenisAntrean() : to ? ui.go(to) : ui.outOfScope()
  }))))));
}
function FormulirPendaftaran({
  ui
}) {
  const {
    DropdownField,
    TextField,
    Button,
    Alert,
    BadgeStatus
  } = NSP;
  const f = ui.st.pp;
  const set = p => ui.set('pp', p);
  const jad = f.jadwal != null ? JKN.jadwal[f.jadwal] : null;
  const pick = (judul, list, key, extra) => ui.sheet({
    judul,
    opsi: list.map(o => typeof o === 'string' ? {
      label: o
    } : o),
    terpilih: f[key] ?? -1,
    onPilih: i => {
      set({
        [key]: i,
        ...(extra || {})
      });
      ui.close();
    },
    onTutup: ui.close
  });
  const simpan = () => {
    if (f.jadwal == null) return ui.dialog({
      tipe: 'informasi',
      judul: 'Jadwal Belum Dipilih',
      pesan: 'Pilih jadwal tenaga medis terlebih dahulu.',
      aksi: [{
        label: 'Pilih Jadwal',
        gaya: 'primary'
      }],
      onAksi: () => {
        ui.close();
        setTimeout(pickJadwal, 0);
      }
    });
    if (f.keluhan == null) return ui.dialog({
      tipe: 'informasi',
      judul: 'Keluhan Belum Diisi',
      pesan: 'Pilih keluhan Anda terlebih dahulu.',
      aksi: [{
        label: 'Pilih Keluhan',
        gaya: 'primary'
      }],
      onAksi: () => {
        ui.close();
        setTimeout(pickKeluhan, 0);
      }
    });
    if (!jad.buka) return ui.dialog({
      tipe: 'bahaya',
      judul: 'Jadwal Sedang Tutup',
      pesan: 'Jadwal yang dipilih di luar jam layanan. Pilih jadwal yang berstatus Buka.',
      aksi: [{
        label: 'Pilih Jadwal Lain',
        gaya: 'primary'
      }],
      onAksi: () => {
        ui.close();
        setTimeout(pickJadwal, 0);
      }
    });
    ui.loading(1400, () => {
      set({
        batal: false,
        alasan: null
      });
      ui.go('pp-karcis');
    });
  };
  const pickJadwal = () => pick('Pilih Jadwal Tenaga Medis', JKN.jadwal.map(j => ({
    label: j.dokter,
    keterangan: `${j.jam} · ${j.buka ? 'Buka' : 'Tutup'}`
  })), 'jadwal');
  const pickKeluhan = () => pick('Pilih Keluhan', JKN.keluhan, 'keluhan');
  const peserta = JKN.keluarga.filter(k => k.aktif);
  return /*#__PURE__*/React.createElement(Screen, {
    judul: "Pendaftaran Pelayanan",
    jejak: ['Beranda', 'Jenis Antrean', 'Formulir'],
    ui: ui,
    help: "formulir",
    footer: /*#__PURE__*/React.createElement(Button, {
      label: "Simpan",
      onClick: simpan,
      style: {
        width: '100%'
      }
    })
  }, /*#__PURE__*/React.createElement(DropdownField, {
    label: "Peserta",
    isi: f.peserta != null ? peserta[f.peserta].nama : 'Pilih peserta',
    terisi: f.peserta != null,
    style: {
      width: '100%'
    },
    onClick: () => pick('Pilih Peserta', peserta.map(p => ({
      label: p.nama,
      keterangan: p.nomor
    })), 'peserta')
  }), /*#__PURE__*/React.createElement(DropdownField, {
    label: "Fasilitas Kesehatan Tingkat Pertama (FKTP)",
    isi: JKN.peserta.fktp,
    status: "hanya baca",
    bantuan: `${JKN.peserta.alamat} · ${JKN.peserta.telp}`,
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(DropdownField, {
    label: "Poli (bagian layanan)",
    isi: f.poli != null ? JKN.poli[f.poli] : 'Pilih poli',
    terisi: f.poli != null,
    style: {
      width: '100%'
    },
    onClick: () => pick('Pilih Poli', JKN.poli, 'poli', {
      jadwal: null
    })
  }), /*#__PURE__*/React.createElement(DropdownField, {
    label: "Tanggal Kunjungan",
    isi: f.tanggal != null ? JKN.tanggal[f.tanggal] : 'Pilih tanggal',
    terisi: f.tanggal != null,
    style: {
      width: '100%'
    },
    onClick: () => pick('Pilih Tanggal', JKN.tanggal, 'tanggal')
  }), /*#__PURE__*/React.createElement(DropdownField, {
    label: "Jadwal Tenaga Medis",
    isi: jad ? `${jad.dokter}, ${jad.jam}` : 'Pilih jadwal',
    terisi: !!jad,
    status: jad && !jad.buka ? 'error' : 'default',
    bantuan: jad && !jad.buka ? 'Jadwal ini tutup. Pilih jadwal yang Buka.' : undefined,
    style: {
      width: '100%'
    },
    onClick: pickJadwal
  }), jad && /*#__PURE__*/React.createElement(BadgeStatus, {
    tipe: jad.buka ? 'sukses' : 'bahaya',
    label: jad.buka ? 'Buka' : 'Tutup'
  }), /*#__PURE__*/React.createElement(TextField, {
    label: "Keluhan",
    isi: f.keluhan != null ? JKN.keluhan[f.keluhan] : 'Pilih keluhan',
    terisi: f.keluhan != null,
    bantuan: "Tekan untuk memilih, tanpa mengetik.",
    style: {
      width: '100%'
    },
    onClick: pickKeluhan
  }));
}
function KarcisAntrean({
  ui
}) {
  const {
    Alert,
    Button,
    StepperLayanan,
    BadgeStatus
  } = NSP;
  const f = ui.st.pp;
  const peserta = JKN.keluarga.filter(k => k.aktif)[f.peserta ?? 0];
  const jad = JKN.jadwal[f.jadwal ?? 0];
  const batal = () => ui.sheet({
    judul: 'Pilih Alasan Pembatalan',
    opsi: JKN.alasanBatal.map(l => ({
      label: l
    })),
    terpilih: -1,
    labelTutup: 'Kembali',
    onPilih: i => ui.dialog({
      tipe: 'bahaya',
      judul: 'Batalkan antrean?',
      pesan: `Alasan: ${JKN.alasanBatal[i]}. Antrean yang dibatalkan tidak dapat dikembalikan.`,
      aksi: [{
        label: 'Ya, Batalkan',
        gaya: 'danger'
      }, {
        label: 'Kembali',
        gaya: 'outline'
      }],
      onAksi: k => {
        ui.close();
        if (k === 0) ui.set('pp', {
          batal: true,
          alasan: i
        });
      }
    }),
    onTutup: ui.close
  });
  return /*#__PURE__*/React.createElement(Screen, {
    judul: "Karcis Antrean",
    jejak: ['Beranda', 'Formulir', 'Karcis Antrean'],
    ui: ui,
    help: "karcis",
    footer: f.batal ? /*#__PURE__*/React.createElement(Button, {
      label: "Ambil Nomor Antrean",
      onClick: () => ui.replace('pp-form'),
      style: {
        width: '100%'
      }
    }) : /*#__PURE__*/React.createElement(Button, {
      label: "Batalkan Antrean",
      gaya: "danger",
      onClick: batal,
      style: {
        width: '100%'
      }
    })
  }, f.batal ? /*#__PURE__*/React.createElement(Alert, {
    tipe: "bahaya",
    judul: "Antrean dibatalkan",
    pesan: `Alasan: ${JKN.alasanBatal[f.alasan]}. Ambil nomor antrean baru bila ingin berobat.`,
    style: {
      width: '100%'
    }
  }) : /*#__PURE__*/React.createElement(Alert, {
    tipe: "sukses",
    judul: "Pendaftaran berhasil",
    pesan: "Tunjukkan nomor antrean ini di loket faskes.",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    "data-ann": "",
    style: {
      borderRadius: 16,
      background: f.batal ? 'var(--state-disabled-bg)' : 'var(--brand-primary-tint)',
      boxShadow: `inset 0 0 0 2px ${f.batal ? 'var(--border-default)' : 'var(--brand-primary)'}`,
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      lineHeight: 1.5,
      fontWeight: 700,
      color: f.batal ? 'var(--text-secondary)' : 'var(--text-brand)'
    }
  }, "Nomor Antrean"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 48,
      lineHeight: 1.5,
      fontWeight: 700,
      color: f.batal ? 'var(--text-secondary)' : 'var(--text-brand)',
      textDecoration: f.batal ? 'line-through' : 'none'
    }
  }, "PU5-014"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      color: 'var(--text-secondary)',
      textAlign: 'center'
    }
  }, "PU5 = Poli Umum 5 \xB7 nomor urut 014"), f.batal && /*#__PURE__*/React.createElement(BadgeStatus, {
    tipe: "bahaya",
    label: "Dibatalkan"
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(InfoRow, {
    label: "Peserta",
    value: peserta.nama
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Tenaga Medis",
    value: jad.dokter
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Poli dan Jadwal",
    value: `${JKN.poli[f.poli ?? 0]}, ${JKN.tanggal[f.tanggal ?? 0]}, ${jad.jam}`
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Faskes",
    value: JKN.peserta.fktp
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Keluhan",
    value: JKN.keluhan[f.keluhan ?? 0]
  })), !f.batal && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(InfoRow, {
    label: "Sisa Antrean (orang sebelum Anda)",
    value: "0 orang"
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Perkiraan Waktu Tunggu",
    value: "Belum tersedia"
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Peserta Sedang Dilayani",
    value: "Belum tersedia"
  }), /*#__PURE__*/React.createElement(Body, {
    muted: true
  }, "\"Belum tersedia\" berarti poli belum mulai melayani. Waktu tunggu adalah perkiraan."), /*#__PURE__*/React.createElement(Button, {
    label: "Muat Ulang Data",
    gaya: "outline",
    onClick: () => ui.loading(800, () => {}),
    style: {
      width: '100%'
    }
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(SectionTitle, null, "Tahap Layanan"), /*#__PURE__*/React.createElement(StepperLayanan, {
    style: {
      width: '100%'
    },
    langkah: f.batal ? [{
      label: 'Ruang Tunggu',
      status: 'dibatalkan'
    }, {
      label: 'Poli Umum 5',
      status: 'menunggu'
    }, {
      label: 'Selesai',
      status: 'menunggu'
    }] : [{
      label: 'Ruang Tunggu',
      status: 'aktif'
    }, {
      label: 'Poli Umum 5',
      status: 'menunggu'
    }, {
      label: 'Selesai',
      status: 'menunggu'
    }]
  }), /*#__PURE__*/React.createElement(Bullets, {
    items: ['Ruang Tunggu: menunggu giliran dipanggil.', 'Poli Umum 5: pemeriksaan oleh dokter.', 'Selesai: pelayanan selesai.']
  })));
}
Object.assign(window, {
  Beranda,
  MenuLainnya,
  FormulirPendaftaran,
  KarcisAntrean
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-jkn/ScreensPendaftaran.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-jkn/ScreensSkrining.jsx
try { (() => {
// Skrining Riwayat Kesehatan: Awal, Data Diri, Formulir per kategori, Hasil, Review.
const NSK = window.MobileJKNRedesignDesignSystem_9343b4;
const SK_JEJAK = ['Beranda', 'Menu Lainnya', 'Skrining'];
const imt = (bb, tb) => bb / Math.pow(tb / 100, 2);
function SkriningAwal({
  ui
}) {
  const {
    DropdownField,
    Button,
    Alert
  } = NSK;
  const s = ui.st.sk;
  const aktif = JKN.keluarga.filter(k => k.aktif);
  const mulai = () => {
    if (s.peserta == null) return ui.dialog({
      tipe: 'informasi',
      judul: 'Peserta belum dipilih',
      pesan: 'Pilih peserta yang akan mengikuti skrining.',
      aksi: [{
        label: 'Mengerti',
        gaya: 'primary'
      }],
      onAksi: ui.close
    });
    ui.loading(1000, () => ui.dialog({
      tipe: 'konfirmasi',
      judul: 'Pernyataan Persetujuan',
      pesan: 'Dengan menekan Setuju, Anda menyatakan:',
      children: /*#__PURE__*/React.createElement(Bullets, {
        items: [/*#__PURE__*/React.createElement("span", null, "Bersedia mengikuti ", /*#__PURE__*/React.createElement("b", null, "skrining riwayat kesehatan"), "."), /*#__PURE__*/React.createElement("span", null, "Data Anda dipakai oleh ", /*#__PURE__*/React.createElement("b", null, "dokter, faskes, dan BPJS Kesehatan"), " untuk analisis kesehatan."), /*#__PURE__*/React.createElement("span", null, "Data yang diisi ", /*#__PURE__*/React.createElement("b", null, "benar"), "."), /*#__PURE__*/React.createElement("span", null, "Skrining hanya ", /*#__PURE__*/React.createElement("b", null, "satu kali setiap tahun"), "."), 'Jika memilih Tidak, skrining tidak dilanjutkan.']
      }),
      aksi: [{
        label: 'Setuju',
        gaya: 'primary'
      }, {
        label: 'Tidak',
        gaya: 'outline'
      }],
      onAksi: i => {
        ui.close();
        if (i === 0) ui.go('sk-datadiri');
      }
    }));
  };
  return /*#__PURE__*/React.createElement(Screen, {
    judul: "Skrining Riwayat Kesehatan",
    jejak: SK_JEJAK,
    ui: ui,
    help: "skrining",
    footer: /*#__PURE__*/React.createElement(Button, {
      label: "Mulai Skrining",
      onClick: mulai,
      style: {
        width: '100%'
      }
    })
  }, /*#__PURE__*/React.createElement(Alert, {
    tipe: "info",
    judul: "Apa itu skrining?",
    pesan: "Pemeriksaan awal risiko penyakit lewat pertanyaan Ya atau Tidak. Dilakukan satu kali setiap tahun.",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(DropdownField, {
    label: "Nomor Kartu BPJS",
    isi: s.peserta != null ? `${aktif[s.peserta].nama} (${aktif[s.peserta].nomor})` : 'Pilih peserta',
    terisi: s.peserta != null,
    bantuan: "Hanya peserta berstatus Aktif yang ditampilkan.",
    style: {
      width: '100%'
    },
    onClick: () => ui.sheet({
      judul: 'Pilih Peserta',
      opsi: aktif.map(p => ({
        label: p.nama,
        keterangan: p.nomor
      })),
      terpilih: s.peserta ?? -1,
      onPilih: i => {
        ui.set('sk', {
          peserta: i
        });
        ui.close();
      },
      onTutup: ui.close
    })
  }), /*#__PURE__*/React.createElement(Body, null, "Isi data dengan sebenar-benarnya."));
}
function Stepper({
  label,
  value,
  unit,
  onChange,
  step
}) {
  const btn = (t, d) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": `${t} ${label}`,
    onClick: () => onChange(value + d),
    style: {
      width: 88,
      height: 88,
      borderRadius: 12,
      border: 'none',
      background: 'var(--brand-primary)',
      color: '#fff',
      font: '700 28px/1 var(--font-sans)',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", null, t === 'Kurangi' ? '−' : '+'), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      lineHeight: 1.5
    }
  }, t));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    "data-ann": "",
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      fontWeight: 700
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, btn('Kurangi', -step), /*#__PURE__*/React.createElement("div", {
    "data-ann": "",
    style: {
      flex: 1,
      height: 88,
      borderRadius: 12,
      boxShadow: 'inset 0 0 0 2px var(--border-default)',
      background: 'var(--bg-surface)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 24,
      lineHeight: 1.5,
      fontWeight: 700
    }
  }, value, " ", unit), btn('Tambah', step)));
}
function DataDiri({
  ui
}) {
  const {
    Button,
    BadgeStatus
  } = NSK;
  const s = ui.st.sk;
  const p = JKN.keluarga.filter(k => k.aktif)[s.peserta ?? 0];
  const v = imt(s.bb, s.tb);
  const ok = v >= 18.5 && v < 25;
  return /*#__PURE__*/React.createElement(Screen, {
    judul: "Data Diri",
    jejak: [...SK_JEJAK, 'Data Diri'],
    ui: ui,
    help: "datadiri",
    footer: /*#__PURE__*/React.createElement(Button, {
      label: "Lanjut ke Pertanyaan",
      onClick: () => {
        ui.set('sk', {
          kat: 0
        });
        ui.go('sk-form');
      },
      style: {
        width: '100%'
      }
    })
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(InfoRow, {
    label: "Nama",
    value: p.nama
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "NIK (Nomor Induk Kependudukan)",
    value: JKN.peserta.nik
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Tanggal Lahir",
    value: p.lahir
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Jenis Kelamin",
    value: JKN.peserta.jk
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      color: 'var(--text-muted)',
      display: 'block'
    }
  }, "Status Kepesertaan"), /*#__PURE__*/React.createElement(BadgeStatus, {
    tipe: "sukses",
    label: "Aktif"
  }))), /*#__PURE__*/React.createElement(SectionTitle, null, "Wajib diisi"), /*#__PURE__*/React.createElement(Stepper, {
    label: "Berat Badan",
    unit: "kg",
    value: s.bb,
    step: 1,
    onChange: n => ui.set('sk', {
      bb: Math.max(20, Math.min(200, n))
    })
  }), /*#__PURE__*/React.createElement(Stepper, {
    label: "Tinggi Badan",
    unit: "cm",
    value: s.tb,
    step: 1,
    onChange: n => ui.set('sk', {
      tb: Math.max(100, Math.min(220, n))
    })
  }), /*#__PURE__*/React.createElement(Card, {
    style: {
      background: 'var(--bg-surface-subtle)'
    }
  }, /*#__PURE__*/React.createElement(InfoRow, {
    label: "IMT (Indeks Massa Tubuh), dihitung otomatis",
    value: fmt(v)
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Kesimpulan IMT",
    value: ok ? 'Tidak Berisiko' : 'Berisiko'
  }), /*#__PURE__*/React.createElement(Body, {
    muted: true
  }, "IMT normal: 18,5 sampai 24,9.")));
}
function FormSkrining({
  ui
}) {
  const {
    PilihanJawaban,
    Button,
    IndikatorProgres,
    Alert
  } = NSK;
  const s = ui.st.sk;
  const k = s.kat,
    [nama, awam, n] = JKN.kategori[k];
  const total = JKN.kategori.length;
  const bodyRef = React.useRef(null);
  const [cek, setCek] = React.useState(false);
  React.useEffect(() => {
    setCek(false);
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [k]);
  const key = i => `${k}-${i}`;
  const lengkap = Array.from({
    length: n
  }).every((_, i) => s.jawab[key(i)]);
  const lanjut = () => {
    if (!lengkap) {
      setCek(true);
      return ui.dialog({
        tipe: 'informasi',
        judul: 'Ada pertanyaan belum dijawab',
        pesan: 'Jawab semua pertanyaan bertanda merah, lalu tekan tombol lagi.',
        aksi: [{
          label: 'Mengerti',
          gaya: 'primary'
        }],
        onAksi: ui.close
      });
    }
    if (k < total - 1) return ui.set('sk', {
      kat: k + 1
    });
    ui.dialog({
      tipe: 'konfirmasi',
      aksi: [{
        label: 'Ya, Simpan',
        gaya: 'primary'
      }, {
        label: 'Tidak',
        gaya: 'outline'
      }],
      onAksi: i => {
        ui.close();
        if (i === 0) ui.loading(1200, () => ui.go('sk-hasil'));
      }
    });
  };
  return /*#__PURE__*/React.createElement(Screen, {
    judul: "Pertanyaan Skrining",
    jejak: [...SK_JEJAK, 'Pertanyaan'],
    ui: ui,
    help: "skrining",
    bodyRef: bodyRef,
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12
      }
    }, k > 0 && /*#__PURE__*/React.createElement(Button, {
      label: "Sebelumnya",
      gaya: "outline",
      onClick: () => ui.set('sk', {
        kat: k - 1
      }),
      style: {
        width: 'auto',
        flex: 1,
        padding: '0 12px'
      }
    }), /*#__PURE__*/React.createElement(Button, {
      label: k < total - 1 ? 'Selanjutnya' : 'Simpan',
      onClick: lanjut,
      style: {
        width: 'auto',
        flex: 1,
        padding: '0 12px'
      }
    }))
  }, /*#__PURE__*/React.createElement(IndikatorProgres, {
    nilai: k + 1,
    total: total,
    teks: `Kategori ${k + 1} dari ${total}`,
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement("h2", {
    "data-ann": "",
    style: {
      margin: 0,
      fontSize: 24,
      lineHeight: 1.5,
      fontWeight: 700
    }
  }, nama), awam && /*#__PURE__*/React.createElement(Body, {
    muted: true
  }, "Disebut juga: ", awam, "."), k === 0 && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(SectionTitle, null, "Tinggi dan Berat Badan"), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Tinggi badan",
    value: `${s.tb} cm`
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Berat badan",
    value: `${s.bb} kg`
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "IMT",
    value: fmt(imt(s.bb, s.tb))
  })), Array.from({
    length: n
  }).map((_, i) => {
    const a = s.jawab[key(i)],
      miss = cek && !a;
    return /*#__PURE__*/React.createElement(Card, {
      key: i,
      style: miss ? {
        boxShadow: 'inset 0 0 0 2px var(--status-danger)'
      } : undefined
    }, /*#__PURE__*/React.createElement("span", {
      "data-ann": "",
      style: {
        fontSize: 18,
        lineHeight: 1.5
      }
    }, /*#__PURE__*/React.createElement("b", null, i + 1, "."), " ", JKN.pertanyaan(k, i)), miss && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 16,
        lineHeight: 1.5,
        color: 'var(--text-danger)',
        fontWeight: 700
      }
    }, "Belum dijawab"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12
      }
    }, ['Ya', 'Tidak'].map(o => /*#__PURE__*/React.createElement(PilihanJawaban, {
      key: o,
      opsi: o,
      status: a === o ? 'terpilih' : 'default',
      style: {
        flex: 1,
        width: 'auto'
      },
      onClick: () => ui.set('sk', {
        jawab: {
          ...s.jawab,
          [key(i)]: o
        }
      })
    }))));
  }));
}
function HasilSkrining({
  ui
}) {
  const {
    Alert,
    Button
  } = NSK;
  const s = ui.st.sk;
  const p = JKN.keluarga.filter(k => k.aktif)[s.peserta ?? 0];
  const risiko = JKN.kategori.map((c, k) => [c[0], Array.from({
    length: c[2]
  }).some((_, i) => s.jawab[`${k}-${i}`] === 'Ya')]).filter(r => r[1]).map(r => r[0]);
  return /*#__PURE__*/React.createElement(Screen, {
    judul: "Hasil Skrining",
    jejak: [...SK_JEJAK, 'Hasil'],
    ui: ui,
    help: "hasil",
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      label: "Lihat Jawaban Skrining",
      gaya: "outline",
      onClick: () => ui.go('sk-review'),
      style: {
        width: '100%'
      }
    }), /*#__PURE__*/React.createElement(Button, {
      label: "Halaman Utama",
      onClick: () => ui.reset(),
      style: {
        width: '100%'
      }
    }))
  }, /*#__PURE__*/React.createElement(Alert, {
    tipe: "sukses",
    judul: "Hasil skrining tersimpan",
    pesan: "Terima kasih, jawaban Anda sudah dikirim.",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(Alert, {
    tipe: risiko.length ? 'peringatan' : 'info',
    judul: risiko.length ? 'Anda berisiko pada:' : 'Risiko rendah',
    pesan: risiko.length ? '' : 'Tidak ditemukan risiko dari jawaban Anda.',
    style: {
      width: '100%'
    }
  }, risiko.length > 0 && /*#__PURE__*/React.createElement(Bullets, {
    items: risiko
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(SectionTitle, null, "Langkah selanjutnya"), /*#__PURE__*/React.createElement(Bullets, {
    items: [/*#__PURE__*/React.createElement("span", null, "Konsultasi dengan ", /*#__PURE__*/React.createElement("b", null, "dokter"), " di FKTP Anda: ", JKN.peserta.fktp, "."), /*#__PURE__*/React.createElement("span", null, "Pastikan status kepesertaan JKN Anda ", /*#__PURE__*/React.createElement("b", null, "tetap aktif"), "."), 'Info lebih lanjut: BPJS Kesehatan Care Center 165.']
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(SectionTitle, null, "Info Pelaksanaan"), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Nama",
    value: p.nama
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Tanggal Skrining",
    value: "23 November 2026"
  }), /*#__PURE__*/React.createElement(InfoRow, {
    label: "Skrining berikutnya mulai",
    value: "1 Januari 2027"
  })));
}
function ReviewJawaban({
  ui
}) {
  const {
    Button,
    Icon
  } = NSK;
  const s = ui.st.sk;
  return /*#__PURE__*/React.createElement(Screen, {
    judul: "Jawaban Skrining",
    jejak: [...SK_JEJAK, 'Hasil', 'Jawaban'],
    ui: ui,
    help: "hasil",
    footer: /*#__PURE__*/React.createElement(Button, {
      label: "Kembali ke Hasil",
      gaya: "outline",
      onClick: ui.back,
      style: {
        width: '100%'
      }
    })
  }, JKN.kategori.map(([nama,, n], k) => /*#__PURE__*/React.createElement(Card, {
    key: k
  }, /*#__PURE__*/React.createElement(SectionTitle, null, k + 1, ". ", nama), Array.from({
    length: n
  }).map((_, i) => {
    const a = s.jawab[`${k}-${i}`];
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      "data-ann": "",
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        paddingBottom: 12,
        borderBottom: '2px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 16,
        lineHeight: 1.5
      }
    }, JKN.pertanyaan(k, i)), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 18,
        lineHeight: 1.5,
        fontWeight: 700,
        color: a ? 'var(--text-brand)' : 'var(--text-danger)'
      }
    }, a && /*#__PURE__*/React.createElement(Icon, {
      name: "IconCheck",
      style: {
        color: 'var(--text-brand)'
      }
    }), "Jawaban: ", a || 'belum dijawab'));
  }))));
}
Object.assign(window, {
  SkriningAwal,
  DataDiri,
  FormSkrining,
  HasilSkrining,
  ReviewJawaban
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-jkn/ScreensSkrining.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-jkn/kit.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Shared kit: data, phone frame, annotation overlay, screen layout, overlay host.
const DS = window.MobileJKNRedesignDesignSystem_9343b4;
const {
  TopAppBar,
  Icon,
  Button,
  BottomSheet,
  Dialog,
  OverlayMemuat
} = DS;
const SCREEN_W = 411,
  SCREEN_H = 914; // 1080×2400 px @ 2,625 px/dp
const dpToMm = dp => dp * 2.625 / 16.5;
const fmt = (n, d = 1) => n.toFixed(d).replace('.', ',');
const JKN = {
  peserta: {
    nama: 'Siti Rahayu',
    nomor: '0001234567890',
    nik: '3573••••••••0001',
    lahir: '12 Maret 1970',
    jk: 'Perempuan',
    fktp: 'Puskesmas Contoh',
    alamat: 'Jl. Contoh No. 1, Malang',
    telp: '(0341) 000000'
  },
  keluarga: [{
    nama: 'Siti Rahayu',
    nomor: '0001234567890',
    hubungan: 'Peserta (Istri)',
    jenis: 'Pekerja Penerima Upah (PPU)',
    lahir: '12 Maret 1970',
    fktp: 'Puskesmas Contoh',
    kelas: 'Kelas 1',
    aktif: true,
    terdaftar: true
  }, {
    nama: 'Budi Santoso',
    nomor: '0001234567891',
    hubungan: 'Suami',
    jenis: 'Pekerja Penerima Upah (PPU)',
    lahir: '3 Juni 1967',
    fktp: 'Puskesmas Contoh',
    kelas: 'Kelas 1',
    aktif: true,
    terdaftar: true
  }, {
    nama: 'Rina Santoso',
    nomor: '0001234567892',
    hubungan: 'Anak',
    jenis: 'Pekerja Penerima Upah (PPU)',
    lahir: '20 Januari 1998',
    fktp: 'Puskesmas Contoh',
    kelas: 'Kelas 1',
    aktif: true,
    terdaftar: true
  }, {
    nama: 'Agus Santoso',
    nomor: '0001234567893',
    hubungan: 'Anak',
    jenis: 'Peserta Mandiri (PBPU)',
    lahir: '8 Agustus 2001',
    fktp: 'Klinik Contoh',
    kelas: 'Kelas 3',
    aktif: false,
    terdaftar: false
  }],
  poli: ['Poli Umum', 'Poli Gigi'],
  tanggal: ['Hari Ini', 'Besok'],
  jadwal: [{
    dokter: 'dr. Contoh Pertama',
    jam: '08.00–10.00',
    buka: true
  }, {
    dokter: 'dr. Contoh Kedua',
    jam: '13.00–15.00',
    buka: false
  }],
  keluhan: ['Demam', 'Batuk dan pilek', 'Sakit tenggorokan', 'Sakit kepala', 'Kontrol rutin'],
  alasanBatal: ['Sudah sembuh', 'Tidak bisa datang', 'Salah memilih jadwal', 'Pindah ke faskes lain'],
  // 11 kategori, 40 pertanyaan (Tabel 4.4 Bab 4). Only Q1 text is confirmed from the source screenshot.
  kategori: [['Hipertensi, Stroke, dan Penyakit Jantung Iskemik', 'tekanan darah tinggi, stroke, penyakit jantung', 6], ['Diabetes Melitus', 'kencing manis', 1], ['Kanker Payudara', '', 5], ['Kanker Leher Rahim (Serviks)', '', 1], ['Kanker Paru', '', 3], ['Kanker Usus Besar (Kolorektal)', '', 1], ['Thalasemia', 'kelainan darah bawaan', 2], ['PPOK', 'penyakit paru obstruktif kronik', 3], ['Tuberkulosis (TBC)', '', 4], ['Hepatitis B', 'radang hati B', 8], ['Hepatitis C', 'radang hati C', 6]]
};
// Confirmed from screenshots SK11/SK15. Others: Tabel 4.4 Bab 4 (Google Doc, not in repo).
JKN.teks = {
  '0-0': 'Apakah Anda pernah dinyatakan menderita penyakit Hipertensi (tekanan darah tinggi) dan/atau Diabetes Melitus (kencing manis)?',
  '0-1': 'Apakah Anda pernah dinyatakan menderita penyakit Kardiovaskular (Stroke, Jantung, Pembuluh Darah, dan penyakit Ginjal)?'
};
JKN.pertanyaan = (k, i) => JKN.teks[`${k}-${i}`] || `[Pertanyaan ${i + 1} kategori ${JKN.kategori[k][0]} — salin teks dari Tabel 4.4 Bab 4]`;
const HELP = {
  beranda: ['Tekan "Ambil Antrean" untuk mendaftar ke faskes.', 'Tekan kotak menu untuk membuka layanan.', 'Menu lain ada di "Menu Lainnya".'],
  menu: ['Menu dikelompokkan sesuai kebutuhan.', 'Tekan "Cari layanan" untuk melihat semua menu dari A sampai Z.'],
  formulir: ['Isi kolom dari atas ke bawah.', 'Setiap kolom dipilih dengan menekan, tanpa mengetik.', 'Pilih jadwal yang berstatus Buka.', 'Tekan "Simpan" untuk mendapat nomor antrean.'],
  karcis: ['Tunjukkan nomor antrean di loket faskes.', 'Sisa Antrean = jumlah orang sebelum Anda.', '"Belum tersedia" berarti poli belum mulai melayani.'],
  peserta: ['Status Aktif berarti kartu dapat dipakai berobat.', 'Pilih "Satu Kartu Keluarga" untuk melihat semua anggota keluarga.', 'Jika data tidak sesuai, datang ke Kantor Cabang dengan KTP dan Kartu Keluarga.'],
  skrining: ['Skrining = pemeriksaan awal risiko penyakit lewat pertanyaan.', 'Skrining dilakukan satu kali setiap tahun.', 'Jawab semua pertanyaan dengan Ya atau Tidak.'],
  datadiri: ['IMT (Indeks Massa Tubuh) dihitung otomatis dari berat dan tinggi badan.', 'Tekan kolom berat atau tinggi, lalu tekan tombol + atau −.'],
  hasil: ['Hasil menunjukkan risiko, bukan diagnosis.', 'Konsultasikan hasil dengan dokter di FKTP Anda.']
};

// ── Annotation overlay: measures every button and [data-ann] element in dp + mm.
function Annotator({
  rootRef,
  on,
  scale
}) {
  const [boxes, setBoxes] = React.useState([]);
  React.useEffect(() => {
    if (!on) {
      setBoxes([]);
      return;
    }
    const tick = () => {
      const root = rootRef.current;
      if (!root) return;
      const r0 = root.getBoundingClientRect();
      const out = [];
      root.querySelectorAll('button,[data-ann]').forEach(el => {
        if (el.closest('[data-ann-skip]')) return;
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.bottom < r0.top || r.top > r0.bottom) return;
        const w = r.width / scale,
          h = r.height / scale;
        out.push({
          x: (r.left - r0.left) / scale,
          y: (r.top - r0.top) / scale,
          w,
          h,
          btn: el.tagName === 'BUTTON',
          ok: el.tagName !== 'BUTTON' || w >= 87.5 && h >= 87.5
        });
      });
      setBoxes(out);
    };
    tick();
    const id = setInterval(tick, 350);
    return () => clearInterval(id);
  }, [on, scale]);
  if (!on) return null;
  return /*#__PURE__*/React.createElement("div", {
    "data-ann-skip": "",
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 50
    }
  }, boxes.map((b, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'absolute',
      left: b.x,
      top: b.y,
      width: b.w,
      height: b.h,
      outline: `1px dashed ${b.ok ? b.btn ? '#E0367A' : '#7A4BE0' : '#FF2D00'}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      transform: 'translateY(-100%)',
      background: b.ok ? b.btn ? '#E0367A' : '#7A4BE0' : '#FF2D00',
      color: '#fff',
      font: '600 9px/12px ui-monospace,Menlo,monospace',
      padding: '0 3px',
      whiteSpace: 'nowrap',
      borderRadius: 2
    }
  }, Math.round(b.w), "\xD7", Math.round(b.h), " dp \xB7 ", fmt(dpToMm(b.w)), "\xD7", fmt(dpToMm(b.h)), " mm"))));
}

// ── Phone frame (411×914 dp) with status bar and overlay host.
function Phone({
  children,
  layer,
  ann,
  scale,
  onInspect
}) {
  const ref = React.useRef(null);
  const move = e => {
    if (!ann || !onInspect) return;
    const el = e.target;
    if (!el || el === ref.current) return;
    const r = el.getBoundingClientRect(),
      cs = getComputedStyle(el);
    onInspect({
      tag: el.tagName.toLowerCase(),
      text: (el.innerText || '').trim().slice(0, 40),
      w: r.width / scale,
      h: r.height / scale,
      fs: cs.fontSize,
      lh: cs.lineHeight,
      fw: cs.fontWeight,
      color: cs.color,
      bg: cs.backgroundColor,
      pad: cs.padding,
      radius: cs.borderRadius
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: SCREEN_W + 24,
      height: SCREEN_H + 24,
      padding: 12,
      borderRadius: 48,
      background: '#1B1F23',
      boxShadow: '0 20px 60px rgba(0,0,0,.25)',
      transform: `scale(${scale})`,
      transformOrigin: 'top left',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: ref,
    onMouseMove: move,
    style: {
      position: 'relative',
      width: SCREEN_W,
      height: SCREEN_H,
      borderRadius: 36,
      overflow: 'hidden',
      background: 'var(--bg-page)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-ann-skip": "",
    style: {
      height: 32,
      flexShrink: 0,
      background: 'var(--bg-surface)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "09.41"), /*#__PURE__*/React.createElement("span", null, "100%")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      position: 'relative',
      display: 'flex',
      flexDirection: 'column'
    }
  }, children), layer, /*#__PURE__*/React.createElement(Annotator, {
    rootRef: ref,
    on: ann,
    scale: scale
  })));
}

// ── Inner page layout: Top App Bar (Kembali + Bantuan + breadcrumb + judul), scrolling body, optional fixed footer.
function Screen({
  judul,
  jejak,
  ui,
  help,
  children,
  footer,
  bodyRef
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TopAppBar, {
    judul: judul,
    jejak: jejak,
    onKembali: ui.back,
    onBantuan: () => ui.help(help),
    style: {
      width: '100%',
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    ref: bodyRef,
    style: {
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      padding: '24px 24px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    "data-ann": "",
    style: {
      flexShrink: 0,
      background: 'var(--bg-surface)',
      borderTop: '2px solid var(--border-subtle)',
      padding: '16px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, footer));
}

// Overlay host: scrim + bottom sheet / dialog / loading.
function Layer({
  layer
}) {
  if (!layer) return null;
  const scrim = /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--bg-scrim)',
      opacity: 0.6
    }
  });
  if (layer.type === 'loading') return /*#__PURE__*/React.createElement(OverlayMemuat, {
    judul: layer.judul,
    pesan: layer.pesan,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      zIndex: 40
    }
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 40,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: layer.type === 'sheet' ? 'flex-end' : 'center',
      alignItems: 'center'
    }
  }, scrim, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxHeight: layer.type === 'sheet' ? '88%' : '94%',
      overflowY: 'auto',
      width: layer.type === 'sheet' ? '100%' : 'auto',
      borderRadius: layer.type === 'sheet' ? '24px 24px 0 0' : 16
    }
  }, layer.type === 'sheet' && /*#__PURE__*/React.createElement(BottomSheet, _extends({}, layer.props, {
    style: {
      width: '100%'
    }
  })), layer.type === 'dialog' && /*#__PURE__*/React.createElement(Dialog, layer.props)));
}
function Bullets({
  items,
  size = 16
}) {
  return /*#__PURE__*/React.createElement("ul", {
    "data-ann": "",
    style: {
      margin: 0,
      paddingLeft: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontSize: size,
      lineHeight: 1.5,
      color: 'var(--text-primary)'
    }
  }, items.map((t, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, t)));
}
function Card({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    "data-ann": "",
    style: {
      background: 'var(--bg-surface)',
      borderRadius: 16,
      boxShadow: 'inset 0 0 0 2px var(--border-subtle)',
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      ...style
    }
  }, children);
}
function InfoRow({
  label,
  value
}) {
  return /*#__PURE__*/React.createElement("div", {
    "data-ann": "",
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      lineHeight: 1.5,
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, value));
}
function SectionTitle({
  children
}) {
  return /*#__PURE__*/React.createElement("h2", {
    "data-ann": "",
    style: {
      margin: 0,
      fontSize: 20,
      lineHeight: 1.5,
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, children);
}
function Body({
  children,
  muted
}) {
  return /*#__PURE__*/React.createElement("p", {
    "data-ann": "",
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 1.5,
      color: muted ? 'var(--text-secondary)' : 'var(--text-primary)'
    }
  }, children);
}
Object.assign(window, {
  JKN,
  HELP,
  SCREEN_W,
  SCREEN_H,
  dpToMm,
  fmt,
  Phone,
  Screen,
  Layer,
  Bullets,
  Card,
  InfoRow,
  SectionTitle,
  Body
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-jkn/kit.jsx", error: String((e && e.message) || e) }); }

if (__ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 === undefined) __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 = __ds_scope.__ds_default_components_icons_icon_data_12stud1;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.TombolBeranda = __ds_scope.TombolBeranda;

__ds_ns.TombolKembali = __ds_scope.TombolKembali;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.BadgeStatus = __ds_scope.BadgeStatus;

__ds_ns.IndikatorProgres = __ds_scope.IndikatorProgres;

__ds_ns.KartuPeserta = __ds_scope.KartuPeserta;

__ds_ns.Langkah = __ds_scope.Langkah;

__ds_ns.StepperLayanan = __ds_scope.StepperLayanan;

__ds_ns.DropdownField = __ds_scope.DropdownField;

__ds_ns.PilihanJawaban = __ds_scope.PilihanJawaban;

__ds_ns.SearchField = __ds_scope.SearchField;

__ds_ns.TextField = __ds_scope.TextField;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.BottomNavigation = __ds_scope.BottomNavigation;

__ds_ns.ItemNavigasiBawah = __ds_scope.ItemNavigasiBawah;

__ds_ns.MenuTile = __ds_scope.MenuTile;

__ds_ns.TopAppBar = __ds_scope.TopAppBar;

__ds_ns.BottomSheet = __ds_scope.BottomSheet;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.OpsiDaftar = __ds_scope.OpsiDaftar;

__ds_ns.OverlayMemuat = __ds_scope.OverlayMemuat;

})();
