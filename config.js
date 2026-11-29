/* ============================================================
   ТОХИРГОО — зөвхөн энэ файлыг өөрчилнө
   ============================================================ */
window.HANZ_CONFIG = {
  // 1) Firebase Console → Project settings → Your apps → Web app → "firebaseConfig"-ийг энд хуулна
  firebase: {
    apiKey: "AIzaSyCUrjAH_tsOUyYINPY_JR1b6KekoLeygvo",
    authDomain: "hanz-784c3.firebaseapp.com",
    projectId: "hanz-784c3",
    storageBucket: "hanz-784c3.firebasestorage.app",
    messagingSenderId: "268180219795",
    appId: "1:268180219795:web:05e84747a97c3af8c62a66"
  },

  // 2) Таны (админы) имэйл — firestore.rules доторх имэйлтэй ижил байх ёстой
  adminEmail: "batturgantulga927@gmail.com",

  // 3) Багц, үнэ (хоногоор)
  plans: [
    { days: 14, label: "2 долоо хоног", price: "9,900₮" },
    { days: 30, label: "1 сар",          price: "15,000₮" }
  ],

  // 4) Дансны мэдээлэл
  bank: "Худалдаа Хөгжлийн банк",
  account: "4003850305",
  holder: "БАТТӨР ГАНТУЛГА",
  contact: "Утас: 8989-1965 · IBAN: MN340004004003850305"
};
