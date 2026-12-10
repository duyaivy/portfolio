export type AchievementStat = {
  label: string;
  value: string;
};

export type Achievement = {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  year?: string;
  date?: string;
  issuer?: string;
  description: string;
  trophyVariant:
    | "silver-crystal"
    | "bronze-laurel"
    | "gold-star"
    | "blue-crystal";
  score?: number;
  image?: string;
  certificateImage?: string;
  certificateUrl?: string;
  verificationUrl?: string;
  highlights?: string[];
  stats?: AchievementStat[];
};

export const achievements: Achievement[] = [
  {
    id: "toeic-815",
    title: "TOEIC® Official Certificate 815 / 990",
    shortTitle: "TOEIC Official 815",
    category: "Language Proficiency",
    year: "2026",
    date: "June 2026",
    issuer: "Educational Testing Service (ETS) & IIG Vietnam",
    score: 815,
    certificateImage: "/certificates/toeic-815-cert.svg",
    description:
      "Achieved an official score of 815/990 on the international TOEIC Listening & Reading examination administered by ETS, demonstrating professional English proficiency for technical documentation, cross-functional collaboration, and global software engineering workflows.",
    highlights: [
      "Listening comprehension score: 430 / 495 (Advanced proficiency)",
      "Reading comprehension score: 385 / 495 (In-depth technical literature comprehension)",
      "Certified competence for international team collaboration and multinational workplace communication"
    ],
    stats: [
      { label: "Listening", value: "430 / 495" },
      { label: "Reading", value: "385 / 495" },
      { label: "Total Score", value: "815 / 990" }
    ],
    trophyVariant: "silver-crystal"
  },
  {
    id: "academic-scholarship-2024-2025",
    title: "Academic Encouragement Scholarship",
    shortTitle: "Academic Scholarship",
    category: "Academic Excellence",
    year: "2024–2025",
    date: "Academic Year 2024–2025",
    issuer: "Da Nang University of Science & Technology (DUT)",
    certificateImage: "/certificates/academic-scholarship-cert.svg",
    description:
      "Awarded the Merit-Based Academic Encouragement Scholarship (High Distinction Category) by the Faculty of Information Technology at DUT for ranking among the top students in academic semester performance.",
    highlights: [
      "Semester GPA achieved: 9.26 / 10.0 (Ranked: High Distinction / Excellent)",
      "Placed within the top 3% of Software Engineering students across the department",
      "Demonstrated outstanding marks in core subjects including Web Programming, Algorithms, and Object-Oriented Design"
    ],
    stats: [
      { label: "Semester GPA", value: "9.26 / 10.0" },
      { label: "Academic Standing", value: "Excellent" },
      { label: "Award Tier", value: "Category A" }
    ],
    trophyVariant: "bronze-laurel"
  },
  {
    id: "outstanding-student-2025-2026",
    title: "Comprehensive Outstanding Student Award",
    shortTitle: "Outstanding Student",
    category: "Academic Honors",
    year: "2025–2026",
    date: "Academic Year 2025–2026",
    issuer: "Da Nang University of Science & Technology (DUT)",
    certificateImage: "/certificates/outstanding-student-cert.svg",
    description:
      "Conferred the university's premier honorary title for holistic student excellence, recognizing exceptional academic standing, continuous high distinction, and significant leadership in campus technical communities.",
    highlights: [
      "Consistently maintained Excellent and High Distinction academic performance",
      "Active contributor and organizer in student developer clubs and tech sharing initiatives",
      "Officially commended by the University Rectorate and Department Board of Deans"
    ],
    stats: [
      { label: "Honor Title", value: "Outstanding Student" },
      { label: "Conduct Rating", value: "95 / 100" },
      { label: "Faculty Standing", value: "Top Tier" }
    ],
    trophyVariant: "gold-star"
  },
  {
    id: "kms-back2school-2026",
    title: "KMS Back2School Corporate Scholarship",
    shortTitle: "KMS Back2School",
    category: "Corporate Scholarship",
    year: "2026",
    date: "September 2026",
    issuer: "KMS Technology Vietnam",
    certificateImage: "/certificates/kms-scholarship-cert.svg",
    description:
      "Prestigious software industry scholarship awarded by KMS Technology Vietnam to promising engineering talents exhibiting strong algorithmic thinking, technical curiosity, and leadership potential in modern software engineering.",
    highlights: [
      "Selected through rigorous technical evaluations, coding assessments, and interviews with KMS Engineering Leads",
      "Granted direct one-on-one technical mentorship and career guidance from senior KMS software architects",
      "Priority fast-track eligibility for professional software engineering internships and real-world client projects"
    ],
    stats: [
      { label: "Corporate Sponsor", value: "KMS Technology" },
      { label: "Program", value: "Back2School 2026" },
      { label: "Award Type", value: "Tech Leader Grant" }
    ],
    trophyVariant: "blue-crystal"
  }
];
