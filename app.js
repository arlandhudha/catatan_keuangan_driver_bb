let PLANNING = {
  zenix_stiker: {
    nama: "Zenix Stiker",
    komisi: [
      { sampai: 1100000, persenPengemudi: 35 },
      { sampai: null, persenPengemudi: 40 }
    ],
    absensi: {
      jendela: [
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 900000, nominal: 25000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 1100000, nominal: 35000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 1300000, nominal: 45000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 900000, nominal: 15000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 1100000, nominal: 25000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 1300000, nominal: 35000 }] }
      ],
      bebas: { minArgo: 1500000, nominal: 55000 }
    },
    absensiAkhirPekan: {
      jendela: [
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 900000, nominal: 25000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 1100000, nominal: 35000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 1300000, nominal: 45000 }] }
      ],
      bebas: { minArgo: 1500000, nominal: 55000 }
    },
    bonus: {
      dasar: "totalArgo",
      tingkat: [
        { minTarget: 26000000, nominal: 1300000 },
        { minTarget: 27500000, nominal: 1550000 },
        { minTarget: 29000000, nominal: 1850000 }
      ]
    },
    bmk: {
      dasar: "hariKerja",
      minRata: 1200000,
      masaKerja: [2, 4, 8],
      tingkat: [
        { minTarget: 22, nominal: [650000, 750000, 850000] },
        { minTarget: 23, nominal: [700000, 800000, 900000] },
        { minTarget: 24, nominal: [800000, 900000, 1000000] }
      ]
    }
  },
  zenix_ns: {
    nama: "Zenix Non Stiker",
    komisi: [
      { sampai: 1100000, persenPengemudi: 35 },
      { sampai: null, persenPengemudi: 40 }
    ],
    absensi: {
      jendela: [
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 900000, nominal: 25000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 1100000, nominal: 35000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 1300000, nominal: 45000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 900000, nominal: 15000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 1100000, nominal: 25000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 1300000, nominal: 35000 }] }
      ],
      bebas: { minArgo: 1500000, nominal: 55000 }
    },
    absensiAkhirPekan: {
      jendela: [
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 900000, nominal: 25000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 1100000, nominal: 35000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 1300000, nominal: 45000 }] }
      ],
      bebas: { minArgo: 1500000, nominal: 55000 }
    },
    bonus: {
      dasar: "totalArgo",
      tingkat: [
        { minTarget: 25000000, nominal: 1300000 },
        { minTarget: 26500000, nominal: 1550000 },
        { minTarget: 28000000, nominal: 1850000 }
      ]
    },
    bmk: {
      dasar: "hariKerja",
      minRata: 1150000,
      masaKerja: [2, 4, 8],
      tingkat: [
        { minTarget: 22, nominal: [650000, 750000, 850000] },
        { minTarget: 23, nominal: [700000, 800000, 900000] },
        { minTarget: 24, nominal: [800000, 900000, 1000000] }
      ]
    }
  },
  byd_stiker: {
    nama: "BYD Stiker",
    komisi: [
      { sampai: 1100000, persenPengemudi: 30 },
      { sampai: null, persenPengemudi: 40 }
    ],
    absensi: {
      jendela: [
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 900000, nominal: 25000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 1100000, nominal: 35000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 1300000, nominal: 45000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 900000, nominal: 15000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 1100000, nominal: 25000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 1300000, nominal: 35000 }] }
      ],
      bebas: { minArgo: 1500000, nominal: 55000 }
    },
    absensiAkhirPekan: {
      jendela: [
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 900000, nominal: 25000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 1100000, nominal: 35000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 1300000, nominal: 45000 }] }
      ],
      bebas: { minArgo: 1500000, nominal: 55000 }
    },
    bonus: {
      dasar: "totalArgo",
      tingkat: [
        { minTarget: 25000000, nominal: 1300000 },
        { minTarget: 26500000, nominal: 1550000 },
        { minTarget: 28000000, nominal: 1850000 }
      ]
    },
    bmk: {
      dasar: "hariKerja",
      minRata: 1150000,
      masaKerja: [2, 4, 8],
      tingkat: [
        { minTarget: 22, nominal: [650000, 750000, 850000] },
        { minTarget: 23, nominal: [700000, 800000, 900000] },
        { minTarget: 24, nominal: [800000, 900000, 1000000] }
      ]
    }
  },
  transmover_stiker: {
    nama: "Transmover Stiker",
    komisi: [
      { sampai: 550000, persenPengemudi: 40 },
      { sampai: null, persenPengemudi: 50 }
    ],
    absensi: {
      jendela: [
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 650000, nominal: 30000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 700000, nominal: 40000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 650000, nominal: 20000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 700000, nominal: 30000 }] }
      ],
      bebas: { minArgo: 800000, nominal: 50000 }
    },
    absensiAkhirPekan: {
      jendela: [
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 650000, nominal: 30000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 700000, nominal: 40000 }] }
      ],
      bebas: { minArgo: 800000, nominal: 50000 }
    },
    bonus: {
      dasar: "totalArgo",
      tingkat: [
        { minTarget: 19500000, nominal: 900000 },
        { minTarget: 20500000, nominal: 1050000 },
        { minTarget: 21500000, nominal: 1250000 },
        { minTarget: 22500000, nominal: 1450000 },
        { minTarget: 23500000, nominal: 1700000 }
      ]
    },
    bmk: {
      dasar: "hariKerja",
      minRata: 900000,
      masaKerja: [2, 4, 8],
      tingkat: [
        { minTarget: 22, nominal: [650000, 750000, 850000] },
        { minTarget: 23, nominal: [700000, 800000, 900000] },
        { minTarget: 24, nominal: [800000, 900000, 1000000] }
      ]
    }
  },
  transmover_ns: {
    nama: "Transmover Non Stiker",
    komisi: [
      { sampai: 550000, persenPengemudi: 40 },
      { sampai: null, persenPengemudi: 50 }
    ],
    absensi: {
      jendela: [
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 650000, nominal: 30000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 700000, nominal: 40000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 650000, nominal: 20000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 700000, nominal: 30000 }] }
      ],
      bebas: { minArgo: 800000, nominal: 50000 }
    },
    absensiAkhirPekan: {
      jendela: [
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 650000, nominal: 30000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 700000, nominal: 40000 }] }
      ],
      bebas: { minArgo: 800000, nominal: 50000 }
    },
    bonus: {
      dasar: "totalArgo",
      tingkat: [
        { minTarget: 15500000, nominal: 900000 },
        { minTarget: 16500000, nominal: 1050000 },
        { minTarget: 17500000, nominal: 1250000 },
        { minTarget: 18500000, nominal: 1450000 },
        { minTarget: 19500000, nominal: 1700000 }
      ]
    },
    bmk: {
      dasar: "hariKerja",
      minRata: 800000,
      masaKerja: [2, 4, 8],
      tingkat: [
        { minTarget: 22, nominal: [650000, 750000, 850000] },
        { minTarget: 23, nominal: [700000, 800000, 900000] },
        { minTarget: 24, nominal: [800000, 900000, 1000000] }
      ]
    }
  },
  brv: {
    nama: "BRV",
    komisi: [
      { sampai: 550000, persenPengemudi: 40 },
      { sampai: null, persenPengemudi: 50 }
    ],
    absensi: {
      jendela: [
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 650000, nominal: 10000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 700000, nominal: 30000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 650000, nominal: 0 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 700000, nominal: 20000 }] }
      ],
      bebas: { minArgo: 800000, nominal: 45000 }
    },
    absensiAkhirPekan: {
      jendela: [
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 650000, nominal: 10000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 700000, nominal: 30000 }] }
      ],
      bebas: { minArgo: 800000, nominal: 45000 }
    },
    bonus: {
      dasar: "totalArgo",
      tingkat: [
        { minTarget: 15500000, nominal: 900000 },
        { minTarget: 16500000, nominal: 1050000 },
        { minTarget: 17500000, nominal: 1250000 },
        { minTarget: 18500000, nominal: 1450000 },
        { minTarget: 19500000, nominal: 1700000 }
      ]
    },
    bmk: {
      dasar: "hariKerja",
      minRata: 900000,
      masaKerja: [2, 4, 8],
      tingkat: [
        { minTarget: 22, nominal: [650000, 750000, 850000] },
        { minTarget: 23, nominal: [700000, 800000, 900000] },
        { minTarget: 24, nominal: [800000, 900000, 1000000] }
      ]
    }
  },
  mobilio: {
    nama: "Mobilio",
    komisi: [
      { sampai: 550000, persenPengemudi: 40 },
      { sampai: null, persenPengemudi: 50 }
    ],
    absensi: {
      jendela: [
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 650000, nominal: 30000 }] },
        { dari: "02:45", sampai: "06:00", tabel: [{ minArgo: 700000, nominal: 55000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 650000, nominal: 20000 }] },
        { dari: "06:00", sampai: "07:00", tabel: [{ minArgo: 700000, nominal: 45000 }] }
      ],
      bebas: { minArgo: 800000, nominal: 65000 }
    },
    absensiAkhirPekan: {
      jendela: [
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 650000, nominal: 30000 }] },
        { dari: "02:45", sampai: "09:00", tabel: [{ minArgo: 700000, nominal: 55000 }] }
      ],
      bebas: { minArgo: 800000, nominal: 65000 }
    },
    bonus: {
      dasar: "totalArgo",
      tingkat: [
        { minTarget: 15000000, nominal: 900000 },
        { minTarget: 16000000, nominal: 1050000 },
        { minTarget: 17000000, nominal: 1250000 },
        { minTarget: 18000000, nominal: 1450000 },
        { minTarget: 19000000, nominal: 1700000 }
      ]
    },
    bmk: {
      dasar: "hariKerja",
      minRata: 800000,
      masaKerja: [2, 4, 8],
      tingkat: [
        { minTarget: 22, nominal: [650000, 750000, 850000] },
        { minTarget: 23, nominal: [700000, 800000, 900000] },
        { minTarget: 24, nominal: [800000, 900000, 1000000] }
      ]
    }
  }
};

