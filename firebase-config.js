// ============================================================
// Pengaturan Firebase untuk Triply
// Isi dari: Firebase Console → ⚙ Project settings → Your apps → Web app → SDK setup and configuration → Config
// Kalau dibiarkan null, Triply tetap jalan tapi data cuma tersimpan di HP masing-masing.
// ============================================================

window.TRIPLY_FIREBASE = {
  apiKey: "AIzaSyC5u6_1aLu82atPPxLNd5A0s6hARymiIO0",
  authDomain: "triply-jp.firebaseapp.com",
  projectId: "triply-jp",
  storageBucket: "triply-jp.appspot.com"
};

/* Contoh (ganti dengan punyamu, lalu hapus tanda komentar):
window.TRIPLY_FIREBASE = {
  apiKey: "AIza....",
  authDomain: "triply-malang.firebaseapp.com",
  projectId: "triply-malang",
  storageBucket: "triply-malang.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef"
};
*/

// Nama trip. Semua HP dengan nama trip yang sama melihat data yang sama.
window.TRIPLY_TRIP = 'malang-2026';
