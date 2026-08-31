import { useState, type ReactNode } from "react";
import { siswa, tugasAwal, jadwalSholat, pengumuman, formatHijriah } from "./data";
import { useJam, sholatBerikutnya, Keping } from "./components";
import {
  Logo,
  IkonRumah,
  IkonKalender,
  IkonTugas,
  IkonNilai,
  IkonHafalan,
  IkonPengaturan,
  IkonLonceng,
  IkonApi,
  IkonMasjid,
} from "./Icons";
import {
  TampilanBeranda,
  TampilanJadwal,
  TampilanTugas,
  TampilanNilai,
  TampilanHafalan,
  type NamaTampilan,
} from "./views";

const NAV: { id: NamaTampilan; label: string; sub: string; Ikon: (p: { className?: string }) => ReactNode }[] = [
  { id: "beranda", label: "Beranda", sub: "ringkasan harimu", Ikon: IkonRumah },
  { id: "jadwal", label: "Jadwal", sub: "pelajaran senin–sabtu", Ikon: IkonKalender },
  { id: "tugas", label: "Tugas", sub: "centang yang sudah tuntas", Ikon: IkonTugas },
  { id: "nilai", label: "Nilai", sub: "rapot semester genap", Ikon: IkonNilai },
  { id: "hafalan", label: "Hafalan", sub: "mutaba'ah juz 30", Ikon: IkonHafalan },
];