const KATEGORI = [
  { id: "bbm", nama: "BBM", ikon: "bbm" },
  { id: "makan", nama: "Makan + Jajan", ikon: "makan" },
  { id: "cuci", nama: "Petugas Cuci", ikon: "cuci" },
  { id: "tol", nama: "Biaya Tol", ikon: "tol" },
  { id: "paguyuban", nama: "Paguyuban", ikon: "komunitas" },
  { id: "klaim", nama: "Klaim Bengkel", ikon: "bengkel" },
  { id: "hutang", nama: "Hutang Operasi", ikon: "hutang" },
  { id: "handphone", nama: "Handphone", ikon: "hp" },
  { id: "tabungan", nama: "Tabungan SIM", ikon: "sim" },
  { id: "ks", nama: "Potongan KS", ikon: "hutang" },
  { id: "colok", nama: "Bayar Argo", ikon: "uang" },
  { id: "lain", nama: "Lain-lain", ikon: "lain" }
];

let KATEGORI_KAS = { masuk: [], keluar: [] };

const BMK_MULAI = 6;
const TANGGAL_CAIR = 10; // tanggal bonus bulanan dan BMK masuk, di bulan berikutnya
const APP_VERSI = 1;
const URL_ATURAN = "https://apikabe.com/catatan-keuangan-bb/api/aturan.json";
const URL_PING   = "https://apikabe.com/catatan-keuangan-bb/api/ping.php";
let ATURAN = [{ berlaku: "2000-01-01", planning: PLANNING }];
let INFO_ATURAN = { versi: 0, diperbarui: "", catatan: "" };

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

const TGL_RE = /^\d{4}-\d{2}-\d{2}$/;
const nomAman = v => (Number.isFinite(v) && v >= 0 && v <= 1e9) ? Math.round(v) : 0;

function bersihkanHari(h) {
  if (!h || !TGL_RE.test(String(h.tanggal))) return null;
  const daftar = (a, pakaiKat) => (Array.isArray(a) ? a : []).map(p => {
    const o = { nominal: nomAman(p?.nominal) };
    if (pakaiKat) o.kat = KATEGORI.some(k => k.id === p?.kat) ? p.kat : "lain";
    return o;
  }).filter(o => o.nominal > 0);
  const tipsItems = daftar(h.tipsItems ?? (h.tips ? [{ nominal: h.tips }] : []), false);
  return {
    tanggal: h.tanggal,
    planning: /^[a-z0-9_]+$/.test(String(h.planning)) ? h.planning : Object.keys(PLANNING)[0],
    jamAbsen: /^([01]\d|2[0-3]):[0-5]\d$/.test(String(h.jamAbsen)) ? h.jamAbsen : "",
    argo: nomAman(h.argo),
    tips: tipsItems.reduce((s, p) => s + p.nominal, 0),
    tipsItems,
    pengeluaran: daftar(h.pengeluaran, true)
  };
}

function bersihkanPengaturan(p) {
  if (!p) return null;
  if (p.k === "nama" && typeof p.v === "string") return { k: "nama", v: p.v.trim().slice(0, 30) };
  if (p.k === "masaKerja" && /^\d{4}-(0[1-9]|1[0-2])-01$/.test(String(p.v?.mulai))) return { k: "masaKerja", v: { mulai: p.v.mulai } };
  if (p.k === "planning" && /^[a-z0-9_]+$/.test(String(p.v))) return { k: "planning", v: p.v };
  return null;
}

function PL(tgl) {
  let hasil = ATURAN[0].planning;
  for (const a of ATURAN) if (a.berlaku <= tgl) hasil = a.planning;
  return hasil;
}

const nOk = n => typeof n === "number" && Number.isFinite(n) && n >= 0;
const jamOk = s => /^\d{2}:\d{2}$/.test(String(s));
const tabelOk = a => a && Array.isArray(a.jendela) && a.jendela.every(j =>
  jamOk(j.dari) && jamOk(j.sampai) && Array.isArray(j.tabel) &&
  j.tabel.every(r => nOk(r.minArgo) && nOk(r.nominal))) &&
  a.bebas && nOk(a.bebas.minArgo) && nOk(a.bebas.nominal);
const planningOk = p =>
  Array.isArray(p.komisi) && p.komisi.length > 0 &&
  p.komisi.every(t => (t.sampai === null || nOk(t.sampai)) && nOk(t.persenPengemudi) && t.persenPengemudi <= 100) &&
  tabelOk(p.absensi) && (!p.absensiAkhirPekan || tabelOk(p.absensiAkhirPekan)) &&
  Array.isArray(p.bonus?.tingkat) && p.bonus.tingkat.every(t => nOk(t.minTarget) && nOk(t.nominal)) &&
  (!p.bmk || (nOk(p.bmk.minRata) && Array.isArray(p.bmk.masaKerja) && p.bmk.masaKerja.every(nOk) &&
    Array.isArray(p.bmk.tingkat) && p.bmk.tingkat.every(t => nOk(t.minTarget) &&
      (Array.isArray(t.nominal) ? t.nominal.every(nOk) : nOk(t.nominal)))));

function aturanValid(d) {
  return !!d &&
    Number.isInteger(d.versi) &&
    (d.minApp || 1) <= APP_VERSI &&
    Array.isArray(d.aturan) &&
    d.aturan.length > 0 &&
    d.aturan.every(a =>
      /^\d{4}-\d{2}-\d{2}$/.test(a.berlaku) &&
      a.planning &&
      Object.keys(a.planning).length > 0 &&
      Object.entries(a.planning).every(([k, p]) =>
        /^[a-z0-9_]+$/.test(k) &&
        p &&
        typeof p.nama === "string" &&
        /^[A-Za-z0-9 ().+/-]{1,40}$/.test(p.nama) &&
        planningOk(p)
      )
    );
}

function pakaiAturan(d) {
  ATURAN = d.aturan.slice().sort((a, b) => a.berlaku.localeCompare(b.berlaku));
  INFO_ATURAN = {
    versi: d.versi,
    diperbarui: String(d.diperbarui || ""),
    catatan: String(d.catatan || "")
  };
  PLANNING = PL(kunciHari());
}

// === DATABASE IndexedDB ===
const DB = (() => {
  let db;
  const buka = () => new Promise((ok, gagal) => {
    const r = indexedDB.open("bluebird", 2);
    r.onupgradeneeded = () => {
      const d = r.result;
    if (!d.objectStoreNames.contains("hari")) d.createObjectStore("hari", { keyPath: "tanggal" });
    if (!d.objectStoreNames.contains("template")) d.createObjectStore("template", { keyPath: "id", autoIncrement: true });
    if (!d.objectStoreNames.contains("pengaturan")) d.createObjectStore("pengaturan", { keyPath: "k" });
    if (!d.objectStoreNames.contains("kas")) d.createObjectStore("kas", { keyPath: "id", autoIncrement: true });
    };
    r.onsuccess = () => { db = r.result; ok(); };
    r.onerror = () => gagal(r.error);
  });
  const tx = (s, mode, f) => new Promise((ok, gagal) => {
    const t = db.transaction(s, mode);
    const q = f(t.objectStore(s));
    t.oncomplete = () => ok(q.result);
    t.onerror = () => gagal(t.error);
  });
  return {
    buka,
    ambil: (s, k) => tx(s, "readonly", o => o.get(k)),
    semua: s => tx(s, "readonly", o => o.getAll()),
    simpan: (s, v) => tx(s, "readwrite", o => o.put(v)),
    simpanBanyak: (s, arr) => tx(s, "readwrite", o => { arr.forEach(v => o.put(v)); return {}; }),
    hapus: (s, k) => tx(s, "readwrite", o => o.delete(k)),
    bersih: s => tx(s, "readwrite", o => o.clear())
  };
})();

// ==== PERHITUNGAN ===
const rp = n => (n < 0 ? "-Rp\u00A0" : "Rp\u00A0") + Math.abs(Math.round(n)).toLocaleString("id-ID");
const angka = v => Number(String(v).replace(/\D/g, "")) || 0;
const menit = j => { const [a, b] = j.split(":").map(Number); return a * 60 + b; };
const kunciHari = (d = new Date()) =>
  d.getFullYear() + "-" +
  String(d.getMonth() + 1).padStart(2, "0") + "-" +
  String(d.getDate()).padStart(2, "0");
const tglDari = s => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

function hitungKomisi(tingkat, argo) {
  let prev = 0, total = 0;
  for (const t of tingkat) {
    const batas = t.sampai ?? Infinity;
    total += (Math.max(0, Math.min(argo, batas) - prev) * t.persenPengemudi) / 100;
    prev = batas;
    if (argo <= batas) break;
  }
  return total;
}

function hitungAbsensi(a, jam, argo) {
  let terbaik = 0;
  if (jam) {
    for (const j of a.jendela) {
      if (menit(jam) >= menit(j.dari) && menit(jam) < menit(j.sampai)) {
        for (const r of j.tabel)
          if (argo >= r.minArgo) terbaik = Math.max(terbaik, r.nominal);
      }
    }
  }
  if (a.bebas.minArgo > 0 && argo >= a.bebas.minArgo)
    terbaik = Math.max(terbaik, a.bebas.nominal);
  return terbaik;
}

const akhirPekan = tgl => { const d = tglDari(tgl).getDay(); return d === 0 || d === 6; };

function hitungHari(h) {
  const L = PL(h.tanggal)[h.planning];
  const komisi = L ? hitungKomisi(L.komisi, h.argo) : 0;
  const absensi = L ? hitungAbsensi((akhirPekan(h.tanggal) && L.absensiAkhirPekan) || L.absensi, h.jamAbsen, h.argo) : 0;
  const keluar = h.pengeluaran.reduce((s, p) => s + p.nominal, 0);
  return { komisi, absensi, tips: h.tips, keluar, bersih: komisi + absensi + h.tips - keluar };
}

function hitungBonus(daftarHari, jenis = "bonus") {
  if (!daftarHari.length) return 0;
  const P = PL(daftarHari[0].tanggal.slice(0, 7) + "-01");
  const grup = {};
  daftarHari.filter(h => h.argo > 0 && P[h.planning]).forEach(h => (grup[h.planning] ??= []).push(h));
  return Object.entries(grup).reduce((total, [id, hs]) => {
    const b = P[id][jenis];
    if (!b) return total;
    const nilai = b.dasar === "hariKerja" ? hs.length : hs.reduce((x, h) => x + h.argo, 0);
    let nominal = 0;
    b.tingkat.forEach(t => { if (nilai >= t.minTarget) nominal = Math.max(nominal, t.nominal); });
    return total + nominal;
  }, 0);
}

