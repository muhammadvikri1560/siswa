/* ---------- data MadrasahKu ---------- */

export const siswa = {
  nama: "Aisyah Putri Ramadhani",
  panggilan: "Aisyah",
  nis: "2024-0817",
  kelas: "VIII-A",
  sekolah: "MTs Al-Hikmah Cendekia",
  semester: "Genap · 1447 H",
  streak: 21,
  poin: 1240,
};

export const jadwalSholat = [
  { nama: "Subuh", jam: "04:38" },
  { nama: "Terbit", jam: "05:54", info: true },
  { nama: "Dzuhur", jam: "11:54" },
  { nama: "Ashar", jam: "15:12" },
  { nama: "Maghrib", jam: "17:58" },
  { nama: "Isya", jam: "19:10" },
];

export interface Sesi {
  jam: string;
  mapel: string;
  guru: string;
  ruang: string;
}

export const warnaMapel: Record<string, { bg: string; teks: string; titik: string }> = {
  Matematika: { bg: "bg-sand", teks: "text-golddeep", titik: "bg-gold" },
  "Bahasa Indonesia": { bg: "bg-blush", teks: "text-coral", titik: "bg-coral" },
  "Bahasa Arab": { bg: "bg-mint", teks: "text-pine", titik: "bg-fern" },
  "Bahasa Inggris": { bg: "bg-skysoft", teks: "text-teal", titik: "bg-teal" },
  IPA: { bg: "bg-skysoft", teks: "text-teal", titik: "bg-teal" },
  IPS: { bg: "bg-blush", teks: "text-coral", titik: "bg-coral" },
  Fikih: { bg: "bg-mint", teks: "text-pine", titik: "bg-pine" },
  "Akidah Akhlak": { bg: "bg-mint", teks: "text-pine", titik: "bg-fern" },
  Tahfidz: { bg: "bg-sand", teks: "text-golddeep", titik: "bg-gold" },
  Informatika: { bg: "bg-skysoft", teks: "text-teal", titik: "bg-teal" },
  PJOK: { bg: "bg-blush", teks: "text-coral", titik: "bg-coral" },
  "Seni Budaya": { bg: "bg-sand", teks: "text-golddeep", titik: "bg-gold" },
  "Literasi Al-Qur'an": { bg: "bg-sand", teks: "text-golddeep", titik: "bg-gold" },
  "Sholat Dzuhur": { bg: "bg-mint", teks: "text-pine", titik: "bg-pine" },
};

const j = (jam: string, mapel: string, guru: string, ruang: string): Sesi => ({ jam, mapel, guru, ruang });

export const jadwalPekan: { hari: string; sesi: Sesi[] }[] = [
  {
    hari: "Senin",
    sesi: [
      j("07:00", "Literasi Al-Qur'an", "Ust. Hamzah", "Masjid"),
      j("07:45", "Matematika", "Bpk. Ridwan", "R. VIII-A"),
      j("09:15", "Fikih", "Ust. Mahmud", "R. VIII-A"),
      j("10:00", "Bahasa Indonesia", "Ibu Sari", "R. VIII-A"),
      j("11:54", "Sholat Dzuhur", "Berjamaah", "Masjid"),
      j("12:40", "IPA", "Ibu Lestari", "Lab IPA"),
      j("13:30", "Bahasa Arab", "Ustzh. Nadia", "R. VIII-A"),
    ],
  },
  {
    hari: "Selasa",
    sesi: [
      j("07:00", "Matematika", "Bpk. Ridwan", "R. VIII-A"),
      j("07:45", "Bahasa Inggris", "Ms. Rahma", "Lab Bahasa"),
      j("09:15", "Akidah Akhlak", "Ust. Mahmud", "R. VIII-A"),
      j("10:00", "IPS", "Bpk. Dodi", "R. VIII-A"),
      j("11:54", "Sholat Dzuhur", "Berjamaah", "Masjid"),
      j("12:40", "Seni Budaya", "Ibu Wulan", "R. Seni"),
      j("13:30", "Tahfidz", "Ust. Hamzah", "Masjid"),
    ],
  },
  {
    hari: "Rabu",
    sesi: [
      j("07:00", "Bahasa Indonesia", "Ibu Sari", "R. VIII-A"),
      j("07:45", "IPA", "Ibu Lestari", "Lab IPA"),
      j("09:15", "Bahasa Arab", "Ustzh. Nadia", "R. VIII-A"),
      j("10:00", "Matematika", "Bpk. Ridwan", "R. VIII-A"),
      j("11:54", "Sholat Dzuhur", "Berjamaah", "Masjid"),
      j("12:40", "PJOK", "Bpk. Yoga", "Lapangan"),
      j("13:30", "Informatika", "Bpk. Fajar", "Lab Komp."),
    ],
  },
  {
    hari: "Kamis",
    sesi: [
      j("07:00", "Fikih", "Ust. Mahmud", "R. VIII-A"),
      j("07:45", "Bahasa Inggris", "Ms. Rahma", "Lab Bahasa"),
      j("09:15", "Matematika", "Bpk. Ridwan", "R. VIII-A"),
      j("10:00", "IPA", "Ibu Lestari", "Lab IPA"),
      j("11:54", "Sholat Dzuhur", "Berjamaah", "Masjid"),
      j("12:40", "IPS", "Bpk. Dodi", "R. VIII-A"),
      j("13:30", "Tahfidz", "Ust. Hamzah", "Masjid"),
    ],
  },
  {
    hari: "Jumat",
    sesi: [
      j("07:00", "Akidah Akhlak", "Ust. Mahmud", "R. VIII-A"),
      j("07:45", "Bahasa Indonesia", "Ibu Sari", "R. VIII-A"),
      j("09:15", "Matematika", "Bpk. Ridwan", "R. VIII-A"),
      j("11:30", "Sholat Dzuhur", "Jumatan", "Masjid"),
      j("12:40", "Bahasa Arab", "Ustzh. Nadia", "R. VIII-A"),
      j("13:30", "Tahfidz", "Ust. Hamzah", "Masjid"),
    ],
  },
  {
    hari: "Sabtu",
    sesi: [
      j("07:00", "Tahfidz", "Ust. Hamzah", "Masjid"),
      j("08:30", "Seni Budaya", "Kaligrafi", "R. Seni"),
      j("10:00", "PJOK", "Senam Pagi", "Lapangan"),
      j("11:54", "Sholat Dzuhur", "Berjamaah", "Masjid"),
      j("12:40", "Informatika", "Bpk. Fajar", "Lab Komp."),
    ],
  },
];

