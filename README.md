# DigiLine

Katalog dan penjelajah **Digivolution** untuk 1.400+ Digimon berbasis [Digi-API](https://digi-api.com/), terinspirasi dari gaya bersih *Digimon Reference Book* dengan dukungan **ID / EN**.

Pada mode **Bahasa Indonesia (`ID`)**, antarmuka, **Lore**, seluruh **deskripsi Skill**, dan **syarat evolusi** diterjemahkan otomatis secara *on-demand* dengan cache lokal (`localStorage`), sementara nama Digimon, judul Skill, Level (*Child (Rookie)*, *Adult (Champion)*, *Ultimate (Mega)*), *Attribute*, *Fields*, dan *Prior/Next Evolutions* tetap otentik.

## Fitur Utama

- **Alur 2 Tampilan + Sinkronisasi URL (`?id=...`)**: Galeri katalog yang lega + halaman profil penuh dengan dukungan tombol **Back** browser, tombol **Salin Link**, dan strip **Terakhir Dilihat** (*Recently Viewed*).
- **Pencarian & Filter Cepat**: Cari nama Digimon dengan *debounce*, filter Level berlabel ganda (JP & EN), Attribute, toggle **X-Antibody**, serta tombol **Acak** (*Random*).
- **Interactive Digivolution Trail**: Telusuri cabang *Prior Evolutions* dan *Next Evolutions* dengan filter cabang, syarat evolusi, dan jejak *breadcrumb* evolusi.
- **Partner Deck (3 Slot) + Export Kartu PNG**: Simpan hingga 3 Digimon partner di `localStorage`, cek keseimbangan segitiga *Vaccine / Virus / Data*, dan unduh kartu tim PNG (`1080×1080`) langsung dari browser.
- **Cepat & Stabil**: 100% client-side, `React.memo`, `content-visibility: auto`, serta cache `Map` untuk detail Digimon dan hasil terjemahan.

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