const plDari = h => PL(periodeBmk(h.tanggal))[h.planning];
const masaKerja = tgl => {
  const a = tglDari(MASA.mulai), b = tglDari(tgl);
  return Math.max(0, (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth()) / 12;
};

function hitungBmk(hs) {
  const kerja = hs.filter(h => h.argo > 0);
  const hari = kerja.length;
  const rata = hari ? kerja.reduce((s, h) => s + h.argo, 0) / hari : 0;
  const b = plDari(hs[0])?.bmk;
  const tahun = masaKerja(hs[0].tanggal);
  let nominal = 0;
  if (b && rata >= b.minRata) {
    const batas = b.masaKerja || [];
    const i = batas.findIndex(x => tahun < x);
    const kolom = i === -1 ? Math.max(0, batas.length - 1) : i;
    b.tingkat.forEach(t => {
      const n = Array.isArray(t.nominal) ? (t.nominal[kolom] ?? 0) : t.nominal;
      if (hari >= t.minTarget) nominal = Math.max(nominal, n);
    });
  }
  return { hari, rata, b, nominal, tahun };
}

// === TAMPILAN ===
const $ = s => document.querySelector(s);
let H;
let MASA = { mulai: kunciHari() };
let tab = "beranda", mode = "harian", tanggalAktif = kunciHari(), NAMA = "";

async function muatHari() {
  const k = tanggalAktif;
  const set = await DB.ambil("pengaturan", "planning");
  H = (await DB.ambil("hari", k)) || {
    tanggal: k,
    planning: set?.v || Object.keys(PLANNING)[0],
    jamAbsen: "",
    argo: 0,
    tips: 0,
    pengeluaran: []
  };
  if (!PLANNING[H.planning]) H.planning = Object.keys(PLANNING)[0];
  H.argoItems ??= H.argo ? [{ nominal: H.argo }] : [];
  H.tipsItems ??= H.tips ? [{ nominal: H.tips }] : [];
  $("#tgl").textContent = fmt(tanggalAktif, { weekday: "long", day: "numeric", month: "long" });
}

const geserHari = n => {
  const d = tglDari(tanggalAktif);
  d.setDate(d.getDate() + n);
  return kunciHari(d);
};

async function gantiTanggal(k) {
  tanggalAktif = k;
  await muatHari();
  renderBeranda();
}

const salam = () => {
  const j = new Date().getHours();
  return j < 4 ? "Selamat malam" : j < 11 ? "Selamat pagi" : j < 15 ? "Selamat siang" : j < 18 ? "Selamat sore" : "Selamat malam";
};

function perbaruiHeader() {
  const beranda = tab === "beranda";
  $("#salam").textContent = beranda ? salam() : "";
  $("#judul").textContent = beranda ? NAMA : tab === "rekap" ? "Rekap" : tab === "kas" ? "Buku Kas" : tab === "kalkulator" ? "Kalkulator" : "Pengaturan";
  $("#subjudul").textContent = beranda ? PLANNING[H.planning]?.nama || "" : "";
}

const NAMA_BULAN = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

let selesaiSambutan = null;
function layarSelamatDatang() {
  return new Promise(ok => {
    selesaiSambutan = ok;
    const el = document.createElement("div");
    el.className = "welcome";
    el.innerHTML = `
      <div class="isi-welcome">
        <div class="welcome-brand">
          ${ikon("logo", 42)}
          <h2>Catatan Keuangan</h2>
          <p>Pengemudi Bluebird</p>
        </div>
        <p>Isi nama dan pilih planning taksimu. Data tersimpan di HP ini.</p>
        <label for="wNama">Nama</label>
        <input id="wNama" placeholder="Nama kamu" autocomplete="given-name" maxlength="30" value="${esc(NAMA)}">
        <label>Bergabung sejak</label>
        <div class="baris">
          <select id="wBulan"><option value="">Bulan</option>${NAMA_BULAN.map((n, i) => `<option value="${String(i + 1).padStart(2, "0")}">${n}</option>`).join("")}</select>
          <select id="wTahun"><option value="">Tahun</option>${Array.from({ length: 41 }, (_, i) => new Date().getFullYear() - i).map(y => `<option value="${y}">${y}</option>`).join("")}</select>
        </div>
        <label for="wPlanning">Planning</label>
        <select id="wPlanning">${Object.entries(PLANNING).map(([id, l]) => `<option value="${id}">${l.nama}</option>`).join("")}</select>
        <button id="wOk">OK</button>
        <button class="pucat" id="wImpor">${ikon("unggah")} Pulihkan dari file cadangan</button>
      </div>
      <div class="welcome-footer">© 2026 apikabe.com</div>`;
    document.body.appendChild(el);
    $("#wImpor").onclick = pilihFileImpor;
    $("#wOk").onclick = async () => {
      const nama = $("#wNama").value.trim();
      if (!nama) { $("#wNama").focus(); return; }
      if (!$("#wBulan").value || !$("#wTahun").value) { $("#wBulan").focus(); return; }
      NAMA = nama;
      await DB.simpan("pengaturan", { k: "nama", v: nama });
      MASA = { mulai: `${$("#wTahun").value}-${$("#wBulan").value}-01` };
      await DB.simpan("pengaturan", { k: "masaKerja", v: MASA });
      await DB.simpan("pengaturan", { k: "planning", v: $("#wPlanning").value });
      el.remove();
      selesaiSambutan = null;
      ok();
    };
  });
}

const SEKSI = {
  tips: { daftar: "tipsItems", judul: "Tips tamu" },
  keluar: { daftar: "pengeluaran", judul: "Pengeluaran", kat: true }
};

function perbarui() {
  const jml = a => a.reduce((s, p) => s + p.nominal, 0);
  H.tips = jml(H.tipsItems);
  const r = hitungHari(H);
  perbaruiHeader();
  $("#total").textContent = rp(r.bersih);
  $("#hasil").classList.toggle("minus", r.bersih < 0);

  // Rincian jadi kartu terpisah
  const rincian = $("#rincian");
  if (rincian) {
    rincian.innerHTML = `
      <h3>Rincian Hari Ini</h3>
      <div class="rincian-grid">
        <span>Komisi argo</span><b>${rp(r.komisi)}</b>
        <span>Subkom</span><b>${rp(r.absensi)}</b>
        <span>Tips tamu</span><b>${rp(r.tips)}</b>
        <span class="keluar"><span>Pengeluaran</span></span><b class="keluar">${rp(r.keluar)}</b>
      </div>
      <div class="rincian-total ${r.bersih < 0 ? "minus" : ""}">
        <span>Total Bersih</span><b>${rp(r.bersih)}</b>
      </div>`;
  }

  const ab = $("#absensi");
  if (ab) {
    ab.textContent = r.absensi ? rp(r.absensi) : "Rp 0 (tidak mendapatkan subkom)";
    $("#ringkas").innerHTML = `Komisi argo ${rp(r.komisi)} + subkom ${rp(r.absensi)} = <b>${rp(r.komisi + r.absensi)}</b>`;
  }
  DB.simpan("hari", H);
}

function daftarSeksi(k) {
  const s = SEKSI[k], isi = H[s.daftar];
  $("#daftar-" + k).innerHTML = isi.length
    ? isi.map((p, i) => {
        const kt = s.kat ? KATEGORI.find(x => x.id === p.kat) || KATEGORI[KATEGORI.length - 1] : null;
        return `<li>${kt ? ikon(kt.ikon) : ""}<span class="nama">${kt ? kt.nama : s.judul}</span> <span class="nilai">${rp(p.nominal)}</span> <button class="kecil biru" data-edit="${k}:${i}" aria-label="Ubah">${ikon("edit")}</button> <button class="kecil" data-hapus="${k}:${i}" aria-label="Hapus">${ikon("hapus")}</button></li>`;
      }).join("")
    : '<li class="kosong">Belum ada data.</li>';
}

function pasangAngka(el, aksi) {
  el.addEventListener("input", () => {
    const n = angka(el.value);
    el.value = n ? n.toLocaleString("id-ID") : "";
    aksi(n);
  });
}

function seksi(k) {
  const s = SEKSI[k];
  return `<div class="baris ${s.kat ? "tiga" : "dua"}">
    ${s.kat ? `<select id="kat" aria-label="Kategori">${KATEGORI.map(x => `<option value="${x.id}">${x.nama}</option>`).join("")}</select>` : ""}
    <input id="nom-${k}" inputmode="numeric" placeholder="Nominal">
    <button data-tambah="${k}" aria-label="Tambah ${s.judul.toLowerCase()}">${ikon("plus")}</button>
  </div>
  <ul id="daftar-${k}"></ul>`;
}

function tambah(k) {
  const el = $("#nom-" + k), n = angka(el.value);
  if (!n) { el.focus(); return; }
  const item = { nominal: n };
  if (SEKSI[k].kat) item.kat = $("#kat").value;
  H[SEKSI[k].daftar].push(item);
  el.value = "";
  daftarSeksi(k);
  perbarui();
}

function renderBeranda() {
  $("#saldoSticky").hidden = false;
  $("#hasil").hidden = false;
  $("#view").innerHTML = `
    <section class="kartu-rincian" id="rincian"></section>
    <section class="kartu">
      <label for="tglIn">Tanggal catatan</label>
      <div class="baris tgl">
        <button id="hKiri" class="pucat" aria-label="Hari sebelumnya">${ikon("kiri")}</button>
        <input id="tglIn" type="date" value="${tanggalAktif}">
        <button id="hKanan" class="pucat" aria-label="Hari berikutnya">${ikon("kanan")}</button>
      </div>
      <button class="pucat" id="pPindah">${ikon("salin")} Pindahkan catatan ke tanggal lain</button>
      <div class="baris">
        <div><label for="planning">Planning</label><select id="planning">${Object.entries(PLANNING).map(([id, l]) => `<option value="${id}" ${id === H.planning ? "selected" : ""}>${l.nama}</option>`).join("")}</select></div>
        <div><label for="jam">Jam absen</label><input id="jam" type="time" value="${esc(H.jamAbsen)}"></div>
      </div>
    </section>
    <section class="kartu">
      <h2>Pemasukan</h2>
      <label for="argo">Argo</label>
      <input id="argo" inputmode="numeric" placeholder="0" value="${H.argo ? H.argo.toLocaleString("id-ID") : ""}">
      <label>Subkom</label>
      <div class="baca" id="absensi"></div>
      <div class="info" id="ringkas"></div>
      <label>Tips tamu</label>
      ${seksi("tips")}
    </section>
    <section class="kartu">
      <h2>Pengeluaran</h2>
      ${seksi("keluar")}
    </section>`;

  $("#planning").onchange = e => {
    H.planning = e.target.value;
    DB.simpan("pengaturan", { k: "planning", v: H.planning });
    perbarui();
  };
  $("#jam").onchange = e => { H.jamAbsen = e.target.value; perbarui(); };
  $("#tglIn").onchange = e => e.target.value && gantiTanggal(e.target.value);
  $("#hKiri").onclick = () => gantiTanggal(geserHari(-1));
  $("#hKanan").onclick = () => gantiTanggal(geserHari(1));
  $("#pPindah").onclick = () => {
    bukaSheet(`<h2>Pindahkan catatan</h2>
      <p class="kosong">Seluruh isi catatan tanggal ${fmt(tanggalAktif, { day: "numeric", month: "long", year: "numeric" })} dipindahkan ke tanggal baru.</p>
      <input id="tglBaru" type="date" value="${tanggalAktif}">
      <button id="okPindah">${ikon("simpan")} Pindahkan</button>
      <button class="pucat" data-tutup>Batal</button>`);
    $("#okPindah").onclick = async () => {
      const baru = $("#tglBaru").value;
      if (!baru || baru === tanggalAktif) { tutupSheet(); return; }
      const ada = await DB.ambil("hari", baru);
      if (ada && (ada.argo || ada.tips || ada.pengeluaran?.length) && !confirm("Tanggal tujuan sudah punya catatan. Timpa?")) return;
      const lama = H.tanggal;
      H.tanggal = baru;
      await DB.simpan("hari", H);
      await DB.hapus("hari", lama);
      tutupSheet();
      await gantiTanggal(baru);
    };
  };

  pasangAngka($("#argo"), n => { H.argo = n; perbarui(); });

  $("#view").onclick = e => {
    const t = e.target.closest("[data-tambah],[data-hapus],[data-edit]");
    if (!t) return;
    if (t.dataset.tambah) return tambah(t.dataset.tambah);
    const [k, i] = (t.dataset.hapus || t.dataset.edit).split(":");
    if (t.dataset.hapus) {
      H[SEKSI[k].daftar].splice(Number(i), 1);
      daftarSeksi(k);
      perbarui();
    } else sheetEdit(k, Number(i));
  };

  Object.keys(SEKSI).forEach(k => {
    pasangAngka($("#nom-" + k), () => {});
    daftarSeksi(k);
  });
  perbarui();
}

/* ---- Ubah data ---- */
function bukaSheet(html) {
  $("#sheetIsi").innerHTML = html;
  $("#sheet").hidden = false;
}
function tutupSheet() { $("#sheet").hidden = true; }

function sheetEdit(k, i) {
  const s = SEKSI[k], p = H[s.daftar][i];
  bukaSheet(`<h2>Ubah ${s.judul.toLowerCase()}</h2>
    ${s.kat ? `<select id="ekat" aria-label="Kategori">${KATEGORI.map(x => `<option value="${x.id}" ${x.id === p.kat ? "selected" : ""}>${x.nama}</option>`).join("")}</select>` : ""}
    <input id="enom" inputmode="numeric" value="${p.nominal.toLocaleString("id-ID")}">
    <button id="okEdit">${ikon("simpan")} Simpan perubahan</button>
    <button class="pucat" data-tutup>Batal</button>`);
  pasangAngka($("#enom"), () => {});
  $("#okEdit").onclick = () => {
    const n = angka($("#enom").value);
    if (!n) { $("#enom").focus(); return; }
    p.nominal = n;
    if (s.kat) p.kat = $("#ekat").value;
    tutupSheet();
    daftarSeksi(k);
    perbarui();
  };
}

/* ---- Rekap ---- */
const awalMinggu = s => {
  const d = tglDari(s);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return kunciHari(d);
};
const fmt = (s, o) => tglDari(s.length === 7 ? s + "-01" : s).toLocaleDateString("id-ID", o);
const periodeBmk = s => {
  const d = tglDari(s);
  if (d.getDate() < BMK_MULAI) d.setMonth(d.getMonth() - 1);
  d.setDate(BMK_MULAI);
  return kunciHari(d);
};
const labelBmk = k => {
  const a = tglDari(k), z = new Date(a.getFullYear(), a.getMonth() + 1, BMK_MULAI - 1);
  return fmt(k, { day: "numeric", month: "short" }) + " - " + fmt(kunciHari(z), { day: "numeric", month: "short", year: "numeric" });
};

function kartuBmk(k, hs) {
  const { hari, rata, b, nominal, tahun } = hitungBmk(hs);
  if (!b) return `<section class="kartu rekap"><h2>${labelBmk(k)}</h2>
    <div class="info">Dihitung sebagai penghasilan ${fmt(k, { month: "long", year: "numeric" })}</div>
    <p class="kosong">Aturan BMK planning ini belum diisi.</p></section>`;
  const hariMin = Math.min(...b.tingkat.map(t => t.minTarget));
  const berikut = b.tingkat.map(t => t.minTarget).sort((x, y) => x - y).find(t => t > hari);
  const ya = ok => `<span class="${ok ? "ya" : "tidak"}">${ok ? "terpenuhi" : "belum terpenuhi"}</span>`;
  return `<section class="kartu rekap"><h2>${labelBmk(k)}</h2>
    <div class="dua">
      <div class="kol masuk"><small>BMK diterima</small><strong>${rp(nominal)}</strong></div>
      <div class="kol netral"><small>Hari kerja</small><strong>${hari}</strong></div>
    </div>
    <dl>
      <dt>Hari kerja (min. ${hariMin})</dt><dd>${ya(hari >= hariMin)}</dd>
      <dt>Rata-rata argo (min. ${rp(b.minRata)})</dt><dd>${ya(rata >= b.minRata)}</dd>
      <dt>Rata-rata saat ini</dt><dd>${rp(rata)}</dd>
      <dt>Masa kerja</dt><dd>${Math.floor(tahun)} tahun ${Math.round(tahun * 12) % 12} bulan</dd>
    </dl>
    <div class="info">${nominal && berikut ? `Tingkat berikutnya di ${berikut} hari kerja (kurang ${berikut - hari} hari)` : ""}</div></section>`;
}

const kolomMasa = (b, tahun) => {
  const batas = b.masaKerja || [], i = batas.findIndex(x => tahun < x);
  return i === -1 ? Math.max(0, batas.length - 1) : i;
};

async function eksporData() {
  const data = {
    versi: 1,
    diekspor: new Date().toISOString(),
    pengaturan: await DB.semua("pengaturan"),
    hari: await DB.semua("hari"),
    kas: await DB.semua("kas")
  };
  const isi = JSON.stringify(data, null, 2);
  const nama = `catatan-keuangan-bluebird-${kunciHari().split("-").reverse().join("-")}.json`;
  const FS = window.Capacitor?.Plugins?.FileSharer;
  if (FS) {
    try {
      await FS.save({
        filename: nama,
        contentType: "application/json",
        base64Data: btoa(unescape(encodeURIComponent(isi))),
        android: { saveDirectory: "downloads", relativePath: "Download/CatatanKeuanganBB" }
      });
      alert(`Tersimpan di folder Download/CatatanKeuanganBB:\n${nama}`);
    } catch (e) {
      alert("Gagal menyimpan file: " + (e?.message || e));
    }
    return;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([isi], { type: "application/json" }));
  a.download = nama;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function segarkan() {
  const [baru] = await Promise.all([periksaAturan(), new Promise(r => setTimeout(r, 700))]);
  await muatHari();
  tampil();
  if (baru) infoAturan();
}

function pasangTarikRefresh() {
  const el = document.createElement("div");
  el.className = "ptr";
  el.innerHTML = `<div class="bulat">${ikon("muat", 22)}</div>`;
  document.body.appendChild(el);
  const BATAS = 70;
  let awal = null, tarik = 0, sibuk = false;
  const tampilkan = (y, putar) => {
    el.style.top = $(".atas").offsetHeight + 6 + "px";
    el.style.opacity = putar ? 1 : Math.min(1, y / BATAS);
    el.style.transform = `translateY(${putar ? 10 : Math.min(y, BATAS) * 0.6 - 30}px)`;
  };
  document.addEventListener("touchstart", e => {
    const a = document.activeElement;
    const mengetik = a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName);
    awal = (sibuk || window.scrollY > 0 || !$("#sheet").hidden || mengetik || document.querySelector(".welcome") || e.touches.length !== 1)
      ? null : e.touches[0].clientY;
    tarik = 0;
  }, { passive: true });
  document.addEventListener("touchmove", e => {
    if (awal === null) return;
    tarik = e.touches[0].clientY - awal;
    if (tarik > 0) tampilkan(tarik, false); else el.style.opacity = 0;
  }, { passive: true });
  document.addEventListener("touchend", async () => {
    if (awal === null) return;
    awal = null;
    if (tarik < BATAS) { el.style.opacity = 0; return; }
    sibuk = true;
    el.classList.add("putar");
    tampilkan(BATAS, true);
    try { await segarkan(); } catch (e) {}
    el.classList.remove("putar");
    el.style.opacity = 0;
    sibuk = false;
  });
}

function toast(teks, ms = 2000) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
  t.textContent = teks;
  t.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (t.hidden = true), ms);
}

