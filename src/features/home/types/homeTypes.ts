export interface HeroAction {
  label: string;
  href: string;
}

export interface HeroData {
  badge: string;
  titlePrimary: string;
  titleAccent: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  primaryCta: HeroAction;
  secondaryCta: HeroAction;
  scrollLabel: string;
}

export interface AtelierTickerItem {
  title: string;
  subtitle: string;
  accent?: boolean;
}
