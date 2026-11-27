# Runbook Operasional — {{PROJECT_NAME}}

## 1. Ringkasan layanan

- **Tujuan layanan:** {{Ringkas fungsi utama layanan}}
- **Pemilik / On-call:** TBD
- **Lingkungan:** {{staging, production}}
- **Dependensi kritis:** {{database, queue, provider eksternal}}

## 2. Health check & observabilitas

- **Endpoint / Health check:** TBD
- **Dashboard utama:** TBD
- **Log & tracing:** TBD (pastikan log bebas secret sesuai [SECURITY.md](../SECURITY.md))
- **Alert utama:** TBD

## 3. Penanganan insiden umum

### {{Gejala / Alert 1}}

- **Dampak:** {{apa yang terdampak}}
- **Diagnosis cepat:** {{perintah/query aman untuk memeriksa penyebab}}
- **Mitigasi:** {{langkah pemulihan}}

## 4. Rollback & pemulihan

- **Kriteria pemicu rollback:** {{error rate, latency, kegagalan migrasi}}
- **Langkah rollback:**
  1. {{Nonaktifkan feature flag atau kembalikan rilis sebelumnya}}
  2. {{Verifikasi health check dan metrik kembali normal}}
  3. {{Catat insiden dan tindak lanjut}}
- **Backup & restore:** TBD (RPO/RTO: TBD)

## 5. Rotasi credential & secret

- **Jadwal rotasi:** TBD
- **Prosedur rotasi tanpa downtime:**
  1. {{Terbitkan credential baru di secret manager}}
  2. {{Deploy/reload layanan dan verifikasi}}
  3. {{Cabut credential lama}}

## 6. Eskalasi

| Peran | Kontak | Kapan dihubungi |
| --- | --- | --- |
| On-call Primary | TBD | Insiden P1/P2 |
| Security Contact | {{SECURITY_CONTACT}} | Dugaan insiden keamanan / kebocoran data |
