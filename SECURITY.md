# Kebijakan Keamanan

## Melaporkan kerentanan

Jangan membuat issue publik untuk kerentanan yang belum diperbaiki. Kirim laporan melalui kanal privat proyek: **{{SECURITY_CONTACT}}** (atau gunakan fitur *Private Vulnerability Reporting* / *Security Advisories* di repositori GitHub proyek).

Sertakan bila memungkinkan:

- Komponen dan versi terdampak.
- Langkah reproduksi atau proof of concept yang aman.
- Dampak yang mungkin terjadi.
- Saran mitigasi.

### Safe Harbor

Pelaporan kerentanan yang dilakukan secara itikad baik — tanpa mengakses, mengubah, menyalin, atau merusak data pengguna lain serta tanpa mengganggu ketersediaan layanan — tidak akan ditindaklanjuti secara hukum oleh pemilik proyek.

## Target respons

| Tahap | Target |
| --- | --- |
| Konfirmasi penerimaan | TBD |
| Triage awal | TBD |
| Pembaruan status | TBD |

Target ini belum menjadi komitmen sampai diisi dan disetujui pemilik proyek.

## Baseline keamanan

Dokumen ini adalah sumber kanonikal baseline keamanan proyek:

- **Secret & credential:** secret hanya disimpan di secret manager atau environment yang disetujui; tidak pernah di Git, kode, fixture, log, error, atau screenshot.
- **Autentikasi & otorisasi:** selalu diperiksa di sisi server mengikuti prinsip *least privilege* (*deny by default*); validasi ownership pada seluruh rantai resource untuk mencegah IDOR.
- **Validasi input & query:** seluruh input eksternal divalidasi di boundary; gunakan query/command terparameterisasi untuk mencegah injection; output sensitif direduksi.
- **Integritas operasi & audit:** operasi sensitif atau berulang dilindungi dengan idempotensi, transaksi/locking yang sesuai, serta audit trail (aktor, waktu, aksi, alasan) tanpa merekam secret.
- **Dependency & CI:** dependency dikunci, di-pin, dan diperbarui melalui review.
- **Pengujian & pemulihan:** perubahan keamanan wajib disertai uji negatif/kegagalan utama; backup, pemulihan, rotasi credential, dan respons insiden diuji sesuai tingkat risiko (lihat [docs/RUNBOOK.md](docs/RUNBOOK.md)).

## Versi yang didukung

| Versi | Dukungan keamanan |
| --- | --- |
| Versi terbaru | Ya |
| Versi lama | TBD |
