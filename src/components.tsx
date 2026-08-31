import React, { useEffect, useRef, useState } from "react";

/* ---------- reveal saat digulir ---------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [masuk, setMasuk] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entri) => {
        if (entri[0].isIntersecting) {
          setMasuk(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className={`reveal ${masuk ? "masuk" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- cincin progres ---------- */
export function Cincin({
  persen,
  ukuran = 120,
  stroke = 13,
  warna = "#2f8c66",
  latar = "rgba(31,107,79,0.14)",
  children,
}: {
  persen: number;
  ukuran?: number;
  stroke?: number;
  warna?: string;
  latar?: string;
  children?: React.ReactNode;
}) {
  const r = (ukuran - stroke) / 2;
  const keliling = 2 * Math.PI * r;
  const [offset, setOffset] = useState(keliling);
  useEffect(() => {
    const t = setTimeout(
      () => setOffset(keliling - (keliling * Math.min(Math.max(persen, 0), 100)) / 100),
      250
    );
    return () => clearTimeout(t);
  }, [persen, keliling]);
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: ukuran, height: ukuran }}>
      <svg width={ukuran} height={ukuran} className="-rotate-90">
        <circle
          cx={ukuran / 2}
          cy={ukuran / 2}
          r={r}
          fill="none"
          stroke={latar}
          strokeWidth={stroke}
          style={{ filter: "drop-shadow(0 2px 2px rgba(255,255,255,0.8)) drop-shadow(0 -2px 3px rgba(29,58,46,0.12))" }}
        />
        <circle
          cx={ukuran / 2}
          cy={ukuran / 2}
          r={r}
          fill="none"
          stroke={warna}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={keliling}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)",
            filter: `drop-shadow(0 5px 7px ${warna}66) drop-shadow(0 2px 2px rgba(255,255,255,0.55))`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

/* ---------- jam hidup ---------- */
export function useJam() {
  const [jam, setJam] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setJam(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  return jam;
}

/* ---------- sholat berikutnya ---------- */
export interface WaktuSholat {
  nama: string;
  jam: string;
  info?: boolean;
}

export function sholatBerikutnya(jadwal: WaktuSholat[], now: Date) {
  const sholat = jadwal.filter((s) => !s.info);
  for (const s of sholat) {
    const [h, m] = s.jam.split(":").map(Number);
    const t = new Date(now);
    t.setHours(h, m, 0, 0);
    if (t.getTime() > now.getTime()) return { nama: s.nama, jam: s.jam, target: t };
  }
  const [h, m] = sholat[0].jam.split(":").map(Number);
  const t = new Date(now);
  t.setDate(t.getDate() + 1);
  t.setHours(h, m, 0, 0);
  return { nama: sholat[0].nama, jam: sholat[0].jam, target: t };
}

export function formatSisa(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const d = total % 60;
  const dua = (n: number) => String(n).padStart(2, "0");
  return `${dua(h)}:${dua(m)}:${dua(d)}`;
}

/* ---------- status sesi kelas ---------- */
export function statusSesi(jamMulai: string, now: Date, durasiMenit = 60): "selesai" | "berlangsung" | "nanti" {
  const [h, m] = jamMulai.split(":").map(Number);
  const mulai = new Date(now);
  mulai.setHours(h, m, 0, 0);
  const akhir = new Date(mulai.getTime() + durasiMenit * 60000);
  if (now.getTime() >= akhir.getTime()) return "selesai";
  if (now.getTime() >= mulai.getTime()) return "berlangsung";
  return "nanti";
}

/* ---------- judul seksi ---------- */
export function JudulSeksi({
  ikon,
  judul,
  sub,
  kanan,
}: {
  ikon?: React.ReactNode;
  judul: string;
  sub?: string;
  kanan?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-3 mb-4">
      <div className="flex items-center gap-3">
        {ikon && (
          <span className="bubble hover-gelitik w-11 h-11 flex items-center justify-center bg-mint text-pine shrink-0 [&>svg]:w-5.5 [&>svg]:h-5.5">
            {ikon}
          </span>
        )}
        <div>
          <h2 className="font-display font-bold text-xl leading-tight text-ink">{judul}</h2>
          {sub && <p className="text-xs text-inksoft font-medium mt-0.5">{sub}</p>}
        </div>
      </div>
      {kanan}
    </div>
  );
}

/* ---------- keping kecil ---------- */
export function Keping({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold tracking-wide ${className}`}
      style={{
        boxShadow:
          "0 7px 12px -4px rgba(29,58,46,0.22), 0 2px 4px -1px rgba(29,58,46,0.12), inset 0 -5px 8px rgba(29,58,46,0.12), inset 0 5px 8px rgba(255,255,255,0.8)",
      }}
    >
      {children}
    </span>
  );
}
