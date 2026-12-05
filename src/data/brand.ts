export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  gold: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'aradokht',
  persianName: 'آرادخت',
  latinName: 'ARADOKHT',
  domainTitle: 'آرایشی، بهداشتی و مراقبت از پوست و مو',
  slogan: 'درخشش طبیعی، مراقبت روزانه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی آرادخت برای معرفی و فروش آنلاین محصولات آرایشی، بهداشتی و مراقبت از پوست و مو با تمرکز ویژه بر شامپو رزماری، لیپ گلاس، رژ لب و اقلام زیبایی روزمره.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، موجودی و مشخصات نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/774361726_17945463810257811_5014665443445741770_n_925988ec.jpg`,
  palette: {
    primary: '#d42670',
    primaryHover: '#ad1757',
    primarySoft: 'rgba(212, 38, 112, 0.1)',
    secondary: '#15803d',
    gold: '#c9972c',
    background: '#fdfbfc',
    surface: '#ffffff',
    surfaceAlt: '#f9f3f6',
    text: '#1f1620',
    muted: '#6d5966',
    border: '#efe4ea',
    dark: '#231722',
    darkElevated: '#30202e',
  },
  searchKeywords: [
    'شامپو رزماری',
    'لیپ گلاس',
    'رژ لب مخملی',
    'سرم گلاب',
    'روغن رزماری و آرگان',
    'بادی اسپلش',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-gold', palette.gold);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