function pasangTombolKembali() {
  const App = window.Capacitor?.Plugins?.App;
  if (!App) return;
  let terakhir = 0;
  App.addListener("backButton", () => {
    if (!$("#sheet").hidden) { tutupSheet(); return; }
    if (document.querySelector(".welcome")) { App.exitApp(); return; }
    if (tab !== "beranda") { tab = "beranda"; tampil(); return; }
    if (Date.now() - terakhir < 2000) { App.exitApp(); return; }
    terakhir = Date.now();
    toast("Tekan sekali lagi untuk keluar");
  });
}

async function muatAturanLokal() {
  const d = (await DB.ambil("pengaturan", "aturan"))?.v;
  if (aturanValid(d)) pakaiAturan(d);
}

async function periksaAturan() {
  if (URL_ATURAN.includes("GANTI")) return false;
  try {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 8000);
    const r = await fetch(URL_ATURAN, { signal: c.signal, cache: "no-cache" });
    clearTimeout(t);
    if (!r.ok) return false;
    const d = await r.json();
    if (!aturanValid(d) || d.versi <= INFO_ATURAN.versi) return false;
    pakaiAturan(d);
    await DB.simpan("pengaturan", { k: "aturan", v: d });
    return true;
  } catch (e) { return false; }
}

function infoAturan() {
  bukaSheet(`<h2>Aturan diperbarui</h2>
    <p>${esc(INFO_ATURAN.catatan || "Perhitungan bonus sudah mengikuti aturan terbaru.")}</p>
    <p class="kosong">Versi aturan ${INFO_ATURAN.versi}</p>
    <button data-tutup>OK</button>`);
}

