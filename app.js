/**
 * QurbanPro - Core JavaScript Logic
 * Powered by LocalStorage, custom templates, and elegant interactive simulators.
 */

// Global App State
let state = {
  warga: [],
  panitia: [],
  hewan: [],
  mudhohi: [],
  mustahiq: [],
  sesi: [],
  transaksi: [],
  logs: [],
  settings: {
    masjid: "Masjid Al-Ikhlas",
    panitia: "DKM Al-Ikhlas",
    tanggal: "2026-06-10", // Target Idul Adha 1447 H
    targetDaging: 1.5
  },
  currentUser: null,
  activeView: "dashboard"
};

// Storage keys
const STORAGE_KEY = "qurbanpro_db_state";

// Initialize Application on Load
window.addEventListener("DOMContentLoaded", () => {
  initApp();
});

// App Router and Shell Init
function initApp() {
  loadFromStorage();
  
  if (state.warga.length === 0) {
    generateDemoData();
  }

  // Check login state
  const sessionUser = sessionStorage.getItem("qurbanpro_user");
  if (sessionUser) {
    try {
      let parsedUser = JSON.parse(sessionUser);
      if (parsedUser.nama === "Ahmad Syarif") {
        parsedUser.nama = "Putrangga";
        sessionStorage.setItem("qurbanpro_user", JSON.stringify(parsedUser));
      }
      state.currentUser = parsedUser;
    } catch (e) {
      state.currentUser = JSON.parse(sessionUser);
    }
    showAppDashboard();
  } else {
    showLandingPage();
  }
  
  lucide.createIcons();
}

// Save State to Local Storage
function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Load State from Local Storage
function loadFromStorage() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    try {
      state = JSON.parse(data);
      // Migration to change Ahmad Syarif to Putrangga
      let updated = false;
      if (state.panitia) {
        state.panitia.forEach(p => {
          if (p.nama === "Ahmad Syarif") {
            p.nama = "Putrangga";
            updated = true;
          }
        });
      }
      if (state.logs) {
        state.logs.forEach(l => {
          if (l.desc && l.desc.includes("Ahmad Syarif")) {
            l.desc = l.desc.replace(/Ahmad Syarif/g, "Putrangga");
            updated = true;
          }
        });
      }
      if (updated) {
        saveToStorage();
      }
    } catch (e) {
      console.error("Failed to parse local database, resetting...", e);
    }
  }
}

// Reset entire database
function triggerResetDatabase() {
  if (confirm("Apakah Anda yakin ingin menghapus seluruh basis data? Semua perubahan dan data mudhohi akan hilang permanen.")) {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem("qurbanpro_user");
    state = {
      warga: [],
      panitia: [],
      hewan: [],
      mudhohi: [],
      mustahiq: [],
      sesi: [],
      transaksi: [],
      logs: [],
      settings: {
        masjid: "Masjid Al-Ikhlas",
        panitia: "DKM Al-Ikhlas",
        tanggal: "2026-06-10",
        targetDaging: 1.5
      },
      currentUser: null,
      activeView: "dashboard"
    };
    showToast("Database berhasil dihapus bersih!", "danger");
    showLandingPage();
  }
}

// Force regenerate mock data
function triggerRegenerateDemoData() {
  if (confirm("Apakah Anda yakin ingin mengisi ulang database dengan data simulasi default? Data Anda saat ini akan ditimpa.")) {
    generateDemoData();
    showToast("Demo data berhasil dimuat ulang!", "success");
    if (state.currentUser) {
      switchView(state.activeView);
    }
  }
}

// ================= DEMO DATA GENERATOR =================
function generateDemoData() {
  // 1. Settings
  state.settings = {
    masjid: "Masjid Jami Al-Ikhlas",
    panitia: "Panitia Qurban Al-Ikhlas 1447H",
    tanggal: "2026-06-10",
    targetDaging: 1.5
  };

  // 2. Panitia (Roles)
  state.panitia = [
    { id: "pan-1", nama: "Putrangga", hp: "081234567890", role: "Admin", kupon_diterbitkan: 0 },
    { id: "pan-2", nama: "H. Sulaiman", hp: "082188887777", role: "Ketua Panitia", kupon_diterbitkan: 0 },
    { id: "pan-3", nama: "Rini Astuti", hp: "085711112222", role: "Bendahara", kupon_diterbitkan: 0 },
    { id: "pan-4", nama: "Dedi Hermawan", hp: "089855554444", role: "Tim Hewan", kupon_diterbitkan: 0 },
    { id: "pan-5", nama: "Mamat", hp: "081399990000", role: "Tim Hewan", kupon_diterbitkan: 0 },
    { id: "pan-6", nama: "Joko Widodo", hp: "081122223333", role: "Tim Kupon", kupon_diterbitkan: 0 },
    { id: "pan-7", nama: "Siti Aminah", hp: "085244449999", role: "Tim Distribusi", kupon_diterbitkan: 0 },
    { id: "pan-8", nama: "Cecep", hp: "087766668888", role: "Tim Distribusi", kupon_diterbitkan: 0 },
    { id: "pan-9", nama: "Hendra Wijaya", hp: "081900001111", role: "Tim Dokumentasi", kupon_diterbitkan: 0 }
  ];

  // 3. Warga (Residents)
  state.warga = [
    { id: "wrg-1", nik: "3171012010770001", nama: "Budi Santoso", hp: "081234560001", rt: "01", rw: "04", alamat: "Jl. Anggrek No. 12" },
    { id: "wrg-2", nik: "3171012010770002", nama: "Dewi Sartika", hp: "081234560002", rt: "01", rw: "04", alamat: "Jl. Anggrek No. 24" },
    { id: "wrg-3", nik: "3171012010770003", nama: "Heri Wijaya", hp: "081234560003", rt: "01", rw: "04", alamat: "Jl. Mawar No. 4" },
    { id: "wrg-4", nik: "3171012010770004", nama: "Siti Rahma", hp: "081234560004", rt: "02", rw: "04", alamat: "Jl. Kenanga No. 10" },
    { id: "wrg-5", nik: "3171012010770005", nama: "Yusuf Mansur", hp: "081234560005", rt: "02", rw: "04", alamat: "Jl. Kenanga No. 18" },
    { id: "wrg-6", nik: "3171012010770006", nama: "Wawan Hermawan", hp: "081234560006", rt: "02", rw: "04", alamat: "Jl. Dahlia No. 1" },
    { id: "wrg-7", nik: "3171012010770007", nama: "Edi Sudradjat", hp: "081234560007", rt: "03", rw: "04", alamat: "Jl. Melati No. 5" },
    { id: "wrg-8", nik: "3171012010770008", nama: "Ani Maryani", hp: "081234560008", rt: "03", rw: "04", alamat: "Jl. Melati No. 15" },
    { id: "wrg-9", nik: "3171012010770009", nama: "Taufik Hidayat", hp: "081234560009", rt: "03", rw: "04", alamat: "Jl. Kamboja No. 9" },
    { id: "wrg-10", nik: "3171012010770010", nama: "Rudi Hartono", hp: "081234560010", rt: "04", rw: "04", alamat: "Jl. Flamboyan No. 11" },
    { id: "wrg-11", nik: "3171012010770011", nama: "Kartika Sari", hp: "081234560011", rt: "04", rw: "04", alamat: "Jl. Flamboyan No. 22" },
    { id: "wrg-12", nik: "3171012010770012", nama: "Joko Anwar", hp: "081234560012", rt: "04", rw: "04", alamat: "Jl. Flamboyan No. 3" },
    { id: "wrg-13", nik: "3171012010770013", nama: " Bambang Pamungkas", hp: "081234560013", rt: "01", rw: "04", alamat: "Jl. Anggrek No. 15" },
    { id: "wrg-14", nik: "3171012010770014", nama: "Irfan Bachdim", hp: "081234560014", rt: "02", rw: "04", alamat: "Jl. Kenanga No. 25" },
    { id: "wrg-15", nik: "3171012010770015", nama: "Ahmad Bustomi", hp: "081234560015", rt: "03", rw: "04", alamat: "Jl. Melati No. 29" }
  ];

  // 4. Mudhohi (Donors)
  // Sapi Kelompok A (7 members)
  state.mudhohi = [
    { id: "mdh-1", nama: "H. Sulaiman", hp: "082188887777", alamat: "Komp. Hijau A1", jenis_qurban: "Sapi", nama_atas_qurban: "Sulaiman bin Ibrahim", kelompok_id: "g-sapi-A", status_bayar: "Lunas" },
    { id: "mdh-2", nama: "Budi Santoso", hp: "081234560001", alamat: "Jl. Anggrek No. 12", jenis_qurban: "Sapi", nama_atas_qurban: "Budi Santoso bin Suwito", kelompok_id: "g-sapi-A", status_bayar: "Lunas" },
    { id: "mdh-3", nama: "Heri Wijaya", hp: "081234560003", alamat: "Jl. Mawar No. 4", jenis_qurban: "Sapi", nama_atas_qurban: "Heri Wijaya bin Heru", kelompok_id: "g-sapi-A", status_bayar: "Lunas" },
    { id: "mdh-4", nama: "Yusuf Mansur", hp: "081234560005", alamat: "Jl. Kenanga No. 18", jenis_qurban: "Sapi", nama_atas_qurban: "Yusuf bin Mansur", kelompok_id: "g-sapi-A", status_bayar: "Lunas" },
    { id: "mdh-5", nama: "Edi Sudradjat", hp: "081234560007", alamat: "Jl. Melati No. 5", jenis_qurban: "Sapi", nama_atas_qurban: "Edi bin Sudradjat", kelompok_id: "g-sapi-A", status_bayar: "Lunas" },
    { id: "mdh-6", nama: "Taufik Hidayat", hp: "081234560009", alamat: "Jl. Kamboja No. 9", jenis_qurban: "Sapi", nama_atas_qurban: "Taufik bin Hidayat", kelompok_id: "g-sapi-A", status_bayar: "Lunas" },
    { id: "mdh-7", nama: "Rudi Hartono", hp: "081234560010", alamat: "Jl. Flamboyan No. 11", jenis_qurban: "Sapi", nama_atas_qurban: "Rudi bin Hartono", kelompok_id: "g-sapi-A", status_bayar: "Lunas" },

    // Sapi Kelompok B (4 members, 3 slots left)
    { id: "mdh-8", nama: "Hj. Aminah", hp: "081234560004", alamat: "Jl. Kenanga No. 10", jenis_qurban: "Sapi", nama_atas_qurban: "Aminah binti Sholeh", kelompok_id: "g-sapi-B", status_bayar: "Lunas" },
    { id: "mdh-9", nama: "Joko Anwar", hp: "081234560012", alamat: "Jl. Flamboyan No. 3", jenis_qurban: "Sapi", nama_atas_qurban: "Joko Anwar bin Anwar", kelompok_id: "g-sapi-B", status_bayar: "DP" },
    { id: "mdh-10", nama: "Dewi Sartika", hp: "081234560002", alamat: "Jl. Anggrek No. 24", jenis_qurban: "Sapi", nama_atas_qurban: "Dewi Sartika binti Raden", kelompok_id: "g-sapi-B", status_bayar: "Lunas" },
    { id: "mdh-11", nama: "Bambang P.", hp: "081234560013", alamat: "Jl. Anggrek No. 15", jenis_qurban: "Sapi", nama_atas_qurban: "Bambang bin Pamungkas", kelompok_id: "g-sapi-B", status_bayar: "Belum" },

    // Kambing (Individual - no kelompok_id / 0)
    { id: "mdh-12", nama: "Ustadz Mansur", hp: "085711223344", alamat: "Kavling Hijau B3", jenis_qurban: "Kambing", nama_atas_qurban: "Mansur bin H. Ali", kelompok_id: "k-KB01", status_bayar: "Lunas" },
    { id: "mdh-13", nama: "Kartika Sari", hp: "081234560011", alamat: "Jl. Flamboyan No. 22", jenis_qurban: "Kambing", nama_atas_qurban: "Kartika Sari binti Surya", kelompok_id: "k-KB02", status_bayar: "Lunas" }
  ];

  // 5. Hewan Qurban
  state.hewan = [
    { id: "hwn-1", kode: "SP01", jenis: "Sapi", berat: 380, harga: 28000000, lokasi_kandang: "Kandang Utama (Utara)", status: "Disembelih", kelompok_id: "g-sapi-A", logs: [] },
    { id: "hwn-2", kode: "SP02", jenis: "Sapi", berat: 320, harga: 24500000, lokasi_kandang: "Kandang Utama (Utara)", status: "Siap Disembelih", kelompok_id: "g-sapi-B", logs: [] },
    { id: "hwn-3", kode: "SP03", jenis: "Sapi", berat: 350, harga: 26000000, lokasi_kandang: "Kandang Karantina (Selatan)", status: "Terdaftar", kelompok_id: "", logs: [] },
    { id: "hwn-4", kode: "KB01", jenis: "Kambing", berat: 45, harga: 3500000, lokasi_kandang: "Kandang Kambing A", status: "Selesai", kelompok_id: "k-KB01", logs: [] },
    { id: "hwn-5", kode: "KB02", jenis: "Kambing", berat: 40, harga: 3200000, lokasi_kandang: "Kandang Kambing A", status: "Dipotong", kelompok_id: "k-KB02", logs: [] }
  ];

  // 6. Sesi Distribusi
  state.sesi = [
    { id: "ses-1", nama: "Sesi 1 - RT 01 & RT 02", tanggal: "2026-06-10", jam_mulai: "08:30", jam_selesai: "10:00", lokasi: "Halaman Barat Masjid", kuota_max: 50, terisi: 0 },
    { id: "ses-2", nama: "Sesi 2 - RT 03 & RT 04", tanggal: "2026-06-10", jam_mulai: "10:00", jam_selesai: "11:30", lokasi: "Halaman Barat Masjid", kuota_max: 50, terisi: 0 },
    { id: "ses-3", nama: "Sesi 3 - Panitia & Mudhohi", tanggal: "2026-06-10", jam_mulai: "13:00", jam_selesai: "14:30", lokasi: "Serambi Belakang Masjid", kuota_max: 50, terisi: 0 },
    { id: "ses-4", nama: "Sesi 4 - Fakir Miskin & Umum", tanggal: "2026-06-10", jam_mulai: "14:30", jam_selesai: "16:00", lokasi: "Pintu Timur Masjid", kuota_max: 50, terisi: 0 }
  ];

  // 7. Mustahiq (Penerima)
  state.mustahiq = [
    { id: "mst-1", nama: "Slamet Rahardjo", kategori: "Fakir miskin", kupon_code: "KUP-67891", status_kupon: "Sudah Diambil", sesi_id: "ses-4" },
    { id: "mst-2", nama: "Sutrisno", kategori: "Warga sekitar", kupon_code: "KUP-67892", status_kupon: "Belum Diambil", sesi_id: "ses-1" },
    { id: "mst-3", nama: "Karta Wijaya", kategori: "Warga sekitar", kupon_code: "KUP-67893", status_kupon: "Belum Diambil", sesi_id: "ses-1" },
    { id: "mst-4", nama: "H. Sukri", kategori: "Tokoh masyarakat", kupon_code: "KUP-67894", status_kupon: "Belum Diambil", sesi_id: "ses-3" },
    { id: "mst-5", nama: "Hj. Sulaiman (Mudhohi)", kategori: "Mudhohi", kupon_code: "KUP-67895", status_kupon: "Belum Diambil", sesi_id: "ses-3" },
    { id: "mst-6", nama: "Mamat (Panitia)", kategori: "Panitia", kupon_code: "KUP-67896", status_kupon: "Sudah Diambil", sesi_id: "ses-3" }
  ];

  // Calculate Sesi Fill counts
  updateSesiCounts();

  // 8. Transaksi RAB Keuangan
  state.transaksi = [
    // Pemasukan
    { id: "trx-1", tipe: "Pemasukan", kategori: "Iuran mudhohi", nominal: 28000000, keterangan: "Pembayaran Lunas Sapi Kelompok A (7 Orang @ Rp 4jt)", tanggal: "2026-05-15T10:00:00" },
    { id: "trx-2", tipe: "Pemasukan", kategori: "Iuran mudhohi", nominal: 12000000, keterangan: "Uang Muka/DP Sapi Kelompok B (3 Orang @ Rp 4jt)", tanggal: "2026-05-18T14:30:00" },
    { id: "trx-3", tipe: "Pemasukan", kategori: "Iuran mudhohi", nominal: 3500000, keterangan: "Lunas Kambing Ustadz Mansur", tanggal: "2026-05-20T09:00:00" },
    { id: "trx-4", tipe: "Pemasukan", kategori: "Iuran mudhohi", nominal: 3200000, keterangan: "Lunas Kambing Kartika Sari", tanggal: "2026-05-21T11:00:00" },
    { id: "trx-5", tipe: "Pemasukan", kategori: "Donasi", nominal: 5000000, keterangan: "Sumbangan Operasional H. Ahmad", tanggal: "2026-05-22T16:00:00" },
    
    // Pengeluaran
    { id: "trx-6", tipe: "Pengeluaran", kategori: "Pembelian hewan", nominal: 26000000, keterangan: "Beli Sapi SP01 (Bobot 380kg)", tanggal: "2026-05-25T08:00:00" },
    { id: "trx-7", tipe: "Pengeluaran", kategori: "Pembelian hewan", nominal: 3000000, keterangan: "Beli Kambing KB01 (Bobot 45kg)", tanggal: "2026-05-25T09:30:00" },
    { id: "trx-8", tipe: "Pengeluaran", kategori: "Perlengkapan", nominal: 1200000, keterangan: "Sewa Tenda & Sound System Penjagalan", tanggal: "2026-05-28T14:00:00" },
    { id: "trx-9", tipe: "Pengeluaran", kategori: "Konsumsi", nominal: 800000, keterangan: "Konsumsi Rapat Pleno Panitia", tanggal: "2026-05-29T19:00:00" },
    { id: "trx-10", tipe: "Pengeluaran", kategori: "Operasional", nominal: 600000, keterangan: "Beli Terpal Plastik & Kantong Daging Besek", tanggal: "2026-05-30T10:00:00" }
  ];

  // 9. Activity Logs
  state.logs = [
    { time: "2026-05-30T13:45:00", desc: "Hewan SP01 diubah statusnya menjadi 'Disembelih' oleh Putrangga" },
    { time: "2026-05-30T14:10:00", desc: "Kupon KUP-67891 sukses diverifikasi & diambil oleh Slamet Rahardjo" },
    { time: "2026-05-30T14:32:00", desc: "Pendaftaran Mudhohi baru: Hj. Aminah (Grup Sapi B)" },
    { time: "2026-05-30T15:00:00", desc: "RAB Pemasukan Donasi Rp 5.000.000 dicatat oleh Rini Astuti (Bendahara)" }
  ];

  saveToStorage();
}

