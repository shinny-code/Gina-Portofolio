import type { SkillBadgeData } from "../components/SkillBadge";

export interface SkillCategory {
  /** Nama kategori, contoh: "Front-End & Web" */
  category: string;
  skills: SkillBadgeData[];
}

/**
 * HARD SKILLS (dikelompokkan per kategori)
 * ------------------------------------------------
 * Mau nambah skill baru?
 * - Kalau kategorinya sudah ada, tinggal tambah satu baris di dalam array `skills`:
 *     { name: "Nama Lengkap", short: "Singkatan (1-3 huruf)" },
 * - Kalau mau bikin kategori baru, tinggal copy satu blok { category, skills } di bawah.
 */
export const hardSkills: SkillCategory[] = [
  {
    category: "Front-End & Web",
    skills: [
      { name: "HTML", short: "HT", angle: 100 },
      { name: "CSS", short: "CS", angle: 130 },
      { name: "React", short: "R", angle: 160 },
    ],
  },
  {
    category: "Mobile Development",
    skills: [
      { name: "Kotlin", short: "KT", angle: 250 },
      { name: "Flutter", short: "FL", angle: 280 },
    ],
  },
  {
    category: "Programming Languages",
    skills: [
      { name: "Java", short: "JV", angle: 190 },
      { name: "Python", short: "PY", angle: 220 },
    ],
  },
];

/**
 * SOFT SKILLS
 * ------------------------------------------------
 * Tinggal tambah/hapus string di array ini.
 */
export const softSkills: string[] = [
  "Public Speaking",
  "Problem Solving",
  "Leadership",
  "Time Management",
];

/**
 * EDUCATION
 * ------------------------------------------------
 */
export const education: string[] = [
  "Apple Developer Academy",
  "Binus University",
];
