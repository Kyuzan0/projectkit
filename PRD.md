# PRD — {{PROJECT_NAME}}

## Kontrol dokumen

| Atribut | Nilai |
| --- | --- |
| Status | Draft |
| Pemilik | TBD |
| Pemangku kepentingan | TBD |
| Target rilis | TBD |
| Terakhir diperbarui | {{YYYY-MM-DD}} |

## 1. Ringkasan

{{Jelaskan produk dalam 2-4 kalimat: siapa penggunanya, masalah apa yang diselesaikan, dan nilai utama yang diberikan.}}

## 2. Latar belakang dan masalah

### Kondisi saat ini

{{Jelaskan proses, perilaku, atau sistem yang ada saat ini.}}

### Masalah pengguna

{{Jelaskan masalah dengan bukti yang tersedia. Pisahkan fakta, asumsi, dan hipotesis.}}

### Mengapa sekarang

{{Jelaskan pemicu, peluang, risiko, atau tenggat nyata.}}

## 3. Tujuan dan non-tujuan

### Tujuan

- G-01: {{Hasil yang ingin dicapai, bukan daftar fitur.}}
- G-02: {{Hasil terukur berikutnya.}}

### Non-tujuan

- NG-01: {{Hal yang sengaja tidak dikerjakan dalam fase ini.}}
- NG-02: {{Batas ruang lingkup lainnya.}}

## 4. Pengguna dan kebutuhan

| Persona/aktor | Konteks | Kebutuhan utama | Hambatan saat ini |
| --- | --- | --- | --- |
| {{Persona 1}} | {{Kapan/di mana}} | {{Kebutuhan}} | {{Hambatan}} |
| {{Persona 2}} | {{Kapan/di mana}} | {{Kebutuhan}} | {{Hambatan}} |

## 5. Skenario utama

### UC-01 — {{Nama skenario}}

- **Aktor:** {{Siapa}}
- **Pemicu:** {{Apa yang memulai alur}}
- **Alur utama:** {{Langkah ringkas}}
- **Hasil yang diharapkan:** {{Kondisi berhasil}}
- **Kegagalan penting:** {{Kondisi gagal/edge case}}

## 6. Ruang lingkup

### MVP

- {{Fitur atau kemampuan minimum 1}}
- {{Fitur atau kemampuan minimum 2}}

### Setelah MVP

- {{Kandidat fase berikutnya}}

### Di luar ruang lingkup

- {{Hal yang tidak termasuk}}

## 7. Kebutuhan fungsional

Gunakan ID stabil agar kebutuhan dapat dirujuk dari desain, kode, tes, dan changelog.

| ID | Kebutuhan | Prioritas | Kriteria penerimaan |
| --- | --- | --- | --- |
| FR-001 | {{Sistem harus ...}} | Must | {{Given/When/Then atau kondisi terukur}} |
| FR-002 | {{Sistem harus ...}} | Should | {{Kondisi terukur}} |

Prioritas yang disarankan: `Must`, `Should`, `Could`, `Won't (fase ini)`.

## 8. Kebutuhan non-fungsional

| ID | Area | Target terukur |
| --- | --- | --- |
| NFR-001 | Kinerja | {{Contoh: p95 < 500 ms pada beban yang ditentukan}} |
| NFR-002 | Ketersediaan | {{Target dan periode pengukuran}} |
| NFR-003 | Keamanan | Mengacu pada [SECURITY.md](SECURITY.md); {{kebutuhan spesifik proyek}} |
| NFR-004 | Aksesibilitas | {{Contoh: WCAG 2.2 AA untuk alur utama}} |
| NFR-005 | Privasi | {{Retensi, minimisasi, penghapusan data}} |

## 9. Metrik keberhasilan

| Metrik | Baseline | Target | Jendela ukur | Sumber data |
| --- | --- | --- | --- | --- |
| {{Metrik hasil}} | TBD | TBD | TBD | TBD |
| {{Guardrail metric}} | TBD | TBD | TBD | TBD |

Hindari vanity metric. Setiap metrik harus membantu keputusan produk.

## 10. Analitik dan observabilitas produk

- Event utama: {{nama event dan properti minimum}}
- Funnel: {{langkah awal -> aktivasi -> hasil}}
- Dashboard/alert: {{siapa yang memantau dan kapan}}
- Data yang dilarang direkam: password, token, secret, atau data sensitif yang tidak diperlukan.

## 11. Ketergantungan, asumsi, dan batasan

### Ketergantungan

- {{Sistem/tim/vendor}}

### Asumsi yang perlu divalidasi

- A-01: {{Asumsi}} — metode validasi: {{riset/eksperimen/data}}

### Batasan

- {{Anggaran, regulasi, platform, waktu, atau kapasitas}}

## 12. Risiko

| Risiko | Kemungkinan | Dampak | Mitigasi | Pemilik |
| --- | --- | --- | --- | --- |
| {{Risiko}} | Rendah/Sedang/Tinggi | Rendah/Sedang/Tinggi | {{Mitigasi}} | TBD |

## 13. Rencana peluncuran produk

Bagian ini berfokus pada strategi peluncuran ke pengguna. Untuk mekanik deploy teknis, migrasi, dan rollback, lihat [DESIGN.md](DESIGN.md); untuk prosedur operasional, lihat [docs/RUNBOOK.md](docs/RUNBOOK.md).

- Strategi rilis produk: {{internal/beta tertutup/bertahap/penuh}}
- Kriteria peserta/audiens awal: {{segmen atau kriteria akses}}
- Komunikasi & edukasi pengguna: {{catatan rilis, FAQ, panduan}}
- Kriteria keberhasilan/penghentian peluncuran: {{indikator bisnis/produk}}

## 14. Pertanyaan terbuka

| ID | Pertanyaan | Pemilik | Batas keputusan | Status |
| --- | --- | --- | --- | --- |
| Q-001 | {{Pertanyaan}} | TBD | TBD | Open |

## 15. Persetujuan

Sesuaikan daftar peran dengan ukuran tim (untuk proyek solo atau tim kecil, cukup pemilik proyek).

| Peran | Nama | Keputusan | Tanggal |
| --- | --- | --- | --- |
| Product | TBD | Pending | TBD |
| Design | TBD | Pending | TBD |
| Engineering | TBD | Pending | TBD |