/* ---------- tugas ---------- */
export interface Tugas {
  id: number;
  judul: string;
  mapel: string;
  tenggatOffset: number; // hari dari hari ini
  selesai: boolean;
  catatan: string;
}

export const tugasAwal: Tugas[] = [
  { id: 1, judul: "Setoran hafalan QS Al-Mulk 1–10", mapel: "Tahfidz", tenggatOffset: 1, selesai: false, catatan: "Sektor ke Ust. Hamzah ba'da Ashar" },
  { id: 2, judul: "LKS Matematika hal. 24–25 (SPLDV)", mapel: "Matematika", tenggatOffset: 2, selesai: false, catatan: "Kumpulkan lewat ketua kelas" },
  { id: 3, judul: "Esai 'Adab Menuntut Ilmu' 500 kata", mapel: "Bahasa Indonesia", tenggatOffset: 5, selesai: false, catatan: "Ketik, spasi 1.5" },
  { id: 4, judul: "Laporan praktikum fotosintesis", mapel: "IPA", tenggatOffset: 6, selesai: false, catatan: "Sertakan foto pengamatan" },
  { id: 5, judul: "Latihan khat: surat Al-'Asr", mapel: "Bahasa Arab", tenggatOffset: 3, selesai: true, catatan: "Kertas A4, tinta hitam" },
  { id: 6, judul: "Membaca QS Al-Kahfi (jumat berkah)", mapel: "Akidah Akhlak", tenggatOffset: -1, selesai: true, catatan: "Tercatat di buku mutaba'ah" },
];

/* ---------- nilai ---------- */
export interface Nilai {
  mapel: string;
  nilai: number;
  pts: number;
  tren: number; // + / -
}

export const daftarNilai: Nilai[] = [
  { mapel: "Fikih", nilai: 95, pts: 92, tren: 3 },
  { mapel: "Bahasa Indonesia", nilai: 92, pts: 88, tren: 4 },
  { mapel: "Matematika", nilai: 88, pts: 81, tren: 7 },
  { mapel: "IPA", nilai: 85, pts: 87, tren: -2 },
  { mapel: "IPS", nilai: 82, pts: 79, tren: 3 },
  { mapel: "Bahasa Arab", nilai: 78, pts: 74, tren: 4 },
];

/* ---------- hafalan juz 30 ---------- */
export type StatusHafalan = "selesai" | "proses" | "belum";

