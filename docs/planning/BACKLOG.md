# Product Backlog — {{PROJECT_NAME}}

| Atribut | Nilai |
| --- | --- |
| Terakhir diperbarui | {{YYYY-MM-DD}} |
| Pemilik Backlog | TBD |
| Tracker eksternal (opsional) | TBD |

> **Batas isi file ini:** dokumen ini adalah **Product Backlog** (daftar induk terprioritas lintas sprint/rilis). Komitmen dan progres harian sprint berjalan (**Sprint Backlog**) dikelola terpisah di `docs/planning/sprints/sprint-NN.md` — lihat [docs/planning/README.md](README.md).

## Definition of Ready (DoR)

Item boleh ditarik dari Product Backlog ke Sprint Backlog apabila memenuhi seluruh syarat berikut (untuk syarat selesai, lihat *Definition of Done* di [CONTRIBUTING.md](../../CONTRIBUTING.md)):

- Merujuk masalah atau ID stabil di [PRD.md](../../PRD.md) / [DESIGN.md](../../DESIGN.md) / ADR (atau issue bug).
- Memiliki kriteria penerimaan yang jelas dan dapat diuji.
- Ketergantungan dan risiko utama sudah diidentifikasi.
- Cukup kecil untuk diselesaikan dalam satu sprint.

## Siap masuk sprint (Ready)

| ID | Item | Ref (PRD/DESIGN/ADR) | Prioritas | Ukuran | Status | Target Sprint |
| --- | --- | --- | --- | --- | --- | --- |
| BL-001 | {{Ringkasan pekerjaan siap eksekusi 1}} | FR-001 | Must | TBD | Ready | TBD |
| BL-002 | {{Ringkasan pekerjaan siap eksekusi 2}} | NFR-001 | Should | TBD | Ready | TBD |

## Sedang berjalan di sprint (In Sprint)

Progres harian (`Todo` / `In Progress` / `In Review` / `Blocked` / `Done`) hanya diperbarui di **Sprint Backlog** aktif (`sprints/sprint-NN.md`). Saat sprint ditutup, item yang `Done` dihapus dari tabel ini (dicatat di [CHANGELOG.md](../../CHANGELOG.md)), sedangkan *carry-over* dikembalikan ke `Ready`.

| ID | Item | Ref | Sprint Aktif | Catatan |
| --- | --- | --- | --- | --- |
<!-- Contoh saat sprint berjalan: | BL-001 | Ringkasan pekerjaan | FR-001 | sprint-01 | Ditarik ke sprint-01 | -->

## Perlu penyempurnaan (Needs Refinement)

| ID | Item | Ref | Pertanyaan / syarat agar Ready | Pemilik |
| --- | --- | --- | --- | --- |
| BL-003 | {{Kandidat item yang masih butuh klarifikasi}} | TBD | {{Apa yang perlu diputuskan}} | TBD |

## Icebox / Setelah MVP

- {{Kandidat ide atau peningkatan masa depan}}