const uuid = () => crypto.randomUUID ? crypto.randomUUID()
  : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); });

async function kirimPing() {
  if (URL_PING.includes("GANTI")) return;
  try {
    let id = (await DB.ambil("pengaturan", "installId"))?.v;
    if (!id) { id = uuid(); await DB.simpan("pengaturan", { k: "installId", v: id }); }
    const sekarang = Date.now();
    const terakhir = (await DB.ambil("pengaturan", "pingTerakhir"))?.v || 0;
    if (sekarang - terakhir < 30 * 24 * 60 * 60 * 1000) return;
    const c = new AbortController(), t = setTimeout(() => c.abort(), 8000);
    const r = await fetch(URL_PING, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }), signal: c.signal });
    clearTimeout(t);
    if (r.ok) await DB.simpan("pengaturan", { k: "pingTerakhir", v: sekarang });
  } catch (e) {}
}

function pilihFileImpor() {
  const inp = document.createElement("input");
  inp.type = "file";
  inp.accept = "application/json";
  inp.onchange = async () => {
    const f = inp.files[0];
    if (!f) return;
    toast("Membaca file…", 4000);
    try {
      const data = JSON.parse(await f.text());
      const hari = (Array.isArray(data.hari) ? data.hari : []).map(bersihkanHari).filter(Boolean);
      const set = (Array.isArray(data.pengaturan) ? data.pengaturan : []).map(bersihkanPengaturan).filter(Boolean);
      const kas = (data.kas || []).filter(k => k && k.tanggal && (k.jenis === "masuk" || k.jenis === "keluar") && Number(k.nominal) > 0);
      if (!hari.length && !set.length && !kas.length) throw new Error("kosong");
      if (!confirm(`Impor ${hari.length} catatan taksi dan ${kas.length} catatan Buku Kas? Catatan taksi dengan tanggal yang sama akan ditimpa.`)) return;
      toast("Memulihkan data…", 8000);
      await DB.simpanBanyak("pengaturan", set);
      await DB.simpanBanyak("hari", hari);
      await DB.simpanBanyak("kas", kas);
      tab = "beranda"; tanggalAktif = kunciHari();
      if (document.querySelector(".welcome") && selesaiSambutan) {
        NAMA = (await DB.ambil("pengaturan", "nama"))?.v || "";
        const m = (await DB.ambil("pengaturan", "masaKerja"))?.v;
        if (!NAMA || !m?.mulai) { alert("File cadangan ini tidak berisi nama dan masa kerja. Isi data awal secara manual."); return; }
        MASA = m;
        document.querySelector(".welcome").remove();
        const lanjut = selesaiSambutan; selesaiSambutan = null; lanjut();
      } else {
        document.querySelector(".welcome")?.remove();
        await mulaiAplikasi();
      }
      
      toast("Data berhasil dipulihkan");
    } catch (e) {
      alert("File tidak dikenali. Pilih file cadangan JSON dari aplikasi ini.");
    }
  };
  window.addEventListener("focus", () => toast("Membaca file…", 8000), { once: true });
  inp.oncancel = () => { const t = $("#toast"); if (t) t.hidden = true; };
  inp.click();
}

function renderPengaturan() {
  $("#saldoSticky").hidden = true;
  const [thn, bln] = MASA.mulai.split("-");
  $("#view").innerHTML = `
    <section class="kartu">
      <h2>Profil</h2>
      <label for="pNama">Nama</label>
      <input id="pNama" maxlength="30" value="${esc(NAMA)}">
      <label>Bergabung sejak</label>
      <div class="baris">
        <select id="pBulan">${NAMA_BULAN.map((n, i) => { const v = String(i + 1).padStart(2, "0"); return `<option value="${v}" ${v === bln ? "selected" : ""}>${n}</option>`; }).join("")}</select>
        <select id="pTahun">${Array.from({ length: 41 }, (_, i) => new Date().getFullYear() - i).map(y => `<option value="${y}" ${String(y) === thn ? "selected" : ""}>${y}</option>`).join("")}</select>
      </div>
      <label for="pPlanning">Planning</label>
      <select id="pPlanning">${Object.entries(PLANNING).map(([id, l]) => `<option value="${id}" ${id === H.planning ? "selected" : ""}>${l.nama}</option>`).join("")}</select>
      <button id="pSimpan">${ikon("simpan")} Simpan</button>
      <div class="info" id="pInfo"></div>
    </section>
    <section class="kartu">
      <h2>Update Skema Bonus, Subkom dan BMK</h2>
      <div class="info">Versi aturan: <b>${INFO_ATURAN.versi || "November 2026"}</b>${INFO_ATURAN.diperbarui ? ` (diperbarui ${esc(INFO_ATURAN.diperbarui)})` : ""}</div>
      <button class="pucat" id="pCekAturan">Periksa pembaruan aturan</button>
      <div class="info" id="pAturanInfo"></div>
    </section>
    <section class="kartu" id="kKatKas"></section>
    <section class="kartu">
      <h2>Data</h2>
      <button class="pucat" id="pEkspor">${ikon("unduh")} Ekspor data</button>
      <button class="pucat" id="pImpor">${ikon("unggah")} Impor data</button>
      <button class="pucat" id="pReset" style="color:var(--merah)">${ikon("hapus")} Hapus semua data</button>
    </section>
    <section class="kartu tentang-aplikasi">
      <h2>Tentang Aplikasi</h2>
      <p>Aplikasi khusus pengemudi Bluebird untuk catatan keuangan harian dan perhitungan pendapatan bulanan.</p>
      <div class="tentang-footer">
        <span>Design by arlandojunior</span>
        <span>© 2026 apikabe.com</span>
      </div>
    </section>`;

  $("#pSimpan").onclick = async () => {
    const nama = $("#pNama").value.trim();
    if (!nama) { $("#pNama").focus(); return; }
    NAMA = nama;
    MASA = { mulai: `${$("#pTahun").value}-${$("#pBulan").value}-01` };
    H.planning = $("#pPlanning").value;
    await DB.simpan("pengaturan", { k: "nama", v: NAMA });
    await DB.simpan("pengaturan", { k: "masaKerja", v: MASA });
    await DB.simpan("pengaturan", { k: "planning", v: H.planning });
    await DB.simpan("hari", H);
    perbaruiHeader();
    $("#pInfo").textContent = "Tersimpan.";
  };
  $("#pEkspor").onclick = eksporData;
  renderKatKas();
  $("#pCekAturan").onclick = async () => {
    $("#pAturanInfo").textContent = "Memeriksa...";
    const baru = await periksaAturan();
    $("#pAturanInfo").textContent = baru ? `Aturan diperbarui ke versi ${INFO_ATURAN.versi}.` : "Aturan sudah yang terbaru, atau tidak ada koneksi.";
  };
  $("#pImpor").onclick = pilihFileImpor;
  $("#pReset").onclick = () => {
    bukaSheet(`<h2>Hapus semua data?</h2>
      <p class="kosong">Semua catatan, nama, dan pengaturan akan dihapus dan tidak bisa dikembalikan. Sebaiknya ekspor data dulu.</p>
      <button id="yaReset" class="bahaya">${ikon("hapus")} Ya, hapus semua</button>
      <button class="pucat" data-tutup>Batal</button>`);
    $("#yaReset").onclick = async () => {
      const id = (await DB.ambil("pengaturan", "installId"))?.v;
      for (const s of ["hari", "pengaturan", "template", "kas"]) await DB.bersih(s);
      if (id) await DB.simpan("pengaturan", { k: "installId", v: id });
      tutupSheet();
      tab = "beranda"; mode = "harian"; tanggalAktif = kunciHari();
      await mulaiAplikasi();
    };
  };
}