export const surahJuz30: { nama: string; ayat: number; status: StatusHafalan }[] = [
  { nama: "An-Naba'", ayat: 40, status: "belum" },
  { nama: "An-Nazi'at", ayat: 46, status: "belum" },
  { nama: "'Abasa", ayat: 42, status: "belum" },
  { nama: "At-Takwir", ayat: 29, status: "belum" },
  { nama: "Al-Infitar", ayat: 19, status: "belum" },
  { nama: "Al-Mutaffifin", ayat: 36, status: "belum" },
  { nama: "Al-Insyiqaq", ayat: 25, status: "belum" },
  { nama: "Al-Buruj", ayat: 22, status: "belum" },
  { nama: "At-Tariq", ayat: 17, status: "belum" },
  { nama: "Al-A'la", ayat: 19, status: "belum" },
  { nama: "Al-Ghasyiyah", ayat: 26, status: "belum" },
  { nama: "Al-Fajr", ayat: 30, status: "belum" },
  { nama: "Al-Balad", ayat: 20, status: "belum" },
  { nama: "Asy-Syams", ayat: 15, status: "belum" },
  { nama: "Al-Lail", ayat: 21, status: "belum" },
  { nama: "Ad-Duha", ayat: 11, status: "belum" },
  { nama: "Asy-Syarh", ayat: 8, status: "belum" },
  { nama: "At-Tin", ayat: 8, status: "belum" },
  { nama: "Al-'Alaq", ayat: 19, status: "belum" },
  { nama: "Al-Qadr", ayat: 5, status: "proses" },
  { nama: "Al-Bayyinah", ayat: 8, status: "selesai" },
  { nama: "Az-Zalzalah", ayat: 8, status: "selesai" },
  { nama: "Al-'Adiyat", ayat: 11, status: "selesai" },
  { nama: "Al-Qari'ah", ayat: 11, status: "selesai" },
  { nama: "At-Takasur", ayat: 8, status: "selesai" },
  { nama: "Al-'Asr", ayat: 3, status: "selesai" },
  { nama: "Al-Humazah", ayat: 9, status: "selesai" },
  { nama: "Al-Fil", ayat: 5, status: "selesai" },
  { nama: "Quraisy", ayat: 4, status: "selesai" },
  { nama: "Al-Ma'un", ayat: 7, status: "selesai" },
  { nama: "Al-Kausar", ayat: 3, status: "selesai" },
  { nama: "Al-Kafirun", ayat: 6, status: "selesai" },
  { nama: "An-Nasr", ayat: 3, status: "selesai" },
  { nama: "Al-Lahab", ayat: 5, status: "selesai" },
  { nama: "Al-Ikhlas", ayat: 4, status: "selesai" },
  { nama: "Al-Falaq", ayat: 5, status: "selesai" },
  { nama: "An-Nas", ayat: 6, status: "selesai" },
];

/* ---------- pengumuman & kutipan ---------- */
export const pengumuman = [
  { judul: "Pendaftaran Pesantren Kilat Ramadhan", kategori: "Kegiatan", tanggal: "12 Feb", detail: "Kuota 60 santri. Daftar ke wali kelas paling lambat pekan depan." },
  { judul: "Class Meeting Semester Genap", kategori: "Kegiatan", tanggal: "18 Feb", detail: "Futsal, badminton, dan cerdas cermat. Daftar lewat ketua kelas." },
  { judul: "Simulasi AKMI tahap 2", kategori: "Akademik", tanggal: "20 Feb", detail: "Bawa laptop & pastikan akun sudah aktif. Lab komputer, 07.30 WIB." },
  { judul: "Muhadhoroh umum: 'Adab Sebelum Ilmu'", kategori: "Umum", tanggal: "22 Feb", detail: "Aula madrasah ba'da Ashar, pemateri Ust. Abdul Karim, Lc." },
];

export const kutipanHariIni = {
  arab: "طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ",
  latin: "Thalabul 'ilmi farīdhatun 'alā kulli muslim.",
  arti: "Menuntut ilmu adalah kewajiban bagi setiap muslim.",
  sumber: "HR. Ibnu Majah no. 224",
};

export const doaBelajar = {
  arab: "رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا",
  latin: "Rabbi zidnī 'ilman warzuqnī fahmā",
  arti: "Ya Tuhanku, tambahkanlah ilmu kepadaku dan karuniakanlah aku pemahaman.",
};

/* ---------- util waktu ---------- */
export const hariIndo = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export function formatHijriah(d: Date): string {
  try {
    return new Intl.DateTimeFormat("id-ID-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(d);
  } catch {
    return "1447 Hijriah";
  }
}

export function formatGregorian(d: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function formatRelatif(offset: number): { label: string; mendesak: boolean } {
  if (offset < 0) return { label: "Lewat tenggat", mendesak: true };
  if (offset === 0) return { label: "Hari ini", mendesak: true };
  if (offset === 1) return { label: "Besok", mendesak: true };
  if (offset <= 3) return { label: `${offset} hari lagi`, mendesak: false };
  return { label: `${offset} hari lagi`, mendesak: false };
}
