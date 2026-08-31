import React from "react";

type P = { className?: string; sw?: number };

const base = (p: P) => ({
  className: p.className ?? "w-5 h-5",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: p.sw ?? 2.1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IkonRumah = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.5 11.5 12 4l8.5 7.5" />
    <path d="M6 10.5V20h4.5v-5h3v5H18v-9.5" />
  </svg>
);

export const IkonKalender = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="5.5" width="16" height="15" rx="3.5" />
    <path d="M8 3.5v3.5M16 3.5v3.5M4.5 10.5h15" />
    <circle cx="9" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="14.5" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

export const IkonTugas = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 4.5h6.5A1.5 1.5 0 0 1 17 6v13a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 19V8l4-3.5Z" />
    <path d="M9 4.5V8H5" />
    <path d="m8.8 13.6 1.8 1.8 3.6-3.9" />
  </svg>
);

export const IkonNilai = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 19.5v-6M10 19.5V5.5M15.5 19.5v-9M21 19.5H3.5" />
  </svg>
);

export const IkonHafalan = (p: P) => (
  <svg {...base(p)}>
    <path d="M19.5 13.2A8 8 0 1 1 10.8 4.5a6.5 6.5 0 0 0 8.7 8.7Z" />
    <path d="m17.5 3.5.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7Z" />
  </svg>
);

export const IkonPengaturan = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18 6l-1.6 1.6M7.6 16.4 6 18M18 18l-1.6-1.6M7.6 7.6 6 6" />
  </svg>
);

export const IkonCari = (p: P) => (
  <svg {...base(p)}>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="m19.5 19.5-4.7-4.7" />
  </svg>
);

export const IkonLonceng = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 16v-5.5a6 6 0 0 1 12 0V16l1.5 2.5h-15L6 16Z" />
    <path d="M10 21a2.3 2.3 0 0 0 4 0" />
  </svg>
);

export const IkonJam = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 7.5V12l3 2.2" />
  </svg>
);

export const IkonCentang = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IkonApi = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5c.6 3-3.5 5-3.5 9a5.5 5.5 0 0 0 11 0c0-2.5-1.4-4.3-2.7-5.7.2 2.7-1.8 3.2-1.8 3.2.8-2.6-.9-5.6-3-6.5Z" />
    <path d="M12 21a3.4 3.4 0 0 1-3.4-3.4c0-2 3.4-3.1 3.4-5.6 0 2.5 3.4 3.6 3.4 5.6A3.4 3.4 0 0 1 12 21Z" />
  </svg>
);

export const IkonPiala = (p: P) => (
  <svg {...base(p)}>
    <path d="M8 4.5h8v5a4 4 0 0 1-8 0v-5Z" />
    <path d="M8 6H4.5a3.5 3.5 0 0 0 3.6 3.5M16 6h3.5a3.5 3.5 0 0 1-3.6 3.5" />
    <path d="M12 13.5v3M8.5 20.5h7M9.5 16.5h5v4h-5z" />
  </svg>
);

export const IkonMasjid = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5c2.2 2.3 4.5 3.3 4.5 5.5a4.5 4.5 0 0 1-9 0c0-2.2 2.3-3.2 4.5-5.5Z" />
    <path d="M5 20.5v-7l2.5-2v9M19 20.5v-7l-2.5-2v9M5 20.5h14" />
    <path d="M10 20.5v-3a2 2 0 0 1 4 0v3" />
    <path d="M12 3.5V2" />
  </svg>
);

export const IkonBuku = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 6.5c-2-1.8-4.7-2-7.5-1.5v13c2.8-.5 5.5-.3 7.5 1.5 2-1.8 4.7-2 7.5-1.5V5c-2.8-.5-5.5-.3-7.5 1.5Z" />
    <path d="M12 6.5v13" />
  </svg>
);

export const IkonBintang = (p: P) => (
  <svg {...base(p)}>
    <path d="m12 4 2.3 4.9 5.2.7-3.8 3.7.9 5.3L12 16l-4.6 2.6.9-5.3-3.8-3.7 5.2-.7L12 4Z" />
  </svg>
);

export const IkonPanah = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 5.5 15.5 12 9 18.5" />
  </svg>
);

export const IkonLoncengKecil = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5a1.2 1.2 0 0 1 1.2-1.2V3a1.2 1.2 0 0 1 2.4 0v.8A1.2 1.2 0 0 1 16.8 5v3.2a2.8 2.8 0 0 0 2.7 2.8h.7M12 5a1.2 1.2 0 0 0-1.2-1.2V3a1.2 1.2 0 0 0-2.4 0v.8A1.2 1.2 0 0 0 7.2 5v3.2a2.8 2.8 0 0 1-2.7 2.8h-.7" transform="translate(1.5 2) scale(0.82)" />
  </svg>
);

export const IkonKeluar = (p: P) => (
  <svg {...base(p)}>
    <path d="M13 4.5H6.5A1.5 1.5 0 0 0 5 6v12a1.5 1.5 0 0 0 1.5 1.5H13" />
    <path d="M16 8.5 19.5 12 16 15.5M19 12h-9" />
  </svg>
);

export const IkonKubah = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 20.5h16" />
    <path d="M6.5 20.5v-8c0-3.6 2.5-5.6 5.5-8 3 2.4 5.5 4.4 5.5 8v8" />
    <path d="M10 20.5v-3.5a2 2 0 0 1 4 0v3.5" />
    <path d="M12 4.5V3" />
  </svg>
);

/* logo aplikasi: bulan sabit + bintang di dalam clay */
export const Logo = ({ className = "w-9 h-9" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className}>
    <defs>
      <linearGradient id="lg-log" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2a8160" />
        <stop offset="1" stopColor="#175540" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="15" fill="url(#lg-log)" />
    <rect x="2" y="2" width="44" height="44" rx="15" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
    <path d="M29 10.5a13.5 13.5 0 1 0 7 23.5A15 15 0 0 1 29 10.5Z" fill="#E2A93B" />
    <path d="m34 12 1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1 1-2.6Z" fill="#FDFBF3" />
  </svg>
);
