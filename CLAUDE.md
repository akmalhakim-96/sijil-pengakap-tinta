# Sijil Pengakap — Sekolah Tinta

Sistem jana sijil lencana pengakap (PKK & PM). Pemilik: Sir Akmal. Balas dalam Bahasa Melayu, ringkas.
Reka bentuk: `docs/superpowers/specs/2026-12-24-sijil-pengakap-design.md`. Konsep sama dengan sistem sijil Hari Sukan.

## Repo ini AWAM
Jangan commit: template sebenar, nama murid/pelulus sebenar, tandatangan, ID Google Sheet, password, emel.
Semua dalam Sheet, Drive peribadi atau Script Properties. Data contoh mesti rekaan.

## Keputusan Sir
- Web sendiri, bukan dalam web sukan; alamat `pengakap.sekolahtinta.my`. Jangan tukar alamat selepas sijil dicetak (QR).
- Semua data dalam Google Sheet. TIADA Telegram.
- Sir masukkan nama + no. sijil → jana → Coordinator Kokurikulum lulus → Principal lulus → terus masuk rekod murid.
- Tidak mengikut sistem Firebase lama.
- Nama murid tidak dikecilkan pada sijil; pecah baris (sama seperti sijil sukan).

## Struktur
- `index.html` ibu bapa · `urus.html` Sir · `lulus.html` pelulus · `sijil.html` QR.
- `apps-script/Kod.gs` pelayan. Tanpa `API_URL` (config.js) laman guna mod contoh: Kod.gs sebenar atas `gas-tiruan.js`.
- Teks dalam kod ditulis dalam BM; tambah terjemahan dalam `lang.js` (dan `lang-ar.js` untuk `/` dan `/sijil`).
- Ujian: `node --test tests/*.test.js` dan `node tests/e2e.js`.
