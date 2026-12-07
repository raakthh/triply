# Triply · Malang Trip

Aplikasi catat talangan, pocket tiap anak, dan rekap pengeluaran trip Jatim Park (10–12 Des 2026).
Cuma file statis: tanpa server, tanpa database, tanpa build.

## Isi paket

| File | Fungsi |
| --- | --- |
| `index.html` | Seluruh aplikasi |
| `manifest.webmanifest` + `icon-*.png` | Biar bisa dipasang di layar utama HP seperti aplikasi |
| `firebase-config.js` | Kunci Firebase biar semua HP sinkron (isi sendiri, lihat di bawah) |
| `sw.js` | Simpan aplikasi di HP supaya tetap kebuka tanpa sinyal |
| `.nojekyll` | Biar GitHub Pages menyajikan file apa adanya |
| `render.yaml` | Pengaturan otomatis untuk Render |

## Deploy ke GitHub Pages

1. Buat repo baru (Public), misalnya `triply`.
2. **Add file → Upload files**, seret semua isi folder ini (bukan folder-nya), lalu Commit.
3. **Settings → Pages** → Source: *Deploy from a branch* → branch `main`, folder `/ (root)` → Save.
4. Tunggu 1–2 menit, buka `https://<username>.github.io/triply/`.

## Deploy ke Render

1. Upload isi folder ini ke repo GitHub (langkah 1–2 di atas).
2. Di render.com: **New → Blueprint**, pilih repo-nya. `render.yaml` sudah mengatur semuanya.
   (Atau **New → Static Site**: Build Command kosong, Publish Directory `.`)
3. Link-nya jadi `https://triply-xxxx.onrender.com`.

## Pasang di HP

Buka link di Chrome → menu ⋮ → **Tambahkan ke layar utama** (iPhone: Safari → Share → *Add to Home Screen*).

## Tentang data

- Aplikasi mulai kosong: 7 anggota (Nadia, Rai, Sheila, Dea, Ara, Aisyah, Alifia) dengan budget Rp500.000, tanpa transaksi. Saat pertama dibuka, tiap orang pilih namanya sendiri.

- Tanpa Firebase: data tersimpan di browser HP masing-masing. Dengan Firebase: data sama di semua HP dan tetap tersimpan di HP saat offline.
- Hapus cache/data browser = data hilang. Rutin tekan **Info → Unduh backup** atau ekspor CSV di tab **Rekap**.
- Pindah data dari versi lain: **Info → Salin data** di versi lama, lalu tempel di **Info → Pulihkan** di versi baru.

## Sinkron ke semua HP (Firebase)

Tanpa Firebase, tiap HP punya catatan sendiri. Dengan Firebase, semua yang buka link melihat data yang sama secara langsung.

1. Buka https://console.firebase.google.com → **Create a project** → nama `triply-malang` → Google Analytics boleh dimatikan → Create.
2. Menu kiri **Build → Firestore Database** → **Create database** → lokasi `asia-southeast2 (Jakarta)` → **Start in production mode** → Create.
3. Tab **Rules**, ganti semua isinya dengan ini lalu **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /trips/{trip}/{document=**} {
      allow read, write: if true;
    }
  }
}
```

4. Klik ⚙ **Project settings** → bagian **Your apps** → ikon **</>** (Web) → nama `triply` → Register app.
5. Salin isi `const firebaseConfig = { ... }` ke `firebase-config.js`, jadi `window.TRIPLY_FIREBASE = { ... };`
6. Commit & push. Di Triply, tulisan di bawah sapaan berubah jadi **● Online · tersinkron ke semua HP**.

Catatan: siapa pun yang punya link bisa ikut mencatat, jadi bagikan link hanya ke grup.
