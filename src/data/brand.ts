export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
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
  featuredProductId: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'merida',
  persianName: 'مریدا',
  latinName: 'Merida Orders',
  domainTitle: 'اکسسوری، هدیه و محصولات پینترستی',
  slogan: 'دنیای لطیفِ جزئیات خاص',
  description:
    'پیش‌نمایش فروشگاه اینترنتی مریدا (Merida Orders) برای نمایش اکسسوری‌های دخترانه، محصولات ترند، دکور پینترستی و هدیه‌های خاص با چیدمان واکنش‌گرا و تجربه خرید شفاف.',
  previewNotice: 'پیش‌نمایش طراحی مریدا؛ محصولات، قیمت‌ها و موجودی‌ها به‌صورت نمونه ثبت شده‌اند.',
  featuredProductId: 'merida-bow-mug',
  logoUrl: `${BASE}assets/aistudio/480295241_976959470625283_8475981069325274768_n_2075fa05.jpg`,
  palette: {
    primary: '#b83242',
    primaryHover: '#982332',
    primarySoft: 'rgba(184, 50, 66, 0.1)',
    secondary: '#2e6f65',
    background: '#fffafa',
    surface: '#ffffff',
    surfaceAlt: '#fce7e7',
    text: '#3d1822',
    muted: '#7e4d58',
    border: '#f3d3d8',
    dark: '#fce7e7',
    darkElevated: '#ffffff',
  },
  searchKeywords: [
    'ماگ پاپیونی',
    'کلیپس مرواریدی',
    'تراول ماگ پاستلی',
    'کیف پفکی گل‌گلی',
    'شمع مجسمه‌ای',
    'جاکلیدی خرگوشی',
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
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