export default function App() {
  const [tampilan, setTampilan] = useState<NamaTampilan>("beranda");
  const [tugas, setTugas] = useState(tugasAwal);
  const [loncengBuka, setLoncengBuka] = useState(false);
  const jam = useJam();

  const toggleTugas = (id: number) =>
    setTugas((prev) => prev.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t)));

  const aktif = NAV.find((n) => n.id === tampilan) ?? NAV[0];
  const berikutnya = sholatBerikutnya(jadwalSholat, jam);
  const tugasAktif = tugas.filter((t) => !t.selesai).length;

  const waktu = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(jam);

  return (
    <div className="min-h-screen bg-islami text-ink relative" style={{ fontFamily: "var(--font-body)" }}>
      {/* ---------- latar ambient: gumpalan clay ---------- */}
      <div aria-hidden className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full" style={{ background: "radial-gradient(circle, rgba(47,140,102,0.14), transparent 65%)" }} />
        <div className="absolute top-1/3 -right-48 w-[640px] h-[640px] rounded-full" style={{ background: "radial-gradient(circle, rgba(226,169,59,0.13), transparent 65%)" }} />

        {/* gumpalan besar */}
        <div className="absolute top-[10%] right-[2%] w-72 h-72 anim-lambat" style={{ borderRadius: "58% 42% 55% 45% / 50% 55% 45% 50%", background: "#e2eeda", boxShadow: "0 40px 70px -24px rgba(29,58,46,0.30), inset 0 -26px 38px rgba(31,107,79,0.16), inset 0 26px 38px rgba(255,255,255,0.9)" }} />
        <div className="absolute bottom-[6%] left-[1.5%] w-60 h-60 anim-lambat" style={{ animationDelay: "-5s", borderRadius: "45% 55% 48% 52% / 55% 45% 52% 48%", background: "#f6e7c3", boxShadow: "0 40px 70px -24px rgba(140,96,12,0.28), inset 0 -24px 36px rgba(185,132,29,0.18), inset 0 24px 36px rgba(255,255,255,0.85)" }} />
        <div className="absolute top-[56%] right-[9%] w-44 h-44 anim-lambat hidden md:block" style={{ animationDelay: "-9s", borderRadius: "52% 48% 42% 58% / 48% 55% 45% 52%", background: "#f3ddd3", boxShadow: "0 34px 58px -22px rgba(200,85,66,0.25), inset 0 -20px 30px rgba(224,106,85,0.18), inset 0 20px 30px rgba(255,255,255,0.85)" }} />
        <div className="absolute top-[38%] left-[30%] w-28 h-28 anim-lambat hidden xl:block" style={{ animationDelay: "-3s", borderRadius: "50% 50% 44% 56% / 56% 46% 54% 44%", background: "#dbece7", boxShadow: "0 26px 44px -18px rgba(70,130,125,0.28), inset 0 -14px 22px rgba(95,168,163,0.22), inset 0 14px 22px rgba(255,255,255,0.9)" }} />

        {/* kerikil clay */}
        <div className="absolute top-[26%] left-[22%] w-9 h-9 rounded-full anim-melayang hidden xl:block" style={{ background: "#2f8c66", boxShadow: "0 12px 20px -7px rgba(23,85,64,0.42), inset 0 -6px 9px rgba(9,40,28,0.32), inset 0 6px 9px rgba(255,255,255,0.35)" }} />
        <div className="absolute top-[72%] left-[46%] w-6 h-6 rounded-full anim-melayang hidden xl:block" style={{ animationDelay: "-2s", background: "#e2a93b", boxShadow: "0 12px 20px -7px rgba(140,96,12,0.42), inset 0 -5px 8px rgba(120,80,10,0.36), inset 0 5px 8px rgba(255,244,214,0.6)" }} />
        <div className="absolute top-[16%] left-[56%] w-5 h-5 rounded-full anim-melayang hidden xl:block" style={{ animationDelay: "-4s", background: "#e06a55", boxShadow: "0 12px 20px -7px rgba(146,52,38,0.42), inset 0 -5px 8px rgba(120,40,28,0.36), inset 0 5px 8px rgba(255,233,226,0.6)" }} />

        {/* bulan & bintang clay */}
        <svg className="absolute top-24 right-[12%] hidden xl:block anim-melayang w-16 h-16" style={{ filter: "drop-shadow(0 12px 18px rgba(140,96,12,0.35))" }} viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="28" fill="#E2A93B" />
          <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
          <path d="M40 14a20 20 0 1 0 10 34A22 22 0 0 1 40 14z" fill="#E9F0E0" />
        </svg>
        <svg className="absolute bottom-32 left-[8%] hidden xl:block anim-bintang w-10 h-10" style={{ filter: "drop-shadow(0 8px 12px rgba(23,85,64,0.3))" }} viewBox="0 0 24 24" fill="#2f8c66">
          <path d="m12 2 2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2Z" />
        </svg>
        <svg className="absolute top-1/2 right-[4%] hidden xl:block anim-melayang w-7 h-7" style={{ animationDelay: "-2.5s", filter: "drop-shadow(0 8px 12px rgba(146,52,38,0.3))" }} viewBox="0 0 24 24" fill="#e06a55">
          <path d="m12 2 2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2Z" />
        </svg>
      </div>

      {/* ---------- sidebar desktop ---------- */}
      <aside className="hidden lg:flex fixed inset-y-4 left-4 w-[248px] z-40 clay grain rounded-[34px] p-4.5 flex-col">
        <div className="flex items-center gap-3 px-1.5 pt-1">
          <span className="hover-gelitik cursor-pointer inline-flex">
            <Logo className="w-11 h-11 anim-melayang" />
          </span>
          <div>
            <p className="font-display font-semibold text-xl text-ink leading-none">MadrasahKu</p>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-fern mt-1">dashboard siswa</p>
          </div>
        </div>

        <nav className="mt-6 clay-groove rounded-[28px] p-2.5 grid gap-2.5">
          {NAV.map((n) => {
              const aktifIni = tampilan === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => setTampilan(n.id)}
                  className={`clay-btn relative flex items-center gap-3 rounded-[21px] px-4 py-3 text-sm font-bold transition-all duration-300 ${
                    aktifIni ? "clay-deep text-sand scale-[1.03]" : "clay-pill text-inksoft hover:text-pine clay-press"
                  }`}
                >
                  <n.Ikon className="w-5 h-5" />
                  {n.label}
                  {n.id === "tugas" && tugasAktif > 0 && (
                    <span className={`ml-auto text-[10px] font-extrabold rounded-full w-5.5 h-5.5 flex items-center justify-center ${aktifIni ? "bg-gold text-ink" : "bg-coral text-paper"}`}
                      style={{ boxShadow: "inset 0 -2px 4px rgba(0,0,0,0.18), inset 0 2px 4px rgba(255,255,255,0.35)" }}>
                      {tugasAktif}
                    </span>
                  )}
                </button>
              );
            })}
        </nav>

        <div className="mt-auto grid gap-3">
          <div className="clay-tint grain rounded-[24px] p-4">
            <div className="flex items-center gap-2.5">
              <span className="bubble w-9 h-9 flex items-center justify-center bg-pine text-sand anim-denyut">
                <IkonMasjid className="w-4.5 h-4.5" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wide text-inksoft">Sholat berikutnya</p>
                <p className="font-display font-semibold text-ink leading-tight">
                  {berikutnya.nama} · <span className="font-angka">{berikutnya.jam}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="clay-tile rounded-[24px] p-4">
            <div className="flex items-center gap-3">
              <span className="bubble w-11 h-11 flex items-center justify-center bg-gold font-display font-semibold text-ink text-sm relative">
                AP
                <i className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-fern anim-denyut" style={{ boxShadow: "0 0 0 2.5px #faf7ec" }} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink truncate">{siswa.nama.split(" ").slice(0, 2).join(" ")}</p>
                <p className="text-[10px] font-extrabold text-inksoft">{siswa.kelas} · NIS {siswa.nis}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3.5">
              <Keping className="bg-sand text-golddeep">
                <IkonApi className="w-3 h-3" /> {siswa.streak} hari
              </Keping>
              <button className="clay-btn bubble w-8 h-8 bg-mint text-pine flex items-center justify-center" aria-label="Pengaturan" onClick={() => setTampilan("beranda")}>
                <IkonPengaturan className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* ---------- konten ---------- */}
      <div className="relative z-10 lg:pl-[288px]">
        <header className="sticky top-4 z-30 mx-4 lg:mx-6 mt-4">
          <div className="clay grain rounded-[34px] px-5 md:px-7 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="lg:hidden hover-gelitik inline-flex cursor-pointer">
                <Logo className="w-10 h-10" />
              </span>
              <div className="min-w-0">
                <h1 className="font-display font-bold text-xl md:text-2xl text-ink leading-tight truncate">{aktif.label === "Beranda" ? "Ahlan wa sahlan!" : aktif.label}</h1>
                <p className="text-[11px] font-bold text-inksoft truncate">MadrasahKu · {aktif.sub}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 md:gap-3.5">
              <div className="hidden sm:flex flex-col items-end clay-groove rounded-[18px] px-4 py-2">
                <p className="font-display font-semibold text-lg text-pine font-angka leading-none">{waktu}</p>
                <p className="text-[10px] font-extrabold text-inksoft mt-1">{formatHijriah(jam)}</p>
              </div>
              <div className="relative">
                <button
                  onClick={() => setLoncengBuka((v) => !v)}
                  className="clay-btn bubble w-11 h-11 bg-mint text-pine flex items-center justify-center relative"
                  aria-label="Notifikasi"
                >
                  <IkonLonceng className="w-5 h-5" />
                  <span className="absolute top-1.5 right-2 w-2.5 h-2.5 rounded-full bg-coral anim-denyut" style={{ boxShadow: "0 0 0 2px #d9ead8" }} />
                </button>
                {loncengBuka && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setLoncengBuka(false)} />
                    <div className="absolute right-0 top-[calc(100%+10px)] w-[300px] clay rounded-[24px] p-4 z-50 anim-muncul">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-inksoft mb-2.5">Notifikasi baru</p>
                      <ul className="grid gap-2">
                        {pengumuman.slice(0, 3).map((p) => (
                          <li key={p.judul} className="rounded-2xl bg-sage/70 px-3 py-2.5" style={{ boxShadow: "inset 0 2px 5px rgba(29,58,46,0.08)" }}>
                            <p className="text-xs font-bold text-ink leading-snug">{p.judul}</p>
                            <p className="text-[10px] font-bold text-inksoft mt-1">{p.kategori} · {p.tanggal}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </div>
              <span className="bubble w-11 h-11 hidden sm:flex items-center justify-center bg-gold font-display font-semibold text-ink text-sm cursor-default select-none">
                AP
              </span>
            </div>
          </div>
        </header>

        <main className="px-4 lg:px-6 py-5 lg:py-6 pb-32 lg:pb-10 max-w-[1240px]">
          <div key={tampilan} className="anim-muncul">
            {tampilan === "beranda" && (
              <TampilanBeranda jam={jam} tugas={tugas} toggleTugas={toggleTugas} navigasi={setTampilan} />
            )}
            {tampilan === "jadwal" && <TampilanJadwal jam={jam} />}
            {tampilan === "tugas" && <TampilanTugas tugas={tugas} toggleTugas={toggleTugas} />}
            {tampilan === "nilai" && <TampilanNilai />}
            {tampilan === "hafalan" && <TampilanHafalan />}
          </div>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-bold text-inksoft">
            <p className="flex items-center gap-2">
              <Logo className="w-6 h-6" /> MadrasahKu · {siswa.sekolah}
            </p>
            <p className="font-arabic text-base text-pine">جَزَاكُمُ اللَّهُ خَيْرًا</p>
            <p className="flex items-center gap-1.5">
              dibuat dengan <span className="text-coral">♥</span> untuk para penuntut ilmu
            </p>
          </footer>
        </main>
      </div>

      {/* ---------- nav bawah mobile ---------- */}
      <nav className="lg:hidden fixed bottom-4 inset-x-4 z-40 clay grain rounded-[26px] px-2.5 py-2.5 flex items-center justify-between">
        {NAV.map((n) => {
          const aktifIni = tampilan === n.id;
          return (
            <button
              key={n.id}
              onClick={() => setTampilan(n.id)}
              aria-label={n.label}
              className={`clay-btn relative flex flex-col items-center gap-1 rounded-[20px] px-3 py-2.5 transition-all ${
                aktifIni ? "clay-deep text-sand scale-105 -translate-y-0.5" : "clay-pill text-inksoft clay-press"
              }`}
            >
              <n.Ikon className="w-5 h-5" />
              <span className="text-[9px] font-extrabold">{n.label}</span>
              {n.id === "tugas" && tugasAktif > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-coral text-paper text-[9px] font-extrabold flex items-center justify-center">
                  {tugasAktif}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
