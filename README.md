# DigiLine

Penjelajah katalog dan cabang **Digivolution** untuk 1.400+ Digimon berbasis [Digi-API](https://digi-api.com/), lengkap dengan **Partner Deck (3 Slot)** dan antarmuka dwibahasa (**ID / EN**).

Saat memakai mode Bahasa Indonesia, hanya label antarmuka dan navigasi yang diterjemahkan; istilah resmi Digimon seperti nama Digimon, Level (*Child · Rookie*, *Adult · Champion*, *Ultimate · Mega*), *Attribute*, *Fields*, *Skills*, serta *Prior/Next Evolutions* tetap dipertahankan apa adanya.

## Fitur Utama

- **Katalog & Filter Khas Digimon**: Pencarian nama dengan *debounce*, filter Level berlabel ganda (JP & EN), Attribute (*Vaccine, Virus, Data, Free, Variable, Unknown*), toggle **X-Antibody**, serta tombol acak (*Random*).
- **Interactive Digivolution Trail**: Telusuri cabang *Prior Evolutions* dan *Next Evolutions* lengkap dengan pencarian di dalam cabang, tampilan ringkas (12 kartu awal + tombol tampilkan semua), syarat evolusi (*condition*), dan jejak *breadcrumb* evolusi yang bisa diklik balik.
- **Segitiga Attribute**: Indikator langsung keunggulan dan kelemahan (*Vaccine > Virus > Data > Vaccine*) di tiap profil Digimon.
- **Partner Deck (3 Slot Tim)**: Simpan hingga 3 Digimon partner di `localStorage` beserta analisis otomatis cakupan atribut tim.
- **Performa Ringan**: 100% client-side tanpa database, *in-memory cache* (`Map`) per ID Digimon agar navigasi pohon evolusi terasa instan.

## Stack

- React 19 + TypeScript + Vite 6
- Tailwind CSS v4
- Digi-API (`https://digi-api.com/api/v1`)
- Vitest untuk unit test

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
