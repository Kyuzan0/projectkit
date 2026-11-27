# Perencanaan Sprint & Backlog

Direktori ini menyediakan lapisan perencanaan eksekusi yang ringan dan **opsional (opt-in)** untuk tim kecil, solo developer, maupun alur kerja intensif AI agent.

## Product Backlog vs Sprint Backlog

Pemisahan ini memastikan prioritas jangka panjang tidak tercampur dengan progres eksekusi harian:

| Aspek | Product Backlog | Sprint Backlog |
| --- | --- | --- |
| **Definisi** | Daftar induk terprioritas seluruh kandidat pekerjaan lintas sprint/rilis | Komitmen eksekusi terikat waktu untuk **satu sprint aktif** |
| **File** | [BACKLOG.md](BACKLOG.md) | `sprints/sprint-NN.md` (salin dari [sprints/00-template.md](sprints/00-template.md)) |
| **Pemilik** | Product Owner / pemilik proyek | Tim pelaksana (developer & AI agent) |
| **Isi yang masuk** | Item `BL-xxx`, referensi ID (`FR-xxx`/`NFR-xxx`/`ADR-xxxx`), prioritas, *Definition of Ready*, status antrean (`Needs Refinement`, `Ready`, `In Sprint`), dan `Icebox` | *Sprint Goal*, subset item `Ready` yang ditarik ke sprint, rincian tugas, owner, status harian (`Todo`, `In Progress`, `In Review`, `Blocked`, `Done`), *blockers*, serta review/retrospektif |
| **Yang tidak boleh masuk** | Progres harian, breakdown sub-task, catatan *blockers* harian, atau retrospektif sprint | Ide mentah non-`Ready`, roadmap lintas sprint, atau tambahan *scope* di tengah sprint tanpa persetujuan |
| **Sumber kebenaran** | Prioritas global & kesiapan item (*Ready*) | Progres harian & status pengerjaan sprint berjalan |

## Alur perpindahan item (Product Backlog ↔ Sprint Backlog)

```text
[Product Backlog: BACKLOG.md]                  [Sprint Backlog: sprints/sprint-NN.md]
Needs Refinement ──(DoR terpenuhi)──> Ready
                                        │
                            (Sprint Planning: tarik item)
                                        ▼
                 In Sprint ─────────> Todo ──> In Progress ──> In Review ──> Done
                     │                                                         │
                     └──(Carry-over: belum Done)──> kembali ke Ready           ▼
                                                                    CHANGELOG.md & hapus
                                                                    dari daftar aktif
```

1. **Refinement (Product Backlog):** pecah kebutuhan dari [PRD.md](../../PRD.md) / [DESIGN.md](../../DESIGN.md) di [BACKLOG.md](BACKLOG.md). Item berpindah dari `Needs Refinement` ke `Ready` setelah memenuhi *Definition of Ready*.
2. **Sprint Planning (Tarik ke Sprint Backlog):** buat `sprints/sprint-NN.md`, tetapkan *Sprint Goal*, salin item `Ready` ke tabel `## Sprint Backlog` dengan status `Todo`, lalu pindahkan item tersebut di [BACKLOG.md](BACKLOG.md) ke bagian `In Sprint` (cantumkan nama sprint agar tidak ditarik ganda).
3. **Eksekusi (Hanya di Sprint Backlog):** perbarui status harian (`In Progress` -> `In Review` -> `Done`), owner, dan *blockers* hanya di `sprints/sprint-NN.md` tanpa menduplikasi progres di [BACKLOG.md](BACKLOG.md).
4. **Selesai (Sprint Review):** item yang memenuhi *Definition of Done* di [CONTRIBUTING.md](../../CONTRIBUTING.md) ditandai `Done` di Sprint Backlog, perubahan signifikannya dicatat di `## [Unreleased]` pada [CHANGELOG.md](../../CHANGELOG.md), lalu item dihapus dari tabel `In Sprint` di [BACKLOG.md](BACKLOG.md) saat sprint ditutup.
5. **Carry-over:** item yang belum `Done` di akhir sprint dicatat pada bagian *Carry-over* file sprint, lalu dikembalikan ke `Ready` (atau `Needs Refinement`) di [BACKLOG.md](BACKLOG.md) dengan kolom sprint dikosongkan untuk diprioritaskan ulang.

