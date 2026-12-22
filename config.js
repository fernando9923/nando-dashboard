// URL Web App Apps Script (yang berakhiran /exec). Ganti kalau Anda deploy ulang dengan URL baru.
window.NANDO_CONFIG = {
  // Kunci Web Push (Firebase Console > Project settings > Cloud Messaging > Web Push certificates > Generate key pair).
  // Wajib diisi supaya notifikasi otorisasi muncul di HP boss. Kunci publik ini aman ditaruh di sini.
  VAPID_KEY: "BF5r43DLpFQhrmFkeH8vUTdZabVj7e1P4dFx6BfObtvOs6h9V1ogGTyXAL06reLfuWouqkMd2M5c1poq-jw88ck",

  API_URL: "https://script.google.com/macros/s/AKfycbzi4oCSPWTlYqMx4meGFL1s_zeWEpFRDKZLQmEuuS8RLKAFaPTdIeuuzI3C2HuIexKHDA/exec",

  // Firebase (Lokasi Sales) -- SUDAH TERTANAM, tidak perlu diisi lewat layar lagi. Nilainya sama dengan WebBoss.html.
  FIREBASE: {
    cfg: {
      apiKey: "AIzaSyC5yaIFKyHsHnEqJP7f1VYBwk7mJxEvYMo",
      authDomain: "nando-teknik.firebaseapp.com",
      projectId: "nando-teknik",
      storageBucket: "nando-teknik.firebasestorage.app",
      messagingSenderId: "578663701378",
      appId: "1:578663701378:web:48e2846d8126502b3fcd9b"
    },
    email: "fernando9923@gmail.com",
    pass: "fernando9923@gmail.com"
  }
};
