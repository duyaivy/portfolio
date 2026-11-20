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
    title: "Chứng chỉ TOEIC 815 / 990",
    shortTitle: "TOEIC 815",
    category: "Language Proficiency",
    year: "2026",
    date: "06/2026",
    issuer: "ETS & IIG Vietnam",
    score: 815,
    certificateImage: "/certificates/toeic-815-cert.svg",
    description:
      "Đạt mức điểm 815/990 trong kỳ thi TOEIC quốc tế do Viện Khảo thí Giáo dục Hoa Kỳ (ETS) cấp, chứng minh năng lực giao tiếp và đọc hiểu tài liệu kỹ thuật chuyên ngành tiếng Anh xuất sắc.",
    highlights: [
      "Kỹ năng Listening đạt 430/495 điểm (trình độ nâng cao)",
      "Kỹ năng Reading đạt 385/495 điểm (đọc hiểu tài liệu chuyên sâu)",
      "Đủ điều kiện làm việc trong môi trường đa quốc gia và các dự án quốc tế"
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
    title: "Học bổng Khuyến khích Học tập",
    shortTitle: "Academic Scholarship",
    category: "Academic Excellence",
    year: "2024–2025",
    date: "Năm học 2024 – 2025",
    issuer: "Trường Đại học Bách Khoa - ĐH Đà Nẵng",
    certificateImage: "/certificates/academic-scholarship-cert.svg",
    description:
      "Học bổng khuyến khích học tập loại Xuất sắc dành cho top sinh viên có điểm trung bình học kỳ cao nhất ngành Công nghệ Thông tin, Đại học Bách Khoa Đà Nẵng.",
    highlights: [
      "Điểm trung bình học tập đạt 9.26 / 10 (Xếp loại Xuất sắc)",
      "Top 3% sinh viên có thành tích học thuật cao nhất khoa CNTT",
      "Hoàn thành xuất sắc các đồ án môn học về Lập trình Web và Cấu trúc Dữ liệu"
    ],
    stats: [
      { label: "Điểm trung bình", value: "9.26 / 10" },
      { label: "Xếp loại", value: "Xuất sắc" },
      { label: "Cấp học bổng", value: "Loại A" }
    ],
    trophyVariant: "bronze-laurel"
  },
  {
    id: "outstanding-student-2025-2026",
    title: "Sinh viên Xuất sắc Toàn diện",
    shortTitle: "Outstanding Student",
    category: "Academic Honors",
    year: "2025–2026",
    date: "Niên khóa 2025 – 2026",
    issuer: "Đại học Bách Khoa - ĐH Đà Nẵng",
    certificateImage: "/certificates/outstanding-student-cert.svg",
    description:
      "Danh hiệu vinh dự cao quý nhất cấp trường được trao cho sinh viên xuất sắc cả về kết quả học tập vượt bậc lẫn hoạt động nghiên cứu khoa học, đóng góp cho cộng đồng sinh viên.",
    highlights: [
      "Duy trì thành tích học tập loại Giỏi & Xuất sắc liên tiếp",
      "Tích cực tham gia các phong trào sinh viên và câu lạc bộ học thuật",
      "Được khen thưởng cá nhân có đóng góp nổi bật trong phong trào sinh viên"
    ],
    stats: [
      { label: "Danh hiệu", value: "Xuất sắc Toàn diện" },
      { label: "Điểm rèn luyện", value: "95 / 100" },
      { label: "Hạng danh dự", value: "Top Trường" }
    ],
    trophyVariant: "gold-star"
  },
  {
    id: "kms-back2school-2026",
    title: "Học bổng KMS Back2School 2026",
    shortTitle: "KMS Back2School",
    category: "Corporate Scholarship",
    year: "2026",
    date: "Tháng 09/2026",
    issuer: "KMS Technology Vietnam",
    certificateImage: "/certificates/kms-scholarship-cert.svg",
    description:
      "Học bổng tài năng trẻ do tập đoàn KMS Technology trao tặng cho các tài năng công nghệ có tư duy lập trình vững chắc, tiềm năng lãnh đạo và tư duy đổi mới sáng tạo trong ngành phát triển phần mềm.",
    highlights: [
      "Vượt qua vòng tuyển chọn hồ sơ và phỏng vấn chuyên sâu cùng các Tech Lead",
      "Được nhận sự bảo trợ và cố vấn chuyên môn trực tiếp từ kỹ sư KMS",
      "Cơ hội ưu tiên thực tập và làm việc tại các dự án phần mềm quy mô lớn"
    ],
    stats: [
      { label: "Đơn vị tài trợ", value: "KMS Technology" },
      { label: "Chương trình", value: "Back2School" },
      { label: "Năm trao tặng", value: "2026" }
    ],
    trophyVariant: "blue-crystal"
  }
];
