import { useEffect, useMemo, useState } from "react";
import {
  siswa,
  jadwalSholat,
  jadwalPekan,
  warnaMapel,
  daftarNilai,
  surahJuz30,
  pengumuman,
  kutipanHariIni,
  doaBelajar,
  hariIndo,
  formatHijriah,
  formatGregorian,
  formatRelatif,
  type Tugas,
  type StatusHafalan,
} from "./data";
import {
  Reveal,
  Cincin,
  JudulSeksi,
  Keping,
  sholatBerikutnya,
  formatSisa,
  statusSesi,
} from "./components";
import {
  IkonKalender,
  IkonTugas,
  IkonNilai,
  IkonHafalan,
  IkonJam,
  IkonCentang,
  IkonApi,
  IkonPiala,
  IkonMasjid,
  IkonBuku,
  IkonBintang,
  IkonPanah,
  IkonKubah,
  IkonLonceng,
} from "./Icons";

export type NamaTampilan = "beranda" | "jadwal" | "tugas" | "nilai" | "hafalan";

/* ---------- potongan kecil ---------- */
function ChipMapel({ mapel }: { mapel: string }) {
  const w = warnaMapel[mapel] ?? { bg: "bg-mint", teks: "text-pine", titik: "bg-fern" };
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${w.bg} ${w.teks} rounded-full px-2.5 py-1 text-[11px] font-bold`}
      style={{ boxShadow: "inset 0 -2px 4px rgba(29,58,46,0.08), inset 0 2px 4px rgba(255,255,255,0.6)" }}
    >
      <i className={`w-1.5 h-1.5 rounded-full ${w.titik}`} />
      {mapel}
    </span>
  );
}

function Bar({ persen, warna = "#2f8c66", tinggi = "h-3.5" }: { persen: number; warna?: string; tinggi?: string }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(persen), 250);
    return () => clearTimeout(t);
  }, [persen]);
  return (
    <div
      className={`${tinggi} w-full rounded-full overflow-hidden`}
      style={{ background: "rgba(31,107,79,0.13)", boxShadow: "inset 0 2px 5px rgba(29,58,46,0.18)" }}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `${w}%`,
          background: `linear-gradient(90deg, ${warna}cc, ${warna})`,
          boxShadow: `inset 0 -2px 4px rgba(29,58,46,0.25), inset 0 2px 4px rgba(255,255,255,0.4)`,
          transition: "width 1.1s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
}

function KotakCentang({ aktif, onClick }: { aktif: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={aktif}
      className={`clay-btn shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-300 ${
        aktif ? "bg-fern text-paper" : "bg-mint text-transparent"
      }`}
      style={{
        boxShadow: aktif
          ? "inset 0 -4px 7px rgba(9,40,28,0.3), inset 0 4px 7px rgba(255,255,255,0.25), 0 6px 12px -4px rgba(47,140,102,0.5)"
          : "inset 0 -4px 7px rgba(31,107,79,0.18), inset 0 4px 7px rgba(255,255,255,0.8), 0 4px 8px -3px rgba(29,58,46,0.2)",
      }}
    >
      <span className={aktif ? "anim-pop" : ""}>
        <IkonCentang className="w-4 h-4" sw={3} />
      </span>
    </button>
  );
}

function ChipTenggat({ offset, selesai }: { offset: number; selesai: boolean }) {
  const r = formatRelatif(offset);
  if (selesai)
    return (
      <Keping className="bg-mint text-pine">
        <IkonCentang className="w-3 h-3" sw={3} /> Tuntas
      </Keping>
    );
  return (
    <Keping className={r.mendesak ? "bg-blush text-coral" : "bg-sand text-golddeep"}>
      <IkonJam className="w-3 h-3" /> {r.label}
    </Keping>
  );
}

/* ================= BERANDA ================= */
export function TampilanBeranda({
  jam,
  tugas,
  toggleTugas,
  navigasi,
}: {
  jam: Date;
  tugas: Tugas[];
  toggleTugas: (id: number) => void;
  navigasi: (v: NamaTampilan) => void;
}) {
  const berikutnya = sholatBerikutnya(jadwalSholat, jam);
  const sisa = formatSisa(berikutnya.target.getTime() - jam.getTime());
  const hariIdx = jam.getDay();
  const jadwalHari = hariIdx >= 1 && hariIdx <= 6 ? jadwalPekan[hariIdx - 1] : jadwalPekan[0];
  const labelHari = hariIdx === 0 ? "Senin (pratinjau)" : hariIndo[hariIdx];
  const aktif = tugas.filter((t) => !t.selesai);
  const rataNilai = daftarNilai.reduce((a, n) => a + n.nilai, 0) / daftarNilai.length;
  const selesaiHafalan = surahJuz30.filter((s) => s.status === "selesai").length;
  const [bukaPengumuman, setBukaPengumuman] = useState<number | null>(0);

  return (
    <div className="grid grid-cols-12 gap-5 lg:gap-6">
      {/* sapaan */}
      <Reveal className="col-span-12 xl:col-span-8">
        <div className="clay-deep pattern-terang grain rounded-[44px] p-8 md:p-11 relative overflow-hidden h-full hover:anim-jeli">
          <svg className="absolute -right-8 -top-10 w-52 h-52 opacity-25 anim-lambat" viewBox="0 0 100 100" fill="none" stroke="#F8ECD0" strokeWidth="2">
            <path d="M65 18a34 34 0 1 0 17 58A38 38 0 0 1 65 18Z" />
            <path d="m78 14 2.5 6.5L87 23l-6.5 2.5L78 32l-2.5-6.5L69 23l6.5-2.5L78 14Z" fill="#F8ECD0" stroke="none" />
          </svg>
          <svg className="absolute right-24 bottom-4 w-8 h-8 anim-bintang" viewBox="0 0 24 24" fill="#E2A93B">
            <path d="m12 2 2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2Z" />
          </svg>

          <p className="font-arabic text-2xl md:text-[28px] text-sand/95 leading-relaxed" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>
          <p className="mt-4 text-mint text-sm font-semibold tracking-wide">Assalamu'alaikum wr. wb. —</p>
          <h1 className="font-display font-bold teks-emboss text-paper text-3xl md:text-[44px] leading-[1.08] mt-1">
            Semangat mengaji & belajar,{" "}
            <span className="text-gold whitespace-nowrap">{siswa.panggilan}!</span>
          </h1>
          <p className="mt-3 text-mint/90 text-sm font-medium">
            {formatGregorian(jam)} · <span className="text-sand font-semibold">{formatHijriah(jam)}</span>
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Keping className="bg-paper/15 text-sand">
              <IkonKubah className="w-3.5 h-3.5" /> {siswa.kelas} · {siswa.sekolah}
            </Keping>
            <Keping className="bg-paper/15 text-sand">
              <IkonBuku className="w-3.5 h-3.5" /> NIS {siswa.nis}
            </Keping>
            <Keping className="bg-gold/95 text-ink">
              <IkonApi className="w-3.5 h-3.5" /> {siswa.streak} hari istiqamah
            </Keping>
            <Keping className="bg-paper/15 text-sand">
              <IkonPiala className="w-3.5 h-3.5" /> {siswa.poin} poin
            </Keping>
          </div>
        </div>
      </Reveal>

      {/* waktu sholat */}
      <Reveal className="col-span-12 md:col-span-6 xl:col-span-4" delay={90}>
        <div className="clay rounded-[36px] p-6 h-full flex flex-col">
          <div className="flex items-center gap-3">
            <span className="bubble w-11 h-11 flex items-center justify-center bg-pine text-sand">
              <IkonMasjid className="w-6 h-6" />
            </span>
            <div>
              <h2 className="font-display font-semibold text-ink leading-tight">Waktu Sholat</h2>
              <p className="text-[11px] font-bold text-inksoft">Jakarta & sekitarnya</p>
            </div>
          </div>

          <div className="mt-5 rounded-[28px] clay-deep pattern-terang grain p-6 text-center">
            <p className="text-mint text-[11px] font-bold tracking-[0.16em] uppercase">Menuju {berikutnya.nama}</p>
            <p className="font-display font-bold teks-emboss text-paper text-[44px] leading-tight font-angka mt-2">{sisa}</p>
            <p className="text-sand text-xs font-bold mt-1.5">
              adzan pukul {berikutnya.jam} WIB
            </p>
          </div>

          <ul className="mt-4 grid gap-1.5">
            {jadwalSholat.map((s) => {
              const lewat = statusSesi(s.jam, jam, 1) !== "nanti";
              const berikutnyaIni = s.nama === berikutnya.nama;
              return (
                <li
                  key={s.nama}
                  className={`flex items-center justify-between rounded-2xl px-3.5 py-2 transition-all duration-300 ${
                    berikutnyaIni ? "clay-tint scale-[1.02]" : ""
                  }`}
                >
                  <span className={`text-sm font-bold flex items-center gap-2 ${berikutnyaIni ? "text-pine" : lewat && !s.info ? "text-inksoft/55" : "text-ink"}`}>
                    {s.nama === berikutnya.nama && <span className="w-2 h-2 rounded-full bg-gold anim-denyut" />}
                    {s.nama}
                    {s.info && <span className="text-[9px] font-extrabold uppercase tracking-wider text-golddeep bg-sand rounded-full px-1.5 py-0.5">syuruq</span>}
                  </span>
                  <span className={`text-sm font-angka font-bold ${berikutnyaIni ? "text-pine" : lewat && !s.info ? "text-inksoft/55" : "text-inksoft"}`}>{s.jam}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>

      {/* statistik */}
      <Reveal className="col-span-12" delay={120}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { ikon: <IkonBintang className="w-5 h-5" />, bg: "bg-gold text-ink", angka: rataNilai.toFixed(1), label: "Rata-rata nilai", aksi: () => navigasi("nilai") },
            { ikon: <IkonCentang className="w-5 h-5" />, bg: "bg-fern text-paper", angka: "96%", label: "Kehadiran semester", aksi: () => navigasi("jadwal") },
            { ikon: <IkonHafalan className="w-5 h-5" />, bg: "bg-pine text-sand", angka: `${selesaiHafalan}/37`, label: "Surah juz 30 hafal", aksi: () => navigasi("hafalan") },
            { ikon: <IkonTugas className="w-5 h-5" />, bg: "bg-coral text-paper", angka: String(aktif.length), label: "Tugas belum tuntas", aksi: () => navigasi("tugas") },
          ].map((s, i) => (
            <button
              key={s.label}
              onClick={s.aksi}
              className="clay grain clay-btn rounded-[32px] p-6 text-left group hover:-rotate-1 hover:-translate-y-1.5"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className={`bubble w-[54px] h-[54px] flex items-center justify-center [&>svg]:w-6 [&>svg]:h-6 ${s.bg} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>{s.ikon}</span>
                <IkonPanah className="w-4 h-4 text-inksoft/40 group-hover:text-pine group-hover:translate-x-1 transition-all" />
              </div>
              <p className="font-display font-bold teks-emboss-terang text-[34px] text-ink mt-4">{s.angka}</p>
              <p className="text-xs font-bold text-inksoft mt-0.5">{s.label}</p>
            </button>
          ))}
        </div>
      </Reveal>

      {/* jadwal hari ini */}
      <Reveal className="col-span-12 md:col-span-6 xl:col-span-5" delay={60}>
        <div className="clay rounded-[32px] p-6 h-full">
          <JudulSeksi
            ikon={<IkonKalender className="w-5 h-5" />}
            judul={`Jadwal ${labelHari}`}
            sub={`${jadwalHari.sesi.length} sesi · mulai 07.00`}
            kanan={
              <button onClick={() => navigasi("jadwal")} className="clay-btn bubble w-9 h-9 bg-mint text-pine flex items-center justify-center" aria-label="Buka jadwal lengkap">
                <IkonPanah className="w-4 h-4" />
              </button>
            }
          />
          <ol className="relative grid gap-3 pl-1">
            {jadwalHari.sesi.map((s, i) => {
              const st = hariIdx === 0 ? "nanti" : statusSesi(s.jam, jam);
              return (
                <li key={i} className="flex items-center gap-3.5 group">
                  <div className="flex flex-col items-center self-stretch">
                    <span
                      className={`w-3 h-3 rounded-full shrink-0 ${
                        st === "berlangsung" ? "bg-gold anim-denyut" : st === "selesai" ? "bg-moss" : "bg-fern"
                      }`}
                      style={{ boxShadow: "inset 0 -2px 3px rgba(29,58,46,0.25), inset 0 2px 3px rgba(255,255,255,0.5)" }}
                    />
                    {i < jadwalHari.sesi.length - 1 && <span className="w-0.5 flex-1 timeline-line rounded-full my-1" />}
                  </div>
                  <div
                    className={`flex-1 flex items-center justify-between gap-2 rounded-[20px] px-4 py-2.5 transition-all duration-300 group-hover:translate-x-1 ${
                      st === "berlangsung" ? "clay-tint" : st === "selesai" ? "opacity-55" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink truncate">{s.mapel}</p>
                      <p className="text-[11px] font-semibold text-inksoft truncate">
                        {s.guru} · {s.ruang}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-angka font-bold text-pine">{s.jam}</p>
                      {st === "berlangsung" && <p className="text-[10px] font-extrabold text-golddeep uppercase tracking-wide">berlangsung</p>}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Reveal>

      {/* tugas ringkas */}
      <Reveal className="col-span-12 md:col-span-6 xl:col-span-4" delay={120}>
        <div className="clay rounded-[32px] p-6 h-full flex flex-col">
          <JudulSeksi
            ikon={<IkonTugas className="w-5 h-5" />}
            judul="Tugas Terdekat"
            sub="centang kalau sudah tuntas"
            kanan={
              <button onClick={() => navigasi("tugas")} className="clay-btn bubble w-9 h-9 bg-mint text-pine flex items-center justify-center" aria-label="Semua tugas">
                <IkonPanah className="w-4 h-4" />
              </button>
            }
          />
          <ul className="grid gap-2.5 flex-1">
            {[...tugas]
              .sort((a, b) => Number(a.selesai) - Number(b.selesai) || a.tenggatOffset - b.tenggatOffset)
              .slice(0, 5)
              .map((t) => (
                <li key={t.id} className="flex items-start gap-3 group">
                  <div className="pt-0.5">
                    <KotakCentang aktif={t.selesai} onClick={() => toggleTugas(t.id)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-bold leading-snug transition-all ${t.selesai ? "line-through text-inksoft/50" : "text-ink"}`}>{t.judul}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <ChipMapel mapel={t.mapel} />
                      <ChipTenggat offset={t.tenggatOffset} selesai={t.selesai} />
                    </div>
                  </div>
                </li>
              ))}
          </ul>
          <div className="mt-5">
            <div className="flex justify-between text-[11px] font-bold text-inksoft mb-1.5">
              <span>Progres pekan ini</span>
              <span>{tugas.filter((t) => t.selesai).length}/{tugas.length} tuntas</span>
            </div>
            <Bar persen={(tugas.filter((t) => t.selesai).length / tugas.length) * 100} warna="#e2a93b" />
          </div>
        </div>
      </Reveal>

      {/* kutipan + pengumuman */}
      <Reveal className="col-span-12 xl:col-span-3" delay={180}>
        <div className="grid gap-5 h-full content-start">
          <div className="clay-gold pattern-terang grain rounded-[30px] p-6 relative overflow-hidden">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink/70">Hadits hari ini</p>
            <p className="font-arabic text-[22px] leading-[1.9] text-ink mt-2.5" dir="rtl">
              {kutipanHariIni.arab}
            </p>
            <p className="text-xs font-bold text-ink/85 mt-2">"{kutipanHariIni.arti}"</p>
            <p className="text-[10px] font-extrabold text-ink/60 mt-1.5 uppercase tracking-wide">{kutipanHariIni.sumber}</p>
          </div>

          <div className="clay rounded-[30px] p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="bubble w-9 h-9 flex items-center justify-center bg-blush text-coral">
                <IkonLonceng className="w-4.5 h-4.5" />
              </span>
              <h3 className="font-display font-semibold text-ink">Pengumuman</h3>
            </div>
            <ul className="grid gap-2">
              {pengumuman.slice(0, 3).map((p, i) => (
                <li key={p.judul}>
                  <button
                    onClick={() => setBukaPengumuman(bukaPengumuman === i ? null : i)}
                    className="w-full text-left rounded-2xl px-3 py-2.5 transition-all duration-300 hover:bg-mint/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-ink leading-snug flex-1">{p.judul}</p>
                      <IkonPanah className={`w-3.5 h-3.5 text-inksoft shrink-0 transition-transform duration-300 ${bukaPengumuman === i ? "rotate-90 text-pine" : ""}`} />
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <Keping className={p.kategori === "Akademik" ? "bg-skysoft text-teal" : p.kategori === "Kegiatan" ? "bg-mint text-pine" : "bg-sand text-golddeep"}>{p.kategori}</Keping>
                      <span className="text-[10px] font-bold text-inksoft">{p.tanggal}</span>
                    </div>
                    <div className={`grid transition-all duration-300 ${bukaPengumuman === i ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"}`}>
                      <p className="overflow-hidden text-[11px] font-medium text-inksoft leading-relaxed">{p.detail}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      {/* nilai + hafalan ringkas */}
      <Reveal className="col-span-12 md:col-span-7 xl:col-span-5" delay={60}>
        <div className="clay rounded-[32px] p-6 h-full">
          <JudulSeksi
            ikon={<IkonNilai className="w-5 h-5" />}
            judul="Nilai Rapot Sementara"
            sub="semester genap · KKM 75"
            kanan={
              <button onClick={() => navigasi("nilai")} className="clay-btn rounded-full bg-mint text-pine text-[11px] font-extrabold px-4 py-2 flex items-center gap-1.5">
                Lengkap <IkonPanah className="w-3.5 h-3.5" />
              </button>
            }
          />
          <ul className="grid gap-3.5">
            {daftarNilai.slice(0, 4).map((n) => (
              <li key={n.mapel} className="group">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-bold text-ink group-hover:text-pine transition-colors">{n.mapel}</span>
                  <span className="font-display font-semibold text-lg text-pine font-angka">{n.nilai}</span>
                </div>
                <Bar persen={n.nilai} warna={n.nilai >= 90 ? "#2f8c66" : n.nilai >= 80 ? "#e2a93b" : "#e06a55"} tinggi="h-2.5" />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="col-span-12 md:col-span-5 xl:col-span-7" delay={120}>
        <div className="grid sm:grid-cols-2 gap-5 h-full">
          <div className="clay-tint rounded-[32px] p-6 flex flex-col items-start">
            <JudulSeksi ikon={<IkonHafalan className="w-5 h-5" />} judul="Hafalan Juz 30" sub="mutaba'ah setoran" />
            <div className="flex items-center gap-5 flex-1">
              <Cincin persen={(selesaiHafalan / 37) * 100} ukuran={112} warna="#1f6b4f" latar="rgba(255,255,255,0.55)">
                <div className="text-center">
                  <p className="font-display font-semibold text-xl text-pine leading-none">{selesaiHafalan}</p>
                  <p className="text-[10px] font-extrabold text-inksoft mt-1">/ 37 surah</p>
                </div>
              </Cincin>
              <div className="text-xs font-semibold text-inksoft leading-relaxed">
                <p className="text-sm font-bold text-ink">QS Al-Qadr</p>
                sedang disetorkan ·<br /> target pekan ini: <span className="text-pine font-extrabold">Al-Bayyinah</span>
              </div>
            </div>
            <button onClick={() => navigasi("hafalan")} className="clay-btn clay rounded-full text-pine text-[11px] font-extrabold px-4 py-2.5 mt-4 flex items-center gap-1.5">
              Buka mutaba'ah <IkonPanah className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="clay-deep pattern-terang grain rounded-[32px] p-6 flex flex-col justify-between overflow-hidden relative">
            <svg className="absolute -right-6 -bottom-8 w-36 h-36 opacity-20 anim-melayang" viewBox="0 0 100 100" fill="none" stroke="#F8ECD0" strokeWidth="3">
              <rect x="30" y="30" width="40" height="40" rx="6" />
              <rect x="30" y="30" width="40" height="40" rx="6" transform="rotate(45 50 50)" />
            </svg>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-sand/80">Doa belajar</p>
              <p className="font-arabic text-[24px] leading-[1.9] text-sand mt-2.5" dir="rtl">
                {doaBelajar.arab}
              </p>
            </div>
            <div className="mt-3 relative">
              <p className="text-xs font-semibold text-mint italic">"{doaBelajar.arti}"</p>
              <p className="text-[10px] font-bold text-sand/70 mt-1">{doaBelajar.latin}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ================= JADWAL ================= */
export function TampilanJadwal({ jam }: { jam: Date }) {
  const hariIdx = jam.getDay();
  const idxAwal = hariIdx >= 1 && hariIdx <= 6 ? hariIdx - 1 : 0;
  const [pilih, setPilih] = useState(idxAwal);
  const hariIni = pilih === idxAwal && hariIdx !== 0;

  return (
    <div className="grid gap-6">
      <Reveal>
        <div className="clay rounded-[32px] p-5 md:p-6">
          <JudulSeksi
            ikon={<IkonKalender className="w-5 h-5" />}
            judul="Jadwal Pelajaran Pekan Ini"
            sub={`${siswa.kelas} · ${siswa.sekolah}`}
          />
          <div className="flex gap-2 flex-wrap">
            {jadwalPekan.map((h, i) => (
              <button
                key={h.hari}
                onClick={() => setPilih(i)}
                className={`clay-btn rounded-full px-6 py-3 text-sm font-bold transition-all ${
                  i === pilih ? "clay-deep text-sand scale-[1.05]" : "clay-pill text-inksoft hover:text-pine clay-press"
                }`}
              >
                {h.hari}
                {i === idxAwal && hariIdx !== 0 && <span className={`ml-1.5 text-[9px] font-extrabold uppercase ${i === pilih ? "text-gold" : "text-fern"}`}>· kini</span>}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-3 gap-5" key={pilih}>
        {jadwalPekan[pilih].sesi.map((s, i) => {
          const st = hariIni ? statusSesi(s.jam, jam) : "nanti";
          return (
            <Reveal key={`${pilih}-${i}`} delay={i * 55} className="anim-muncul">
              <div className={`clay grain rounded-[32px] p-6 h-full relative overflow-hidden transition-all hover:-translate-y-1 ${st === "berlangsung" ? "outline outline-2 outline-gold/60" : ""} ${st === "selesai" ? "opacity-60" : ""}`}>
                <div className="absolute top-0 left-6 right-6 h-2 rounded-b-full" style={{ background: "#e2a93b", opacity: 0.85 }} />
                <div className="flex items-start justify-between gap-2">
                  <p className="font-display font-bold text-[26px] text-pine font-angka">{s.jam}</p>
                  {st === "berlangsung" ? (
                    <Keping className="bg-sand text-golddeep"><span className="w-1.5 h-1.5 rounded-full bg-gold anim-denyut" /> Berlangsung</Keping>
                  ) : st === "selesai" ? (
                    <Keping className="bg-mint text-inksoft">Selesai</Keping>
                  ) : (
                    <Keping className="bg-skysoft text-teal">Akan datang</Keping>
                  )}
                </div>
                <div className="mt-3">
                  <ChipMapel mapel={s.mapel} />
                  <p className="font-display font-semibold text-lg text-ink mt-2">{s.mapel}</p>
                  <div className="mt-1.5 grid gap-1 text-xs font-semibold text-inksoft">
                    <p className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-moss" /> {s.guru}</p>
                    <p className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-moss" /> {s.ruang}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <div className="clay-tint rounded-[28px] px-6 py-4 flex items-center gap-3.5">
          <span className="bubble w-10 h-10 flex items-center justify-center bg-pine text-sand shrink-0">
            <IkonMasjid className="w-5 h-5" />
          </span>
          <p className="text-xs md:text-sm font-semibold text-ink leading-relaxed">
            Sholat Dzuhur & Ashar <span className="font-extrabold text-pine">berjamaah di masjid</span> wajib bagi seluruh santri. Jumat: Jumatan mulai 11.30.
          </p>
        </div>
      </Reveal>
    </div>
  );
}

/* ================= TUGAS ================= */
type FilterTugas = "semua" | "berlangsung" | "selesai";

export function TampilanTugas({ tugas, toggleTugas }: { tugas: Tugas[]; toggleTugas: (id: number) => void }) {
  const [filter, setFilter] = useState<FilterTugas>("semua");
  const tuntas = tugas.filter((t) => t.selesai).length;
  const tampil = useMemo(
    () =>
      [...tugas]
        .filter((t) => (filter === "semua" ? true : filter === "selesai" ? t.selesai : !t.selesai))
        .sort((a, b) => Number(a.selesai) - Number(b.selesai) || a.tenggatOffset - b.tenggatOffset),
    [tugas, filter]
  );

  return (
    <div className="grid lg:grid-cols-3 gap-6 items-start">
      <Reveal className="lg:col-span-1">
        <div className="clay grain rounded-[32px] p-6 lg:sticky lg:top-24">
          <JudulSeksi ikon={<IkonTugas className="w-5 h-5" />} judul="Papan Tugas" sub="pekan ini" />
          <div className="flex justify-center py-2">
            <Cincin persen={(tuntas / tugas.length) * 100} ukuran={150} stroke={14} warna="#e2a93b" latar="rgba(226,169,59,0.18)">
              <div className="text-center">
                <p className="font-display font-semibold text-3xl text-ink">{Math.round((tuntas / tugas.length) * 100)}%</p>
                <p className="text-[10px] font-extrabold text-inksoft uppercase tracking-wide mt-0.5">tuntas</p>
              </div>
            </Cincin>
          </div>
          <div className="grid grid-cols-3 gap-2.5 mt-4 text-center">
            {[
              { n: tugas.length, l: "total", c: "text-ink" },
              { n: tugas.length - tuntas, l: "aktif", c: "text-golddeep" },
              { n: tuntas, l: "tuntas", c: "text-pine" },
            ].map((x) => (
              <div key={x.l} className="clay-tint rounded-2xl py-3">
                <p className={`font-display font-semibold text-xl ${x.c}`}>{x.n}</p>
                <p className="text-[10px] font-extrabold text-inksoft uppercase tracking-wide">{x.l}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-5 flex-wrap">
            {(
              [
                ["semua", "Semua"],
                ["berlangsung", "Berlangsung"],
                ["selesai", "Selesai"],
              ] as [FilterTugas, string][]
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`clay-btn rounded-full px-4.5 py-2.5 text-xs font-extrabold ${filter === k ? "clay-deep text-sand" : "clay-pill text-inksoft clay-press"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="lg:col-span-2 grid gap-4">
        {tampil.map((t, i) => (
          <Reveal key={t.id} delay={i * 60}>
            <div className={`clay rounded-[28px] p-5 flex items-start gap-4 transition-all duration-300 hover:-translate-y-0.5 ${t.selesai ? "opacity-70" : ""}`}>
              <KotakCentang aktif={t.selesai} onClick={() => toggleTugas(t.id)} />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <ChipMapel mapel={t.mapel} />
                  <ChipTenggat offset={t.tenggatOffset} selesai={t.selesai} />
                </div>
                <p className={`mt-2 font-display font-semibold text-lg leading-snug ${t.selesai ? "line-through text-inksoft/60" : "text-ink"}`}>{t.judul}</p>
                <p className="text-xs font-semibold text-inksoft mt-1">✎ {t.catatan}</p>
              </div>
            </div>
          </Reveal>
        ))}
        {tampil.length === 0 && (
          <div className="clay-tint rounded-[28px] p-8 text-center">
            <p className="font-display font-semibold text-pine text-lg">Alhamdulillah, tidak ada tugas di sini 🌙</p>
            <p className="text-xs font-semibold text-inksoft mt-1">Ganti filter untuk melihat daftar lainnya.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= NILAI ================= */
export function TampilanNilai() {
  const rata = daftarNilai.reduce((a, n) => a + n.nilai, 0) / daftarNilai.length;
  return (
    <div className="grid lg:grid-cols-3 gap-6 items-start">
      <Reveal>
        <div className="clay-deep pattern-terang grain rounded-[32px] p-6 text-center lg:sticky lg:top-24 relative overflow-hidden">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sand/85">Rata-rata rapot</p>
          <div className="flex justify-center mt-4">
            <Cincin persen={rata} ukuran={160} stroke={15} warna="#e2a93b" latar="rgba(253,251,243,0.16)">
              <div>
                <p className="font-display font-semibold text-4xl text-paper font-angka">{rata.toFixed(1)}</p>
                <p className="text-[10px] font-extrabold text-sand uppercase tracking-wide">dari 100</p>
              </div>
            </Cincin>
          </div>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-paper/12 px-4 py-2">
            <IkonPiala className="w-4.5 h-4.5 text-gold" />
            <p className="text-xs font-bold text-sand">Peringkat 3 dari 32 siswa</p>
          </div>
          <p className="text-[11px] font-semibold text-mint/85 mt-4 leading-relaxed">
            Pertahankan, Aisyah! Tinggal <span className="text-gold font-extrabold">1,7 poin</span> lagi menuju peringkat 2.
          </p>
        </div>
      </Reveal>

      <div className="lg:col-span-2 grid gap-4">
        {daftarNilai.map((n, i) => (
          <Reveal key={n.mapel} delay={i * 60}>
            <div className="clay rounded-[28px] p-5 group hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <ChipMapel mapel={n.mapel} />
                  <Keping className={n.tren >= 0 ? "bg-mint text-pine" : "bg-blush text-coral"}>
                    {n.tren >= 0 ? "▲" : "▼"} {Math.abs(n.tren)} dari PTS
                  </Keping>
                </div>
                <div className="text-right clay-tint rounded-[20px] px-4.5 py-2.5">
                  <p className="font-display font-bold teks-emboss-terang text-[26px] text-ink font-angka leading-none">{n.nilai}</p>
                  <p className="text-[10px] font-extrabold text-inksoft mt-1">PTS {n.pts}</p>
                </div>
              </div>
              <div className="mt-3.5">
                <Bar persen={n.nilai} warna={n.nilai >= 90 ? "#2f8c66" : n.nilai >= 80 ? "#e2a93b" : "#e06a55"} />
              </div>
            </div>
          </Reveal>
        ))}
        <Reveal delay={120}>
          <div className="clay-gold pattern-terang rounded-[28px] px-6 py-4 flex items-center gap-3.5">
            <span className="bubble w-10 h-10 flex items-center justify-center bg-ink/85 text-gold shrink-0">
              <IkonBintang className="w-5 h-5" />
            </span>
            <p className="text-xs md:text-sm font-bold text-ink leading-relaxed">
              Nilai Fikih-mu <span className="underline decoration-2 underline-offset-2">tertinggi sekelas</span> — Ustadz Mahmud menitipkan salam bangga!
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ================= HAFALAN ================= */
type FilterSurah = "semua" | StatusHafalan;

export function TampilanHafalan() {
  const [filter, setFilter] = useState<FilterSurah>("semua");
  const selesai = surahJuz30.filter((s) => s.status === "selesai").length;
  const tampil = surahJuz30.filter((s) => (filter === "semua" ? true : s.status === filter));

  const gayaStatus: Record<StatusHafalan, { label: string; cls: string; titik: string }> = {
    selesai: { label: "Hafal", cls: "bg-mint text-pine", titik: "bg-fern" },
    proses: { label: "Proses", cls: "bg-sand text-golddeep", titik: "bg-gold" },
    belum: { label: "Belum", cls: "bg-paper text-inksoft", titik: "bg-moss" },
  };

  return (
    <div className="grid gap-6">
      <div className="grid md:grid-cols-3 gap-5">
        <Reveal>
          <div className="clay rounded-[32px] p-6 flex items-center gap-5">
            <Cincin persen={(selesai / 37) * 100} ukuran={118} warna="#1f6b4f">
              <div className="text-center">
                <p className="font-display font-semibold text-2xl text-pine leading-none">{Math.round((selesai / 37) * 100)}%</p>
                <p className="text-[9px] font-extrabold text-inksoft uppercase tracking-wide mt-1">juz 30</p>
              </div>
            </Cincin>
            <div>
              <p className="font-display font-semibold text-xl text-ink">{selesai} dari 37</p>
              <p className="text-xs font-semibold text-inksoft mt-1 leading-relaxed">surah telah disetor & diuji hafalannya</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="clay-gold pattern-terang grain rounded-[32px] p-6 flex items-center gap-4 relative overflow-hidden">
            <span className="bubble w-14 h-14 flex items-center justify-center bg-ink/85 text-gold shrink-0 anim-denyut">
              <IkonApi className="w-7 h-7" />
            </span>
            <div>
              <p className="font-display font-semibold text-3xl text-ink leading-none">{siswa.streak} hari</p>
              <p className="text-xs font-bold text-ink/75 mt-1">muraja'ah tanpa bolong — masya Allah!</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="clay-deep pattern-terang grain rounded-[32px] p-6">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-sand/80">Setoran terakhir</p>
            <p className="font-display font-semibold text-xl text-paper mt-1.5">QS Al-Qadr 1–5</p>
            <div className="flex items-center gap-2 mt-2.5">
              <Keping className="bg-gold text-ink">Mumtaz · 92</Keping>
              <span className="text-[11px] font-bold text-mint">Ust. Hamzah · kemarin</span>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="clay grain rounded-[32px] p-6">
          <JudulSeksi
            ikon={<IkonHafalan className="w-5 h-5" />}
            judul="Mutaba'ah Surah Juz 30 (Juz 'Amma)"
            sub="klik filter untuk menyaring status"
            kanan={
              <div className="flex gap-1.5 flex-wrap justify-end">
                {(
                  [
                    ["semua", "Semua"],
                    ["selesai", "Hafal"],
                    ["proses", "Proses"],
                    ["belum", "Belum"],
                  ] as [FilterSurah, string][]
                ).map(([k, l]) => (
                  <button
                    key={k}
                    onClick={() => setFilter(k)}
                    className={`clay-btn rounded-full px-4 py-2 text-[11px] font-extrabold ${filter === k ? "clay-deep text-sand" : "clay-pill text-inksoft clay-press"}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            }
          />
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3" key={filter}>
            {tampil.map((s, i) => (
              <li key={s.nama} className="anim-muncul" style={{ animationDelay: `${i * 25}ms` }}>
                <div className={`rounded-[26px] p-4.5 h-full transition-all duration-300 hover:-translate-y-1.5 hover:rotate-1 ${s.status === "selesai" ? "clay-tint" : "clay"} ${s.status === "belum" ? "opacity-80" : ""}`}>
                  <div className="flex items-center justify-between">
                    <span className={`bubble w-9 h-9 flex items-center justify-center text-xs font-display font-bold ${s.status === "selesai" ? "bg-fern text-paper" : s.status === "proses" ? "bg-gold text-ink" : "bg-mint text-inksoft"}`}>
                      {surahJuz30.indexOf(s) + 1}
                    </span>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide ${gayaStatus[s.status].cls}`}>
                      <i className={`w-1.5 h-1.5 rounded-full ${gayaStatus[s.status].titik} ${s.status === "proses" ? "anim-denyut" : ""}`} />
                      {gayaStatus[s.status].label}
                    </span>
                  </div>
                  <p className="font-display font-semibold text-ink mt-2.5 leading-tight">{s.nama}</p>
                  <p className="text-[10px] font-bold text-inksoft mt-0.5">{s.ayat} ayat</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <div className="clay-tint rounded-[28px] px-6 py-4 flex items-center gap-3.5">
          <span className="bubble w-10 h-10 flex items-center justify-center bg-pine text-sand shrink-0">
            <IkonBuku className="w-5 h-5" />
          </span>
          <p className="text-xs md:text-sm font-semibold text-ink leading-relaxed">
            Target pekan ini: menyelesaikan <span className="font-extrabold text-pine">QS Al-Qadr</span> lalu lanjut <span className="font-extrabold text-pine">Al-Bayyinah</span> (muraja'ah). Setoran ba'da Ashar di masjid.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
