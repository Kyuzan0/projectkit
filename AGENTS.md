# AGENTS.md — {{PROJECT_NAME}}

## Tujuan proyek

{{Jelaskan tujuan proyek dalam 1-3 kalimat. Gunakan `PRD.md` untuk ruang lingkup produk dan `DESIGN.md` untuk keputusan pengalaman/teknis.}}

## Perintah kerja

```bash
npm run kit:check          # validasi dokumen inti, secret scan dasar, dan sinkronisasi versi
npm run kit:check:strict   # validasi ketat (gagal jika masih ada placeholder {{...}})
npm run kit:test           # jalankan unit test skrip project kit
npm run version:check      # pemeriksaan versi tanpa perubahan file
npm run version:sync       # sinkronkan versi CHANGELOG.md ke seluruh package.json & lockfile
npm run kit:init           # inisialisasi boilerplate untuk proyek baru
```

Tambahkan perintah `install`, `dev`, `lint`, `typecheck`, `test`, `test (single file)`, `build`, dan `migrate` setelah stack aplikasi dipilih. Jangan mendokumentasikan perintah yang belum tersedia.

## Struktur direktori

- [README.md](README.md), [README.id.md](README.id.md), [LICENSE](LICENSE), [kit.config.json](kit.config.json), [.env.example](.env.example): ringkasan proyek, lisensi, konfigurasi kit, dan template environment
- [PRD.md](PRD.md), [DESIGN.md](DESIGN.md), [CHANGELOG.md](CHANGELOG.md), [SECURITY.md](SECURITY.md), [CONTRIBUTING.md](CONTRIBUTING.md): dokumen tata kelola inti
- `docs/`: panduan ([PROJECT-KIT.md](docs/PROJECT-KIT.md)), [RELEASE-CHECKLIST.md](docs/RELEASE-CHECKLIST.md), [RUNBOOK.md](docs/RUNBOOK.md), [adr/](docs/adr/README.md), [planning/](docs/planning/README.md), dan aset visual (`docs/assets/`)
- `scripts/`: skrip validasi, sinkronisasi versi, inisialisasi, dan `__tests__/`
- `.github/`: template PR/Issue, [CODEOWNERS](.github/CODEOWNERS), [dependabot.yml](.github/dependabot.yml), dan workflow CI
- {{app_source_dirs}}: TBD

Untuk monorepo atau modul dengan konvensi khusus, tempatkan `AGENTS.md` tambahan di subdirektori terkait; instruksi terdekat dengan file yang diubah berlaku lebih dulu.

## Sumber kebenaran

- [PRD.md](PRD.md): tujuan, kebutuhan, prioritas, persona, dan acceptance criteria.
- [DESIGN.md](DESIGN.md): UX, arsitektur, model data, kontrak API, keamanan arsitektural, dan rollout teknis.
- [SECURITY.md](SECURITY.md): baseline keamanan dan kebijakan pelaporan kerentanan.
- [CONTRIBUTING.md](CONTRIBUTING.md): alur branch/commit, review PR, dan Definition of Done.
- [CHANGELOG.md](CHANGELOG.md) & [docs/RELEASE-CHECKLIST.md](docs/RELEASE-CHECKLIST.md): versi kanonikal, catatan perubahan, dan prosedur rilis.
- [docs/adr/README.md](docs/adr/README.md) & [docs/RUNBOOK.md](docs/RUNBOOK.md): keputusan arsitektur jangka panjang dan prosedur operasional.
- [docs/planning/README.md](docs/planning/README.md) & [docs/planning/BACKLOG.md](docs/planning/BACKLOG.md): prioritas Product Backlog dan Sprint Backlog aktif di `docs/planning/sprints/` (jika dipakai; baca hanya Sprint Backlog aktif, jangan memuat arsip sprint lama).

Baca hanya dokumen yang relevan dengan tugas; jangan memuat seluruh repositori tanpa kebutuhan.

## Batas kerja (Boundaries)

### Selalu (Always)

- Ikuti pola kode yang sudah ada sebelum menambah abstraksi atau dependency baru; buat perubahan sekecil mungkin yang tetap mudah diuji.
- Perbarui tes untuk perilaku yang berubah (termasuk uji negatif/kegagalan untuk perubahan akses atau keamanan) dan jalankan pemeriksaan relevan sebelum selesai.
- Catat perubahan signifikan di `## [Unreleased]` pada [CHANGELOG.md](CHANGELOG.md), lalu penuhi seluruh Definition of Done di [CONTRIBUTING.md](CONTRIBUTING.md).
- Tandai informasi yang belum pasti sebagai `TBD` daripada mengarang requirement, metrik, credential, atau hasil tes.

### Minta persetujuan dulu (Ask First)

- Sebelum tindakan destruktif, perubahan produksi, migrasi data berisiko, atau operasi eksternal yang sulit dibatalkan.
- Sebelum mengubah alur autentikasi/otorisasi, kontrak publik, atau menambah dependency eksternal baru.

### Jangan pernah (Never)

- Menyimpan, menampilkan, atau meng-commit password, token, private key, secret, atau data sensitif di kode, fixture, log, error, screenshot, atau dokumentasi (patuhi [SECURITY.md](SECURITY.md)).
- Menghapus atau menimpa perubahan pengguna yang tidak terkait dengan tugas.
- Melewati pemeriksaan wajib (`npm run kit:check`, tes, lint) atau memalsukan hasil verifikasi.

## Konvensi proyek

- Runtime dan package manager: TBD
- Gaya kode/formatter: mengikuti [.editorconfig](.editorconfig) (detail stack: TBD)
- Strategi branch dan commit: lihat [CONTRIBUTING.md](CONTRIBUTING.md)
- Lingkungan deploy dan approval: TBD
