/* Baca tampalan dari Excel / Google Sheets → [{nama, no}]. Terima: lajur Bil. di depan, baris tajuk, dan lajur terbalik (no. dahulu). */
(function (root) {
  'use strict';
  function adaAngka(s) { return /\d/.test(s); }
  function bacaTampal(teks) {
    var baris = String(teks || '').split(/\r?\n/).map(function (b) {
      var pisah = b.indexOf('\t') >= 0 ? '\t' : b.indexOf(';') >= 0 ? ';' : ',';
      return b.split(pisah).map(function (x) { return x.replace(/^\s*"|"\s*$/g, '').replace(/\s+/g, ' ').trim(); });
    }).filter(function (l) { return l.some(Boolean); });
    if (baris.length && baris[0].some(function (x) { return /^(NAMA|NAME)( (MURID|PENUH|STUDENT))?$/i.test(x); })) {
      var h = baris.shift(), iNama = h.findIndex(function (x) { return /^(NAMA|NAME)\b/i.test(x); }), iNo = h.findIndex(function (x) { return /SIJIL|SIRI|CERT/i.test(x); });
      if (iNo < 0) iNo = h.findIndex(function (x, i) { return i !== iNama && /^(NO|NOMBOR)\b/i.test(x) && i > iNama; });
      return baris.map(function (l) { return { nama: l[iNama] || '', no: iNo >= 0 ? l[iNo] || '' : '' }; });
    }
    // Lajur Bil.: setiap baris bermula 1, 2, 3… dan ada sekurang-kurangnya 2 lajur lain
    if (baris.length > 0 && baris.every(function (l, i) { return l.length >= 3 && l[0].replace(/\.$/, '') === String(i + 1); })) baris = baris.map(function (l) { return l.slice(1); });
    return baris.map(function (l) {
      var iNama = l.findIndex(function (x) { return x && !adaAngka(x); });
      if (iNama < 0) return { nama: l[0], no: l[1] || '' };
      var no = l.filter(function (x, i) { return i !== iNama && adaAngka(x); });
      return { nama: l[iNama], no: no.length ? no[no.length - 1] : '' };
    });
  }
  root.bacaTampal = bacaTampal;
})(typeof globalThis !== 'undefined' ? globalThis : this);