async function renderRekap() {
  $("#saldoSticky").hidden = true;
  const semua = (await DB.semua("hari"))
    .filter(h => PL(h.tanggal)[h.planning] && (h.argo || h.tips || h.pengeluaran.length))
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal));
  const kunci = {
    harian: h => h.tanggal,
    bulanan: h => h.tanggal.slice(0, 7),
    bmk: h => periodeBmk(h.tanggal)
  }[mode];
  const grup = {};
  semua.forEach(h => (grup[kunci(h)] ??= []).push(h));
  const judul = k =>
    mode === "harian" ? fmt(k, { weekday: "long", day: "numeric", month: "short" })
    : mode === "bmk" ? labelBmk(k)
    : fmt(k, { month: "long", year: "numeric" });

  const kartu = Object.entries(grup).map(([k, hs]) => {
    if (mode === "bmk") return kartuBmk(k, hs);
    const r = hs.map(hitungHari).reduce((a, b) => ({
      komisi: a.komisi + b.komisi,
      absensi: a.absensi + b.absensi,
      tips: a.tips + b.tips,
      keluar: a.keluar + b.keluar
    }));
    const bonus = mode === "bulanan" ? hitungBonus(hs) : 0;
    let bmk = 0;
    if (mode === "bulanan") {
      const mulaiBmk = k + "-" + String(BMK_MULAI).padStart(2, "0");
      const hsBmk = semua.filter(h => periodeBmk(h.tanggal) === mulaiBmk);
      bmk = hsBmk.length ? hitungBmk(hsBmk).nominal : 0;
    }
    const masuk = r.komisi + r.absensi + r.tips + bonus + bmk;
    const bersih = masuk - r.keluar;
    const argo = hs.reduce((s, h) => s + h.argo, 0);
    const perKat = {};
    hs.forEach(h => h.pengeluaran.forEach(p => {
      const id = KATEGORI.some(c => c.id === p.kat) ? p.kat : "lain";
      perKat[id] = (perKat[id] || 0) + p.nominal;
    }));
    const rinci = KATEGORI.filter(c => perKat[c.id]).map(c =>
      `<dt>${ikon(c.ikon, 16)} ${c.nama}</dt><dd>${rp(perKat[c.id])}</dd>`
    ).join("");
    return `<details class="kartu rekap"><summary>
      <div class="kepala"><h2>${judul(k)}</h2>
        <span class="bersih ${bersih < 0 ? "minus" : ""}">
          <small>${mode === "bulanan" ? "Penghasilan bersih" : "Bersih"}</small>
          ${rp(bersih)}
        </span>
        <span class="rot">${ikon("bawah", 18)}</span>
      </div>
      <div class="dua">
        <div class="kol masuk"><small>Pemasukan</small><strong>${rp(masuk)}</strong>
          <dl>
            <dt>Komisi</dt><dd>${rp(r.komisi)}</dd>
            <dt>Subkom</dt><dd>${rp(r.absensi)}</dd>
            <dt>Tips</dt><dd>${rp(r.tips)}</dd>
            ${mode === "bulanan" ? `<dt>Bonus</dt><dd>${rp(bonus)}</dd><dt>BMK</dt><dd>${rp(bmk)}</dd>` : ""}
          </dl>
        </div>
        <div class="kol keluar"><small>Pengeluaran</small><strong>${rp(r.keluar)}</strong></div>
      </div>
    </summary>
    <dl class="rinci"><dt>Total argo</dt><dd>${rp(argo)}</dd>${rinci || "<dt>Tidak ada pengeluaran</dt><dd></dd>"}</dl>
    </details>`;
  }).join("");

  $("#view").innerHTML =
    `<div class="seg">${["harian","bulanan","bmk"].map(m =>
      `<button data-mode="${m}" class="${m === mode ? "aktif" : ""}">${m === "bmk" ? "BMK" : m[0].toUpperCase() + m.slice(1)}</button>`
    ).join("")}</div>` +
    (kartu || '<p class="kosong">Belum ada catatan. Isi argo di Beranda, rekap muncul di sini.</p>');
}

let KAS_BULAN = kunciHari().slice(0, 7), KAS_JENIS = "keluar";
const geserBulan = (b, n) => { const [y, m] = b.split("-").map(Number); return kunciHari(new Date(y, m - 1 + n, 1)).slice(0, 7); };
const opsiKas = (jenis, pilih) => KATEGORI_KAS[jenis].map(c => `<option value="${c.id}" ${c.id === pilih ? "selected" : ""}>${esc(c.nama)}</option>`).join("");

async function ambilKas() {
  const semuaHari = await DB.semua("hari"), manual = await DB.semua("kas"), out = [];
  const tambahAuto = (tanggal, jenis, nama, ikon, nominal) => { if (nominal > 0) out.push({ tanggal, jenis, nama, ikon, nominal, auto: true }); };

  semuaHari.forEach(h => {
    const r = hitungHari(h);
    tambahAuto(h.tanggal, "masuk", "Komisi taksi", "plus", r.komisi);
    tambahAuto(h.tanggal, "masuk", "Subkom", "plus", r.absensi);
    tambahAuto(h.tanggal, "masuk", "Tips tamu", "plus", r.tips);
    const perKat = {};
    h.pengeluaran.forEach(p => { const id = KATEGORI.some(c => c.id === p.kat) ? p.kat : "lain"; perKat[id] = (perKat[id] || 0) + p.nominal; });
    KATEGORI.filter(c => perKat[c.id]).forEach(c => tambahAuto(h.tanggal, "keluar", c.nama, c.ikon, perKat[c.id]));
  });

  const perBulan = {}, perPeriode = {};
  semuaHari.forEach(h => {
    (perBulan[h.tanggal.slice(0, 7)] ??= []).push(h);
    (perPeriode[periodeBmk(h.tanggal)] ??= []).push(h);
  });
  
    Object.entries(perBulan).forEach(([bln, hs]) => {
    const [y, m] = bln.split("-").map(Number);
    tambahAuto(kunciHari(new Date(y, m, TANGGAL_CAIR)), "masuk", "Bonus bulanan", "plus", hitungBonus(hs));
  });
  Object.entries(perPeriode).forEach(([awal, hs]) => {
    const a = tglDari(awal);
    hs.sort((x, z) => z.tanggal.localeCompare(x.tanggal));
    tambahAuto(kunciHari(new Date(a.getFullYear(), a.getMonth() + 1, TANGGAL_CAIR)), "masuk", "BMK", "plus", hitungBmk(hs).nominal);
  });

  manual.forEach(k => out.push({ ...k, auto: false }));
  return out;
}

async function muatKategoriKas() {
  const d = (await DB.ambil("pengaturan", "kategoriKas"))?.v;
  KATEGORI_KAS = { masuk: d?.masuk || [], keluar: d?.keluar || [] };
}
const simpanKategoriKas = () => DB.simpan("pengaturan", { k: "kategoriKas", v: KATEGORI_KAS });
const namaKas = x => x.auto ? x.nama : (KATEGORI_KAS[x.jenis].find(c => c.id === x.kat)?.nama || "Tanpa kategori");

function renderKatKas() {
  const kotak = $("#kKatKas");
  if (!kotak) return;
  const blok = (jenis, judul) => `<label>${judul}</label>
    <ul>${KATEGORI_KAS[jenis].map(c => `<li><span class="nama">${esc(c.nama)}</span>
      <button class="kecil biru" data-kk="ubah:${jenis}:${c.id}" aria-label="Ubah">${ikon("edit")}</button>
      <button class="kecil" data-kk="hapus:${jenis}:${c.id}" aria-label="Hapus">${ikon("hapus")}</button></li>`).join("")
      || '<li class="kosong">Belum ada kategori.</li>'}</ul>
    <div class="baris dua"><input id="kk-${jenis}" maxlength="30" placeholder="Nama kategori baru">
      <button data-kk="tambah:${jenis}" aria-label="Tambah kategori">${ikon("plus")}</button></div>`;
  kotak.innerHTML = `<h2>Kategori Buku Kas</h2>
    <p class="kosong">Isi sesuai kebutuhanmu. Kategori ini hanya dipakai di tab Buku Kas.</p>
    ${blok("masuk", "Kategori pemasukan")}${blok("keluar", "Kategori pengeluaran")}`;
  kotak.onclick = async e => {
    const t = e.target.closest("[data-kk]");
    if (!t) return;
    const [aksi, jenis, id] = t.dataset.kk.split(":");
    const daftar = KATEGORI_KAS[jenis];
    if (aksi === "tambah") {
      const nama = $("#kk-" + jenis).value.trim();
      if (!nama) { $("#kk-" + jenis).focus(); return; }
      daftar.push({ id: "k" + Date.now().toString(36), nama });
    } else if (aksi === "ubah") {
      const c = daftar.find(x => x.id === id);
      const baru = prompt("Nama kategori:", c.nama);
      if (!baru || !baru.trim()) return;
      c.nama = baru.trim().slice(0, 30);
    } else if (aksi === "hapus") {
      const c = daftar.find(x => x.id === id);
      if (!confirm(`Hapus kategori "${c.nama}"? Catatan lama yang memakainya akan tampil sebagai "Tanpa kategori".`)) return;
      KATEGORI_KAS[jenis] = daftar.filter(x => x.id !== id);
    }
    await simpanKategoriKas();
    renderKatKas();
  };
}


let KAS_RINCI_BUKA = true;
let KAS_HARI_BUKA = new Set();
let KAS_REKAP_BUKA = new Set([kunciHari().slice(0, 7)]);

function rekapKartu(semua) {
  const hariIni = kunciHari(), perBulan = {};
  semua.forEach(x => (perBulan[x.tanggal.slice(0, 7)] ??= []).push(x));
  const bulanList = Object.keys(perBulan).sort().reverse();
  if (!bulanList.length) return '<section class="kartu"><h2>Rekap</h2><p class="kosong">Belum ada data.</p></section>';
  const total = (arr, j) => arr.filter(x => x.jenis === j).reduce((s, x) => s + x.nominal, 0);

    const kelompok = (arr, jenis) => {
    const g = {};
    arr.filter(x => x.jenis === jenis).forEach(x => { const n = namaKas(x); g[n] = (g[n] || 0) + x.nominal; });
    return Object.entries(g).sort((a, b) => b[1] - a[1])
      .map(([n, v]) => 
        `<li><span class="nama">${esc(n)}
             </span>
            <span class="nilai ${jenis === "masuk" ? "plus" : "min"}">${rp(v)}
            </span>
          </li>`).join("")
      || '<li class="kosong">Belum ada.</li>';
  };

  const item = (id, judul, arr, jmlBulan) => {
    const m = total(arr, "masuk"), k = total(arr, "keluar");
    const rata = jmlBulan > 1 ? `<div class="info">Rata-rata per bulan: masuk <b>${rp(m / jmlBulan)}</b> · keluar <b>${rp(k / jmlBulan)}</b></div>` : "";
    const pred = arr.some(x => x.tanggal > hariIni) ? '<div class="info">Termasuk catatan prediksi (tanggal setelah hari ini).</div>' : "";
    return `<details class="hari-kas" data-rekap="${id}" ${KAS_REKAP_BUKA.has(id) ? "open" : ""}>
      <summary class="kas-ringkas">
        <span class="tgl-kas"><b>${judul}</b>
        <span class="sumber"><span class="plus">Masuk ${rp(m)}</span> · <span class="min">Keluar ${rp(k)}</span></span></span>
        <span class="nilai ${m - k < 0 ? "min" : "plus"}">${rp(m - k)}</span>
        <span class="rot">${ikon("bawah", 18)}</span>
      </summary>${rata}${pred}
      <label class="lbl-masuk">Pemasukan</label><ul>${kelompok(arr, "masuk")}</ul>
      <label class="lbl-keluar">Pengeluaran</label><ul>${kelompok(arr, "keluar")}</ul>
    </details>`;
  };

  return `<section class="kartu"><h2>Rekap</h2>
    ${item("semua", `Semua (${bulanList.length} bulan)`, semua, bulanList.length)}
    ${bulanList.map(b => item(b, fmt(b, { month: "long", year: "numeric" }), perBulan[b], 1)).join("")}
  </section>`;
}

