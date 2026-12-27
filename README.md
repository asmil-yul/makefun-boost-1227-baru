# Boost X — Edisi 27 Desember 2026

[![Make.fun bounty](https://make.fun/badge/boost-x-daily-20261227-2000.svg)](https://make.fun/bounties/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261227-2000/asmil-yul/makefun-boost-1227-baru/rank.svg)](https://make.fun/bounties/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261227-2000/asmil-yul/makefun-boost-1227-baru/reward.svg)](https://make.fun/bounties/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)

Entry untuk bounty Boost X harian Make.fun edisi 27 Desember 2026
(`boost-x-daily-20261227-2000`).

## Cara kerja entry ini

- Akun X [@nisahajahya](https://x.com/nisahajahya) membuat 4 quote post,
  masing-masing meng-quote post pool yang berbeda dari
  [@makefunai](https://x.com/makefunai), di atas floor yang ditetapkan brief.
- Tiap teks quote unik dan memuat persis `@makefunai`, `make.fun`, dan play
  code edisi ini.
- Post pool yang di-quote juga di-like dari akun yang sama. Engagement
  dibiarkan organik; tidak ada akun lain yang diatur untuk like/quote/repost.
- URL keempat quote dicatat di `POSTS.json`, lalu validator di `main.ts`
  memeriksa formatnya dan menyalin file itu apa adanya ke direktori output
  untuk dinilai kit resmi Make.fun.

## Skor

Skor hanya menghitung kenaikan engagement setelah entry ter-submit;
engagement sebelum entry tidak dihitung. Bobotnya:

- Repost: 2 poin per kenaikan.
- Quote yang terhitung: 2 poin, dengan jumlah quote terhitung maksimal
  seperempat (1/4) dari like yang diperoleh (like gained).
- Like: 1 poin per kenaikan.
- Views dipakai sebagai tie-break bila skor seri.

## Menjalankan validator

Butuh Node.js 22 (hanya memakai standard library, tanpa dependensi):

```sh
node main.ts
```

Secara default validator membaca `POSTS.json` di samping `main.ts` dan
menyalinnya byte-for-byte ke `/output/POSTS.json`. Lokasi bisa diubah lewat
variabel lingkungan:

- `MAKEFUN_BOT_DIR` — direktori tempat `POSTS.json` dibaca.
- `MAKEFUN_OUTPUT_DIR` — direktori tujuan salinan (dibuat bila belum ada).

Validator menolak `POSTS.json` yang kosong, berisi lebih dari 4 post,
memuat URL di luar pola `https://x.com/nisahajahya/status/<digits>`, atau
memuat ID post yang dobel.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
