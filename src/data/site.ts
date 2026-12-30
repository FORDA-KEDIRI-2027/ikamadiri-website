export interface NavLink {
  label: string;
  href: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  summary: string;
  status: "upcoming" | "open" | "completed";
}

export interface HighlightItem {
  title: string;
  description: string;
}

export const siteConfig = {
  name: "IKAMADIRI 2027",
  fullName: "Ikatan Mahasiswa Kediri — ITS",
  collaboration: "INI LHO ITS! 2027",
  region: "Kediri",
  year: 2027,
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ikamadirixilits.vercel.app",
  tagline: "Menghubungkan Pelajar Kediri Menuju Kampus Pahlawan",
  description:
    "Portal informasi resmi IKAMADIRI 2027 bersama INI LHO ITS! 2027 untuk mengenal Institut Teknologi Sepuluh Nopember (ITS) dan rangkaian acara di Kediri.",
  instagramHandle: "@ikamadiri_its",
  instagramUrl: "https://www.instagram.com/ikamadiri_its/",
  email: "ikamadiri.its@example.com",
} as const;

export const navLinks: NavLink[] = [
  { label: "Tentang", href: "/#tentang" },
  { label: "Rangkaian Acara", href: "/#acara" },
  { label: "Tentang ITS", href: "/#its" },
  { label: "Kontak", href: "/#kontak" },
];

export const eventsData: EventItem[] = [
  {
    id: "school-visit",
    title: "School Visits Kediri",
    date: "Januari 2027",
    location: "SMA / SMK / MA se-Kediri",
    summary:
      "Sosialisasi langsung mengenai kehidupan kampus, jalur masuk, dan jurusan di ITS ke sekolah-sekolah di Kediri.",
    status: "upcoming",
  },
  {
    id: "tosn",
    title: "Try Out Sepuluh Nopember (TOSN)",
    date: "Januari 2027",
    location: "Kediri & Online",
    summary:
      "Simulasi UTBK-SNBT berskala nasional bersama INI LHO ITS! lengkap dengan pembahasan dan pemeringkatan.",
    status: "upcoming",
  },
  {
    id: "welcome-expo",
    title: "Main Event & Expo Jurusan",
    date: "Januari 2027",
    location: "Kediri",
    summary:
      "Talkshow inspiratif, bedah departemen ITS, dan konsultasi langsung bersama mahasiswa ITS asal Kediri.",
    status: "upcoming",
  },
];

export const itsHighlights: HighlightItem[] = [
  {
    title: "8 Fakultas & 50+ Departemen",
    description:
      "Dari Sains, Teknologi Industri, Teknik Sipil, Kelautan, Elektro & Informatika, Kedokteran & Kesehatan, hingga Desain & Vokasi.",
  },
  {
    title: "Jalur Masuk & Beasiswa",
    description:
      "Informasi lengkap seputar SNBP, SNBT, Seleksi Mandiri ITS, serta berbagai peluang beasiswa mahasiswa.",
  },
  {
    title: "Komunitas FORDA Kediri",
    description:
      "Pendampingan bagi calon mahasiswa baru asal Kediri agar siap beradaptasi di Surabaya sejak hari pertama.",
  },
];