## Batas peran (Anti-overlap)

| Dokumen | Fokus | Tidak boleh diduplikasi |
| --- | --- | --- |
| [PRD.md](../../PRD.md) | *What & Why*: tujuan, kebutuhan stabil (`FR-xxx`, `NFR-xxx`), MVP, metrik | Jadwal sprint atau daftar tugas harian |
| [DESIGN.md](../../DESIGN.md) & [docs/adr/](../adr/README.md) | *How*: arsitektur, model data, kontrak API, trade-off jangka panjang | Prioritas backlog atau status pengerjaan |
| [BACKLOG.md](BACKLOG.md) & [sprints/00-template.md](sprints/00-template.md) | *When & Execution Slice*: prioritas Product Backlog (`BL-xxx`) dan komitmen Sprint Backlog | Spesifikasi ulang kebutuhan PRD/DESIGN (cukup rujuk ID) |
| [CONTRIBUTING.md](../../CONTRIBUTING.md) | Alur branch/commit, PR, dan *Definition of Done* | Daftar item backlog |
| [CHANGELOG.md](../../CHANGELOG.md) | Riwayat perubahan yang sudah selesai/dirilis | Rencana pekerjaan yang belum selesai |

## Kapan digunakan vs tracker eksternal

- Gunakan `docs/planning/` jika tim menginginkan Product Backlog dan Sprint Backlog langsung di repositori bersama kode dan AI agent.
- Jika proyek sudah memakai **Jira, Linear, atau GitHub Projects**, cukup tautkan board pada `Tracker eksternal` di [BACKLOG.md](BACKLOG.md) atau hapus entri `docs/planning/*` dari [kit.config.json](../../kit.config.json).

## Konvensi penamaan & ID

- **Backlog item:** gunakan ID berurutan `BL-001`, `BL-002`, dst. dan selalu tautkan ke referensi stabil (`FR-xxx`, `NFR-xxx`, `ADR-xxxx`, atau issue) tanpa menyalin ulang isi spesifikasi.
- **Sprint:** salin [sprints/00-template.md](sprints/00-template.md) menjadi `sprints/sprint-01.md`, `sprints/sprint-02.md`, dst., lalu daftarkan pada tabel **Indeks Sprint** di bawah.

## Panduan untuk Developer

1. **Refinement:** kelola prioritas dan kelayakan item di **Product Backlog** ([BACKLOG.md](BACKLOG.md)).
2. **Sprint Planning:** buat `sprints/sprint-NN.md`, tarik item `Ready` ke **Sprint Backlog**, dan tandai `In Sprint` di [BACKLOG.md](BACKLOG.md).
3. **Eksekusi & PR:** referensikan ID `BL-xxx` pada PR dan penuhi *Definition of Done* di [CONTRIBUTING.md](../../CONTRIBUTING.md).
4. **Review & Retro:** tutup sprint di `sprints/sprint-NN.md`, perbarui [CHANGELOG.md](../../CHANGELOG.md), bersihkan item `Done` dari `In Sprint`, dan kembalikan *carry-over* ke [BACKLOG.md](BACKLOG.md).

## Panduan untuk AI Agents

1. Baca **hanya** **Product Backlog** ([BACKLOG.md](BACKLOG.md)) dan **satu Sprint Backlog aktif** (`sprints/sprint-NN.md`); jangan memuat arsip sprint berstatus `Completed`.
2. Kerjakan hanya item yang disepakati di Sprint Backlog aktif (atau berstatus `Ready` bila diminta memilih tugas berikutnya); rujuk [PRD.md](../../PRD.md) dan [DESIGN.md](../../DESIGN.md) melalui ID referensi untuk detail teknis.
3. Jangan mengarang estimasi, kapasitas, atau tanggal sprint — gunakan `TBD`.
4. Minta persetujuan sebelum menambah atau mengeluarkan item di tengah sprint aktif (*scope change*).
5. Setelah implementasi dan pemeriksaan wajib (`npm run kit:test`, `npm run kit:check`) lulus, perbarui status item di Sprint Backlog aktif dan catat perubahan signifikan di `## [Unreleased]` pada [CHANGELOG.md](../../CHANGELOG.md).

## Indeks Sprint

| Sprint | File | Periode | Status |
| --- | --- | --- | --- |
| Template | [00-template](sprints/00-template.md) | — | Template |
