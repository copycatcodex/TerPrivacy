<div align="center">

<img src=".github/logo-badge.svg" width="120" alt="Logo TerPrivacy">

# TerPrivacy

<sub><a href="README.md">English</a> · <b>Bahasa Indonesia</b></sub>

**Buramkan DM WhatsApp Web dan Instagram. Arahkan kursor untuk mengintip.**

Baca obrolanmu di kafe, di kereta, atau saat berbagi layar, tanpa orang lain ikut membacanya.

![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![WhatsApp Web](https://img.shields.io/badge/WhatsApp_Web-supported-0a7d5a?style=for-the-badge&logo=whatsapp&logoColor=white)
![Instagram](https://img.shields.io/badge/Instagram_DM-supported-c13584?style=for-the-badge&logo=instagram&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-1d1b26?style=for-the-badge)
![Contributions welcome](https://img.shields.io/badge/Contributions-welcome-bb0000?style=for-the-badge)

<img src=".github/popup-whatsapp.png" width="300" alt="Popup TerPrivacy, tab WhatsApp">&nbsp;&nbsp;
<img src=".github/popup-instagram.png" width="300" alt="Popup TerPrivacy, tab Instagram">

</div>

---

## Intro

TerPrivacy adalah ekstensi browser ringan yang memburamkan obrolan di **WhatsApp Web** dan **Instagram**. Semuanya tetap buram sampai kamu mengarahkan kursor ke sana. Lalu hanya baris atau gelembung pesan di bawah kursor yang ditampilkan.

### Fitur

| | WhatsApp Web | Instagram |
|---|:---:|:---:|
| Blur nyala/mati | ✅ | ✅ |
| Slider kekuatan blur (0–20 px) | ✅ | ✅ |
| Blur **semua** atau **pilih elemen** | ✅ | ✅ |
| Terbuka saat hover, per baris obrolan atau gelembung pesan | ✅ | ✅ |
| Inbox (`/direct`) dan popup chat, diatur terpisah | — | ✅ |
| Toggle cepat `Alt` + `Shift` + `B` | ✅ | ✅ |

**Elemen yang bisa dipilih**

- **WhatsApp:** nama kontak/grup, foto profil, pratinjau pesan terakhir, teks pesan, media (foto/video/stiker), kotak input pesan
- **Instagram:** nama, foto profil, pratinjau pesan terakhir, teks pesan, media (foto/video), kotak input pesan

Pengaturan tersimpan otomatis, tersinkron antar browser, dan langsung berlaku tanpa perlu memuat ulang halaman.

## Instalasi

TerPrivacy belum ada di Chrome Web Store. Pasang manual, sekitar satu menit:

1. **Unduh [TerPrivacy.zip](https://github.com/copycatcodex/TerPrivacy/releases/latest/download/TerPrivacy.zip)** dari rilis terbaru lalu ekstrak. Kamu akan mendapat folder `TerPrivacy`.
2. Buka halaman ekstensi:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave / Opera / browser Chromium lain: caranya sama
3. Nyalakan **Developer mode**.
4. Klik **Load unpacked** lalu pilih folder `TerPrivacy` (folder yang berisi `manifest.json`).
5. Sematkan ekstensinya, lalu buka atau muat ulang [web.whatsapp.com](https://web.whatsapp.com) atau [instagram.com](https://www.instagram.com).

**Update:** unduh zip baru, ganti folder lama dengan yang baru, lalu klik ↻ pada kartu TerPrivacy di halaman ekstensi. Pengaturanmu tetap tersimpan.

<details>
<summary>Developer: jalankan dari source</summary>

```bash
git clone https://github.com/copycatcodex/TerPrivacy.git
```

Lalu muat folder hasil clone dengan **Load unpacked**.

</details>

## Cara kerjanya

- Satu tag `<style>` per halaman menerapkan CSS `filter: blur()`. Pesan baru langsung tertutup saat muncul.
- WhatsApp dikenali lewat selektor CSS. Nama kelas Instagram acak, jadi TerPrivacy menandai elemennya berdasarkan tata letak (gambar kecil = foto profil, baris pertama sebuah baris obrolan = nama, dan seterusnya). Apa pun yang belum ditandai tetap buram.
- Semua selektor dan aturan penandaan ada di [`core.js`](core.js). Kalau WhatsApp atau Instagram mengubah tata letak halamannya, hanya file itu yang perlu diperbaiki.
- Satu-satunya izin adalah `storage`. Tidak ada permintaan jaringan, tidak ada analitik. Obrolanmu tidak pernah keluar dari browser.

Jalankan pengujian:

```bash
node test.js
```

## Dukung TerPrivacy

TerPrivacy gratis dan dibuat di waktu luang saya. Kalau ini menyelamatkanmu dari momen berbagi layar yang canggung, kamu bisa mentraktir saya satu token:

<p align="center">
  <a href="https://ko-fi.com/tellurfriend"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Token-Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Buy me a token di Ko-fi"></a>
  <a href="assets/qris.png"><img src="https://img.shields.io/badge/QRIS-Scan%20to%20pay-1D4ED8?style=for-the-badge" alt="Bayar dengan QRIS"></a>
</p>

<details>
<summary>Mau pakai QRIS? (Indonesia)</summary>
<br>
<p align="center">
  <img src="assets/qris.png" alt="Kode pembayaran QRIS" width="260">
</p>
</details>

## Disclaimer

- TerPrivacy adalah proyek independen. Proyek ini **tidak berafiliasi dengan, tidak didukung oleh, dan tidak terhubung ke** WhatsApp, Instagram, atau Meta Platforms, Inc. Semua merek dagang adalah milik pemiliknya masing-masing.
- WhatsApp dan Instagram sering mengubah halaman web mereka. Blur bisa berhenti berfungsi kapan saja sampai selektornya diperbarui. **Jangan andalkan ini sebagai satu-satunya perlindungan untuk informasi sensitif.**
- Blur hanyalah lapisan privasi visual. Ia tidak mengenkripsi, menyembunyikan, atau menghapus data apa pun.
- Disediakan "apa adanya", tanpa jaminan apa pun. Gunakan dengan risiko sendiri.

## Lisensi

[MIT](LICENSE) © copycatcodex

Dikembangkan sendiri oleh **copycatcodex**.

## Kontribusi

Kontribusi sangat diterima! 🎉

- **Ada yang tidak buram, atau buram padahal seharusnya tidak?** Buka issue dengan menyebut browser, situsnya, dan HTML elemen tersebut. Cara mendapatkan HTML-nya: klik kanan elemennya, pilih **Inspect**, lalu klik kanan di panel Elements dan pilih **Copy → Copy outerHTML**.
- **Pull request:** fork, buat branch, ubah, jalankan `node test.js`, lalu buka PR. Perbaikan selektor di `core.js` adalah yang paling berharga.
- **Rilis (maintainer):** naikkan `version` di `manifest.json`, commit, lalu push tag yang sesuai, misalnya `git tag v1.3.0 && git push origin v1.3.0`. GitHub Actions akan membangun `TerPrivacy.zip` dan menerbitkan rilisnya.
- Ide situs atau fitur baru sangat diterima lewat issue.

<div align="center">

Kalau TerPrivacy menyelamatkanmu dari momen berbagi layar yang canggung, pertimbangkan memberi ⭐

</div>
