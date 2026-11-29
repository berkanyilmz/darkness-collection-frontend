import type { AtelierTickerItem, HeroData } from "../types/homeTypes";

export const HERO_MOCK_DATA: HeroData = {
  badge: "Sonbahar / Kış Koleksiyonu 2025",
  titlePrimary: "DARKNESS",
  titleAccent: "COLLECTION",
  description:
    "Kadını tamamlayan silüetler. Kusursuz bir karanlık ve cüretkâr heykelsi zarafet.",
  imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBj48w1EKhIqCFPzVK_xtjsgdfxJBe7KzGEIJs1YW-WfBT57Aa1Y6SeSil2IQUufyjRQml_rE0gb3RPNxsPktl1RRh1oZ28MofRxIy9fV-GIKdRbSA0b98I3rn7T1Sw5JdPHHYxMvATH78x96U4iszIzNq9b34Eqon55K48ee8tJWEvMBqDgzm3aEgzEO0UzRpzWe49-NAM0x9abvagGWJLCicdtczzl5ASavt05aFHzZiwx1tAGDW37A",
  imageAlt: "Darkness Collection Istanbul Twilight Editorial",
  primaryCta: {
    label: "Koleksiyonu Keşfet",
    href: "#new-arrivals",
  },
  secondaryCta: {
    label: "Stil Editoryali",
    href: "#craft",
  },
  scrollLabel: "Aşağı Kaydırın",
};

export const ATELIER_TICKER_MOCK_DATA: AtelierTickerItem[] = [
  {
    title: "MİMARİ FORM",
    subtitle: "Özgün Heykelsi Silüet",
  },
  {
    title: "PREMİUM DERİ",
    subtitle: "Seçkin Dokulu Nappa",
  },
  {
    title: "PALADYUM",
    subtitle: "Masif Gümüş & Aksam",
  },
  {
    title: "KAPSÜL SERİ",
    subtitle: "Sınırlı Adet Tasarım",
  },
  {
    title: "SHOPIER GÜVENCESİ",
    subtitle: "Güvenli Ödeme & Taksit",
    accent: true,
  },
];