async function renderKas() {
  $("#saldoSticky").hidden = true;
  const hariIni = kunciHari(), semua = await ambilKas();
  const nilai = x => (x.jenis === "masuk" ? x.nominal : -x.nominal);
  const jumlah = arr => arr.reduce((s, x) => s + nilai(x), 0);
  const total = jumlah(semua), sampaiIni = jumlah(semua.filter(x => x.tanggal <= hariIni));
  const saldoAwal = jumlah(semua.filter(x => x.tanggal < KAS_BULAN + "-01"));
  const data = semua.filter(x => x.tanggal.slice(0, 7) === KAS_BULAN);
  const sum = j => data.filter(x => x.jenis === j).reduce((s, x) => s + x.nominal, 0);
  const masuk = sum("masuk"), keluar = sum("keluar");

  const kelompok = jenis => {
    const g = {};
    data.filter(x => x.jenis === jenis).forEach(x => {
      const kat = x.auto ? null : (KATEGORI_KAS[jenis].find(c => c.id === x.kat) || { nama: "Lain-lain", ikon: "lain" });
      const kunci = x.auto ? "t|" + x.nama : "p|" + (x.kat || "lain");
      (g[kunci] ??= { nama: x.auto ? x.nama : kat.nama, ikon: x.auto ? x.ikon : kat.ikon, sumber: x.auto ? "Dari taksi" : "Pribadi", n: 0 }).n += x.nominal;
    });
    return Object.values(g).sort((a, b) => b.n - a.n)
      .map(g => `<li>${ikon(g.ikon)}<span class="nama">${g.nama}<span class="sumber">${g.sumber}</span></span><span class="nilai">${rp(g.n)}</span></li>`).join("")
      || '<li class="kosong">Belum ada.</li>';
  };

    const baris = x => {
    const sub = [x.tanggal > hariIni ? "Prediksi" : "", !x.auto && x.catatan ? esc(x.catatan) : ""].filter(Boolean).join(" · ");
    return `<li><span class="nama">${esc(namaKas(x))}${sub ? `<span class="sumber">${sub}</span>` : ""}</span>
      <span class="nilai ${x.jenis === "masuk" ? "plus" : "min"}">${x.jenis === "masuk" ? "+" : "-"}${rp(x.nominal)}</span>
      ${x.auto ? "" : `<button class="kecil biru" data-kedit="${x.id}" aria-label="Ubah">${ikon("edit")}</button>`}</li>`;
  };
  const grup = {};
  data.forEach(x => (grup[x.tanggal] ??= []).push(x));
    const daftar = Object.keys(grup).sort().reverse().map(tgl => {
    const isi = grup[tgl].sort((a, b) => (a.jenis === b.jenis ? 0 : a.jenis === "masuk" ? -1 : 1));
    const m = isi.filter(x => x.jenis === "masuk").reduce((s, x) => s + x.nominal, 0);
    const k = isi.filter(x => x.jenis === "keluar").reduce((s, x) => s + x.nominal, 0);
    return `<details class="hari-kas" data-tgl="${tgl}" ${KAS_HARI_BUKA.has(tgl) ? "open" : ""}>
      <summary class="kas-ringkas">
        <span class="tgl-kas"><b>${fmt(tgl, { weekday: "long", day: "numeric", month: "long" })}</b>
        <span class="sumber"><span class="plus">Masuk ${rp(m)}</span> · <span class="min">Keluar ${rp(k)}</span>${tgl > hariIni ? " · Prediksi" : ""}</span></span>
        <span class="nilai ${m - k < 0 ? "min" : "plus"}">${rp(m - k)}</span>
        <span class="rot">${ikon("bawah", 18)}</span>
      </summary>
      <ul>${isi.map(baris).join("")}</ul></details>`;
  }).join("");
  const tglAwal = hariIni.slice(0, 7) === KAS_BULAN ? hariIni : KAS_BULAN + "-01";
  const namaBulan = fmt(KAS_BULAN, { month: "long", year: "numeric" });

  const formKas = KATEGORI_KAS[KAS_JENIS].length ? `
      <label for="kTgl">Tanggal</label>
      <input id="kTgl" type="date" value="${tglAwal}">
      <label for="kKat">Kategori</label>
      <select id="kKat">${opsiKas(KAS_JENIS)}</select>
      <label for="kNom">Nominal</label>
      <input id="kNom" inputmode="numeric" placeholder="0">
      <input id="kCat" maxlength="60" placeholder="Catatan (boleh kosong)">
      <button id="kTambah">${ikon("plus")} Tambah</button>` : `
      <div class="info">Kategori ${KAS_JENIS === "masuk" ? "pemasukan" : "pengeluaran"} belum diisi. Isi dulu di Pengaturan, lalu kembali ke Buku Kas.</div>
      <button id="kKePengaturan">${ikon("atur")} Isi kategori di Pengaturan</button>`;
  $("#view").innerHTML = `
    <section class="kartu">
      <div class="kol netral"><small>Total saldo (termasuk prediksi)</small><strong style="font-size:28px">${rp(total)}</strong></div>
      <div class="info">Sampai hari ini: <b>${rp(sampaiIni)}</b></div>
    </section>
    
    <section class="kartu">
      <div class="baris tgl">
        <button id="kKiri" class="pucat" aria-label="Bulan sebelumnya">${ikon("kiri")}</button>
        <div class="bulan-kas">${namaBulan}</div>
        <button id="kKanan" class="pucat" aria-label="Bulan berikutnya">${ikon("kanan")}</button>
      </div>
      <div class="info">Saldo awal bulan (terbawa dari bulan sebelumnya): <b>${rp(saldoAwal)}</b></div>
      <div class="dua">
        <div class="kol masuk"><small>Pemasukan</small><strong>${rp(masuk)}</strong></div>
        <div class="kol keluar"><small>Pengeluaran</small><strong>${rp(keluar)}</strong></div>
      </div>
      <div class="info">Saldo akhir bulan: <b>${rp(saldoAwal + masuk - keluar)}</b></div>
    </section>
    ${rekapKartu(semua)}
    <section class="kartu"><h2>Catat manual</h2>
      <div class="seg" style="grid-template-columns:1fr 1fr">
        <button data-kjenis="masuk" class="${KAS_JENIS === "masuk" ? "aktif" : ""}">Pemasukan</button>
        <button data-kjenis="keluar" class="${KAS_JENIS === "keluar" ? "aktif" : ""}">Pengeluaran</button>
      </div>
      ${formKas}
    </section>
    <details class="kartu" id="kRinci" ${KAS_RINCI_BUKA ? "open" : ""}>
      <summary class="kas-ringkas"><h2>Rincian harian</h2><span class="rot">${ikon("bawah", 18)}</span></summary>
      ${daftar || '<p class="kosong">Belum ada catatan bulan ini.</p>'}
    </details>`;

  $("#kRinci").addEventListener("toggle", e => { KAS_RINCI_BUKA = e.target.open; });
  
  document.querySelectorAll("#kRinci .hari-kas").forEach(d => d.addEventListener("toggle", () => {
    d.open ? KAS_HARI_BUKA.add(d.dataset.tgl) : KAS_HARI_BUKA.delete(d.dataset.tgl);
  }));
  document.querySelectorAll("[data-rekap]").forEach(d => d.addEventListener("toggle", () => {
    d.open ? KAS_REKAP_BUKA.add(d.dataset.rekap) : KAS_REKAP_BUKA.delete(d.dataset.rekap);
  }));
  
  if ($("#kNom")) pasangAngka($("#kNom"), () => {});
  $("#view").onclick = async e => {
    const t = e.target.closest("[data-kjenis],[data-kedit],#kTambah,#kKiri,#kKanan,#kKePengaturan");
    if (!t) return;
    
        if (t.dataset.kjenis) {
      KAS_JENIS = t.dataset.kjenis;
      renderKas();
    } else if (t.id === "kKePengaturan") {
      tab = "pengaturan"; tampil();
      setTimeout(() => $("#kKatKas")?.scrollIntoView({ behavior: "smooth" }), 80);
    } else if (t.dataset.kedit) {
      sheetKas(Number(t.dataset.kedit));
    } else if (t.id === "kKiri" || t.id === "kKanan") {
      KAS_BULAN = geserBulan(KAS_BULAN, t.id === "kKiri" ? -1 : 1);
      renderKas();
    } else if (t.id === "kTambah") {
      const n = angka($("#kNom").value), tgl = $("#kTgl").value;
      if (!n) { $("#kNom").focus(); return; }
      if (!tgl) { $("#kTgl").focus(); return; }
      await DB.simpan("kas", { tanggal: tgl, jenis: KAS_JENIS, kat: $("#kKat").value, nominal: n, catatan: $("#kCat").value.trim() });
      KAS_HARI_BUKA.add(tgl);      
      KAS_BULAN = tgl.slice(0, 7);
      renderKas();
    }
  };
}

async function sheetKas(id) {
  const x = await DB.ambil("kas", id);
  if (!x) return;
  bukaSheet(`<h2>Ubah catatan ${x.jenis === "masuk" ? "pemasukan" : "pengeluaran"}</h2>
    <input id="ekTgl" type="date" value="${x.tanggal}">
    <select id="ekKat" aria-label="Kategori">${opsiKas(x.jenis, x.kat)}</select>
    <input id="ekNom" inputmode="numeric" value="${x.nominal.toLocaleString("id-ID")}">
    <input id="ekCat" maxlength="60" placeholder="Catatan (boleh kosong)" value="${esc(x.catatan || "")}">
    <button id="okKas">${ikon("simpan")} Simpan perubahan</button>
    <button class="pucat" id="hapusKas" style="color:var(--merah)">${ikon("hapus")} Hapus catatan</button>
    <button class="pucat" data-tutup>Batal</button>`);
  pasangAngka($("#ekNom"), () => {});
  $("#okKas").onclick = async () => {
    const n = angka($("#ekNom").value);
    if (!n || !$("#ekTgl").value) return;
    await DB.simpan("kas", { ...x, tanggal: $("#ekTgl").value, kat: $("#ekKat").value, nominal: n, catatan: $("#ekCat").value.trim() });
    KAS_HARI_BUKA.add($("#ekTgl").value);
    tutupSheet(); renderKas();
  };
  $("#hapusKas").onclick = async () => { await DB.hapus("kas", id); tutupSheet(); renderKas(); };
}

