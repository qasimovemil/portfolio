export type Project = {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  categories: string[];
  problem: string;
  solution: string;
  outcome: string;
};

export const CATEGORIES = ["UI", "App", "Dashboard", "Web3", "FinTech"];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Company Calendar",
    subtitle: "Scheduling & availability UX",
    cover: "https://picsum.photos/seed/ccal/640/400",
    categories: ["UI", "App"],
    problem: "Komanda saat/zon fərqləri, toqquşan görüşlər.",
    solution: "Resurs əsaslı grid, konflikt yoxlaması, timezone aware UI.",
    outcome: "Toplantı toqquşmaları 42% azaldı.",
  },
  {
    id: "2",
    title: "FinTech Onboarding",
    subtitle: "KYC flow + accessibility",
    cover: "https://picsum.photos/seed/fin/640/400",
    categories: ["FinTech", "UI"],
    problem: "Uzun formalar, tərk etmə faizi yüksək.",
    solution: "Addım-addım wizard, real-time validation, a11y.",
    outcome: "Tamamlama 28% artdı.",
  },
  {
    id: "3",
    title: "Web3 Wallet",
    subtitle: "Tx signer & portfolio",
    cover: "https://picsum.photos/seed/w3/640/400",
    categories: ["Web3", "App"],
    problem: "K复杂 tx imzalama axını.",
    solution: "Sadə signer UI, network feedback, seed-safety tips.",
    outcome: "Dəstək müraciətləri 30% azaldı.",
  },
  {
    id: "4",
    title: "Analytics Dashboard",
    subtitle: "Charts + alerts",
    cover: "https://picsum.photos/seed/db/640/400",
    categories: ["Dashboard", "UI"],
    problem: "Məlumatın gec anlaşılması.",
    solution: "KPI kartları, drill-down, critical alert states.",
    outcome: "Əməliyyat qərar vaxtı 18% sürətləndi.",
  },
  {
    id: "5",
    title: "Travel Landing",
    subtitle: "Hero + motion + parallax",
    cover: "https://picsum.photos/seed/trv/640/400",
    categories: ["UI", "Web3"],
    problem: "İstifadəçinin diqqətini toplamaq çətin idi.",
    solution: "Performant animasiyalar, parallax, CTA fokus.",
    outcome: "CTR 21% artdı.",
  },
  {
    id: "6",
    title: "Profile Settings",
    subtitle: "Privacy & preferences",
    cover: "https://picsum.photos/seed/pro/640/400",
    categories: ["App", "UI"],
    problem: "Parametrlərin tapılması çətin idi.",
    solution: "Aydın informasiya arxitekturası, axtarış.",
    outcome: "Uğursuz tapşırıqlar 35% azaldı.",
  },
];
