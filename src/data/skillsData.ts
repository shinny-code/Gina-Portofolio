import type { SkillBadgeData } from "../components/SkillBadge";
import figmaLogo from "../assets/Skills/figma.png";
import canvaLogo from "../assets/Skills/canva.jpg";
import reactLogo from "../assets/Skills/react.png";
import flutterLogo from "../assets/Skills/Flutter.png";
import kotlinLogo from "../assets/Skills/Kotlin.png";
import htmlLogo from "../assets/Skills/html.png";
import cssLogo from "../assets/Skills/css.png";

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
 *     { name: "Nama Lengkap", logo: logoImage },
 * - Kalau mau bikin kategori baru, tinggal copy satu blok { category, skills } di bawah.
 * - Import file logo di atas dari `src/assets/Skills/`.
 */
export const hardSkills: SkillCategory[] = [
  {
    category: "UI/UX Design",
    skills: [
      { name: "Figma", logo: figmaLogo },
      { name: "Canva", logo: canvaLogo },
    ],
  },

  {
    category: "Front-End & Web",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "React", logo: reactLogo },
    ],
  },
  {
    category: "Mobile Development",
    skills: [
      { name: "Kotlin", logo: kotlinLogo, angle: 250 },
      { name: "Flutter", logo: flutterLogo, angle: 280 },
    ],
  },
  // {
  //   category: "Programming Languages",
  //   skills: [
  //     // { name: "Java", short: "JV", angle: 190 },
  //     // { name: "Python", short: "PY", angle: 220 },
  //   ],
  // },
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
