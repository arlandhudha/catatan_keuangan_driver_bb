/* Semua ikon aplikasi (SVG). Pakai: ikon("plus") atau ikon("plus", 24) */
const IKON = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    tutup: '<path d="M6 6l12 12M18 6L6 18"/>',
    hapus: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
    kiri: '<path d="M15 5l-7 7 7 7"/>',
    kanan: '<path d="M9 5l7 7-7 7"/>',
    bawah: '<path d="M5 9l7 7 7-7"/>',    
    beranda: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
    rekap: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    simpan: '<path d="M5 3h12l4 4v14H5zM8 3v6h8V3M8 21v-7h8v7"/>',
    salin: '<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>',
    bbm: '<path d="M5 21V4h9v17M3 21h13M14 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
    makan: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 1-3.5 4-3.5 8H17"/>',
    jajan: '<path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M7 3v2M11 3v2"/>',
    cuci: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    tol: '<path d="M4 20L8 4M20 20L16 4M12 6v3M12 12v3M12 18v2"/>',
  lain: '<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
  komunitas: '<path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 20v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 5.15a3.5 3.5 0 0 1 0 6.7"/>',
  bengkel: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  hutang: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12h8"/>',
  hp: '<path d="M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM12 18h.01"/>',
  sim: '<path d="M3 5h18v14H3zM7 11a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM6.5 16c.5-1.5 1.5-2 2.5-2s2 .5 2.5 2M14 10h4M14 14h4"/>',
  atur: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
  unduh: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  unggah: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
  logo: '<path fill="#0f3d91" stroke="none" d="M21 7h-6a5.4 5.4 0 0 0-1.487.225c-3.991 1.24-4.771 6.583-1.309 8.921c.837.565 1.794.829 2.796.854h6c0 .093.027.998-.026 1.324c-.16.984-1.005 1.637-1.974 1.676H5c-1.146-.046-1.954-.854-2-2V6c.026-.641.293-1.229.819-1.614C4.17 4.129 4.57 4.017 5 4h14c.969.039 1.814.692 1.974 1.676C21.027 6.002 21 6.907 21 7m-.676 2.026c.984.16 1.637 1.005 1.676 1.974v2c-.026.641-.293 1.229-.819 1.614c-.351.257-.751.369-1.181.386h-5c-1.066-.036-2.043-.551-2.59-1.486a3.02 3.02 0 0 1-.303-2.312C12.474 9.866 13.644 9.046 15 9h5Zm-5.553 2c-1.274.297-.823 2.246.458 1.948c1.274-.297.823-2.246-.458-1.948"/>',
  kalkulator: '<path d="M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
  muat: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>'
};

const ikon = (nama, ukuran = 20) =>
    `<svg class="ik" width="${ukuran}" height="${ukuran}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[nama] || ""}</svg>`;
