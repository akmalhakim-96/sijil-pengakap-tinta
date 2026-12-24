# Sijil Pengakap · Sekolah Tinta

Jana sijil lencana pengakap (PKK & PM) daripada template, dengan kelulusan Coordinator Kokurikulum dan Principal.

| Halaman | Untuk |
|---|---|
| `/` | Ibu bapa: cari nama anak, muat turun sijil |
| `/urus` | Sir: template, jana sijil, senarai, pelulus |
| `/lulus` | Coordinator Kokurikulum & Principal |
| `/sijil?s=…` | Pengesahan kod QR |

Selagi `API_URL` dalam `assets/js/config.js` kosong, laman berjalan dalam **mod contoh** dengan murid rekaan.

> **Repo ini awam.** Jangan letak template sebenar, nama murid, tandatangan, password atau ID Sheet di sini.

## Pasang (sekali sahaja)

1. **Google Sheet.** Buka <https://sheets.new> dan namakan `Sijil Pengakap`. Jangan kongsi Sheet ini.
2. **Kod.** Menu *Extensions › Apps Script*. Padam isi `Code.gs`, tampal seluruh isi [`apps-script/Kod.gs`](apps-script/Kod.gs), simpan.
   Kemudian ⚙️ *Project Settings* › tanda *Show "appsscript.json"*, dan ganti isinya dengan [`apps-script/appsscript.json`](apps-script/appsscript.json).
3. **Pasang.** Muat semula Sheet. Menu **Sijil Pengakap › Pasang** › beri kebenaran. Isi kod admin, God Master, dan pautan master list
   (Sheet yang ada tab `SEMUA MURID`). Tekan **Pasang** sekali lagi jika kebenaran baru diberi.
4. **Web App.** Dalam Apps Script: *Deploy › New deployment › Web app*. *Execute as* **Me**, *Who has access* **Anyone**. Salin URL `/exec`
   ke `API_URL` dalam `assets/js/config.js`.
5. **Domain.** Tambah rekod CNAME `pengakap` → `akmalhakim-96.github.io`. Selepas rekod itu hidup, isi `pengakap.sekolahtinta.my` di
   *GitHub › Settings › Pages › Custom domain*, dan tanda *Enforce HTTPS*.

**Jangan keluarkan sijil sebenar sebelum domain hidup**, kerana alamat itu dicetak dalam kod QR.

Kemas kini kod kemudian: tampal `Kod.gs` baharu, *Deploy › Manage deployments › ✏️ › New version*. URL tidak berubah.

## Ujian

```
node --test tests/*.test.js     # pelayan dan tampalan Excel
node tests/e2e.js               # aliran penuh dalam pelayar (perlu Playwright)
```