/* ---- Kalkulator ---- */
let KAL = { sub: "bonus", planning: "", argo: 0, rata: 0, jalan: "", sisa: "", masa: "" };
const digit = v => String(v).replace(/\D/g, "");
const labelMasa = (b, i) => {
  const x = b.masaKerja || [];
  if (x.length < 2) return "Semua";
  return i === 0 ? `Kurang dari ${x[0]} tahun`
    : i === x.length - 1 ? `${x[i - 1]} tahun atau lebih`
    : `${x[i - 1]} sampai kurang dari ${x[i]} tahun`;
};

function hasilKalBonus() {
  const L = PL(kunciHari())[KAL.planning];
  const d = Number(KAL.sisa);
  if (!L?.bonus) return "Aturan bonus planning ini belum diisi.";
  if (!KAL.argo) return "Isi argo yang sudah dicapai dulu.";
  if (!(d >= 1)) return "Isi sisa hari kerja dulu, contoh: 10.";
  return L.bonus.tingkat.slice().sort((a, b) => a.minTarget - b.minTarget).map(t => {
    const kurang = t.minTarget - KAL.argo;
    return `<div class="tgt"><b>Bonus ${rp(t.nominal)}</b> (target argo ${rp(t.minTarget)})<br>` +
      (kurang <= 0 ? '<span class="ya">Sudah tercapai</span>' : `Cari argo <b>${rp(kurang / d)}</b> per hari`) + "</div>";
  }).join("");
}

function hasilKalBmk() {
  const b = PL(periodeBmk(kunciHari()))[KAL.planning]?.bmk;
  const n = Number(KAL.jalan), d = Number(KAL.sisa);
  if (!b) return "Aturan BMK planning ini belum diisi.";
  if (!KAL.rata) return "Isi rata-rata argo yang sudah dicapai dulu.";
  if (KAL.jalan === "") return "Isi hari kerja yang sudah dijalani dulu.";
  if (!(d >= 1)) return "Isi sisa hari kerja dulu, contoh: 10.";
  const N = n + d;
  const urut = b.tingkat.slice().sort((x, y) => x.minTarget - y.minTarget);
  const tingkat = urut.filter(t => N >= t.minTarget).pop();
  let out = `<div class="tgt">Hari kerja: ${n} + ${d} = <b>${N} hari</b></div>`;
  if (!tingkat) return out + `<div class="tgt tidak">Belum cukup untuk BMK (minimal ${urut[0].minTarget} hari kerja)</div>`;
  const kolom = KAL.masa === "" ? kolomMasa(b, masaKerja(kunciHari())) : Number(KAL.masa);
  const nom = Array.isArray(tingkat.nominal) ? (tingkat.nominal[kolom] ?? 0) : tingkat.nominal;
  const x = (b.minRata * N - KAL.rata * n) / d;
  out += `<div class="tgt"><b>BMK ${rp(nom)}</b> (tingkat ${tingkat.minTarget} hari)<br>` +
    (x <= 0 ? '<span class="ya">Rata-rata argo sudah aman</span>' : `Cari argo <b>${rp(x)}</b> per hari`) + "</div>";
  const lebih = urut.find(t => t.minTarget > N);
  if (lebih) out += `<div class="tgt">Tambah ${lebih.minTarget - N} hari kerja untuk tingkat ${lebih.minTarget} hari</div>`;
  return out;
}

function renderKalkulator() {
  $("#saldoSticky").hidden = true;
  if (!PLANNING[KAL.planning]) KAL.planning = PLANNING[H.planning] ? H.planning : Object.keys(PLANNING)[0];
  const bonus = KAL.sub === "bonus";
  const bmkAturan = PL(periodeBmk(kunciHari()))[KAL.planning]?.bmk;
  const jumlahMasa = bmkAturan?.masaKerja?.length || 0;
  const masaAktif = KAL.masa === "" && jumlahMasa ? kolomMasa(bmkAturan, masaKerja(kunciHari())) : Number(KAL.masa);
  const masaIn = jumlahMasa > 1
    ? `<label for="kMasa">Masa kerja</label><select id="kMasa">${Array.from({ length: jumlahMasa }, (_, i) =>
        `<option value="${i}" ${i === masaAktif ? "selected" : ""}>${esc(labelMasa(bmkAturan, i))}</option>`).join("")}</select>`
    : "";
  const angkaIn = (id, label, nilai) => `<label for="${id}">${label}</label>
    <input id="${id}" inputmode="numeric" placeholder="0" value="${nilai ? nilai.toLocaleString("id-ID") : ""}">`;
  const hariIn = (id, label, nilai, ph) => `<label for="${id}">${label}</label>
    <input id="${id}" inputmode="numeric" maxlength="2" placeholder="${ph}" value="${nilai}">`;
  $("#view").innerHTML = `
    <div class="seg dua-tab">
      <button data-sub="bonus" class="${bonus ? "aktif" : ""}">Bonus bulanan</button>
      <button data-sub="bmk" class="${bonus ? "" : "aktif"}">BMK</button>
    </div>
    <section class="kartu">
      <h2>${bonus ? "Hitung target bonus bulanan" : "Hitung target BMK"}</h2>
      <label for="kPlanning">Planning</label>
      <select id="kPlanning">${Object.entries(PLANNING).map(([id, l]) => `<option value="${id}" ${id === KAL.planning ? "selected" : ""}>${l.nama}</option>`).join("")}</select>
      ${bonus
        ? angkaIn("kArgo", "Total argo yang sudah dicapai", KAL.argo)
        : angkaIn("kRata", "Rata-rata argo yang sudah dicapai", KAL.rata) + 
          hariIn("kJalan", "Hari kerja yang sudah dijalani", KAL.jalan, "Contoh: 12") + masaIn}
      ${hariIn("kSisa", "Sisa hari kerja yang akan dijalani", KAL.sisa, "Contoh: 10")}
      <button id="kHitung">Hitung</button>
      <div id="kHasil" class="info"></div>
    </section>`;

  document.querySelectorAll("[data-sub]").forEach(b => b.onclick = () => { KAL.sub = b.dataset.sub; renderKalkulator(); });
  $("#kPlanning").onchange = e => { KAL.planning = e.target.value; KAL.masa = ""; renderKalkulator(); };
  if (!bonus && jumlahMasa > 1) $("#kMasa").onchange = e => { KAL.masa = digit(e.target.value); $("#kHasil").innerHTML = ""; };
  if (bonus) pasangAngka($("#kArgo"), n => { KAL.argo = n; });
  else {
    pasangAngka($("#kRata"), n => { KAL.rata = n; });
    $("#kJalan").oninput = e => { e.target.value = KAL.jalan = digit(e.target.value); };
  }
  $("#kSisa").oninput = e => { e.target.value = KAL.sisa = digit(e.target.value); };
  $("#kHitung").onclick = () => { $("#kHasil").innerHTML = bonus ? hasilKalBonus() : hasilKalBmk(); };
}

/* ---- Navigasi & mulai ---- */
function tampil() {
  perbaruiHeader();
  document.querySelectorAll(".nav button").forEach(b => b.classList.toggle("aktif", b.dataset.tab === tab));
  if (tab === "beranda") renderBeranda();
  else if (tab === "rekap") renderRekap();
  else if (tab === "kalkulator") renderKalkulator();
  else if (tab === "kas") renderKas();
  else renderPengaturan();
}

document.addEventListener("click", e => {
  const n = e.target.closest(".nav button"), m = e.target.closest("[data-mode]");
  if (n) { tab = n.dataset.tab; tampil(); }
  if (m) { mode = m.dataset.mode; renderRekap(); }
  if (e.target.closest("[data-tutup]") || e.target.id === "sheet") tutupSheet();
});

async function mulaiAplikasi() {
  await muatKategoriKas();
  NAMA = (await DB.ambil("pengaturan", "nama"))?.v || "";
  const m = (await DB.ambil("pengaturan", "masaKerja"))?.v;
  MASA = m?.mulai ? m : { mulai: kunciHari() };
  const awal = !NAMA || !m?.mulai;
  if (awal) await layarSelamatDatang();
  await muatHari();
  tampil();
  if (awal) bukaSheet(`<h2>Tips mulai mencatat</h2>
    <p>Aplikasi bisa bekerja maksimal jika data diisi sejak tanggal 1 tiap bulan dan tidak ada hari yang terlewat. Kalau mulai di pertengahan bulan atau ada hari kosong, total argo, bonus, dan rata-rata BMK di Rekap bisa tidak sesuai kenyataan.</p>
    <p>Sudah terlanjur? Pakai tab Kalkulator, cukup isi angka dari aplikasi resmi Bluebird.</p>
    <button data-tutup>Mengerti</button>`);
}

(async () => {
  navigator.storage?.persist?.();
  const ukurHeader = () => document.documentElement.style.setProperty("--head", $(".atas").offsetHeight + "px");
  new ResizeObserver(ukurHeader).observe($(".atas"), { box: "border-box" });
  window.addEventListener("resize", ukurHeader);
  setTimeout(ukurHeader, 300);
  document.querySelector('[data-tab="beranda"]').innerHTML = ikon("beranda", 22) + "Beranda";
  document.querySelector('[data-tab="rekap"]').innerHTML = ikon("rekap", 22) + "Rekap";
  document.querySelector('[data-tab="kas"]').innerHTML = ikon("buku", 22) + "Buku Kas";
  document.querySelector('[data-tab="kalkulator"]').innerHTML = ikon("kalkulator", 22) + "Kalkulator";  
  document.querySelector('[data-tab="pengaturan"]').innerHTML = ikon("atur", 22) + "Pengaturan";
  $("#tgl").textContent = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });

  pasangTombolKembali();
  await DB.buka();
  await muatAturanLokal();
  await mulaiAplikasi();

  const versiLama = INFO_ATURAN.versi;
  periksaAturan().then(baru => {
    if (baru) { tab === "beranda" ? perbarui() : tampil(); if (versiLama > 0) infoAturan(); }
  });
  setTimeout(kirimPing, 5000);
  pasangTarikRefresh();
})();