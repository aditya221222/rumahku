// RUMAHKU tema v4 — menu cepat & ikon warna bergaya aplikasi perjalanan.
// Hanya menambah tampilan; semua aksi memakai tombol asli aplikasi (fitur & data tidak berubah).
(function () {
  var S = function (body, tone) { return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">' + body.replace(/T/g, tone) + '</svg>' }
  // ikon dua warna: warna utama + nada muda (T)
  var I = {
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
  function tools() {
    var hero = document.querySelector('.hero-wrap'); if (!hero || document.querySelector('.tk-menu')) return
    var box = document.createElement('div'); box.className = 'tk-menu'
    box.innerHTML = '<button type="button" class="tk-toggle" aria-expanded="false" aria-controls="tk-tools">' + icon('lainnya') + '<span>Menu</span><svg class="tk-chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<nav class="tk-tools" id="tk-tools" aria-label="Menu cepat" hidden>' + TOOLS.map(function (t, i) { return '<button type="button" data-i="' + i + '">' + icon(t[0]) + '<span>' + t[1] + '</span></button>' }).join('') + '</nav>'
    var tg = box.querySelector('.tk-toggle'), nav = box.querySelector('.tk-tools')
    var set = function (open) { tg.setAttribute('aria-expanded', open ? 'true' : 'false'); nav.hidden = !open; box.classList.toggle('open', open) }
    tg.addEventListener('click', function () { set(nav.hidden) })
    nav.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; set(false); go(TOOLS[+b.dataset.i][2]) })
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !nav.hidden) set(false) })
    hero.insertAdjacentElement('afterend', box)
  }
  var busy = false
  // logo baru: ganti gambar logo lama di seluruh aplikasi
  function logo() {
    document.querySelectorAll('img[src*="logo.webp"], img[src*="logo.png"]').forEach(function (im) {
      if (!/logo-v2/.test(im.src)) { im.src = im.src.replace(/logo\.(webp|png)/, 'logo-v2.$1') }
    })
  }
  // Saldo Ibu dihitung dengan rumus yang sama dengan aplikasi (saldo awal + transaksi setelah titik awal)
  var cacheKey = '', ibuVal = null
  function ibuSaldo() {
    try {
      var k = Object.keys(localStorage).find(function (x) { return x.indexOf('rk_data_') === 0 }); if (!k) return null
      var raw = localStorage.getItem(k); var key = raw.length + ':' + raw.slice(0, 40)
      if (key === cacheKey) return ibuVal
      var d = JSON.parse(raw).raw, acc = Object.values(d.accounts || {}).filter(function (a) { return a.tag === 'ibu' && !a.archived && !a._hapus })
      if (!acc.length) { cacheKey = key; return (ibuVal = null) }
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
  function run() { if (busy) return; busy = true; requestAnimationFrame(function () { try { logo(); tagNav(); tools(); saldoTiles() } finally { busy = false } }) }
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true, characterData: true })
  run()
})()
