# Checklist Rilis

Dokumen ini adalah sumber kanonikal prosedur rilis dan aturan Semantic Versioning proyek.

## Sebelum menetapkan versi

- [ ] Ruang lingkup rilis disepakati dan acceptance criteria terpenuhi.
- [ ] Tes, lint, typecheck, build, migrasi, dan pemeriksaan keamanan yang relevan lulus.
- [ ] Perubahan kontrak/API/data memiliki strategi kompatibilitas dan migrasi.
- [ ] Risiko, rollout, rollback, monitoring, dan [RUNBOOK.md](RUNBOOK.md) sudah jelas.
- [ ] Tidak ada secret, credential, data produksi, atau debug logging sensitif.

## Menetapkan versi

1. Pindahkan catatan yang akan dirilis dari `## [Unreleased]` ke heading baru tepat di bawahnya (hapus sub-heading kosong):

   ```markdown
   ## [X.Y.Z] - YYYY-MM-DD
   ```

2. Pilih kenaikan versi berdasarkan [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html):
   - `PATCH`: perbaikan bug yang kompatibel ke belakang.
   - `MINOR`: fitur baru yang kompatibel ke belakang.
   - `MAJOR`: perubahan yang memutus kompatibilitas (*breaking change*).
3. Perbarui tautan perbandingan di bagian bawah [CHANGELOG.md](../CHANGELOG.md) (`[unreleased]` dan `[X.Y.Z]`).
4. Sinkronkan dan verifikasi secara ketat:

   ```bash
   npm run version:sync
   npm run kit:test
   npm run kit:check:strict
   ```

5. Review diff versi agar tidak ada `package.json` atau `package-lock.json` yang terlewat.

## Deploy

- [ ] Backup/snapshot tersedia bila diperlukan.
- [ ] Migrasi dijalankan dalam urutan aman.
- [ ] Feature flag/canary/batch rollout digunakan sesuai risiko.
- [ ] Dashboard, log, trace, alert, dan health check dipantau.
- [ ] Kriteria rollback belum terpicu.

## Setelah deploy

- [ ] Smoke test alur kritis lulus.
- [ ] Metrik teknis dan produk berada dalam guardrail.
- [ ] Dokumentasi pengguna, [RUNBOOK.md](RUNBOOK.md), dan status page diperbarui.
- [ ] Tag Git (`vX.Y.Z`) dan release note dibuat dari [CHANGELOG.md](../CHANGELOG.md).
- [ ] Follow-up dan debt yang ditemukan dicatat dengan pemilik nyata atau `TBD`.
