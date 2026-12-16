# 💸 DompetSantai (v3.0.0)

> **Buku kas dan pelacak keuangan pribadi harian berbasis web dengan arsitektur 100% Client-Side, Multi-Rekening, dan Kunci Privasi Otomatis.**

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-3.0.0-blue.svg)]()
[![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20PWA%20Ready-zinc.svg)]()

---

## 🌐 Demo Langsung
Kunjungi aplikasi tanpa instalasi: **[https://<username-kamu>.github.io/<nama-repo>/](https://<username-kamu>.github.io/<nama-repo>/)**

---

## 🌟 Fitur Utama

- **💳 Multi-Rekening & Kantong Saldo:** Kelola saldo harian, tabungan, bank, dan e-wallet secara mandiri.
- **🔄 Pindah Saldo Antar-Rekening:** Transfer dana antar-kantong yang tercatat rapi pada mutasi buku kas.
- **👁️ Mode Privasi (Privacy Eye):** Sekali klik untuk menyamarkan semua nominal saldo menjadi `Rp ••••••`.
- **🔒 Kunci PIN Otomatis:** Layar otomatis terkunci meminta PIN 4–6 digit setiap pengguna berpindah ke tab browser lain atau meminimalkan layar di HP.
- **📅 Kalender Pengeluaran Interaktif:** Pemantauan pengeluaran per tanggal dengan pengujian tanggal mendatang (+1 / +2 hari).
- **📊 3 Grafik Analitik Berhierarki:** Grafik batang tren 7 hari terakhir (WIB), grafik komparasi kategori, dan grafik proporsi donat dengan dukungan mode layar penuh.
- **🧮 Kalkulator Built-in:** Kalkulator dengan tombol instan untuk langsung memasukkan hasil hitungan ke form pencatatan.
- **🕒 Presisi Waktu WIB:** Jam real-time dan opsi pengaturan jam transaksi manual.
- **🔊 Sintesis Audio 0 KB:** Efek suara haptik berbasis *Web Audio API* (bebas file audio eksternal) dengan kontrol volume hingga 200%.
- **💾 Kedaulatan Data (Backup/Restore JSON):** Unduh seluruh data ke memori perangkat kapan saja tanpa ketergantungan server/database online.

---

## 🛠️ Tech Stack & Arsitektur

Aplikasi ini dibangun dengan filosofi **Zero-Config, Single-File Architecture**:

- **Frontend Core:** HTML5, Modern Vanilla JavaScript (Modular Pattern)
- **Styling & Design System:** Tailwind CSS (CDN), Custom 4px Spacing Grid, Dark Mode Engine
- **Data Visualization:** Chart.js (Doughnut & Bar Charts)
- **Icons:** SVG Line Icons (Custom Lucide-inspired, 0 emoji di antarmuka)
- **Audio Engine:** Web Audio API (OscillatorNode + DynamicsCompressorNode)
- **Storage:** Web Storage API (`localStorage`), JSON export/import

---

## 🚀 Cara Menjalankan Secara Lokal

Tidak membutuhkan Node.js, server backend, atau dependensi rumit:

1. Clone repositori ini:
   ```bash
   git clone https://github.com/<username-kamu>/dompetsantai.git
