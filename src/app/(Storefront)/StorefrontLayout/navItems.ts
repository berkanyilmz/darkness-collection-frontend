export interface StorefrontNavItem {
  label: string;
  href: string;
}

export const STOREFRONT_NAV_ITEMS: StorefrontNavItem[] = [
  { label: "ANASAYFA", href: "/" },
  { label: "YENİ GELENLER", href: "/new-in" },
  { label: "ÇANTALAR", href: "/bags" },
  { label: "ÇOK SATANLAR", href: "/best-sellers" },
  { label: "STİL REHBERİ", href: "/style-guide" },
  { label: "İLETİŞİM", href: "/contact" },
];
