# Panduan Bootstrap Project Kit

![Peta Arsitektur ProjectKit](assets/kit-overview.svg)

Dokumen ini memandu adaptasi boilerplate `projectkit` untuk proyek baru. Setelah proyek selesai diinisialisasi, file ini dapat dipertahankan sebagai referensi atau dihapus.

## 1. Inisialisasi cepat (disarankan)

Jalankan perintah berikut untuk mengganti placeholder utama (`{{PROJECT_NAME}}`, `{{PROJECT_DESCRIPTION}}`, `{{REPO_URL}}`, `{{SECURITY_CONTACT}}`, `{{COPYRIGHT_HOLDER}}`, `{{YEAR}}`, `{{YYYY-MM-DD}}`) pada [README.md](../README.md), [README.id.md](../README.id.md), dokumen inti, [LICENSE](../LICENSE), [kit.config.json](../kit.config.json), dan [.github/ISSUE_TEMPLATE/config.yml](../.github/ISSUE_TEMPLATE/config.yml), sekaligus memperbarui [package.json](../package.json) serta mereset [CHANGELOG.md](../CHANGELOG.md):

```bash
npm run kit:init -- \
  --name "Nama Proyek Anda" \
  --slug "nama-proyek-anda" \
  --description "Ringkasan singkat proyek." \
  --repo "https://github.com/org/repo" \
  --security-contact "security@example.com" \
  --copyright-holder "Nama Pemilik"
```

Untuk pratinjau tanpa menulis file, tambahkan `--dry-run`. Untuk mode interaktif, jalankan `npm run kit:init` tanpa argumen.

## 2. Checklist penyesuaian manual

Jika tidak memakai `kit:init`, pastikan hal berikut diperbarui:

- [ ] Perbarui [README.md](../README.md), [README.id.md](../README.id.md), [package.json](../package.json), dan reset [CHANGELOG.md](../CHANGELOG.md).
- [ ] Isi [LICENSE](../LICENSE) (`{{YEAR}}` dan `{{COPYRIGHT_HOLDER}}`) atau ganti lisensi sesuai kebutuhan.
- [ ] Isi kanal pelaporan privat di [SECURITY.md](../SECURITY.md) (`{{SECURITY_CONTACT}}`) dan tautan di [.github/ISSUE_TEMPLATE/config.yml](../.github/ISSUE_TEMPLATE/config.yml).
- [ ] Atur [.github/CODEOWNERS](../.github/CODEOWNERS) dan aktifkan [.github/dependabot.yml](../.github/dependabot.yml) untuk ekosistem stack Anda.
- [ ] Perbarui [kit.config.json](../kit.config.json) (`project.name`, `project.slug`, `project.repositoryUrl`).
- [ ] Lengkapi [PRD.md](../PRD.md), [DESIGN.md](../DESIGN.md), [AGENTS.md](../AGENTS.md), Product Backlog ([planning/BACKLOG.md](planning/BACKLOG.md)), dan [RUNBOOK.md](RUNBOOK.md).
- [ ] Sesuaikan aset visual di [docs/assets/](assets/logo.svg) (`banner.png`, `logo.svg`) dengan identitas proyek Anda bila perlu.

## 3. Adaptasi lintas stack & bahasa

- **Proyek non-Node (Python, Go, Rust, PHP, dll.):** atur `"versionSync": { "enabled": false }` di [kit.config.json](../kit.config.json) jika proyek tidak menggunakan `package.json`, atau tambahkan direktori fixture/build ke `ignoredDirectories`.
- **Proyek berbahasa Inggris:** sesuaikan pola regex di `validation.headingRules` pada [kit.config.json](../kit.config.json) (pola default sudah mendukung heading utama bahasa Indonesia maupun Inggris).
- **Proyek satu bahasa (tanpa README dwibahasa):** hapus `README.id.md` dari daftar `requiredFiles`, `headingRules`, dan `placeholderScanFiles` di [kit.config.json](../kit.config.json).
- **Tracker eksternal (Jira/Linear/GitHub Projects):** `docs/planning/` bersifat opsional; tautkan board eksternal di Product Backlog ([planning/BACKLOG.md](planning/BACKLOG.md)) atau hapus entri `docs/planning/*` dari [kit.config.json](../kit.config.json).
- **Monorepo:** tambahkan `AGENTS.md` khusus di subfolder paket/layanan bila konvensi tiap modul berbeda; [scripts/sync-version.mjs](../scripts/sync-version.mjs) otomatis menyinkronkan `package.json` di subfolder beserta entri workspace di `package-lock.json`.

## 4. Pemeriksaan sebelum rilis awal

```bash
npm run kit:test
npm run kit:check:strict
```

Untuk repositori publik atau tim produksi, disarankan menambah pemindai secret khusus di CI (misalnya Gitleaks) melengkapi pemindaian dasar bawaan [scripts/validate-kit.mjs](../scripts/validate-kit.mjs).
