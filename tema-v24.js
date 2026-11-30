// RUMAHKU tema v12 (Beranda bergaya aplikasi perjalanan) — dulu v4 — menu cepat & ikon warna bergaya aplikasi perjalanan.
// Hanya menambah tampilan; semua aksi memakai tombol asli aplikasi (fitur & data tidak berubah).
(function () {
  var S = function (body, tone) { return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">' + body.replace(/T/g, tone) + '</svg>' }
  // ikon dua warna: warna utama + nada muda (T)
  var I = {
    peta: ['#e8202a', '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20Z" fill="T"/><path d="M9 4v13.5M15 6.5V20" stroke="currentColor" stroke-width="1.6"/><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'],
    beranda: ['#007cff', '<path d="M3 11 12 4l9 7v8.5a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H4.5A1.5 1.5 0 0 1 3 19.5Z" fill="T"/><path d="M9 21v-6h6v6" fill="currentColor"/><path d="m2 11.5 10-8 10 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'],
    keuangan: ['#00a651', '<rect x="2.5" y="5.5" width="19" height="14" rx="3" fill="T"/><path d="M15 11h6.5v5H15a2.5 2.5 0 0 1 0-5Z" fill="currentColor"/><circle cx="15.5" cy="13.5" r="1" fill="#fff"/><path d="M5 5.5 15 3l1 2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'],
    statistik: ['#7b4dff', '<rect x="3" y="3" width="18" height="18" rx="4" fill="T"/><rect x="6.5" y="12" width="2.6" height="5.5" rx="1.3" fill="currentColor"/><rect x="10.7" y="8" width="2.6" height="9.5" rx="1.3" fill="currentColor"/><rect x="14.9" y="5.5" width="2.6" height="12" rx="1.3" fill="currentColor"/>'],
    anggaran: ['#ff7a00', '<circle cx="12" cy="12" r="9.5" fill="T"/><circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/>'],
    rencana: ['#e8202a', '<path d="M5 3v18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6 4h12l-2.5 4L18 12H6Z" fill="T"/><path d="M6 4h12l-2.5 4L18 12H6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'],
    tabungan: ['#ff4f9a', '<ellipse cx="11.5" cy="13" rx="8.5" ry="6.5" fill="T"/><path d="M6 18.5v2.5M16 18.5v2.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="15" cy="11.5" r="1.1" fill="currentColor"/><path d="M9 7.5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="11" cy="3.8" r="1.8" fill="currentColor"/>'],
    sedekah: ['#00a19a', '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" fill="T"/><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 11.5h5M12 9v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'],
    kalender: ['#007cff', '<rect x="3" y="5" width="18" height="16" rx="3" fill="T"/><path d="M3 9.5h18" stroke="currentColor" stroke-width="2"/><path d="M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="7" y="13" width="3.5" height="3.5" rx="1" fill="currentColor"/>'],
    ngaji: ['#00a651', '<path d="M12 6.5C9.5 4.5 6 4.5 3 5.5v13c3-1 6.5-1 9 1 2.5-2 6-2 9-1v-13c-3-1-6.5-1-9 1Z" fill="T"/><path d="M12 6.5v13" stroke="currentColor" stroke-width="1.8"/><path d="M12 6.5C9.5 4.5 6 4.5 3 5.5v13c3-1 6.5-1 9 1 2.5-2 6-2 9-1v-13c-3-1-6.5-1-9 1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'],
    cctv: ['#4b4d54', '<path d="M3 7.5 15 4l2 6-12 3.5Z" fill="T"/><path d="M3 7.5 15 4l2 6-12 3.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M11 12.5 12 16H7.5M4 14v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="18.5" cy="6" r="2" fill="#e8202a"/>'],
    tagihan: ['#ff7a00', '<path d="M5 3h14v18l-2.3-1.6L14.3 21 12 19.4 9.7 21l-2.4-1.6L5 21Z" fill="T"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'],
    laporan: ['#7b4dff', '<path d="M6 2.5h8l4.5 4.5v14.5H6Z" fill="T"/><path d="M14 2.5V7h4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 17v-3M12 17v-5M15 17v-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'],
    riwayat: ['#4b4d54', '<circle cx="12" cy="12" r="9" fill="T"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'],
    pengaturan: ['#4b4d54', '<circle cx="12" cy="12" r="9" fill="T"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'],
    masuk: ['#00a651', '<circle cx="12" cy="12" r="9.5" fill="T"/><path d="M12 6.5v10M7.5 12.5 12 17l4.5-4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'],
    keluar: ['#e8202a', '<circle cx="12" cy="12" r="9.5" fill="T"/><path d="M12 17.5v-10M7.5 11.5 12 7l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'],
    lainnya: ['#007cff', '<rect x="3" y="3" width="8" height="8" rx="2.5" fill="currentColor"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="T"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="T"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="currentColor"/>'],
  }
  var TONE = { '#007cff': '#b9dbff', '#00a651': '#b6ecce', '#7b4dff': '#d9cdff', '#ff7a00': '#ffd7ad', '#e8202a': '#ffc4c6', '#ff4f9a': '#ffc9e0', '#00a19a': '#b3ebe8', '#4b4d54': '#d5d7de' }
  function icon(k) { var d = I[k]; if (!d) return ''; return '<span class="tk-ic" style="color:' + d[0] + ';--tk-bg:' + d[0] + '1a">' + S(d[1], TONE[d[0]]) + '</span>' }
  var KEY = { 'Beranda': 'beranda', 'Keuangan': 'keuangan', 'Statistik': 'statistik', 'Anggaran': 'anggaran', 'Rencana Kita': 'rencana', 'Tabungan': 'tabungan', 'Sedekah Kita': 'sedekah', 'Kalender': 'kalender', 'Ngaji': 'ngaji', 'CCTV Jalan Demak': 'cctv', 'Tagihan': 'tagihan', 'Laporan': 'laporan', 'Riwayat Aktivitas': 'riwayat', 'Pengaturan': 'pengaturan', 'Lainnya': 'lainnya' }
  var TOOLS = [['masuk', 'Pemasukan', '.hx-btn.in'], ['keluar', 'Pengeluaran', '.hx-btn.out'], ['tagihan', 'Tagihan', 'Tagihan'], ['tabungan', 'Tabungan', 'Tabungan'], ['sedekah', 'Sedekah', 'Sedekah Kita'], ['rencana', 'Rencana', 'Rencana Kita'], ['anggaran', 'Anggaran', 'Anggaran'], ['ngaji', 'Ngaji', 'Ngaji'], ['cctv', 'CCTV', 'CCTV Jalan Demak'], ['laporan', 'Laporan', 'Laporan']]
  function label(b) { var t = ''; b.childNodes.forEach(function (n) { if (n.nodeType === 3) t += n.textContent }); return t.trim() }
  function go(target) {
    if (target === 'Peta Jalan') { openPeta(); return }
    if (target.charAt(0) === '.') { var x = document.querySelector(target); if (x) x.click(); return }
    var b = Array.prototype.find.call(document.querySelectorAll('.side .navlink, .navlink'), function (n) { return label(n) === target })
    if (b) b.click()
  }
  function tagNav() {
    document.querySelectorAll('.navlink, .bnav > button:not(.bnav-add)').forEach(function (b) {
      var k = KEY[label(b)]; if (!k || b.dataset.tk === k) return
      b.dataset.tk = k
      var old = b.querySelector('.tk-ic'); if (old) old.remove()
      b.insertAdjacentHTML('afterbegin', icon(k))
    })
  }
  // ===== Beranda bergaya aplikasi perjalanan (v11): kepala biru, 4 ubin besar, baris ikon, kartu saldo =====
  // Ilustrasi ikon bergaya 3D buatan sendiri (gradasi + kilap + bayangan), bukan aset aplikasi lain.
  var GN = 0
  function g3(stops) { var id = 'tkg' + (++GN); return { id: id, def: '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + stops.map(function (s, i) { return '<stop offset="' + (i / (stops.length - 1)) + '" stop-color="' + s + '"/>' }).join('') + '</linearGradient>' } }
  function art(build) {
    var defs = [], body = build(function (a, b, c) { var x = g3(c ? [a, b, c] : [a, b]); defs.push(x.def); return 'url(#' + x.id + ')' })
    return '<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><defs>' + defs.join('') + '</defs>' +
      '<circle cx="32" cy="32" r="29" fill="#e9f2ff"/><ellipse cx="32" cy="55" rx="17" ry="3.2" fill="#0b3a7a" opacity=".14"/>' + body + '</svg>'
  }
  var ART = {
    masuk: function () { return art(function (G) { return '<rect x="11" y="20" width="40" height="29" rx="7" fill="' + G('#3ddc84', '#0a9b55') + '"/><rect x="11" y="20" width="40" height="7" rx="3.5" fill="#fff" opacity=".22"/><path d="M36 30h16v12H36a6 6 0 0 1 0-12Z" fill="' + G('#0c8a4c', '#066b39') + '"/><circle cx="38" cy="36" r="2.4" fill="#fff"/><circle cx="24" cy="15" r="9" fill="' + G('#ffe066', '#f5a300') + '"/><path d="M24 10v9m-3.5-3.5L24 19l3.5-3.5" fill="none" stroke="#a05f00" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' }) },
    keluar: function () { return art(function (G) { return '<path d="M15 24h34l-3 25a4 4 0 0 1-4 3.5H22a4 4 0 0 1-4-3.5Z" fill="' + G('#ff8a5c', '#e8202a') + '"/><path d="M15 24h34l-.5 5h-33Z" fill="#fff" opacity=".25"/><path d="M24 26v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#b3121b" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="27" r="2" fill="#8c0d14"/><circle cx="40" cy="27" r="2" fill="#8c0d14"/><path d="M27 40h10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>' }) },
    tabungan: function () { return art(function (G) { return '<ellipse cx="31" cy="36" rx="19" ry="14" fill="' + G('#ffb3d1', '#ff4f9a') + '"/><ellipse cx="27" cy="29" rx="10" ry="4" fill="#fff" opacity=".35"/><path d="M20 47v5M40 47v5" stroke="#d6337a" stroke-width="4" stroke-linecap="round"/><circle cx="41" cy="33" r="1.8" fill="#7a1240"/><path d="M48 36h4" stroke="#d6337a" stroke-width="4" stroke-linecap="round"/><path d="M22 24l-2-6 6 3" fill="#ff76ad"/><rect x="26" y="14" width="11" height="4" rx="2" fill="#7a1240"/><circle cx="31.5" cy="10" r="5" fill="' + G('#ffe066', '#f5a300') + '"/>' }) },
    tagihan: function () { return art(function (G) { return '<path d="M17 10h30v42l-5-3-5 3-5-3-5 3-5-3-5 3Z" fill="' + G('#ffffff', '#dce9ff') + '" stroke="#b9d2f5" stroke-width="1.2"/><rect x="22" y="17" width="20" height="4" rx="2" fill="#007cff"/><rect x="22" y="26" width="20" height="3" rx="1.5" fill="#9cc4f7"/><rect x="22" y="33" width="13" height="3" rx="1.5" fill="#9cc4f7"/><circle cx="44" cy="42" r="9" fill="' + G('#ffe066', '#f5a300') + '"/><path d="M44 37v10M41 39.5h4.5a2 2 0 0 1 0 4h-3a2 2 0 0 0 0 4H47" fill="none" stroke="#a05f00" stroke-width="1.8" stroke-linecap="round"/>' }) },
    keuangan: function () { return art(function (G) { return '<rect x="10" y="17" width="44" height="30" rx="6" fill="' + G('#4aa3ff', '#0064d2') + '"/><rect x="10" y="23" width="44" height="6" fill="#0a2f6b" opacity=".55"/><rect x="15" y="35" width="13" height="7" rx="2" fill="' + G('#ffe066', '#f5a300') + '"/><circle cx="43" cy="39" r="4" fill="#ff5a5f" opacity=".9"/><circle cx="48" cy="39" r="4" fill="#ffb300" opacity=".9"/><rect x="10" y="17" width="44" height="5" rx="2.5" fill="#fff" opacity=".2"/>' }) },
    anggaran: function () { return art(function (G) { return '<circle cx="31" cy="33" r="19" fill="' + G('#ffffff', '#e3ecf9') + '"/><circle cx="31" cy="33" r="14" fill="' + G('#ff6b6b', '#e8202a') + '"/><circle cx="31" cy="33" r="9" fill="#fff"/><circle cx="31" cy="33" r="4.5" fill="#e8202a"/><path d="M31 33 49 14" stroke="#4b4d54" stroke-width="2.6" stroke-linecap="round"/><path d="M46 11l6 1-1 6-4-1Z" fill="' + G('#ffe066', '#f5a300') + '"/>' }) },
    statistik: function () { return art(function (G) { return '<rect x="13" y="34" width="9" height="16" rx="3" fill="' + G('#b39bff', '#7b4dff') + '"/><rect x="27" y="24" width="9" height="26" rx="3" fill="' + G('#6fb6ff', '#007cff') + '"/><rect x="41" y="14" width="9" height="36" rx="3" fill="' + G('#3ddc84', '#0a9b55') + '"/><path d="M12 30 25 20l9 5 15-13" fill="none" stroke="#ffb300" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' }) },
    rencana: function () { return art(function (G) { return '<rect x="17" y="10" width="4" height="42" rx="2" fill="' + G('#8a8f99', '#4b4d54') + '"/><path d="M21 12h26l-6 9 6 9H21Z" fill="' + G('#ff6b6b', '#d4111c') + '"/><path d="M21 12h26l-1.6 2.4H21Z" fill="#fff" opacity=".35"/><ellipse cx="19" cy="52" rx="8" ry="2.5" fill="#4b4d54" opacity=".5"/>' }) },
    sedekah: function () { return art(function (G) { return '<path d="M32 50S13 39 13 25a10 10 0 0 1 19-4.5A10 10 0 0 1 51 25c0 14-19 25-19 25Z" fill="' + G('#4fe0d6', '#00a19a') + '"/><ellipse cx="24" cy="24" rx="5" ry="3" fill="#fff" opacity=".4"/><path d="M26 33h12M32 27v12" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>' }) },
    kalender: function () { return art(function (G) { return '<rect x="12" y="15" width="40" height="36" rx="7" fill="' + G('#ffffff', '#e3ecf9') + '" stroke="#c8daf3" stroke-width="1.2"/><path d="M12 22a7 7 0 0 1 7-7h26a7 7 0 0 1 7 7v4H12Z" fill="' + G('#4aa3ff', '#0064d2') + '"/><rect x="21" y="10" width="4" height="9" rx="2" fill="#4b4d54"/><rect x="39" y="10" width="4" height="9" rx="2" fill="#4b4d54"/><text x="32" y="45" text-anchor="middle" font-family="Nunito Sans,Arial" font-weight="800" font-size="15" fill="#0064d2">28</text>' }) },
    ngaji: function () { return art(function (G) { return '<path d="M32 19c-6-5-14-5-21-3v31c7-2 15-2 21 3Z" fill="' + G('#3ddc84', '#0a9b55') + '"/><path d="M32 19c6-5 14-5 21-3v31c-7-2-15-2-21 3Z" fill="' + G('#2bc574', '#087a42') + '"/><path d="M32 19v31" stroke="#05582f" stroke-width="1.6"/><path d="M17 24c4-1 8-1 11 1M17 30c4-1 8-1 11 1M36 25c3-2 7-2 11-1M36 31c3-2 7-2 11-1" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><circle cx="44" cy="12" r="4" fill="' + G('#ffe066', '#f5a300') + '"/>' }) },
    cctv: function () { return art(function (G) { return '<path d="M10 22 40 13l5 15-30 9Z" fill="' + G('#ffffff', '#d5dbe6') + '" stroke="#b7c0cf" stroke-width="1.2"/><path d="M40 13l9-2 4 14-8 3Z" fill="' + G('#5a6070', '#2d3038') + '"/><circle cx="49" cy="18" r="2.2" fill="#4aa3ff"/><circle cx="18" cy="26" r="1.8" fill="#e8202a"/><path d="M26 34l3 9H18M14 37v14" stroke="#5a6070" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' }) },
    laporan: function () { return art(function (G) { return '<path d="M16 9h22l10 10v35H16Z" fill="' + G('#ffffff', '#e3ecf9') + '" stroke="#c8daf3" stroke-width="1.2"/><path d="M38 9v10h10Z" fill="#b9d2f5"/><rect x="21" y="38" width="5" height="9" rx="1.5" fill="#7b4dff"/><rect x="29.5" y="31" width="5" height="16" rx="1.5" fill="#007cff"/><rect x="38" y="35" width="5" height="12" rx="1.5" fill="#0a9b55"/><rect x="21" y="18" width="13" height="3" rx="1.5" fill="#9cc4f7"/><rect x="21" y="24" width="20" height="3" rx="1.5" fill="#9cc4f7"/>' }) },
    peta: function () { return art(function (G) { return '<path d="M10 18l14-5 16 5 14-5v32l-14 5-16-5-14 5Z" fill="' + G('#ffffff', '#dce9ff') + '" stroke="#b9d2f5" stroke-width="1.2"/><path d="M24 13v32M40 18v32" stroke="#b9d2f5" stroke-width="1.5"/><path d="M14 38c6-4 10 2 16-3s10-9 18-5" fill="none" stroke="#007cff" stroke-width="3" stroke-linecap="round"/><path d="M44 10a7 7 0 0 1 7 7c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 7-7Z" fill="' + G('#ff6b6b', '#e8202a') + '"/><circle cx="44" cy="17" r="2.6" fill="#fff"/>' }) },
    rumah: function () { return art(function (G) { return '<path d="M12 30 32 13l20 17v20a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3Z" fill="' + G('#ffffff', '#dce9ff') + '" stroke="#b9d2f5" stroke-width="1.2"/><path d="M9 31 32 11l23 20" fill="none" stroke="' + G('#4aa3ff', '#0064d2') + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="27" y="36" width="10" height="17" rx="2" fill="' + G('#3ddc84', '#0a9b55') + '"/><rect x="17" y="34" width="7" height="7" rx="1.5" fill="#9cc4f7"/><rect x="40" y="34" width="7" height="7" rx="1.5" fill="#9cc4f7"/>' }) },
    kantor: function () { return art(function (G) { return '<rect x="14" y="14" width="36" height="39" rx="3" fill="' + G('#ffffff', '#dce9ff') + '" stroke="#b9d2f5" stroke-width="1.2"/><path d="M11 16 32 8l21 8Z" fill="' + G('#4aa3ff', '#0064d2') + '"/>' + [20, 29, 38].map(function (y) { return [19, 29.5, 40].map(function (x) { return '<rect x="' + x + '" y="' + y + '" width="5" height="6" rx="1" fill="#9cc4f7"/>' }).join('') }).join('') + '<rect x="28" y="44" width="8" height="9" rx="1.5" fill="' + G('#ffe066', '#f5a300') + '"/>' }) },
    riwayat: function () { return art(function (G) { return '<circle cx="32" cy="32" r="19" fill="' + G('#6fb6ff', '#0064d2') + '"/><circle cx="32" cy="32" r="14.5" fill="#fff"/><path d="M32 23v10l7 4" fill="none" stroke="#0064d2" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="25" cy="19" rx="6" ry="2.5" fill="#fff" opacity=".35"/>' }) }
  }
  var BIG = [['masuk', 'Pemasukan', '.hx-btn.in'], ['keluar', 'Pengeluaran', '.hx-btn.out'], ['tabungan', 'Tabungan', 'Tabungan'], ['tagihan', 'Tagihan', 'Tagihan']]
  var ROW = [['keuangan', 'Keuangan', 'Keuangan'], ['anggaran', 'Anggaran', 'Anggaran'], ['statistik', 'Statistik', 'Statistik'], ['rencana', 'Rencana Kita', 'Rencana Kita'], ['sedekah', 'Sedekah Kita', 'Sedekah Kita'], ['kalender', 'Kalender', 'Kalender'], ['ngaji', 'Ngaji', 'Ngaji'], ['cctv', 'CCTV Demak', 'CCTV Jalan Demak'], ['peta', 'Peta Jalan', 'Peta Jalan'], ['laporan', 'Laporan', 'Laporan'], ['riwayat', 'Riwayat', 'Riwayat Aktivitas']]
  var ALL = BIG.concat(ROW)
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function search() {
    var bar = document.querySelector('.topbar-in'); if (!bar) return
    var on = !!document.querySelector('.hero-wrap') && !document.documentElement.classList.contains('tk-page-on')
    document.documentElement.classList.toggle('tk-home-on', on)
    var box = bar.querySelector('.tk-search')
    if (!on) { if (box) box.remove(); return }
    if (box) return
    box = document.createElement('div'); box.className = 'tk-search'
    box.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m16.5 16.5 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<input type="search" placeholder="Cari menu…" aria-label="Cari menu" autocomplete="off"><div class="tk-sug" role="listbox" hidden></div>'
    var inp = box.querySelector('input'), sug = box.querySelector('.tk-sug')
    var show = function () {
      var q = inp.value.trim().toLowerCase(), hit = q ? ALL.filter(function (t) { return t[1].toLowerCase().indexOf(q) >= 0 || t[2].toLowerCase().indexOf(q) >= 0 }) : []
      sug.innerHTML = hit.map(function (t) { return '<button type="button" role="option" data-t="' + esc(t[2]) + '">' + esc(t[1]) + '</button>' }).join('') || (q ? '<p>Menu tidak ditemukan</p>' : '')
      sug.hidden = !q
    }
    inp.addEventListener('input', show)
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var f = sug.querySelector('button'); if (f) f.click() } if (e.key === 'Escape') { inp.value = ''; show(); inp.blur() } })
    sug.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; inp.value = ''; show(); go(b.dataset.t) })
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) sug.hidden = true })
    var h1 = bar.querySelector('h1'); (h1 || bar.firstChild).insertAdjacentElement('afterend', box)
  }
  function home() {
    var hero = document.querySelector('.hero-wrap'); if (!hero) return
    var old = document.querySelector('.tk-menu'); if (old) old.remove()
    if (document.querySelector('.tk-home')) return
    var el = document.createElement('section'); el.className = 'tk-home'; el.setAttribute('aria-label', 'Menu utama')
    el.innerHTML = '<div class="tk-big">' + BIG.map(function (t, i) { return '<button type="button" data-t="' + esc(t[2]) + '">' + ART[t[0]]() + '<b>' + t[1] + '</b></button>' }).join('') + '</div>' +
      '<div class="tk-row-wrap"><nav class="tk-row" aria-label="Fitur lainnya">' + ROW.map(function (t) { return '<button type="button" data-t="' + esc(t[2]) + '">' + ART[t[0]]() + '<span>' + t[1] + '</span></button>' }).join('') + '</nav>' +
      '<button type="button" class="tk-all" aria-expanded="false"><i></i><i></i><i></i><i></i><span>Lihat semua</span></button></div>' +
      '<div class="tk-cards" aria-label="Saldo">' +
      '<button type="button" class="tk-card c1" data-t="Keuangan"><small>Saldo Ayah</small><b data-v="ayah">–</b><em>Lihat rincian</em></button>' +
      '<button type="button" class="tk-card c2" data-t="Keuangan"><small>Total Saldo</small><b data-v="total">–</b><span class="tk-mo"><span data-v="in"></span><span data-v="out"></span></span><em>Lihat keuangan</em></button>' +
      '<button type="button" class="tk-card c3" data-t="Keuangan"><small>Saldo Ibu</small><b data-v="ibu">–</b><em>Lihat rincian</em></button></div>'
    el.addEventListener('click', function (e) {
      var all = e.target.closest('.tk-all')
      if (all) { var open = el.classList.toggle('all'); all.setAttribute('aria-expanded', open ? 'true' : 'false'); all.querySelector('span').textContent = open ? 'Tutup' : 'Lihat semua'; return }
      var b = e.target.closest('[data-t]'); if (b) go(b.dataset.t)
    })
    hero.insertAdjacentElement('beforebegin', el)
    var tag = document.createElement('p'); tag.className = 'tk-tag'; tag.textContent = 'RUMAHKU · Satu aplikasi untuk keluargamu.'
    el.insertAdjacentElement('afterend', tag)
  }
  var busy = false
  // logo baru: ganti gambar logo lama di seluruh aplikasi
  function logo() {
    document.querySelectorAll('img[src*="logo.webp"], img[src*="logo.png"]').forEach(function (im) {
      if (!/logo-v2/.test(im.src)) { im.src = im.src.replace(/logo\.(webp|png)/, 'logo-v2.$1') }
    })
  }
  // Saldo Ibu dihitung dengan rumus yang sama dengan aplikasi (saldo awal + transaksi setelah titik awal)
  var cacheKey = '', ibuVal = null, cacheAt = 0
  function ibuSaldo() {
    try {
      var k = Object.keys(localStorage).find(function (x) { return x.indexOf('rk_data_') === 0 }); if (!k) return null
      var raw = localStorage.getItem(k); var key = raw.length + ':' + raw.slice(0, 40)
      if (key === cacheKey && Date.now() - cacheAt < 4000) return ibuVal
      cacheAt = Date.now()
      var d = JSON.parse(raw).raw, acc = Object.values(d.accounts || {}).filter(function (a) { return a.tag === 'ibu' && !a.archived && !a._hapus })
      if (!acc.length) return null
      var txs = Object.values(d.tx || {}), total = 0
      acc.forEach(function (a) {
        var bal = +a.opening || 0
        txs.forEach(function (t) {
          if (t.deleted || t.status !== 'done' || t.fund === 'sisih') return
          if (t.date < a.openDate || (t.date === a.openDate && a.anchorAt && t.createdAt <= a.anchorAt)) return
          var amt = +t.amount || 0
          if (t.type === 'in' && t.account === a.id) bal += amt
          else if ((t.type === 'out' || t.type === 'save') && t.account === a.id) bal -= amt
          else if (t.type === 'transfer') { if (t.account === a.id) bal -= amt; if (t.toAccount === a.id) bal += amt }
          else if (t.type === 'withdraw' && t.toAccount === a.id) bal += amt
        })
        total += bal
      })
      cacheKey = key; return (ibuVal = total)
    } catch (e) { return null }
  }
  var rp = function (n) { return (n < 0 ? '\u2212' : '') + 'Rp' + Math.abs(Math.round(n)).toLocaleString('id-ID') }
  function saldoTiles() {
    var tiles = document.querySelectorAll('.sum4 > .sum-tile:not(.tk-ibu)'); if (tiles.length < 2) return
    var lbl = function (t) { var s = t.querySelector(':scope > span'); return s ? s.textContent.trim() : '' }
    var total = Array.prototype.find.call(tiles, function (t) { return /^Saldo Utama$|^Total Saldo$/.test(lbl(t)) })
    var ayah = Array.prototype.find.call(tiles, function (t) { return lbl(t) === 'Saldo Ayah' })
    if (total) { total.classList.add('tk-total'); var sp = total.querySelector(':scope > span'); if (sp.textContent !== 'Total Saldo') sp.textContent = 'Total Saldo' }
    if (ayah) ayah.classList.add('tk-ayah')
    var v = ibuSaldo(), box = document.querySelector('.sum4'), ibu = box.querySelector('.tk-ibu')
    if (v == null) { if (ibu) ibu.remove(); return }
    if (!ibu) {
      ibu = document.createElement('button'); ibu.type = 'button'; ibu.className = 'sum-tile tk-ibu'
      ibu.innerHTML = '<span>Saldo Ibu</span><b class="num"></b>'
      ibu.addEventListener('click', function () { go('Keuangan') })
      ;(ayah || total).insertAdjacentElement('afterend', ibu)
    }
    var b = ibu.querySelector('b'), txt = rp(v); if (b.textContent !== txt) b.textContent = txt
    // keterangan kecil di Total: sisa di luar Ayah & Ibu (Saldo Utama) supaya penjumlahannya jelas
    var num = function (t) { var x = t && t.querySelector(':scope > b'); if (!x) return null; var s = x.textContent, n = +s.replace(/[^0-9]/g, ''); return /[\u2212-]/.test(s) ? -n : n }
    if (total) {
      var tv = num(total), av = ayah ? num(ayah) : 0, cap = total.querySelector('.tk-cap')
      if (tv == null || av == null) return
      var rest = tv - av - v, ct = rest ? '+ Saldo Utama ' + rp(rest) : 'Saldo Ayah + Saldo Ibu'
      if (!cap) { cap = document.createElement('em'); cap.className = 'tk-cap'; total.appendChild(cap) }
      if (cap.textContent !== ct) cap.textContent = ct
    }
  }
  function cards() {
    var el = document.querySelector('.tk-home'); if (!el) return
    var tiles = document.querySelectorAll('.sum4 > .sum-tile')
    var by = function (re) { var t = Array.prototype.find.call(tiles, function (x) { var s = x.querySelector(':scope > span'); return s && re.test(s.textContent.trim()) }); var b = t && t.querySelector(':scope > b'); return b ? b.textContent.trim() : '' }
    var put = function (k, v) { var n = el.querySelector('[data-v="' + k + '"]'); if (n && v && n.textContent !== v) n.textContent = v }
    put('total', by(/^Total Saldo$|^Saldo Utama$/)); put('ayah', by(/^Saldo Ayah$/)); put('ibu', by(/^Saldo Ibu$/))
    var i = by(/^Pemasukan/), o = by(/^Pengeluaran/)
    put('in', i ? 'Masuk ' + i : ''); put('out', o ? 'Keluar ' + o : '')
  }
  // ===== CCTV: video selalu tersambung + situasi lalu lintas langsung (v12) =====
  // Siaran Dishub Demak kadang dipindah ke video baru / dijadikan pribadi. Sebelum diputar, tiap video dicek
  // lewat oEmbed YouTube; kalau tidak bisa diputar, dipakai cadangan. Kalau semua cadangan mati, tampil pesan rapi (bukan layar error).
  var CAM = [
    { re: /semarang|kampus|\[01\]/i, ids: ['m7ApFw7jIQc', 'tuCzMVja0wI', 'zl4NAwe0gHg'] },
    { re: /demak|rumah|\[03\]/i, ids: ['zl4NAwe0gHg', 'tuCzMVja0wI'] }
  ]
  var okCache = {}
  function ytOk(id) {
    if (okCache[id]) return okCache[id]
    okCache[id] = fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id), { credentials: 'omit' })
      .then(function (r) { return r.ok }).catch(function () { return true })   // jaringan gagal: biarkan video asli
    setTimeout(function () { delete okCache[id] }, 10 * 60 * 1000)
    return okCache[id]
  }
  function idOf(src) { var m = /embed\/([\w-]{11})/.exec(src || ''); return m ? m[1] : '' }
  function healCam(card, i) {
    var fr = card.querySelector('.cctv-frame iframe'); if (!fr || fr.dataset.tkChecking) return
    var cur = idOf(fr.src); if (!cur || fr.dataset.tkOk === cur) return
    fr.dataset.tkChecking = '1'
    var title = (card.querySelector('.card-h') || card).textContent
    var conf = CAM.find(function (c) { return c.re.test(title) }) || CAM[i] || CAM[0]
    var used = Array.prototype.map.call(document.querySelectorAll('.cctv .cctv-frame iframe'), function (f) { return f === fr ? '' : idOf(f.src) })
    var list = [cur].concat(conf.ids.filter(function (x) { return x !== cur && used.indexOf(x) < 0 }))
    var k = 0
    var next = function () {
      if (k >= list.length) { fr.dataset.tkChecking = ''; fr.dataset.tkOk = cur; offline(card, fr); return }
      var id = list[k++]
      ytOk(id).then(function (ok) {
        if (!ok) return next()
        fr.dataset.tkChecking = ''; fr.dataset.tkOk = id
        var off = card.querySelector('.tk-cam-off'); if (off) off.remove(); fr.style.display = ''; Array.prototype.forEach.call(card.querySelectorAll('.card-h h2 *'), function (x) { x.style.display = '' })
        if (id !== cur) { fr.dataset.tkOk = id; fr.src = fr.src.replace(cur, id); var a = card.querySelector('.card-h a[href*="youtu"]'); if (a) a.href = 'https://www.youtube.com/watch?v=' + id }
      })
    }
    next()
  }
  function offline(card, fr) {
    fr.style.display = 'none'
    Array.prototype.forEach.call(card.querySelectorAll('.card-h h2 *'), function (x) { if (/^\s*LIVE\s*$/i.test(x.textContent) && !x.children.length) x.style.display = 'none' })
    if (card.querySelector('.tk-cam-off')) return
    var d = document.createElement('div'); d.className = 'tk-cam-off'
    d.innerHTML = '<b>Kamera ini sedang tidak disiarkan</b><span>Dishub Demak sedang memindahkan siaran kamera ini. Lihat peta lalu lintas di bawah untuk kondisi jalan saat ini.</span>'
    fr.parentNode.appendChild(d)
  }
  // Rumah & kantor pengguna (disimpan atas permintaan pengguna 28 Nov 2026)
  var TEMPAT = {
    rumah: { nama: 'Rumah', alamat: 'Cluster Puri Nirwana No. C1, Karangrejo, Wonosalam, Demak', lat: -6.9236, lon: 110.6200, cari: 'Wonosalam Demak' },
    kantor: { nama: 'Kantor', alamat: 'Fakultas Hukum UNISSULA, Jl. Kaligawe Raya Km. 4, Semarang', lat: -6.9550, lon: 110.4585, cari: 'Kaligawe Semarang' }
  }
  var HOME = TEMPAT.rumah.alamat, KAMPUS = 'Fakultas Hukum Universitas Islam Sultan Agung, Jl. Kaligawe Raya Km. 4, Semarang'
  var gdir = function (o, d) { return 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(o) + '&destination=' + encodeURIComponent(d) + '&travelmode=driving' }
  var glalin = function (lat, lon, z) { return 'https://www.google.com/maps/@' + lat + ',' + lon + ',' + z + 'z/data=!5m1!1e1' }
  var gnews = function (q) { return 'https://news.google.com/search?q=' + encodeURIComponent(q) + '&hl=id&gl=ID&ceid=ID:id' }
  // Peta Google Maps sematan (tanpa kunci). Atas permintaan pengguna 30 Nov 2026: tidak memakai Waze.
  var waze = function (lat, lon, z, pin) { return 'https://maps.google.com/maps?' + (pin ? 'q=' : 'll=') + lat + ',' + lon + '&z=' + z + '&t=m&hl=id&output=embed' }
  var MAPS = {
    kampus: gdir(HOME, KAMPUS), pulang: gdir(KAMPUS, HOME),
    lalin: glalin(-6.9350, 110.5450, 12),
    berita: gnews('(banjir OR rob OR macet) (Kaligawe OR Sayung OR Demak OR Wonosalam)')
  }
  var VIEW = { jalur: [-6.9350, 110.5450, 12], rumah: [TEMPAT.rumah.lat, TEMPAT.rumah.lon, 14], kantor: [TEMPAT.kantor.lat, TEMPAT.kantor.lon, 14] }
  var JALUR = [
    ['Pantura Sayung', 'video di atas', ''],
    ['Perempatan Bulusari Sayung', '', 'demakkab-livecctv_66'],
    ['Pantura depan Pasar Buyaran', '', 'demakkab-livecctv_36'],
    ['Pertigaan Jembatan Kracaan', 'masuk kota Demak', 'demakkab-livecctv_34'],
    ['Jl. Pengapon Demak–Dempet', '', 'demakkab-livecctv_9'],
    ['Jl. Pengapon (SMPN 1 Wonosalam)', 'dekat rumah', 'demakkab-livecctv_92']
  ]
  // ===== Semua CCTV dalam satu kisi (HP & web) =====
  var YT = 'https://www.youtube-nocookie.com/embed/'
  // Semua CCTV Dishub Kab. Demak di YouTube (daftar Satu Data Demak + pencarian, 30 Nov 2026). Yang tidak disiarkan otomatis disembunyikan ke daftar ringkas.
  // CCTV Dishub Kab. Demak di YouTube (daftar dari pengguna, 30 Nov 2026).
  // emb:false = pemilik kanal mematikan pemutaran di aplikasi lain → ditampilkan gambar terkini + tombol tonton di YouTube.
  var CAMS = [
    { g: 'jalur', nama: 'Pantura Sayung · arah Semarang', ket: 'Jl. Pantura Sayung, Demak (CCTV 01)', q: 'Jl. Pantura Sayung Demak', yt: ['m7ApFw7jIQc'] },
    { g: 'jalur', nama: 'Pantura Sayung · arah Demak', ket: 'Jl. Pantura Sayung, Demak (CCTV 03)', q: 'Jl. Pantura Sayung Demak', yt: ['FWJXdPvWk_I', 'zl4NAwe0gHg'] },
    { g: 'kota', nama: 'Perempatan Terminal Demak', ket: 'Terminal Bus Demak, Kota Demak', q: 'Terminal Bus Demak', yt: ['4msmRRkyx5Q'], emb: false },
    { g: 'kota', nama: 'Traffic Light Jl. Sultan Fatah Bogorame', ket: 'Jl. Sultan Fatah, Bogorame, Kota Demak', q: 'Bogorame Jl. Sultan Fatah Demak', yt: ['-9v3FFMEwe4'], emb: false },
    { g: 'kota', nama: 'Perempatan Kodim – Apotik K24 (1)', ket: 'Depan Kodim 0716 Demak', q: 'Kodim 0716 Demak', yt: ['iVbB4tRA0sE'], emb: false },
    { g: 'kota', nama: 'Perempatan Kodim – Apotik K24 (2)', ket: 'Depan Kodim 0716 Demak', q: 'Kodim 0716 Demak', yt: ['EZPz-KnMkto'], emb: false }
  ]
  function pickYt(ids, used) {
    var list = ids.filter(function (x) { return used.indexOf(x) < 0 }), k = 0
    return new Promise(function (res) {
      var next = function () { if (k >= list.length) return res(null); var id = list[k++]; ytOk(id).then(function (ok) { ok ? res(id) : next() }) }
      next()
    })
  }
  function camGrid() {
    var any = document.querySelector('section.card.cctv, .tk-cams'); if (!any) return
    var page = document.querySelector('.main > .wrap > .grid') || any.parentElement
    var head = page.querySelector(':scope > .pagehead')
    // sembunyikan tampilan bawaan (HP hanya 1 kamera + tombol pilih) dan matikan video tersembunyinya
    page.querySelectorAll(':scope > *').forEach(function (n) {
      if (n === head || n.classList.contains('tk-cams') || n.classList.contains('tk-page') || n.classList.contains('tk-lalin')) return
      if (n.matches('section.card.cctv') || n.querySelector('section.card.cctv') || /Ke kampus|Pulang \(arah/.test(n.textContent) && n.querySelectorAll('button').length >= 2 && n.textContent.length < 120) {
        n.classList.add('tk-hide'); n.querySelectorAll('iframe').forEach(function (f) { if (f.src !== 'about:blank') f.src = 'about:blank' })
      }
    })
    page.querySelectorAll('button').forEach(function (b) { if (/Segarkan video/.test(b.textContent) && !b.closest('.tk-cams')) b.classList.add('tk-hide') })
    page.querySelectorAll('button').forEach(function (b) { if (/^\s*(Ke kampus|Pulang \(arah)/.test(b.textContent) && !b.closest('.tk-cams')) { var g = b.parentElement; if (g && g.querySelectorAll('button').length <= 3) g.classList.add('tk-hide') } })
    if (page.querySelector('.tk-cams')) return
    var el = document.createElement('section'); el.className = 'tk-cams'
    el.innerHTML = '<div class="tk-cams-h"><h2>CCTV Demak <span>Siaran langsung Dishub Kab. Demak di YouTube</span></h2><button type="button" class="tk-reload">Muat ulang</button></div><div class="tk-cams-body"><div class="tk-cam-wait2">Mengecek kamera yang sedang siaran…</div></div>'
    var load = function () {
      var body = el.querySelector('.tk-cams-body'); body.innerHTML = '<div class="tk-cam-wait2">Mengecek kamera yang sedang siaran…</div>'
      var used = []
      Promise.all(CAMS.map(function (c) { return (c.emb === false ? Promise.resolve(c.yt[0]) : pickYt(c.yt, used)).then(function (id) { if (id) used.push(id); return { c: c, id: id } }) })).then(function (res) {
        var on = res.filter(function (r) { return r.id }), off = res.filter(function (r) { return !r.id })
        var loc = function (c) { return '<a class="tk-loc" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.q) + '">📍 ' + c.ket + '</a>' }
        var tile = function (r, i) {
          var c = r.c, head = '<div class="tk-cam-t"><i>' + (i + 1) + '</i><div><b>' + c.nama + '</b>' + loc(c) + '</div><em class="tk-live">LIVE</em></div>'
          if (c.emb === false) return '<article class="tk-cam yt"><' + 'button type="button" class="tk-cam-v tk-cam-yt" data-zoom="' + r.id + '" data-nama="' + esc(c.nama) + '"><img alt="" loading="lazy" data-yt="' + r.id + '" src="https://i.ytimg.com/vi/' + r.id + '/maxresdefault_live.jpg?t=' + Date.now() + '" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + r.id + '/hqdefault_live.jpg?t=\'+Date.now()"><span><b>▶ Putar video</b><small>Ketuk untuk putar video</small></span></button>' + head.replace('class="tk-cam-t"', 'class="tk-cam-t" style="order:-1"') + '</article>'
          return '<article class="tk-cam yt">' + head + '<div class="tk-cam-v"><iframe title="' + c.nama + '" src="' + YT + r.id + '?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div></article>'
        }
        var grp = function (g, judul) { var x = on.filter(function (r) { return r.c.g === g }); return x.length ? '<h3 class="tk-cams-sub">' + judul + ' <span>' + x.length + ' kamera siaran</span></h3><div class="tk-cams-g">' + x.map(tile).join('') + '</div>' : '' }
        body.innerHTML = (on.length ? grp('jalur', 'Jalur rumah ⇄ kantor') + grp('kota', 'Kota Demak') : '<div class="tk-cam-wait2">Belum ada kamera yang siaran. Ketuk Muat ulang beberapa saat lagi.</div>') +
          (off.length ? '<details class="tk-off"><summary>' + off.length + ' kamera sedang tidak disiarkan Dishub</summary><p>' + off.map(function (r) { return r.c.nama }).join(' · ') + '</p><small>Otomatis tampil lagi begitu Dishub menyiarkannya kembali.</small></details>' : '')
      })
    }
    el.querySelector('.tk-reload').addEventListener('click', function () { okCache = {}; load() })
    if (head) head.insertAdjacentElement('afterend', el); else page.insertAdjacentElement('afterbegin', el)
    load()
  }
  setInterval(function () {
    if (document.hidden) return
    document.querySelectorAll('.tk-cam-yt img[data-yt]').forEach(function (im) {
      var id = im.dataset.yt, n = new Image(), big = 'https://i.ytimg.com/vi/' + id + '/maxresdefault_live.jpg?t=' + Date.now()
      n.onload = function () { im.src = n.src }
      n.onerror = function () { var m = new Image(); m.onload = function () { im.src = m.src }; m.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault_live.jpg?t=' + Date.now() }
      n.src = big
    })
  }, 45000)
  // Perbesar kamera di dalam aplikasi (tanpa membuka YouTube)
  var zoomTimer = null
  function zoomCam(id, nama) {
    var box = document.querySelector('.tk-zoom')
    if (!box) {
      box = document.createElement('div'); box.className = 'tk-zoom'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true')
      box.innerHTML = '<div class="tk-zoom-in"><div class="tk-zoom-h"><b></b><button type="button" class="tk-zoom-x" aria-label="Tutup">✕</button></div><div class="tk-zoom-v"><img alt=""><span class="tk-zoom-t"></span></div><p>Gambar terkini dari siaran Dishub Demak, diperbarui otomatis. Pemilik siaran tidak mengizinkan videonya diputar di luar YouTube.</p></div>'
      box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.tk-zoom-x')) closeZoom() })
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeZoom() })
      document.body.appendChild(box)
    }
    box.querySelector('b').textContent = nama
    var im = box.querySelector('img'), tt = box.querySelector('.tk-zoom-t')
    var load = function () {
      var n = new Image()
      n.onload = function () { im.src = n.src; tt.textContent = 'Diperbarui ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }
      n.onerror = function () { n.onerror = null; n.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault_live.jpg?t=' + Date.now() }
      n.src = 'https://i.ytimg.com/vi/' + id + '/maxresdefault_live.jpg?t=' + Date.now()
    }
    im.removeAttribute('src'); tt.textContent = 'Memuat…'; load()
    clearInterval(zoomTimer); zoomTimer = setInterval(load, 20000)
    box.classList.add('on'); document.documentElement.classList.add('tk-zoom-on')
  }
  function closeZoom() { var b = document.querySelector('.tk-zoom'); if (b) b.classList.remove('on'); document.documentElement.classList.remove('tk-zoom-on'); clearInterval(zoomTimer) }
  // Ketuk kamera = putar siaran YouTube di jendela kecil di atas RUMAHKU (HP: lembar peramban di dalam aplikasi)
  function playYt(id) {
    var url = 'https://www.youtube.com/watch?v=' + id, mobile = matchMedia('(max-width: 820px), (pointer: coarse)').matches
    if (mobile) { window.open(url, '_blank', 'noopener'); return }
    var w = Math.min(860, screen.availWidth - 80), h = Math.round(w * 0.62), l = Math.round((screen.availWidth - w) / 2), t = Math.round((screen.availHeight - h) / 2)
    var win = window.open(url, 'rk_cctv', 'popup=yes,width=' + w + ',height=' + h + ',left=' + l + ',top=' + t)
    if (!win) window.open(url, '_blank', 'noopener'); else try { win.focus() } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var z = e.target.closest('[data-zoom]'); if (!z) return
    e.preventDefault(); playYt(z.dataset.zoom)
  })
  function traffic() {
    var anchor = document.querySelector('.tk-cams'); if (!anchor) return
    var have = document.querySelector('.tk-lalin')
    if (have) { if (have.previousElementSibling !== anchor) anchor.insertAdjacentElement('afterend', have); return }
    var el = document.createElement('section'); el.className = 'card tk-lalin'
    el.innerHTML = '<div class="tk-lalin-h"><div><h2>Situasi lalu lintas sekarang</h2><p>Peta Google Maps. <i class="lg-r"></i>Macet <i class="lg-y"></i>Padat · ikon = kecelakaan, banjir, atau perbaikan jalan</p></div></div>' +
      '<div class="tk-lalin-tabs" role="tablist" aria-label="Pilih peta"><button type="button" role="tab" aria-selected="true" data-v="jalur">Jalur pulang</button><button type="button" role="tab" aria-selected="false" data-v="rumah">Rumah</button><button type="button" role="tab" aria-selected="false" data-v="kantor">Kantor</button></div>' +
      '<div class="tk-lalin-map"><iframe title="Peta lalu lintas langsung jalur kampus ke rumah" loading="lazy" referrerpolicy="no-referrer" src="' + waze(-6.9350, 110.5450, 12) + '"></iframe></div>' +
      '<div class="tk-tempat">' + ['rumah', 'kantor'].map(function (k) { var t = TEMPAT[k]; return '<div class="tk-tp ' + k + '"><b>' + t.nama + '</b><span>' + t.alamat + '</span><div><a href="' + glalin(t.lat, t.lon, 15) + '" target="_blank" rel="noopener">Macet sekitar</a><a href="' + gnews('(banjir OR rob OR genangan OR macet) ' + t.cari) + '" target="_blank" rel="noopener">Banjir &amp; berita</a></div></div>' }).join('') + '</div>' +
      '<div class="tk-lalin-btn">' +
      '<a href="' + MAPS.kampus + '" target="_blank" rel="noopener">Rute ke kantor<small>Google Maps · waktu tempuh langsung</small></a>' +
      '<a href="' + MAPS.pulang + '" target="_blank" rel="noopener">Rute pulang ke rumah<small>Google Maps · waktu tempuh langsung</small></a>' +
      '<a href="' + MAPS.lalin + '" target="_blank" rel="noopener">Lalu lintas Google Maps<small>Warna jalan: hijau lancar, merah macet</small></a>' +
      '<a href="' + MAPS.berita + '" target="_blank" rel="noopener">Berita macet &amp; banjir<small>Google Berita · Kaligawe, Sayung, Demak</small></a>' +
      '</div>'
    el.querySelector('.tk-lalin-tabs').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return
      el.querySelectorAll('.tk-lalin-tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false') })
      var v = VIEW[b.dataset.v]; el.querySelector('.tk-lalin-map iframe').src = waze(v[0], v[1], v[2])
    })
    anchor.insertAdjacentElement('afterend', el)
  }
  // ===== Pergerakan Saldo: garis halus + area biru (menggantikan batang candle tipis) =====
  var chartSig = ''
  function chart() {
    var svg = document.querySelector('.cs-compact .cs-wrap svg'); if (!svg) return
    var rects = svg.querySelectorAll('g > rect'); if (rects.length < 2) return
    var pts = [], base = null
    Array.prototype.forEach.call(svg.querySelectorAll('g > line[stroke-dasharray]'), function (l) { var y = +l.getAttribute('y1'); if (base == null || y > base) base = y })
    Array.prototype.forEach.call(rects, function (r) {
      var x = +r.getAttribute('x') + (+r.getAttribute('width')) / 2, y = +r.getAttribute('y'), h = +r.getAttribute('height')
      var up = /up/.test(r.getAttribute('fill') || '')
      pts.push([x, up ? y : y + h])
    })
    var sig = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1) }).join(' ')
    var g = svg.querySelector('.tk-area'); if (g && sig === chartSig) return
    chartSig = sig
    if (!g) { g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'tk-area'); svg.insertBefore(g, svg.firstChild) }
    var d = 'M' + pts[0][0] + ' ' + pts[0][1]
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6) + ' ' + (p2[0] - (p3[0] - p1[0]) / 6) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6) + ' ' + p2[0] + ' ' + p2[1]
    }
    var last = pts[pts.length - 1], b = base == null ? 124 : base
    g.innerHTML = '<defs><linearGradient id="tkAreaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#007cff" stop-opacity=".28"/><stop offset="1" stop-color="#007cff" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + d + ' L' + last[0] + ' ' + b + ' L' + pts[0][0] + ' ' + b + 'Z" fill="url(#tkAreaG)"/>' +
      '<path d="' + d + '" fill="none" stroke="#007cff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="' + last[0] + '" cy="' + last[1] + '" r="5" fill="#007cff" stroke="#fff" stroke-width="2.5"/>'
  }
  function cardIcons() {
    var cs = document.querySelector('.cs-compact .card-h h2'); if (cs && !cs.querySelector('.tk-hic')) cs.insertAdjacentHTML('afterbegin', '<span class="tk-hic">' + ART.statistik() + '</span>')
    var cal = document.querySelector('.cal-card b.display'); if (cal && !cal.querySelector('.tk-hic')) cal.insertAdjacentHTML('afterbegin', '<span class="tk-hic tk-hic-cal">' + ART.kalender() + '</span>')
  }
  // ===== Menu baru "Peta Jalan": zona Berangkat ke kantor & Pulang ke rumah =====
  var Q = { rumah: 'Karangrejo, Kec. Wonosalam, Kabupaten Demak', kantor: 'Fakultas Hukum Unissula, Jl. Raya Kaligawe, Semarang' }
  var ZONA = [
    { n: 'Rumah', s: 'Karangrejo, Wonosalam', ll: [-6.9217, 110.6111] },
    { n: 'Buyaran – Karangtengah', s: 'Pantura Demak', ll: [-6.9200, 110.5750] },
    { n: 'Sayung', s: 'rawan rob & banjir', ll: [-6.9330, 110.5180] },
    { n: 'Kaligawe – Terboyo', s: 'rawan banjir', ll: [-6.9520, 110.4720] },
    { n: 'Kantor', s: 'FH UNISSULA', ll: [-6.9550, 110.4585] }
  ]
  var pMode = new Date().getHours() < 12 ? 'berangkat' : 'pulang'
  function gEmbed(m) { var a = m === 'berangkat' ? [Q.rumah, Q.kantor] : [Q.kantor, Q.rumah]; return 'https://maps.google.com/maps?saddr=' + encodeURIComponent(a[0]) + '&daddr=' + encodeURIComponent(a[1]) + '&output=embed' }
  function gNav(m) { var a = m === 'berangkat' ? [HOME, KAMPUS] : [KAMPUS, HOME]; return gdir(a[0], a[1]) }
  function petaHTML() {
    var chip = function (x) { return '<a class="tk-zc" target="_blank" rel="noopener" href="' + glalin(x.ll[0], x.ll[1], 15) + '"><b>' + x.n + '</b><small>' + x.s + '</small></a>' }
    return '<div class="tk-pg-h"><button type="button" class="tk-back" aria-label="Kembali">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<h1>Peta Jalan</h1></div>' +
      '<div class="tk-seg2" role="tablist" aria-label="Pilih perjalanan"><button type="button" role="tab" data-m="berangkat">Berangkat ke kantor</button><button type="button" role="tab" data-m="pulang">Pulang ke rumah</button></div>' +
      '<section class="tk-pc tk-route"><div class="tk-route-h"><div><small>Rute saat ini</small><b class="tk-rt"></b></div><a class="tk-go" target="_blank" rel="noopener">Mulai navigasi</a></div>' +
      '<div class="tk-pmap"><iframe class="tk-groute" title="Rute Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
      '<p class="tk-note">Angka menit di peta = perkiraan waktu tempuh sekarang dari Google Maps.</p></section>' +
      '<section class="tk-pc"><h2>Cek macet per zona</h2><p class="tk-note">Ketuk zona untuk membuka Google Maps dengan warna jalan langsung: hijau lancar, kuning padat, merah macet.</p><div class="tk-zones"></div>' +
      '<div class="tk-links"><a target="_blank" rel="noopener" href="' + gnews('(banjir OR rob OR genangan OR macet) (Kaligawe OR Sayung OR Karangtengah OR Wonosalam)') + '">Berita banjir &amp; macet hari ini</a><button type="button" data-go="CCTV Jalan Demak">Lihat CCTV Demak</button></div></section>'
  }
  function petaMode(pg, m) {
    pMode = m
    pg.querySelectorAll('.tk-seg2 button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.m === m ? 'true' : 'false') })
    pg.querySelector('.tk-groute').src = gEmbed(m)
    pg.querySelector('.tk-go').href = gNav(m)
    pg.querySelector('.tk-rt').textContent = m === 'berangkat' ? 'Rumah → FH UNISSULA' : 'FH UNISSULA → Rumah'
    var z = m === 'berangkat' ? ZONA : ZONA.slice().reverse()
    pg.querySelector('.tk-zones').innerHTML = z.map(function (x, i) { return '<a class="tk-zc" target="_blank" rel="noopener" href="' + glalin(x.ll[0], x.ll[1], 15) + '"><i>' + (i + 1) + '</i><span><b>' + x.n + '</b><small>' + x.s + '</small></span></a>' }).join('')
  }
  function openPeta() {
    var wrap = document.querySelector('.main > .wrap'); if (!wrap) return
    var pg = wrap.querySelector('.tk-page')
    if (!pg || !pg.querySelector('.tk-seg2')) {
      if (pg) pg.remove()
      pg = document.createElement('section'); pg.className = 'tk-page'; pg.innerHTML = petaHTML(); wrap.appendChild(pg)
      pg.addEventListener('click', function (e) {
        var t = e.target
        if (t.closest('.tk-back')) { e.preventDefault(); history.state && history.state.tkPeta ? history.back() : closePeta(); return }
        var mb = t.closest('.tk-seg2 button'); if (mb) { petaMode(pg, mb.dataset.m); return }
        var gb = t.closest('[data-go]'); if (gb) { closePeta(); go(gb.dataset.go) }
      })
    }
    petaMode(pg, pMode)
    document.documentElement.classList.add('tk-page-on'); window.scrollTo(0, 0)
    document.querySelectorAll('.navlink[aria-current=page]:not([data-tk])').forEach(function (n) { n.dataset.tkWas = '1'; n.removeAttribute('aria-current') })
    document.querySelectorAll('.navlink[data-tk="peta"]').forEach(function (n) { n.setAttribute('aria-current', 'page') })
    try { if (!(history.state && history.state.tkPeta)) history.pushState({ tkPeta: 1 }, '') } catch (e) {}
    run()
  }
  function closePeta() {
    if (!document.documentElement.classList.contains('tk-page-on')) return
    document.documentElement.classList.remove('tk-page-on')
    document.querySelectorAll('.navlink[data-tk="peta"]').forEach(function (n) { n.removeAttribute('aria-current') })
    document.querySelectorAll('.navlink[data-tk-was]').forEach(function (n) { delete n.dataset.tkWas; if (!document.querySelector('.navlink[aria-current=page]')) n.setAttribute('aria-current', 'page') })
    var pg = document.querySelector('.tk-page'); if (pg) pg.querySelectorAll('iframe').forEach(function (f) { f.removeAttribute('src') })
    run()
  }
  addEventListener('popstate', function () { closePeta() })
  document.addEventListener('click', function (e) { if (e.target.closest('.navlink:not([data-tk="peta"]), .bnav > button, .tk-home [data-t]:not([data-t="Peta Jalan"])')) closePeta() }, true)
  function closeSheet() {
    var x = document.querySelector('.sheet [aria-label*="utup"], .sheet .iconbtn')
    if (x) x.click(); else { var sc = document.querySelector('.scrim'); if (sc) sc.click(); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) }
  }
  function petaNav() {
    Array.prototype.forEach.call(document.querySelectorAll('.navlink'), function (cctv) {
      if (!/CCTV/.test(cctv.textContent) || cctv.parentNode.querySelector('.navlink[data-tk="peta"]')) return
      var b = document.createElement('button'); b.type = 'button'; b.className = cctv.className.replace(/\bactive\b/g, ''); b.dataset.tk = 'peta'
      b.innerHTML = icon('peta') + 'Peta Jalan'
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); closeSheet(); setTimeout(openPeta, 60) })
      cctv.insertAdjacentElement('afterend', b)
    })
    // HP: menu lembar "Lainnya"/Menu memakai .menu-tiles
    Array.prototype.forEach.call(document.querySelectorAll('.menu-tiles'), function (box) {
      if (box.querySelector('[data-tk="peta"]')) return
      var c = Array.prototype.find.call(box.querySelectorAll('button'), function (x) { return /CCTV/.test(x.textContent) }); if (!c) return
      var b = document.createElement('button'); b.type = 'button'; b.dataset.tk = 'peta'
      b.innerHTML = '<span class="ico-tile">' + S(I.peta[1], TONE[I.peta[0]]).replace('<svg ', '<svg style="color:' + I.peta[0] + '" ') + '</span>Peta Jalan'
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); closeSheet(); setTimeout(openPeta, 60) })
      c.insertAdjacentElement('afterend', b)
    })
  }

  // Saldo disembunyikan dulu; tampil setelah ikon mata diketuk (permintaan pengguna 30 Nov 2026)
  var EYE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>'
  var EYE_OFF = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 3l18 18M10.6 6.1A10.8 10.8 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.9M6.5 7.6C3.8 9.4 2 12 2 12s3.6 6 10 6c1.6 0 3-.3 4.2-.9M9.9 10a3 3 0 0 0 4.1 4.1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  document.documentElement.classList.add('tk-hide-saldo')
  function eyeSync() {
    var hid = document.documentElement.classList.contains('tk-hide-saldo')
    document.querySelectorAll('.tk-eye').forEach(function (b) { b.innerHTML = hid ? EYE_OFF : EYE; b.setAttribute('aria-label', hid ? 'Tampilkan saldo' : 'Sembunyikan saldo'); b.setAttribute('aria-pressed', hid ? 'false' : 'true') })
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.tk-eye'); if (!b) return
    e.preventDefault(); e.stopPropagation()
    document.documentElement.classList.toggle('tk-hide-saldo'); eyeSync()
  }, true)
  function eyes() {
    document.querySelectorAll('.tk-card small:first-child').forEach(function (sm) { if (!sm.querySelector('.tk-eye')) { sm.insertAdjacentHTML('beforeend', '<span class="tk-eye" role="button" tabindex="0"></span>') } })
    var h = document.querySelector('.cs-compact .display.num'); if (h && !h.parentNode.querySelector('.tk-eye')) h.insertAdjacentHTML('afterend', '<span class="tk-eye tk-eye-cs" role="button" tabindex="0"></span>')
    document.querySelectorAll('.cs-compact .cs-wrap svg text:not([data-tky])').forEach(function (t) { t.setAttribute('data-tky', /(jt|rb|M|K)\s*$/i.test(t.textContent.trim()) || /^-?[\d.,]+$/.test(t.textContent.trim()) ? 'y' : 'x') })
    eyeSync()
  }
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('tk-eye')) { e.preventDefault(); e.target.click() } })
  var lastW = ''
  function wrapVars() {
    var w = document.querySelector('.main > .wrap'); if (!w) return
    var cs = getComputedStyle(w), k = cs.paddingLeft + '|' + cs.paddingTop; if (k === lastW) return; lastW = k
    document.documentElement.style.setProperty('--tk-wx', cs.paddingLeft); document.documentElement.style.setProperty('--tk-wt', cs.paddingTop)
  }
  addEventListener('resize', function () { lastW = ''; wrapVars() })
  function run() { if (busy) return; busy = true; requestAnimationFrame(function () { try { logo(); tagNav(); search(); home(); saldoTiles(); cards(); wrapVars(); camGrid(); petaNav(); chart(); cardIcons(); eyes() } finally { busy = false } }) }
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true, characterData: true })
  run()
  setInterval(run, 2000)
})()