// Recalculate filled numbers for sessions based on mustahiqs
function updateSesiCounts() {
  state.sesi.forEach(s => {
    s.terisi = state.mustahiq.filter(m => m.sesi_id === s.id && m.status_kupon !== "Batal").length;
  });
}

// Add logs
function addLog(desc) {
  const newLog = {
    time: new Date().toISOString(),
    desc: desc
  };
  state.logs.unshift(newLog);
  if (state.logs.length > 50) {
    state.logs.pop();
  }
  saveToStorage();
}

// Helpers
function formatRupiah(val) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
}

function formatDateIndo(dateStr) {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(date);
}

function formatTimeOnly(dateStr) {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat("id-ID", { timeStyle: "short" }).format(date);
}

// Scroll layout link
function scrollToElement(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// ================= ROUTING & SCREEN CONTROLLER =================
function showLandingPage() {
  document.getElementById("landingPage").style.display = "block";
  document.getElementById("authPage").style.display = "none";
  document.getElementById("appDashboard").style.display = "none";
}

function showAuthPage() {
  document.getElementById("landingPage").style.display = "none";
  document.getElementById("authPage").style.display = "flex";
  document.getElementById("appDashboard").style.display = "none";
}

function showAppDashboard() {
  document.getElementById("landingPage").style.display = "none";
  document.getElementById("authPage").style.display = "none";
  document.getElementById("appDashboard").style.display = "flex";
  
  // Set current user profiles
  document.getElementById("sidebarName").innerText = state.currentUser.nama;
  document.getElementById("sidebarRole").innerText = state.currentUser.role;
  document.getElementById("sidebarAvatar").innerText = state.currentUser.nama.charAt(0).toUpperCase();
  document.getElementById("topbarUserName").innerText = state.currentUser.nama;
  document.getElementById("topbarUserRole").innerText = state.currentUser.role;

  applyRolePermissions();
  switchView("dashboard");
}

function handleLogin() {
  const user = document.getElementById("loginUser").value.trim().toLowerCase();
  const pass = document.getElementById("loginPass").value.trim();

  // Simple hardcoded mapping for demo convenience
  let matchedPanitia = state.panitia.find(p => p.nama.toLowerCase().includes(user) || p.role.toLowerCase() === user);
  
  if (!matchedPanitia && (user === "admin" || user === "putrangga")) {
    matchedPanitia = state.panitia[0]; // Putrangga
  }

  if (matchedPanitia) {
    state.currentUser = matchedPanitia;
    sessionStorage.setItem("qurbanpro_user", JSON.stringify(matchedPanitia));
    showToast(`Selamat datang kembali, ${matchedPanitia.nama}!`, "success");
    showAppDashboard();
  } else {
    showToast("Pengguna atau kata sandi tidak terdaftar!", "danger");
  }
}

function quickLogin(roleName) {
  const matched = state.panitia.find(p => p.role === roleName);
  if (matched) {
    state.currentUser = matched;
    sessionStorage.setItem("qurbanpro_user", JSON.stringify(matched));
    showToast(`Masuk sebagai ${roleName} (Demo Cepat)`, "success");
    showAppDashboard();
  }
}

function handleLogout() {
  if (confirm("Apakah Anda yakin ingin keluar dari sistem?")) {
    state.currentUser = null;
    sessionStorage.removeItem("qurbanpro_user");
    showToast("Anda telah keluar.", "info");
    showLandingPage();
  }
}

// Role-Based Access Control Menu Hiding/Disabling
function applyRolePermissions() {
  const role = state.currentUser.role;
  const menuItems = document.querySelectorAll(".menu-item");
  
  menuItems.forEach(item => {
    const menuTarget = item.getAttribute("data-menu");
    let hasAccess = true;

    if (role === "Bendahara") {
      hasAccess = ["dashboard", "rab", "pengaturan"].includes(menuTarget);
    } else if (role === "Tim Hewan") {
      hasAccess = ["dashboard", "hewan", "kelompok"].includes(menuTarget);
    } else if (role === "Tim Distribusi" || role === "Tim Kupon") {
      hasAccess = ["dashboard", "mustahiq", "sesi", "scan", "kupon", "sertifikat"].includes(menuTarget);
    }
    // Admin, Ketua, Dokumentasi can see all, but let's hide specific sensitive views if needed.
    
    if (hasAccess) {
      item.style.display = "flex";
      item.classList.remove("disabled-menu");
    } else {
      item.style.display = "none"; // Hide completely for clean SaaS experience
    }
  });
}

function switchView(viewName) {
  // Check access permission again (safety check)
  const role = state.currentUser.role;
  let allowed = true;
  
  if (role === "Bendahara" && !["dashboard", "rab", "pengaturan"].includes(viewName)) allowed = false;
  if (role === "Tim Hewan" && !["dashboard", "hewan", "kelompok"].includes(viewName)) allowed = false;
  if ((role === "Tim Distribusi" || role === "Tim Kupon") && !["dashboard", "mustahiq", "sesi", "scan", "kupon", "sertifikat"].includes(viewName)) allowed = false;

  if (!allowed) {
    showToast("Akses Ditolak: Anda tidak diijinkan mengakses menu ini.", "danger");
    return;
  }

  state.activeView = viewName;
  
  // Update sidebar activation
  document.querySelectorAll(".menu-item").forEach(item => {
    if (item.getAttribute("data-menu") === viewName) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Switch panels
  document.querySelectorAll(".view-panel").forEach(panel => {
    panel.classList.remove("active");
  });
  
  const targetPanel = document.getElementById(`panel-${viewName}`);
  if (targetPanel) {
    targetPanel.classList.add("active");
  }

  // Update Topbar Title
  let viewTitle = viewName.charAt(0).toUpperCase() + viewName.slice(1);
  if (viewName === "rab") viewTitle = "Laporan RAB & Keuangan";
  if (viewName === "hewan") viewTitle = "Manajemen Hewan Qurban";
  if (viewName === "warga") viewTitle = "Basis Data Warga RT/RW";
  if (viewName === "panitia") viewTitle = "Manajemen Panitia";
  if (viewName === "mudhohi") viewTitle = "Registrasi Mudhohi";
  if (viewName === "mustahiq") viewTitle = "Manajemen Mustahiq & Kupon";
  if (viewName === "sesi") viewTitle = "Sesi & Antrean Distribusi";
  if (viewName === "scan") viewTitle = "Pindai Kupon Digital";
  if (viewName === "kupon") viewTitle = "Kupon Digital Mustahiq";
  if (viewName === "sertifikat") viewTitle = "Sertifikat Mudhohi";
  if (viewName === "pengaturan") viewTitle = "Konfigurasi Sistem";
  
  document.getElementById("activeViewTitle").innerText = viewTitle;

  // Trigger sub-renderers
  triggerViewRenderer(viewName);
  
  // Re-create icons since we might inject dynamic template tags
  lucide.createIcons();
  
  // Close mobile sidebar drawer if open
  document.getElementById("sidebarMenu").classList.remove("mobile-open");
}

function toggleMobileSidebar() {
  document.getElementById("sidebarMenu").classList.toggle("mobile-open");
}

// Router dispatcher to renderers
function triggerViewRenderer(viewName) {
  switch (viewName) {
    case "dashboard":
      renderDashboard();
      break;
    case "warga":
      renderWargaTable();
      break;
    case "panitia":
      renderPanitiaTable();
      break;
    case "mudhohi":
      renderMudhohiTable();
      break;
    case "hewan":
      renderHewanGrid();
      break;
    case "kelompok":
      renderKelompokGrid();
      break;
    case "mustahiq":
      renderMustahiqTable();
      break;
    case "sesi":
      renderSesiList();
      renderSesiQueueTable();
      break;
    case "kupon":
      populateKuponSelectors();
      break;
    case "sertifikat":
      populateSertifikatSelectors();
      break;
    case "rab":
      renderRABDashboard();
      renderRabTable();
      break;
    case "pengaturan":
      loadSettingsForm();
      break;
  }
}

// ================= TOAST NOTIFICATION MODULE =================
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  let iconName = "check-circle";
  if (type === "danger") iconName = "alert-circle";
  if (type === "warning") iconName = "alert-triangle";
  if (type === "info") iconName = "info";

  toast.innerHTML = `
    <i data-lucide="${iconName}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(15px)";
    toast.style.transition = "all 0.5s ease";
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}

// Modal open/close helpers
function openModal(id) {
  document.getElementById(id).style.display = "flex";
  lucide.createIcons();
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// ================= PANEL: DASHBOARD RENDER =================
function renderDashboard() {
  // Stats counts
  document.getElementById("dashTotalHewan").innerText = state.hewan.length + " Ekor";
  const cowCount = state.hewan.filter(h => h.jenis === "Sapi").length;
  const goatCount = state.hewan.filter(h => h.jenis === "Kambing").length;
  document.getElementById("dashTotalSapi").innerText = cowCount;
  document.getElementById("dashTotalKambing").innerText = goatCount;

  document.getElementById("dashTotalMudhohi").innerText = state.mudhohi.length + " Orang";
  document.getElementById("dashTotalMustahiq").innerText = state.mustahiq.length + " Orang";

  // Balance calculation
  const totalIn = state.transaksi.filter(t => t.tipe === "Pemasukan").reduce((sum, t) => sum + t.nominal, 0);
  const totalOut = state.transaksi.filter(t => t.tipe === "Pengeluaran").reduce((sum, t) => sum + t.nominal, 0);
  document.getElementById("dashSaldoRAB").innerText = formatRupiah(totalIn - totalOut);

  // Status Workflow distributions
  const workflowStages = ["Terdaftar", "Siap Disembelih", "Disembelih", "Dikuliti", "Dipotong", "Dikemas", "Selesai"];
  const chartContainer = document.getElementById("dashHewanStatusChart");
  chartContainer.innerHTML = "";

  workflowStages.forEach(status => {
    const count = state.hewan.filter(h => h.status === status).length;
    const pct = state.hewan.length ? (count / state.hewan.length) * 100 : 0;
    
    // Select color variable
    let statusClass = "badge-terdaftar";
    if (status === "Siap Disembelih") statusClass = "badge-siap";
    if (status === "Disembelih") statusClass = "badge-disembelih";
    if (status === "Dikuliti") statusClass = "badge-dikuliti";
    if (status === "Dipotong") statusClass = "badge-dipotong";
    if (status === "Dikemas") statusClass = "badge-dikemas";
    if (status === "Selesai") statusClass = "badge-selesai";

    chartContainer.innerHTML += `
      <div class="stat-row">
        <div class="stat-label-wrap">
          <span class="badge ${statusClass}">${status}</span>
          <span>${count} Ekor (${Math.round(pct)}%)</span>
        </div>
        <div class="stat-bar-outer">
          <div class="stat-bar-inner" style="width: ${pct}%; background-color: var(--primary);"></div>
        </div>
      </div>
    `;
  });

  // Coupons progress
  const totalKupon = state.mustahiq.filter(m => m.status_kupon !== "Batal").length;
  const ScannedKupon = state.mustahiq.filter(m => m.status_kupon === "Sudah Diambil").length;
  const pendingKupon = totalKupon - ScannedKupon;
  
  document.getElementById("dashScannedKuponText").innerText = `${ScannedKupon} / ${totalKupon}`;
  document.getElementById("dashPendingKuponText").innerText = `${pendingKupon} / ${totalKupon}`;
  
  const scanPct = totalKupon ? (ScannedKupon / totalKupon) * 100 : 0;
  const pendPct = totalKupon ? (pendingKupon / totalKupon) * 100 : 0;

  document.getElementById("dashScannedKuponBar").style.width = scanPct + "%";
  document.getElementById("dashPendingKuponBar").style.width = pendPct + "%";

  // Render recent activity logs (max 5)
  const logsList = document.getElementById("dashActivityLogs");
  logsList.innerHTML = "";
  if (state.logs.length === 0) {
    logsList.innerHTML = `<div style="text-align:center; color:var(--text-muted); font-size:0.85rem; padding:1rem;">Belum ada riwayat aktivitas.</div>`;
  } else {
    state.logs.slice(0, 5).forEach(l => {
      logsList.innerHTML += `
        <div class="log-item">
          <div class="log-time">${formatTimeOnly(l.time)}</div>
          <div class="log-desc">${l.desc}</div>
        </div>
      `;
    });
  }

  // Render locations status
  const cageBox = document.getElementById("dashKandangStatus");
  cageBox.innerHTML = "";
  
  // Find distinct locations
  const locations = [...new Set(state.hewan.map(h => h.lokasi_kandang))];
  locations.forEach(loc => {
    if (!loc) return;
    const animalsInLoc = state.hewan.filter(h => h.lokasi_kandang === loc);
    const count = animalsInLoc.length;
    const animalNames = animalsInLoc.map(a => `${a.kode} (${a.status})`).join(", ");
    
    cageBox.innerHTML += `
      <div style="padding: 0.75rem; border:1px solid var(--border-color); border-radius:10px; margin-bottom:0.5rem; background: #fafafa;">
        <div style="font-weight:700; font-size:0.85rem; color:var(--primary-dark); display:flex; justify-content:space-between;">
          <span>🏡 ${loc}</span>
          <span class="badge badge-success">${count} Ekor</span>
        </div>
        <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem; word-break:break-all;">
          ${animalNames}
        </div>
      </div>
    `;
  });
}

// ================= PANEL: DATA WARGA (CITIZENS) =================
function renderWargaTable() {
  const tbody = document.querySelector("#wargaTable tbody");
  tbody.innerHTML = "";
  
  const searchVal = document.getElementById("wargaSearch").value.toLowerCase();
  const rtVal = document.getElementById("wargaFilterRT").value;

  const filtered = state.warga.filter(w => {
    const matchesSearch = w.nama.toLowerCase().includes(searchVal) || w.nik.includes(searchVal) || w.hp.includes(searchVal);
    const matchesRT = rtVal === "" || w.rt === rtVal;
    return matchesSearch && matchesRT;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">Data warga tidak ditemukan.</td></tr>`;
    return;
  }

  filtered.forEach(w => {
    tbody.innerHTML += `
      <tr>
        <td><code>${w.nik}</code></td>
        <td style="font-weight:600;">${w.nama}</td>
        <td>${w.hp}</td>
        <td>RT ${w.rt} / RW ${w.rw}</td>
        <td>
          <div style="display:flex; gap:0.25rem;">
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem;" onclick="editWarga('${w.id}')"><i data-lucide="edit-3" style="width:12px; height:12px;"></i></button>
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem; color:var(--danger); border-color:var(--danger);" onclick="deleteWarga('${w.id}')"><i data-lucide="trash-2" style="width:12px; height:12px;"></i></button>
          </div>
        </td>
      </tr>
    `;
  });
  lucide.createIcons();
}

function openAddWargaModal() {
  document.getElementById("wargaModalTitle").innerHTML = `<i data-lucide="user-plus"></i> Tambah Warga Baru`;
  document.getElementById("wargaForm").reset();
  document.getElementById("wargaId").value = "";
  openModal("modalWarga");
}

function editWarga(id) {
  const w = state.warga.find(x => x.id === id);
  if (!w) return;
  
  document.getElementById("wargaModalTitle").innerHTML = `<i data-lucide="edit-3"></i> Edit Data Warga`;
  document.getElementById("wargaId").value = w.id;
  document.getElementById("wargaNik").value = w.nik;
  document.getElementById("wargaNama").value = w.nama;
  document.getElementById("wargaHp").value = w.hp;
  document.getElementById("wargaRt").value = w.rt;
  document.getElementById("wargaRw").value = w.rw;
  document.getElementById("wargaAlamat").value = w.alamat;
  
  openModal("modalWarga");
}

function deleteWarga(id) {
  if (confirm("Apakah Anda yakin ingin menghapus warga ini dari database?")) {
    state.warga = state.warga.filter(x => x.id !== id);
    saveToStorage();
    showToast("Data warga berhasil dihapus", "success");
    renderWargaTable();
  }
}

function handleWargaSubmit(e) {
  e.preventDefault();
  const id = document.getElementById("wargaId").value;
  const nik = document.getElementById("wargaNik").value.trim();
  const nama = document.getElementById("wargaNama").value.trim();
  const hp = document.getElementById("wargaHp").value.trim();
  const rt = document.getElementById("wargaRt").value.trim();
  const rw = document.getElementById("wargaRw").value.trim();
  const alamat = document.getElementById("wargaAlamat").value.trim();

  // Validate duplicate NIK
  const duplicateNik = state.warga.find(w => w.nik === nik && w.id !== id);
  if (duplicateNik) {
    showToast("NIK sudah terdaftar sebelumnya!", "danger");
    return;
  }

  if (id) {
    // Edit
    const index = state.warga.findIndex(w => w.id === id);
    state.warga[index] = { id, nik, nama, hp, rt, rw, alamat };
    showToast("Data warga berhasil diperbarui!", "success");
  } else {
    // Add
    const newWarga = {
      id: "wrg-" + Date.now(),
      nik, nama, hp, rt, rw, alamat
    };
    state.warga.push(newWarga);
    showToast("Warga baru berhasil ditambahkan!", "success");
  }

  saveToStorage();
  closeModal("modalWarga");
  renderWargaTable();
}

// ================= SIMULATE IMPORT CITIZENS CSV =================
let simulatedValidImportRows = [];

function openImportModal() {
  simulatedValidImportRows = [];
  document.getElementById("importPreviewArea").style.display = "none";
  document.getElementById("btnConfirmImport").style.display = "none";
  openModal("modalImportWarga");
}

function simulateCsvImport() {
  // Hardcoded fake raw CSV file contents
  const mockCsvData = [
    { nik: "3171012010779001", nama: "Hasan Sadikin", hp: "081299991111", rt: "01", rw: "04", alamat: "Jl. Anggrek No. 3" },
    { nik: "3171012010779002", nama: "Farida Utami", hp: "081299992222", rt: "02", rw: "04", alamat: "Jl. Dahlia No. 19" },
    { nik: "3171012010770001", nama: "Budi Santoso", hp: "081234560001", rt: "01", rw: "04", alamat: "Jl. Anggrek No. 12" }, // Duplicate NIK
    { nik: "3171012010779004", nama: "Yudi Prasetyo", hp: "081234560002", rt: "03", rw: "04", alamat: "Jl. Melati No. 40" }, // Duplicate HP
    { nik: "3171012010779005", nama: "Zaenal Abidin", hp: "085699998888", rt: "04", rw: "04", alamat: "Jl. Flamboyan No. 7" }
  ];

  const tbody = document.querySelector("#importPreviewTable");
  tbody.innerHTML = `
    <tr style="background:var(--primary-soft);">
      <th>Nama</th>
      <th>NIK</th>
      <th>RT/RW</th>
      <th>Hasil Validasi</th>
    </tr>
  `;

  simulatedValidImportRows = [];
  let duplicates = 0;
  let valids = 0;

  mockCsvData.forEach(row => {
    // Validate
    const dupNik = state.warga.some(w => w.nik === row.nik);
    const dupHp = state.warga.some(w => w.hp === row.hp);
    
    let statusBadge = "";
    if (dupNik) {
      statusBadge = `<span class="badge badge-danger">Duplikat NIK</span>`;
      duplicates++;
    } else if (dupHp) {
      statusBadge = `<span class="badge badge-warning">Duplikat HP</span>`;
      duplicates++;
    } else {
      statusBadge = `<span class="badge badge-success">Valid</span>`;
      simulatedValidImportRows.push(row);
      valids++;
    }

    tbody.innerHTML += `
      <tr>
        <td style="font-weight:600;">${row.nama}</td>
        <td><code>${row.nik}</code></td>
        <td>RT ${row.rt}/RW ${row.rw}</td>
        <td>${statusBadge}</td>
      </tr>
    `;
  });

  document.getElementById("importValidationStats").innerHTML = `
    Ditemukan <strong style="color:var(--success);">${valids} baris valid</strong> dan <strong style="color:var(--danger);">${duplicates} baris terduplikasi</strong> (akan diabaikan).
  `;

  document.getElementById("importPreviewArea").style.display = "block";
  if (valids > 0) {
    document.getElementById("btnConfirmImport").style.display = "inline-flex";
  } else {
    document.getElementById("btnConfirmImport").style.display = "none";
  }
}

function executeImportData() {
  if (simulatedValidImportRows.length === 0) return;
  
  simulatedValidImportRows.forEach(row => {
    state.warga.push({
      id: "wrg-" + Math.floor(Math.random() * 10000000),
      nik: row.nik,
      nama: row.nama,
      hp: row.hp,
      rt: row.rt,
      rw: row.rw,
      alamat: row.alamat
    });
  });

  addLog(`${simulatedValidImportRows.length} data warga baru di-import via CSV.`);
  saveToStorage();
  closeModal("modalImportWarga");
  showToast(`${simulatedValidImportRows.length} warga berhasil di-import!`, "success");
  renderWargaTable();
}

// ================= PANEL: DATA PANITIA (COMMITTEE) =================
function renderPanitiaTable() {
  const tbody = document.querySelector("#panitiaTable tbody");
  tbody.innerHTML = "";
  
  const searchVal = document.getElementById("panitiaSearch").value.toLowerCase();

  const filtered = state.panitia.filter(p => p.nama.toLowerCase().includes(searchVal) || p.role.toLowerCase().includes(searchVal));

  filtered.forEach(p => {
    tbody.innerHTML += `
      <tr>
        <td style="font-weight:600;">${p.nama}</td>
        <td>${p.hp}</td>
        <td><span class="badge badge-info">${p.role}</span></td>
        <td>KUP-PAN-${p.id.split("-")[1] || "1"}</td>
        <td>
          <div style="display:flex; gap:0.25rem;">
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem;" onclick="printIDCard('${p.id}')"><i data-lucide="printer" style="width:12px; height:12px;"></i> ID Card</button>
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem;" onclick="editPanitia('${p.id}')"><i data-lucide="edit-3" style="width:12px; height:12px;"></i></button>
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem; color:var(--danger); border-color:var(--danger);" onclick="deletePanitia('${p.id}')"><i data-lucide="trash-2" style="width:12px; height:12px;"></i></button>
          </div>
        </td>
      </tr>
    `;
  });
  lucide.createIcons();
}

function openAddPanitiaModal() {
  document.getElementById("panitiaModalTitle").innerHTML = `<i data-lucide="user-plus"></i> Tambah Panitia Baru`;
  document.getElementById("panitiaForm").reset();
  document.getElementById("panitiaId").value = "";
  openModal("modalPanitia");
}

function editPanitia(id) {
  const p = state.panitia.find(x => x.id === id);
  if (!p) return;

  document.getElementById("panitiaModalTitle").innerHTML = `<i data-lucide="edit-3"></i> Edit Data Panitia`;
  document.getElementById("panitiaId").value = p.id;
  document.getElementById("panitiaNama").value = p.nama;
  document.getElementById("panitiaHp").value = p.hp;
  document.getElementById("panitiaRole").value = p.role;
  
  openModal("modalPanitia");
}

function deletePanitia(id) {
  if (confirm("Apakah Anda yakin ingin menghapus panitia ini?")) {
    state.panitia = state.panitia.filter(x => x.id !== id);
    saveToStorage();
    showToast("Data panitia berhasil dihapus", "success");
    renderPanitiaTable();
  }
}

function handlePanitiaSubmit(e) {
  e.preventDefault();
  const id = document.getElementById("panitiaId").value;
  const nama = document.getElementById("panitiaNama").value.trim();
  const hp = document.getElementById("panitiaHp").value.trim();
  const role = document.getElementById("panitiaRole").value;

  if (id) {
    const index = state.panitia.findIndex(p => p.id === id);
    state.panitia[index] = { ...state.panitia[index], nama, hp, role };
    showToast("Data panitia diperbarui!", "success");
  } else {
    state.panitia.push({
      id: "pan-" + Date.now(),
      nama, hp, role, kupon_diterbitkan: 0
    });
    showToast("Panitia baru berhasil ditambahkan!", "success");
  }
  
  saveToStorage();
  closeModal("modalPanitia");
  renderPanitiaTable();
}

// ID CARD Printer preview
function printIDCard(id) {
  const p = state.panitia.find(x => x.id === id);
  if (!p) return;

  const container = document.getElementById("printPreviewContainer");
  container.innerHTML = `
    <div class="idcard-preview" id="idcardPrintTarget">
      <div class="idcard-top">
        <div style="font-family:var(--font-islamic); font-size:1.5rem; color:var(--gold); font-weight:700; line-height:1.2;">ق</div>
        <div style="font-size:0.8rem; letter-spacing:1px; font-weight:700;">ID CARD PANITIA</div>
        <div style="font-size:0.6rem; color:var(--gold-soft);">${state.settings.masjid}</div>
      </div>
      <div class="idcard-photo-box">
        ${p.nama.charAt(0).toUpperCase()}
      </div>
      <div class="idcard-mid">
        <div class="idcard-name">${p.nama}</div>
        <div class="idcard-role">${p.role}</div>
        
        <div style="margin-top:0.5rem; display:flex; justify-content:center;">
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=90x90&data=${encodeURIComponent('KUP-PAN-' + p.id)}" style="border:1.5px solid var(--gold); border-radius:6px; padding:2px; background:white;">
        </div>
        <div style="font-size:0.55rem; color:var(--text-muted); margin-top:0.25rem;">
          ID: KUP-PAN-${p.id.split("-")[1] || "1"} (Tim Konsumsi Daging)
        </div>
      </div>
      <div style="background:var(--primary-dark); padding:0.5rem; text-align:center; font-size:0.65rem; color:white; border-top:1.5px solid var(--gold);">
        Masa Berlaku: Idul Adha ${new Date(state.settings.tanggal).getFullYear()} M
      </div>
    </div>
  `;

  openModal("modalPrintPreview");
}

// ================= PANEL: MUDHOHI (DONORS) =================
function renderMudhohiTable() {
  const tbody = document.querySelector("#mudhohiTable tbody");
  tbody.innerHTML = "";
  
  const searchVal = document.getElementById("mudhohiSearch").value.toLowerCase();
  const filterTipe = document.getElementById("mudhohiFilterTipe").value;

  const filtered = state.mudhohi.filter(m => {
    const matchesSearch = m.nama.toLowerCase().includes(searchVal) || m.hp.includes(searchVal) || m.nama_atas_qurban.toLowerCase().includes(searchVal);
    const matchesTipe = filterTipe === "" || m.jenis_qurban === filterTipe;
    return matchesSearch && matchesTipe;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">Data Mudhohi tidak ditemukan.</td></tr>`;
    return;
  }

  filtered.forEach(m => {
    let paymentBadge = "badge-danger";
    if (m.status_bayar === "Lunas") paymentBadge = "badge-success";
    if (m.status_bayar === "DP") paymentBadge = "badge-warning";

    const kelompokText = m.jenis_qurban === "Sapi" ? (m.kelompok_id ? m.kelompok_id.replace("g-sapi-", "Kelompok ") : "Belum Ada Kelompok") : "-";

    tbody.innerHTML += `
      <tr>
        <td style="font-weight:600;">${m.nama}</td>
        <td>${m.hp}</td>
        <td style="font-style:italic;">${m.nama_atas_qurban}</td>
        <td><span class="badge ${m.jenis_qurban === "Sapi" ? "badge-info" : "badge-warning"}">${m.jenis_qurban}</span></td>
        <td style="font-weight:600; color:var(--primary-dark);">${kelompokText}</td>
        <td><span class="badge ${paymentBadge}">${m.status_bayar}</span></td>
        <td>
          <div style="display:flex; gap:0.25rem;">
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem;" title="Cetak Bukti & Sertifikat" onclick="openPrintDocsMenu('${m.id}')"><i data-lucide="printer" style="width:12px; height:12px;"></i></button>
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem; color:#25d366; border-color:#25d366;" title="Kirim WA Konfirmasi" onclick="triggerWaSimulation('mudhohi_reg', '${m.id}')"><i data-lucide="message-square" style="width:12px; height:12px;"></i> WA</button>
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem;" onclick="editMudhohi('${m.id}')"><i data-lucide="edit-3" style="width:12px; height:12px;"></i></button>
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem; color:var(--danger); border-color:var(--danger);" onclick="deleteMudhohi('${m.id}')"><i data-lucide="trash-2" style="width:12px; height:12px;"></i></button>
          </div>
        </td>
      </tr>
    `;
  });
  lucide.createIcons();
}

function openAddMudhohiModal() {
  document.getElementById("mudhohiModalTitle").innerHTML = `<i data-lucide="plus"></i> Pendaftaran Mudhohi`;
  document.getElementById("mudhohiForm").reset();
  document.getElementById("mudhohiId").value = "";
  openModal("modalMudhohi");
}

function editMudhohi(id) {
  const m = state.mudhohi.find(x => x.id === id);
  if (!m) return;
  
  document.getElementById("mudhohiModalTitle").innerHTML = `<i data-lucide="edit-3"></i> Edit Data Mudhohi`;
  document.getElementById("mudhohiId").value = m.id;
  document.getElementById("mudhohiNama").value = m.nama;
  document.getElementById("mudhohiHp").value = m.hp;
  document.getElementById("mudhohiAlamat").value = m.alamat;
  document.getElementById("mudhohiTipe").value = m.jenis_qurban;
  document.getElementById("mudhohiStatusBayar").value = m.status_bayar;
  document.getElementById("mudhohiAtasNama").value = m.nama_atas_qurban;

  openModal("modalMudhohi");
}

function deleteMudhohi(id) {
  if (confirm("Apakah Anda yakin ingin menghapus mudhohi ini? Kelompok hewan akan diperbarui otomatis.")) {
    const m = state.mudhohi.find(x => x.id === id);
    state.mudhohi = state.mudhohi.filter(x => x.id !== id);
    
    // Also remove from mustahiq database if they were registered automatically as beneficiaries
    state.mustahiq = state.mustahiq.filter(mst => mst.kupon_code !== `KUP-MDH-${id.split("-")[1]}`);
    
    saveToStorage();
    updateSesiCounts();
    showToast("Data mudhohi berhasil dihapus", "success");
    renderMudhohiTable();
  }
}

function handleMudhohiSubmit(e) {
  e.preventDefault();
  const id = document.getElementById("mudhohiId").value;
  const nama = document.getElementById("mudhohiNama").value.trim();
  const hp = document.getElementById("mudhohiHp").value.trim();
  const alamat = document.getElementById("mudhohiAlamat").value.trim();
  const jenis_qurban = document.getElementById("mudhohiTipe").value;
  const status_bayar = document.getElementById("mudhohiStatusBayar").value;
  const nama_atas_qurban = document.getElementById("mudhohiAtasNama").value.trim();

  if (jenis_qurban === "Kambing") {
    // Validasi kambing max 1 nama
    if (nama_atas_qurban.split(",").length > 1) {
      showToast("Untuk Kambing, qurban hanya atas nama 1 orang saja!", "danger");
      return;
    }
  }

  if (id) {
    const idx = state.mudhohi.findIndex(m => m.id === id);
    const oldVal = state.mudhohi[idx];
    state.mudhohi[idx] = { ...oldVal, nama, hp, alamat, jenis_qurban, status_bayar, nama_atas_qurban };
    showToast("Data mudhohi diperbarui!", "success");
  } else {
    // Assigning to a group
    let kelompok_id = "";
    
    if (jenis_qurban === "Sapi") {
      // Find a cow group that has less than 7 slots
      const groups = ["g-sapi-A", "g-sapi-B", "g-sapi-C", "g-sapi-D", "g-sapi-E"];
      for (const g of groups) {
        const count = state.mudhohi.filter(m => m.kelompok_id === g).length;
        if (count < 7) {
          kelompok_id = g;
          break;
        }
      }
      if (!kelompok_id) {
        kelompok_id = "g-sapi-new-" + Date.now();
      }
    } else {
      // Goat is standalone
      kelompok_id = "k-KB" + Math.floor(Math.random() * 100);
    }

    const mudhohiId = "mdh-" + Date.now();
    state.mudhohi.push({
      id: mudhohiId,
      nama, hp, alamat, jenis_qurban, nama_atas_qurban, kelompok_id, status_bayar
    });

    // Auto-create a mustahiq entry (quota slot) for mudhohi package
    const couponCode = `KUP-MDH-${mudhohiId.split("-")[1]}`;
    state.mustahiq.push({
      id: "mst-mdh-" + Date.now(),
      nama: `${nama} (Mudhohi)`,
      kategori: "Mudhohi",
      kupon_code: couponCode,
      status_kupon: "Belum Diambil",
      sesi_id: "ses-3" // Sesi 3 for Panitia & Mudhohi
    });

    // Log financial transaction entry (Auto RAB)
    if (status_bayar === "Lunas" || status_bayar === "DP") {
      const nominal = jenis_qurban === "Sapi" ? 4000000 : 3200000;
      state.transaksi.push({
        id: "trx-" + Date.now(),
        tipe: "Pemasukan",
        kategori: "Iuran mudhohi",
        nominal: status_bayar === "Lunas" ? nominal : (nominal / 2),
        keterangan: `Iuran Qurban ${jenis_qurban} atas nama ${nama} (${status_bayar})`,
        tanggal: new Date().toISOString()
      });
    }

    addLog(`Pendaftaran mudhohi baru: ${nama} (${jenis_qurban})`);
    showToast("Mudhohi berhasil didaftarkan dan ditambahkan ke antrean kupon!", "success");
  }

  saveToStorage();
  updateSesiCounts();
  closeModal("modalMudhohi");
  renderMudhohiTable();
}

function openPrintDocsMenu(id) {
  // Directly open the certificate page for that mudhohi
  switchView("sertifikat");
  document.getElementById("sertifikatMudhohiSelector").value = id;
  renderCertificatePreview();
}

// ================= PANEL: HEWAN QURBAN (INVENTORY) =================
function renderHewanGrid() {
  const container = document.getElementById("hewanGrid");
  container.innerHTML = "";

  const jenisFilter = document.getElementById("hewanFilterJenis").value;
  const statusFilter = document.getElementById("hewanFilterStatus").value;

  const filtered = state.hewan.filter(h => {
    const matchesJenis = jenisFilter === "" || h.jenis === jenisFilter;
    const matchesStatus = statusFilter === "" || h.status === statusFilter;
    return matchesJenis && matchesStatus;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column:1/-1; text-align:center; color:var(--text-muted); padding:3rem 0;">Tidak ada hewan qurban terdaftar.</div>`;
    return;
  }

  filtered.forEach(h => {
    let statusClass = "badge-terdaftar";
    if (h.status === "Siap Disembelih") statusClass = "badge-siap";
    if (h.status === "Disembelih") statusClass = "badge-disembelih";
    if (h.status === "Dikuliti") statusClass = "badge-dikuliti";
    if (h.status === "Dipotong") statusClass = "badge-dipotong";
    if (h.status === "Dikemas") statusClass = "badge-dikemas";
    if (h.status === "Selesai") statusClass = "badge-selesai";

    const groupText = h.jenis === "Sapi" ? (h.kelompok_id ? h.kelompok_id.replace("g-sapi-", "Grup ") : "Belum Berkelompok") : "Kambing Mandiri";
    
    // Fetch mudhohi names linked to this cow
    let mudhohiNames = "";
    if (h.jenis === "Sapi" && h.kelompok_id) {
      mudhohiNames = state.mudhohi.filter(m => m.kelompok_id === h.kelompok_id).map(m => m.nama).join(", ");
    } else if (h.jenis === "Kambing") {
      const owner = state.mudhohi.find(m => m.kelompok_id === h.kelompok_id);
      mudhohiNames = owner ? owner.nama : "Tanpa Mudhohi";
    }

    container.innerHTML += `
      <div class="animal-card animate-fade-in">
        <span class="animal-badge-status badge ${statusClass}">${h.status}</span>
        <div class="animal-photo-stub">
          ${h.jenis === "Sapi" ? `
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2v2" />
              <path d="m9 11 1.5 2.5" />
              <path d="m15 11-1.5 2.5" />
              <path d="M21 12v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6c0-4.4 3.6-8 8-8h2c4.4 0 8 3.6 8 8Z" />
              <path d="M6 12h.01" />
              <path d="M18 12h.01" />
              <path d="M12 16h0" />
            </svg>
          ` : `
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 8q-2 -4 -4 -4q-2 0 -4 4" />
              <path d="M6 5q-2 1 -2 3q0 2 2 1" />
              <path d="M18 5q2 1 2 3q0 2 -2 1" />
              <path d="M6 9h12l-2 8H8L6 9z" />
              <circle cx="9" cy="11" r="1" fill="currentColor" />
              <circle cx="15" cy="11" r="1" fill="currentColor" />
              <path d="M10 15h4" />
            </svg>
          `}
        </div>
        <div class="animal-card-body">
          <div class="animal-code">${h.kode}</div>
          <div class="animal-group-title">${groupText}</div>
          
          <div class="animal-meta">
            <span>Berat: <strong>${h.berat} Kg</strong></span>
            <span>Harga: <strong>${formatRupiah(h.harga)}</strong></span>
            <span style="grid-column:1/-1;">Kandang: <strong>${h.lokasi_kandang}</strong></span>
          </div>

          <div style="font-size:0.75rem; border-top:1px solid var(--border-color); padding-top:0.5rem; margin-bottom:1rem; color:var(--text-muted);">
            Mudhohi: <strong style="color:var(--text-dark);">${mudhohiNames || "Belum Ada"}</strong>
          </div>

          <div class="animal-actions">
            <button class="btn-outline" style="padding:0.4rem; font-size:0.8rem;" onclick="editHewan('${h.id}')" title="Edit Info"><i data-lucide="edit-3" style="width:14px;"></i></button>
            <button class="btn-gold" style="padding:0.4rem; font-size:0.8rem;" onclick="changeHewanStatusFlow('${h.id}')">Alur Status</button>
            <button class="btn-outline" style="padding:0.4rem; font-size:0.8rem; border-color:var(--danger); color:var(--danger);" onclick="deleteHewan('${h.id}')"><i data-lucide="trash-2" style="width:14px;"></i></button>
          </div>
        </div>
      </div>
    `;
  });
  lucide.createIcons();
}

function openAddHewanModal() {
  document.getElementById("hewanModalTitle").innerHTML = `<i data-lucide="plus"></i> Tambah Hewan Baru`;
  document.getElementById("hewanForm").reset();
  document.getElementById("hewanId").value = "";
  
  // Populate cow groups dropdown options
  populateCowGroupSelector();
  
  openModal("modalHewan");
}

function populateCowGroupSelector(selectedVal = "") {
  const select = document.getElementById("hewanKelompok");
  select.innerHTML = `<option value="">Tanpa Kelompok / Pilih Nanti</option>`;
  
  // Find cow groups
  const groups = [...new Set(state.mudhohi.filter(m => m.jenis_qurban === "Sapi").map(m => m.kelompok_id))];
  groups.forEach(g => {
    if (!g) return;
    const count = state.mudhohi.filter(m => m.kelompok_id === g).length;
    select.innerHTML += `<option value="${g}" ${g === selectedVal ? 'selected' : ''}>${g.replace("g-sapi-", "Kelompok ")} (${count}/7 Peserta)</option>`;
  });
}

function editHewan(id) {
  const h = state.hewan.find(x => x.id === id);
  if (!h) return;

  document.getElementById("hewanModalTitle").innerHTML = `<i data-lucide="edit-3"></i> Edit Hewan Qurban`;
  document.getElementById("hewanId").value = h.id;
  document.getElementById("hewanKode").value = h.kode;
  document.getElementById("hewanJenis").value = h.jenis;
  document.getElementById("hewanBerat").value = h.berat;
  document.getElementById("hewanHarga").value = h.harga;
  document.getElementById("hewanKandang").value = h.lokasi_kandang;
  
  populateCowGroupSelector(h.kelompok_id);
  openModal("modalHewan");
}

function deleteHewan(id) {
  if (confirm("Apakah Anda yakin ingin menghapus hewan ini?")) {
    state.hewan = state.hewan.filter(x => x.id !== id);
    saveToStorage();
    showToast("Hewan qurban berhasil dihapus", "success");
    renderHewanGrid();
  }
}

function handleHewanSubmit(e) {
  e.preventDefault();
  const id = document.getElementById("hewanId").value;
  const kode = document.getElementById("hewanKode").value.trim().toUpperCase();
  const jenis = document.getElementById("hewanJenis").value;
  const berat = Number(document.getElementById("hewanBerat").value);
  const harga = Number(document.getElementById("hewanHarga").value);
  const lokasi_kandang = document.getElementById("hewanKandang").value.trim();
  const kelompok_id = document.getElementById("hewanKelompok").value;

  if (id) {
    const idx = state.hewan.findIndex(h => h.id === id);
    state.hewan[idx] = { ...state.hewan[idx], kode, jenis, berat, harga, lokasi_kandang, kelompok_id };
    showToast("Detail hewan diperbarui!", "success");
  } else {
    state.hewan.push({
      id: "hwn-" + Date.now(),
      kode, jenis, berat, harga, lokasi_kandang, status: "Terdaftar", kelompok_id, logs: []
    });
    
    // Auto record purchase in RAB (financial ledger)
    state.transaksi.push({
      id: "trx-" + Date.now(),
      tipe: "Pengeluaran",
      kategori: "Pembelian hewan",
      nominal: harga,
      keterangan: `Pembelian Hewan ${jenis} Kode ${kode}`,
      tanggal: new Date().toISOString()
    });

    addLog(`Registrasi Hewan baru: ${kode} (${jenis})`);
    showToast("Hewan baru ditambahkan dan pengeluaran dicatat ke RAB!", "success");
  }

  saveToStorage();
  closeModal("modalHewan");
  renderHewanGrid();
}

// Animal Workflow changes
function changeHewanStatusFlow(id) {
  const h = state.hewan.find(x => x.id === id);
  if (!h) return;

  const statusWorkflow = ["Terdaftar", "Siap Disembelih", "Disembelih", "Dikuliti", "Dipotong", "Dikemas", "Selesai"];
  const currentIdx = statusWorkflow.indexOf(h.status);
  
  if (currentIdx === statusWorkflow.length - 1) {
    showToast("Hewan sudah berada pada tahap selesai!", "info");
    return;
  }

  const nextStatus = statusWorkflow[currentIdx + 1];
  
  if (confirm(`Ubah status hewan ${h.kode} dari '${h.status}' ke '${nextStatus}'?`)) {
    h.status = nextStatus;
    
    const logMsg = `Status hewan ${h.kode} diubah menjadi '${nextStatus}' oleh ${state.currentUser.nama}`;
    addLog(logMsg);
    
    // Save to storage
    saveToStorage();
    renderHewanGrid();
    
    // Trigger WA simulation alert
    triggerWaSimulation("hewan_status", id);
  }
}

// ================= PANEL: KELOMPOK QURBAN =================
function renderKelompokGrid() {
  const container = document.getElementById("kelompokSapiGrid");
  container.innerHTML = "";
  
  const groups = ["g-sapi-A", "g-sapi-B", "g-sapi-C", "g-sapi-D"];
  
  groups.forEach(g => {
    const members = state.mudhohi.filter(m => m.kelompok_id === g);
    const count = members.length;
    
    let membersListHtml = "";
    for (let i = 0; i < 7; i++) {
      const member = members[i];
      if (member) {
        let payBadge = "badge-danger";
        if (member.status_bayar === "Lunas") payBadge = "badge-success";
        if (member.status_bayar === "DP") payBadge = "badge-warning";

        membersListHtml += `
          <li style="display:flex; justify-content:space-between; align-items:center; padding: 0.5rem 0; border-bottom:1px solid #f1f5f9; font-size:0.85rem;">
            <span>${i+1}. <strong>${member.nama}</strong> <span style="font-size:0.7rem; color:var(--text-muted);">(${member.nama_atas_qurban})</span></span>
            <span class="badge ${payBadge}">${member.status_bayar}</span>
          </li>
        `;
      } else {
        membersListHtml += `
          <li style="display:flex; justify-content:space-between; align-items:center; padding: 0.5rem 0; border-bottom:1px solid #f1f5f9; font-size:0.85rem; color:var(--text-muted); font-style:italic;">
            <span>${i+1}. Slot Kosong</span>
            <button class="btn-outline" style="padding:0.15rem 0.4rem; font-size:0.7rem;" onclick="openAddMudhohiModal()">+ Isi Slot</button>
          </li>
        `;
      }
    }

    // Check if cow is linked
    const linkedAnimal = state.hewan.find(h => h.kelompok_id === g);
    const linkedStatusHtml = linkedAnimal 
      ? `<div style="margin-top:0.75rem; font-size:0.8rem; background:var(--primary-soft); padding:0.5rem; border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
          <span>🐄 Hewan: <strong>${linkedAnimal.kode}</strong></span>
          <span class="badge badge-success">${linkedAnimal.status}</span>
         </div>`
      : `<div style="margin-top:0.75rem; font-size:0.8rem; background:#fee2e2; padding:0.5rem; border-radius:8px; color:#b91c1c;">
          ⚠️ Hewan Belum Ditautkan!
         </div>`;

    container.innerHTML += `
      <div class="app-card" style="margin-bottom:0; border: 1.5px solid ${count === 7 ? 'var(--primary-light)' : 'var(--border-color)'};">
        <div class="app-card-header" style="padding-bottom:0.5rem; border-bottom:2px solid var(--gold); margin-bottom:1rem;">
          <h4 style="color:var(--primary-dark); font-weight:800;">${g.replace("g-sapi-", "Kelompok Sapi ")}</h4>
          <span class="badge ${count === 7 ? 'badge-success' : 'badge-warning'}">${count} / 7 Peserta</span>
        </div>
        <ul style="list-style:none;">
          ${membersListHtml}
        </ul>
        ${linkedStatusHtml}
      </div>
    `;
  });
}

// ================= PANEL: MUSTAHIQ & BULK GENERATORS =================
function renderMustahiqTable() {
  const tbody = document.querySelector("#mustahiqTable tbody");
  tbody.innerHTML = "";
  
  const searchVal = document.getElementById("mustahiqSearch").value.toLowerCase();
  const katVal = document.getElementById("mustahiqFilterKategori").value;
  const statusVal = document.getElementById("mustahiqFilterStatus").value;

  const filtered = state.mustahiq.filter(m => {
    const matchesSearch = m.nama.toLowerCase().includes(searchVal) || m.kupon_code.includes(searchVal);
    const matchesKategori = katVal === "" || m.kategori === katVal;
    const matchesStatus = statusVal === "" || m.status_kupon === statusVal;
    return matchesSearch && matchesKategori && matchesStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">Data mustahiq / kupon kosong.</td></tr>`;
    return;
  }

  filtered.forEach(m => {
    let statClass = "badge-terdaftar";
    if (m.status_kupon === "Sudah Diambil") statClass = "badge-success";
    if (m.status_kupon === "Batal") statClass = "badge-danger";

    const linkedSesi = state.sesi.find(s => s.id === m.sesi_id);
    const sesiText = linkedSesi ? linkedSesi.nama : "Belum Masuk Sesi";

    tbody.innerHTML += `
      <tr>
        <td style="font-weight:600;">${m.nama}</td>
        <td><span class="badge badge-info">${m.kategori}</span></td>
        <td><code>${m.kupon_code}</code></td>
        <td style="font-size:0.8rem; font-weight:600;">${sesiText}</td>
        <td><span class="badge ${statClass}">${m.status_kupon}</span></td>
        <td>
          <div style="display:flex; gap:0.25rem;">
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem;" title="Lihat Kupon" onclick="openDigitalCoupon('${m.id}')"><i data-lucide="ticket" style="width:12px; height:12px;"></i> Kupon</button>
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem; color:#25d366; border-color:#25d366;" title="WA Jadwal Pengambilan" onclick="triggerWaSimulation('kupon_mustahiq', '${m.id}')"><i data-lucide="message-square" style="width:12px; height:12px;"></i> WA</button>
            <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem; color:var(--danger); border-color:var(--danger);" onclick="deleteMustahiq('${m.id}')"><i data-lucide="trash-2" style="width:12px; height:12px;"></i></button>
          </div>
        </td>
      </tr>
    `;
  });
  lucide.createIcons();
}

function openAddMustahiqModal() {
  document.getElementById("mustahiqModalTitle").innerHTML = `<i data-lucide="plus"></i> Tambah Mustahiq Baru`;
  document.getElementById("mustahiqForm").reset();
  document.getElementById("mustahiqId").value = "";

  // Populate sessions dropdown options
  const select = document.getElementById("mustahiqSesi");
  select.innerHTML = "";
  state.sesi.forEach(s => {
    select.innerHTML += `<option value="${s.id}">${s.nama} (${s.terisi}/${s.kuota_max} Orang)</option>`;
  });

  openModal("modalMustahiq");
}

function handleMustahiqSubmit(e) {
  e.preventDefault();
  const id = document.getElementById("mustahiqId").value;
  const nama = document.getElementById("mustahiqNama").value.trim();
  const kategori = document.getElementById("mustahiqKategori").value;
  const sesi_id = document.getElementById("mustahiqSesi").value;

  const targetSesi = state.sesi.find(s => s.id === sesi_id);
  if (targetSesi && targetSesi.terisi >= targetSesi.kuota_max) {
    alert("⚠️ Sesi yang dipilih sudah penuh (maks. 50 kuota)!");
    return;
  }

  if (id) {
    // edit
  } else {
    // add
    state.mustahiq.push({
      id: "mst-" + Date.now(),
      nama, kategori,
      kupon_code: "KUP-" + Math.floor(10000 + Math.random() * 90000),
      status_kupon: "Belum Diambil",
      sesi_id
    });
    showToast("Mustahiq baru terdaftar!", "success");
  }

  saveToStorage();
  updateSesiCounts();
  closeModal("modalMustahiq");
  renderMustahiqTable();
}

function deleteMustahiq(id) {
  if (confirm("Apakah Anda yakin ingin membatalkan/menghapus kupon mustahiq ini?")) {
    state.mustahiq = state.mustahiq.filter(x => x.id !== id);
    saveToStorage();
    updateSesiCounts();
    showToast("Kupon mustahiq dihapus.", "info");
    renderMustahiqTable();
  }
}

// Bulk generate coupons per RT
function openBulkMustahiqModal() {
  openModal("modalBulkMustahiq");
}

function handleBulkMustahiqGenerate(e) {
  e.preventDefault();
  const rtVal = document.getElementById("bulkRt").value;
  const kategori = document.getElementById("bulkKategori").value;

  // Find citizens in that RT who are NOT already in mustahiq list
  const citizensInRt = state.warga.filter(w => w.rt === rtVal);
  
  if (citizensInRt.length === 0) {
    showToast(`Tidak ditemukan data warga di RT ${rtVal}.`, "warning");
    closeModal("modalBulkMustahiq");
    return;
  }

  let countGenerated = 0;
  
  citizensInRt.forEach(w => {
    // Check duplicate
    const exists = state.mustahiq.some(m => m.nama.includes(w.nama));
    if (!exists) {
      // Find session with available slots
      let assignedSesiId = "";
      for (const s of state.sesi) {
        if (s.terisi < s.kuota_max) {
          assignedSesiId = s.id;
          s.terisi++; // increment local calculation temporarily
          break;
        }
      }

      if (!assignedSesiId) {
        // Fallback to first session if all are completely full
        assignedSesiId = state.sesi[0].id;
      }

      state.mustahiq.push({
        id: "mst-bulk-" + Math.random().toString(36).substr(2, 9),
        nama: w.nama,
        kategori,
        kupon_code: "KUP-" + Math.floor(10000 + Math.random() * 90000),
        status_kupon: "Belum Diambil",
        sesi_id: assignedSesiId
      });
      countGenerated++;
    }
  });

  saveToStorage();
  updateSesiCounts();
  closeModal("modalBulkMustahiq");
  showToast(`Berhasil men-generate ${countGenerated} kupon digital untuk RT ${rtVal}!`, "success");
  renderMustahiqTable();
}

function openDigitalCoupon(id) {
  switchView("kupon");
  document.getElementById("kuponMustahiqSelector").value = id;
  renderDigitalCouponPreview();
}

// ================= PANEL: SESI DISTRIBUSI (SESSIONS) =================
function renderSesiList() {
  const container = document.getElementById("sesiListContainer");
  container.innerHTML = "";
  
  // Populate sessions select lists as well
  const queueSel = document.getElementById("sesiQueueSelector");
  const currentSelVal = queueSel.value;
  queueSel.innerHTML = "";

  updateSesiCounts();

  state.sesi.forEach(s => {
    queueSel.innerHTML += `<option value="${s.id}" ${s.id === currentSelVal ? 'selected' : ''}>${s.nama}</option>`;

    let warningHtml = "";
    if (s.terisi >= s.kuota_max) {
      warningHtml = `<span style="font-size:0.7rem; background:#fee2e2; color:#ef4444; border:1px solid #fecaca; padding:2px 6px; border-radius:4px; font-weight:700; display:block; margin-top:0.5rem; text-align:center;">⚠️ KUOTA PENUH! (Maks. 50)</span>`;
    }

    container.innerHTML += `
      <div style="padding:1rem; border:1.5px solid ${s.terisi >= s.kuota_max ? 'var(--danger)' : 'var(--border-color)'}; border-radius:12px; background:white; position:relative;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
          <div>
            <strong style="color:var(--primary-dark); font-size:0.95rem;">${s.nama}</strong>
            <p style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">
              📅 ${formatDateIndo(s.tanggal)} | 🕒 ${s.jam_mulai} - ${s.jam_selesai} WIB
              <br>📍 Lokasi: ${s.lokasi}
            </p>
          </div>
          <div style="text-align:right;">
            <span class="badge ${s.terisi >= s.kuota_max ? 'badge-danger' : 'badge-success'}" style="font-size:0.8rem;">
              ${s.terisi} / ${s.kuota_max}
            </span>
          </div>
        </div>
        ${warningHtml}
        <div style="display:flex; justify-content:flex-end; gap:0.25rem; margin-top:0.75rem; border-top:1px solid var(--border-color); padding-top:0.5rem;">
          <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.7rem;" onclick="editSesi('${s.id}')"><i data-lucide="edit-2" style="width:12px;"></i></button>
          <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.7rem; color:var(--danger); border-color:var(--danger);" onclick="deleteSesi('${s.id}')"><i data-lucide="trash" style="width:12px;"></i></button>
        </div>
      </div>
    `;
  });
  lucide.createIcons();
}

function handleCreateSesi(e) {
  e.preventDefault();
  const id = document.getElementById("sesiId").value;
  const nama = document.getElementById("sesiNama").value.trim();
  const tanggal = document.getElementById("sesiTanggal").value;
  const jam_mulai = document.getElementById("sesiMulai").value;
  const jam_selesai = document.getElementById("sesiSelesai").value;
  const lokasi = document.getElementById("sesiLokasi").value.trim();
  const kuota_max = Number(document.getElementById("sesiKuota").value);

  if (id) {
    const idx = state.sesi.findIndex(s => s.id === id);
    state.sesi[idx] = { ...state.sesi[idx], nama, tanggal, jam_mulai, jam_selesai, lokasi, kuota_max };
    showToast("Sesi berhasil diubah!", "success");
  } else {
    state.sesi.push({
      id: "ses-" + Date.now(),
      nama, tanggal, jam_mulai, jam_selesai, lokasi, kuota_max, terisi: 0
    });
    showToast("Sesi distribusi baru ditambahkan!", "success");
  }

  saveToStorage();
  document.getElementById("sesiForm").reset();
  document.getElementById("sesiId").value = "";
  renderSesiList();
  renderSesiQueueTable();
}

function editSesi(id) {
  const s = state.sesi.find(x => x.id === id);
  if (!s) return;
  
  document.getElementById("sesiId").value = s.id;
  document.getElementById("sesiNama").value = s.nama;
  document.getElementById("sesiTanggal").value = s.tanggal;
  document.getElementById("sesiMulai").value = s.jam_mulai;
  document.getElementById("sesiSelesai").value = s.jam_selesai;
  document.getElementById("sesiLokasi").value = s.lokasi;
  document.getElementById("sesiKuota").value = s.kuota_max;
}

function deleteSesi(id) {
  if (confirm("Apakah Anda yakin ingin menghapus sesi ini? Penerima di dalam sesi ini harus di-alokasikan ulang.")) {
    state.sesi = state.sesi.filter(x => x.id !== id);
    // Remove linkages
    state.mustahiq.forEach(m => {
      if (m.sesi_id === id) m.sesi_id = "";
    });
    saveToStorage();
    renderSesiList();
    renderSesiQueueTable();
    showToast("Sesi berhasil dihapus.", "warning");
  }
}

function renderSesiQueueTable() {
  const select = document.getElementById("sesiQueueSelector");
  const activeSesiId = select.value;
  const tbody = document.querySelector("#sesiQueueTable tbody");
  tbody.innerHTML = "";

  if (!activeSesiId) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">Pilih sesi untuk melihat antrean.</td></tr>`;
    return;
  }

  const filteredMustahiq = state.mustahiq.filter(m => m.sesi_id === activeSesiId);

  if (filteredMustahiq.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">Tidak ada antrean terdaftar pada sesi ini.</td></tr>`;
    return;
  }

  filteredMustahiq.forEach((m, index) => {
    let badg = "badge-terdaftar";
    if (m.status_kupon === "Sudah Diambil") badg = "badge-success";
    if (m.status_kupon === "Batal") badg = "badge-danger";

    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td style="font-weight:600;">${m.nama}</td>
        <td>${m.kategori}</td>
        <td><code>${m.kupon_code}</code></td>
        <td><span class="badge ${badg}">${m.status_kupon}</span></td>
      </tr>
    `;
  });
}

// ================= PANEL: SCAN COUPOUN VALIDATOR =================
function simulateCameraScanTrigger() {
  // Pull a random mustahiq that has NOT taken their package
  const available = state.mustahiq.filter(m => m.status_kupon === "Belum Diambil");
  
  if (available.length === 0) {
    showToast("Semua kupon mustahiq sudah diambil!", "warning");
    return;
  }
  
  const randomM = available[Math.floor(Math.random() * available.length)];
  
  // Set viewfinder status
  const stat = document.getElementById("scannerStatus");
  stat.innerText = "Kupon terdeteksi! Membaca data...";
  stat.style.color = "var(--success)";
  
  setTimeout(() => {
    processScanResult(randomM.kupon_code);
    stat.innerText = "Pindai Selesai. Hasil ditampilkan.";
    stat.style.color = "white";
  }, 1000);
}

function handleManualScan() {
  const code = document.getElementById("manualCouponInput").value.trim().toUpperCase();
  if (!code) {
    showToast("Masukkan kode kupon terlebih dahulu!", "warning");
    return;
  }
  processScanResult(code);
}

function processScanResult(code) {
  const card = document.getElementById("scanResultCard");
  const placeholder = document.getElementById("scanResultPlaceholder");
  const infoBox = document.getElementById("scanResultData");

  // Lookup code
  const m = state.mustahiq.find(x => x.kupon_code === code);
  
  placeholder.style.display = "none";
  infoBox.style.display = "block";

  if (!m) {
    infoBox.innerHTML = `
      <div style="text-align:center; padding:1rem; border:2px solid var(--danger); border-radius:12px; background:#fee2e2; color:#b91c1c;">
        <i data-lucide="x-circle" style="width:48px; height:48px; margin-bottom:0.5rem;"></i>
        <h4 style="font-size:1.15rem; font-weight:800;">KUPON TIDAK VALID!</h4>
        <p style="font-size:0.85rem; margin-top:0.25rem;">Kode kupon <strong>"${code}"</strong> tidak ditemukan di database panitia.</p>
        <button class="btn-outline" style="border-color:#b91c1c; color:#b91c1c; margin-top:1rem; background:transparent;" onclick="resetScannerView()">Scan Ulang</button>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  // Found - check status
  if (m.status_kupon === "Sudah Diambil") {
    infoBox.innerHTML = `
      <div style="padding:1.25rem; border:2px solid var(--danger); border-radius:16px; background:#fee2e2; color:#991b1b;">
        <div style="display:flex; align-items:center; gap:0.5rem; font-weight:800; font-size:1.2rem; margin-bottom:0.5rem;">
          <i data-lucide="alert-octagon" style="color:var(--danger)"></i> PERINGATAN GANDA!
        </div>
        <p style="font-size:0.9rem; line-height:1.4;">
          Kupon <strong>${m.kupon_code}</strong> atas nama <strong>${m.nama}</strong> sudah pernah diklaim/diambil sebelumnya!
          <br><br>
          <span style="font-weight:700; background:white; color:#991b1b; padding:4px 8px; border-radius:6px; font-size:0.8rem; display:inline-block;">Status: SUDAH DIKLASIFIKASIKAN</span>
        </p>
        <button class="btn-primary" style="background:var(--danger); border-color:#991b1b; margin-top:1.25rem; width:100%; justify-content:center;" onclick="resetScannerView()">Tutup & Scan Kembali</button>
      </div>
    `;
  } else if (m.status_kupon === "Batal") {
    infoBox.innerHTML = `
      <div style="text-align:center; padding:1.5rem; border:1px solid var(--border-color); border-radius:12px; background:#f1f5f9;">
        <i data-lucide="minus-circle" style="width:36px; height:36px; margin-bottom:0.5rem;"></i>
        <h4>Kupon Dibatalkan</h4>
        <p style="font-size:0.85rem; color:var(--text-muted);">Kupon ${m.kupon_code} milik ${m.nama} telah dibatalkan panitia.</p>
        <button class="btn-outline" style="margin-top:1rem;" onclick="resetScannerView()">Kembali</button>
      </div>
    `;
  } else {
    // Valid and ready
    const linkedSesi = state.sesi.find(s => s.id === m.sesi_id);
    const sesiText = linkedSesi ? linkedSesi.nama : "Tanpa Sesi";

    infoBox.innerHTML = `
      <div style="padding:1.5rem; border:2px solid var(--success); border-radius:16px; background:#ecfdf5;">
        <div style="display:flex; align-items:center; gap:0.5rem; font-weight:800; font-size:1.25rem; color:#065f46; margin-bottom:1rem;">
          <i data-lucide="check-circle" style="color:var(--success)"></i> KUPON VALID & SIAP AMBIL
        </div>
        
        <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.9rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between;"><span style="color:var(--text-muted)">Penerima:</span> <strong>${m.nama}</strong></div>
          <div style="display:flex; justify-content:space-between;"><span style="color:var(--text-muted)">Kategori:</span> <span class="badge badge-info">${m.kategori}</span></div>
          <div style="display:flex; justify-content:space-between;"><span style="color:var(--text-muted)">Kode Kupon:</span> <code>${m.kupon_code}</code></div>
          <div style="display:flex; justify-content:space-between;"><span style="color:var(--text-muted)">Sesi Jadwal:</span> <strong>${sesiText}</strong></div>
        </div>

        <button class="btn-primary" style="width:100%; justify-content:center; padding:1rem; font-size:1.05rem;" onclick="claimCouponItem('${m.id}')">
          <i data-lucide="check"></i> Tandai Sudah Diambil
        </button>
      </div>
    `;
  }
  lucide.createIcons();
}

function claimCouponItem(id) {
  const m = state.mustahiq.find(x => x.id === id);
  if (!m) return;

  m.status_kupon = "Sudah Diambil";
  addLog(`Kupon ${m.kupon_code} milik ${m.nama} ditandai Sudah Diambil.`);
  saveToStorage();
  
  showToast("Klaim daging sukses!", "success");
  
  // Refresh scanner card outcome details
  processScanResult(m.kupon_code);
}

function resetScannerView() {
  document.getElementById("manualCouponInput").value = "";
  document.getElementById("scanResultPlaceholder").style.display = "block";
  document.getElementById("scanResultData").style.display = "none";
}

// ================= PANEL: KUPON DIGITAL VIEW =================
function populateKuponSelectors() {
  const select = document.getElementById("kuponMustahiqSelector");
  select.innerHTML = "";
  
  state.mustahiq.forEach(m => {
    select.innerHTML += `<option value="${m.id}">${m.nama} (${m.kupon_code})</option>`;
  });
  
  renderDigitalCouponPreview();
}

function renderDigitalCouponPreview() {
  const select = document.getElementById("kuponMustahiqSelector");
  const id = select.value;
  if (!id) return;

  const m = state.mustahiq.find(x => x.id === id);
  if (!m) return;

  const linkedSesi = state.sesi.find(s => s.id === m.sesi_id);
  const sesiText = linkedSesi 
    ? `${linkedSesi.nama} (${linkedSesi.jam_mulai} - ${linkedSesi.jam_selesai} WIB)`
    : "Sesi Belum Alokasi";

  document.getElementById("couponCodeVal").innerText = m.kupon_code;
  document.getElementById("couponNameVal").innerText = m.nama;
  
  const catBadge = document.getElementById("couponCategoryVal");
  catBadge.innerText = m.kategori;
  catBadge.className = `badge badge-info`;
  
  document.getElementById("couponSessionVal").innerText = sesiText;
  document.getElementById("couponMosqueInfo").innerText = `Tahun Dzulhijjah ${new Date(state.settings.tanggal).getFullYear()} M`;

  // Draw QR Image
  const qrDiv = document.getElementById("couponQrOutput");
  qrDiv.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(m.kupon_code)}" alt="QR Kupon" style="width:140px; height:140px;">`;
}

function printActiveCoupon() {
  const cardHtml = document.getElementById("printableDigitalCoupon").outerHTML;
  const container = document.getElementById("printPreviewContainer");
  container.innerHTML = cardHtml;
  openModal("modalPrintPreview");
}

// ================= PANEL: SERTIFIKAT PREVIEW =================
function populateSertifikatSelectors() {
  const select = document.getElementById("sertifikatMudhohiSelector");
  select.innerHTML = "";
  
  state.mudhohi.forEach(m => {
    select.innerHTML += `<option value="${m.id}">${m.nama} (${m.jenis_qurban})</option>`;
  });

  renderCertificatePreview();
}

function renderCertificatePreview() {
  const id = document.getElementById("sertifikatMudhohiSelector").value;
  if (!id) return;

  const m = state.mudhohi.find(x => x.id === id);
  if (!m) return;

  document.getElementById("certMudhohiName").innerText = m.nama.toUpperCase();
  document.getElementById("certQurbanType").innerText = m.jenis_qurban;
  document.getElementById("certQurbanFor").innerText = m.nama_atas_qurban;
  
  // Set verifying qr
  const certQr = document.getElementById("certQrOutput");
  const verificationUrl = `https://qurbanpro.saas/verify/cert/${m.id}`;
  certQr.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=70x70&data=${encodeURIComponent(verificationUrl)}" alt="Verify QR" style="width:70px; height:70px;">`;
}

function printActiveCertificate() {
  const certHtml = document.getElementById("printableCertificate").outerHTML;
  const container = document.getElementById("printPreviewContainer");
  container.innerHTML = certHtml;
  openModal("modalPrintPreview");
}

// ================= PANEL: LAPORAN RAB =================
function renderRABDashboard() {
  const totalIn = state.transaksi.filter(t => t.tipe === "Pemasukan").reduce((sum, t) => sum + t.nominal, 0);
  const totalOut = state.transaksi.filter(t => t.tipe === "Pengeluaran").reduce((sum, t) => sum + t.nominal, 0);

  document.getElementById("rabTotalPemasukan").innerText = formatRupiah(totalIn);
  document.getElementById("rabInflowDetails").innerText = state.transaksi.filter(t => t.tipe === "Pemasukan").length + " Transaksi Masuk";

  document.getElementById("rabTotalPengeluaran").innerText = formatRupiah(totalOut);
  document.getElementById("rabOutflowDetails").innerText = state.transaksi.filter(t => t.tipe === "Pengeluaran").length + " Transaksi Keluar";

  document.getElementById("rabSaldoSisa").innerText = formatRupiah(totalIn - totalOut);

  // transparency averages
  const sapiCount = state.hewan.filter(h => h.jenis === "Sapi").length;
  const kambingCount = state.hewan.filter(h => h.jenis === "Kambing").length;
  
  // Average animal costs
  const sapiPurchaseCost = state.hewan.filter(h => h.jenis === "Sapi").reduce((sum, h) => sum + h.harga, 0);
  const avgSapi = sapiCount ? (sapiPurchaseCost / sapiCount) : 25000000;
  document.getElementById("rabCostSapi").innerText = formatRupiah(avgSapi / 7) + " / Orang";

  const kambingPurchaseCost = state.hewan.filter(h => h.jenis === "Kambing").reduce((sum, h) => sum + h.harga, 0);
  const avgKambing = kambingCount ? (kambingPurchaseCost / kambingCount) : 3200000;
  document.getElementById("rabCostKambing").innerText = formatRupiah(avgKambing);

  // Package estimates: 1 cow = ~70 packages, 1 goat = ~15 packages
  const estCowPacks = sapiCount * 70;
  const estGoatPacks = kambingCount * 15;
  const totalPacks = estCowPacks + estGoatPacks;
  document.getElementById("rabEstPaket").innerText = totalPacks + " Paket Daging";

  // Operational cost per meat package
  const opsTotalOut = state.transaksi.filter(t => t.tipe === "Pengeluaran" && t.kategori !== "Pembelian hewan").reduce((sum, t) => sum + t.nominal, 0);
  const costPerPack = totalPacks ? (opsTotalOut / totalPacks) : 0;
  document.getElementById("rabCostPerPaket").innerText = formatRupiah(costPerPack) + " / Paket";
}

function renderRabTable() {
  const tbody = document.querySelector("#rabTable tbody");
  tbody.innerHTML = "";
  
  const filterTipe = document.getElementById("rabFilterTipe").value;

  const filtered = state.transaksi.filter(t => filterTipe === "" || t.tipe === filterTipe);

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">Tidak ada pencatatan RAB.</td></tr>`;
    return;
  }

  // Sort descending by date
  filtered.sort((a,b) => new Date(b.tanggal) - new Date(a.tanggal));

  filtered.forEach(t => {
    const isMasuk = t.tipe === "Pemasukan";
    const amountClass = isMasuk ? "color:var(--success); font-weight:700;" : "color:var(--danger); font-weight:700;";
    
    tbody.innerHTML += `
      <tr>
        <td>${formatDateIndo(t.tanggal)}</td>
        <td><span class="badge ${isMasuk ? 'badge-success' : 'badge-danger'}">${t.tipe}</span></td>
        <td><strong>${t.kategori}</strong></td>
        <td>${t.keterangan}</td>
        <td style="${amountClass}">${isMasuk ? '+' : '-'}${formatRupiah(t.nominal)}</td>
        <td>
          <button class="btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem; color:var(--danger); border-color:var(--danger);" onclick="deleteTransaction('${t.id}')">Hapus</button>
        </td>
      </tr>
    `;
  });
}

function openAddTransactionModal() {
  document.getElementById("transactionModalTitle").innerHTML = `<i data-lucide="plus"></i> Tambah Log Keuangan`;
  document.getElementById("transactionForm").reset();
  document.getElementById("transactionId").value = "";
  
  populateTransCategoryOptions();
  openModal("modalTransaction");
}

function populateTransCategoryOptions() {
  const tipe = document.getElementById("transTipe").value;
  const select = document.getElementById("transKategori");
  select.innerHTML = "";

  if (tipe === "Pemasukan") {
    select.innerHTML = `
      <option value="Iuran mudhohi">Iuran Mudhohi</option>
      <option value="Donasi">Donasi Jamaah</option>
      <option value="Sponsor">Sponsor</option>
      <option value="Lainnya">Lainnya</option>
    `;
  } else {
    select.innerHTML = `
      <option value="Pembelian hewan">Pembelian Hewan</option>
      <option value="Konsumsi">Konsumsi Panitia</option>
      <option value="Perlengkapan">Perlengkapan & Tenda</option>
      <option value="Operasional">Operasional Kebersihan/Transport</option>
      <option value="Dokumentasi">Dokumentasi</option>
      <option value="Lainnya">Lainnya</option>
    `;
  }
}

function handleTransactionSubmit(e) {
  e.preventDefault();
  const tipe = document.getElementById("transTipe").value;
  const kategori = document.getElementById("transKategori").value;
  const nominal = Number(document.getElementById("transNominal").value);
  const keterangan = document.getElementById("transKeterangan").value.trim();

  state.transaksi.push({
    id: "trx-" + Date.now(),
    tipe, kategori, nominal, keterangan,
    tanggal: new Date().toISOString()
  });

  addLog(`Transaksi baru ditambahkan: ${tipe} - ${kategori} sebesar ${formatRupiah(nominal)}`);
  saveToStorage();
  closeModal("modalTransaction");
  renderRABDashboard();
  renderRabTable();
  showToast("Transaksi keuangan berhasil dicatat!", "success");
}

function deleteTransaction(id) {
  if (confirm("Apakah Anda yakin ingin menghapus catatan transaksi ini?")) {
    state.transaksi = state.transaksi.filter(x => x.id !== id);
    saveToStorage();
    renderRABDashboard();
    renderRabTable();
    showToast("Transaksi dihapus.", "info");
  }
}

function printRABReport() {
  // Generate HTML for full transparent table report
  const totalIn = state.transaksi.filter(t => t.tipe === "Pemasukan").reduce((sum, t) => sum + t.nominal, 0);
  const totalOut = state.transaksi.filter(t => t.tipe === "Pengeluaran").reduce((sum, t) => sum + t.nominal, 0);

  let rowsHtml = "";
  state.transaksi.forEach(t => {
    rowsHtml += `
      <tr>
        <td style="border:1px solid #000; padding:6px;">${formatDateIndo(t.tanggal)}</td>
        <td style="border:1px solid #000; padding:6px;">${t.tipe}</td>
        <td style="border:1px solid #000; padding:6px;">${t.kategori}</td>
        <td style="border:1px solid #000; padding:6px;">${t.keterangan}</td>
        <td style="border:1px solid #000; padding:6px; text-align:right;">${formatRupiah(t.nominal)}</td>
      </tr>
    `;
  });

  const preview = document.getElementById("printPreviewContainer");
  preview.innerHTML = `
    <div style="background:white; padding:2rem; font-family:sans-serif; color:black; width:100%;">
      <div style="text-align:center; border-bottom:3px double #000; padding-bottom:1rem; margin-bottom:1.5rem;">
        <h3 style="font-size:1.5rem; margin:0;">LAPORAN TRANSPARANSI ANGGARAN RENCANA BIAYA (RAB)</h3>
        <p style="margin:5px 0 0; font-size:0.9rem;">${state.settings.masjid} | Panitia Idul Adha ${new Date(state.settings.tanggal).getFullYear()}</p>
      </div>
      
      <table style="width:100%; border-collapse:collapse; margin-bottom:1.5rem; font-size:0.85rem;">
        <thead>
          <tr style="background:#f2f2f2;">
            <th style="border:1px solid #000; padding:6px;">Tanggal</th>
            <th style="border:1px solid #000; padding:6px;">Tipe</th>
            <th style="border:1px solid #000; padding:6px;">Kategori</th>
            <th style="border:1px solid #000; padding:6px;">Keterangan</th>
            <th style="border:1px solid #000; padding:6px; text-align:right;">Nominal</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <div style="display:flex; justify-content:flex-end; font-size:0.9rem;">
        <div style="width:300px; border:1px solid #000; padding:10px; background:#fafafa;">
          <div style="display:flex; justify-content:space-between; margin-bottom:5px;"><span>Total Pemasukan:</span> <strong>${formatRupiah(totalIn)}</strong></div>
          <div style="display:flex; justify-content:space-between; margin-bottom:5px;"><span>Total Pengeluaran:</span> <strong>${formatRupiah(totalOut)}</strong></div>
          <div style="display:flex; justify-content:space-between; border-top:1.5px solid #000; padding-top:5px;"><span>Saldo Kas:</span> <strong>${formatRupiah(totalIn - totalOut)}</strong></div>
        </div>
      </div>
    </div>
  `;
  openModal("modalPrintPreview");
}

// ================= PANEL: PENGATURAN SYSTEM =================
function loadSettingsForm() {
  document.getElementById("setMasjid").value = state.settings.masjid;
  document.getElementById("setPanitia").value = state.settings.panitia;
  document.getElementById("setTanggal").value = state.settings.tanggal;
  document.getElementById("setTargetDaging").value = state.settings.targetDaging;
}

function handleSaveSettings(e) {
  e.preventDefault();
  state.settings.masjid = document.getElementById("setMasjid").value.trim();
  state.settings.panitia = document.getElementById("setPanitia").value.trim();
  state.settings.tanggal = document.getElementById("setTanggal").value;
  state.settings.targetDaging = Number(document.getElementById("setTargetDaging").value);

  saveToStorage();
  showToast("Pengaturan konfigurasi panitia berhasil disimpan!", "success");
}

// ================= WHATSAPP SIMULATOR ENGINE =================
function triggerWaSimulation(type, dataId) {
  const modal = document.getElementById("modalWA");
  const recip = document.getElementById("waSimRecip");
  const body = document.getElementById("waSimBody");
  const sendLink = document.getElementById("btnWaSimSendLink");
  
  let targetPhone = "";
  let targetName = "";
  let messageText = "";

  if (type === "mudhohi_reg") {
    const m = state.mudhohi.find(x => x.id === dataId);
    if (!m) return;
    targetPhone = m.hp;
    targetName = m.nama;
    messageText = `Assalamu'alaikum Wr. Wb. Bapak/Ibu *${m.nama}*,\n\nKami dari Panitia Qurban *${state.settings.masjid}* menginformasikan bahwa pendaftaran Qurban Anda telah berhasil diterima.\n\n*Detail Qurban:*\n- Jenis: ${m.jenis_qurban}\n- Atas Nama: ${m.nama_atas_qurban}\n- Status Pembayaran: *${m.status_bayar}*\n\nTerima kasih atas kepercayaannya. Semoga ibadah qurban kita diridhai Allah SWT. Aamiin.\n\n_Salam,\nPanitia Qurban ${state.settings.masjid}_`;
  }
  
  else if (type === "hewan_status") {
    const h = state.hewan.find(x => x.id === dataId);
    if (!h) return;
    
    // Get mudhohis of this animal
    let mudhohis = [];
    if (h.jenis === "Sapi") {
      mudhohis = state.mudhohi.filter(m => m.kelompok_id === h.kelompok_id);
    } else {
      const owner = state.mudhohi.find(m => m.kelompok_id === h.kelompok_id);
      if (owner) mudhohis.push(owner);
    }

    if (mudhohis.length === 0) {
      showToast("Tidak ada Mudhohi yang terhubung dengan hewan ini untuk dikirimi WA.", "warning");
      return;
    }

    // Target the first mudhohi for simulation
    const targetM = mudhohis[0];
    targetPhone = targetM.hp;
    targetName = targetM.nama;
    messageText = `Assalamu'alaikum Wr. Wb. Bapak/Ibu *${targetM.nama}*,\n\nKami menginformasikan bahwa hewan Qurban Anda *(${h.kode} - ${h.jenis})* saat ini statusnya telah diperbarui ke tahap: *[${h.status}]*.\n\nDokumentasi dan sertifikat akan kami kirimkan setelah seluruh prosesi pemotongan selesai.\n\nTerima kasih.\n\n_Salam,\nPanitia Qurban ${state.settings.masjid}_`;
  }
  
  else if (type === "kupon_mustahiq") {
    const m = state.mustahiq.find(x => x.id === dataId);
    if (!m) return;
    
    // Find citizen phone
    const w = state.warga.find(x => x.nama === m.nama || m.nama.includes(x.nama));
    targetPhone = w ? w.hp : "0812XXXXXXXX";
    targetName = m.nama;
    
    const linkedSesi = state.sesi.find(s => s.id === m.sesi_id);
    const sesiText = linkedSesi ? `${linkedSesi.nama} (Pukul ${linkedSesi.jam_mulai} - ${linkedSesi.jam_selesai} WIB)` : "N/A";
    
    messageText = `Assalamu'alaikum Wr. Wb. Saudara/i *${m.nama}*,\n\nKupon pengambilan daging Qurban Anda telah siap.\n\n*Detail Kupon:*\n- Kode Kupon: *${m.kupon_code}*\n- Jadwal Sesi: *${sesiText}*\n- Tempat: ${linkedSesi ? linkedSesi.lokasi : 'Masjid'}\n\nHarap tunjukkan pesan QR Code Kupon ini kepada petugas panitia saat pengambilan daging di lokasi.\n\nTerima kasih.\n\n_Panitia Qurban ${state.settings.masjid}_`;
  }

  recip.innerText = `Penerima: ${targetName} (${targetPhone})`;
  body.innerText = messageText;
  
  // Set click-to-chat links
  sendLink.href = `https://wa.me/${targetPhone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(messageText)}`;
  
  openModal("modalWA");
}

// ================= SYSTEM PRINT LAUNCHER =================
function triggerSystemPrint() {
  window.print();
  closeModal("modalPrintPreview");
  showToast("Perintah cetak dikirim ke printer!", "success");
}
