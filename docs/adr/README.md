# Architecture Decision Records (ADR)

Direktori ini menyimpan keputusan arsitektur penting yang berdampak jangka panjang atau sulit dibalik.

## Kapan membuat ADR vs memperbarui `DESIGN.md`

- Buat **ADR baru** saat memilih atau mengganti fondasi teknologi, skema data inti, batas layanan, model autentikasi, atau trade-off besar yang perlu jejak sejarah mengapa keputusan diambil.
- Perbarui **[DESIGN.md](../../DESIGN.md)** untuk desain fitur rutin atau detail implementasi yang mengikuti keputusan arsitektur yang sudah ada.

## Konvensi penamaan & siklus status

1. Salin [0000-template.md](0000-template.md) menjadi `NNNN-judul-singkat.md` dengan nomor urut 4 digit (mis. `0001-pilih-database-utama.md`).
2. Gunakan status resmi: `Proposed` -> `Accepted` -> `Deprecated` atau `Superseded by ADR-NNNN`.
3. Jangan mengubah isi historis ADR yang sudah `Accepted`; buat ADR baru untuk menggantikannya.

## Indeks ADR

| ID | Judul | Status | Tanggal | Pemilik |
| --- | --- | --- | --- | --- |
| [0000](0000-template.md) | Template ADR | Template | — | — |
