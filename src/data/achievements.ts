export type Achievement = {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  year?: string;
  issuer?: string;
  description: string;
  trophyVariant:
    | "silver-crystal"
    | "bronze-laurel"
    | "gold-star"
    | "blue-crystal";
  score?: number;
  image?: string;
  certificateUrl?: string;
  verificationUrl?: string;
};

export const achievements: Achievement[] = [
  {
    id: "toeic-815",
    title: "TOEIC 815",
    shortTitle: "TOEIC 815",
    category: "Language Proficiency",
    description:
      "Đạt 815 điểm TOEIC, đánh dấu một cột mốc trong hành trình phát triển năng lực tiếng Anh.",
    trophyVariant: "silver-crystal",
    score: 815
  },
  {
    id: "academic-scholarship-2024-2025",
    title: "Học bổng Khuyến khích Học tập 2024–2025",
    shortTitle: "Academic Scholarship",
    category: "Academic Excellence",
    year: "2024–2025",
    description:
      "Nhận học bổng khuyến khích học tập cấp khoa trong năm học 2024–2025.",
    trophyVariant: "bronze-laurel"
  },
  {
    id: "outstanding-student-2025-2026",
    title: "Học bổng Sinh viên Xuất sắc Toàn diện 2025–2026",
    shortTitle: "Outstanding Student",
    category: "Academic Excellence",
    year: "2025–2026",
    description:
      "Nhận học bổng Sinh viên Xuất sắc Toàn diện trong năm học 2025–2026.",
    trophyVariant: "gold-star"
  },
  {
    id: "kms-back2school-2026",
    title: "KMS Back2School Scholarship 2026",
    shortTitle: "KMS Back2School",
    category: "Corporate Scholarship",
    year: "2026",
    issuer: "KMS",
    description: "Nhận học bổng Back2School của KMS trong năm 2026.",
    trophyVariant: "blue-crystal"
  }
];
