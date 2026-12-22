# DigiLine

Katalog dan penjelajah **Digivolution** untuk 1.400+ Digimon berbasis [Digi-API](https://digi-api.com/), terinspirasi dari gaya bersih *Digimon Reference Book* dengan dukungan **ID / EN**.

Pada mode **Bahasa Indonesia (`ID`)**, antarmuka, **Lore**, seluruh **deskripsi Skill**, **syarat evolusi**, dan **deskripsi Field** diterjemahkan otomatis secara *on-demand* (Google Translate + *fallback* MyMemory + cache `localStorage`), sementara nama Digimon, judul Skill, Level (*Child (Rookie)*, *Adult (Champion)*, *Ultimate (Mega)*), *Attribute*, *Fields*, dan *Prior/Next Evolutions* tetap otentik.

## Fitur Utama

- **Alur 2 Tampilan + Sinkronisasi URL (`?id=...`)**: Galeri katalog lega + halaman profil penuh dengan dukungan tombol **Back** browser, tombol **Salin Link**, dan strip **Terakhir Dilihat** (*Recently Viewed*).
- **Pencarian & Filter Cepat**: Cari nama Digimon dengan *debounce*, filter Level berlabel ganda (JP & EN), Attribute, toggle **X-Antibody**, serta tombol **Acak** (*Random*).
- **Interactive Digivolution Trail + Jalur Tersimpan**: Telusuri cabang *Prior Evolutions* dan *Next Evolutions* dengan filter cabang, syarat evolusi, jejak *breadcrumb*, dan tombol **Simpan Jalur** (`localStorage`).
- **Info Field Interaktif**: Klik badge *Field* (*Dragon's Roar, Metal Empire, Nightmare Soldiers*, dll.) di profil Digimon untuk membaca penjelasan resminya dari Digi-API.
- **Mode Bandingkan 2 Digimon (*Compare*)**: Bandingkan dua Digimon berdampingan beserta pemenang segitiga *Attribute*.
- **Partner Deck (3 Slot) + Export Kartu PNG**: Simpan hingga 3 Digimon partner di `localStorage`, cek keseimbangan *Vaccine / Virus / Data*, dan unduh kartu PNG (`1080×1080`) lengkap dengan artwork asli Digimon.

## Stack

- React 19 + TypeScript + Vite 6
- Tailwind CSS v4
- Digi-API (`https://digi-api.com/api/v1`)
- Vitest

## Menjalankan Secara Lokal

```bash
pnpm install
pnpm dev
```

Pengujian dan build produksi:

```bash
pnpm test
pnpm build
```
