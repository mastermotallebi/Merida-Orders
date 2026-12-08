import type { CategoryId } from './categories';

import heroMeridaImg from '../assets/images/hero_merida_pinterest_1796734611897.jpg';
import bowMugImg from '../assets/images/product_bow_mug_1796734612070.jpg';
import pearlClawImg from '../assets/images/product_pearl_claw_1796734611405.jpg';
import puffyPouchImg from '../assets/images/product_puffy_pouch_1796734613873.jpg';
import pastelTumblerImg from '../assets/images/product_pastel_tumbler_1796734611708.jpg';
import sculpturalCandleImg from '../assets/images/product_sculptural_candle_1796734612067.jpg';
import plushKeychainSvg from '../assets/images/product_plush_keychain.svg';
import plannerSetSvg from '../assets/images/product_planner_set.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-coquette-collection',
    eyebrow: 'کلکسیون پینترستی جدید مریدا',
    title: 'جزئیات لطیف برای استایل و میز تو',
    subtitle: 'ماگ‌های پاپیونی دست‌ساز، کلیپس‌های مرواریدی و کیف‌های پفکی — دنیای لطیفِ جزئیات خاص',
    ctaLabel: 'مشاهده ماگ پاپیونی',
    targetProductId: 'merida-bow-mug',
    image: heroMeridaImg,
    gradientBg: 'from-[#fce7e7] via-[#fdf1f2] to-[#f8d7dc]',
  },
  {
    id: 'slide-accessories',
    eyebrow: 'اکسسوری مو و کیف',
    title: 'استایل رویایی با بافت مروارید و گل‌گلی',
    subtitle: 'ست کلیپس‌های رز کوارتز و کیف لوازم آرایش پفکی برای همراهی در هر روز و سفر',
    ctaLabel: 'بررسی کلیپس‌های مرواریدی',
    targetProductId: 'merida-pearl-claw',
    image: pearlClawImg,
    gradientBg: 'from-[#fbe8ea] via-[#fff5f6] to-[#f7d8dd]',
  },
  {
    id: 'slide-cozy-desk',
    eyebrow: 'دکور اتاق و هدیه خاص',
    title: 'نور ملایم، شمع‌های مجسمه‌ای و تراول‌ماگ پاستلی',
    subtitle: 'چیدمان گوشه مطالعه و هدیه‌هایی که با بسته‌بندی دلنشین لبخند می‌سازند',
    ctaLabel: 'دیدن دکور و شمع‌ها',
    targetCategory: 'desk-decor',
    image: sculpturalCandleImg,
    gradientBg: 'from-[#fce7e7] via-[#fdf3f4] to-[#f6d9de]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-hair',
    tag: 'استایل دخترانه',
    title: 'کلیپس و زیورآلات ظریف',
    subtitle: 'مروارید، اَستات و طرح گیلاس',
    categoryId: 'hair-jewelry',
    image: pearlClawImg,
    surfaceGradient: 'from-[#fce7e7] via-[#fdf2f3] to-[#f8d7dc]',
  },
  {
    id: 'quad-mugs',
    tag: 'کافه خانگی',
    title: 'ماگ پاپیونی و تراول‌ماگ',
    subtitle: 'رنگ‌های پاستلی و دست‌ساز',
    categoryId: 'mugs-bottles',
    image: pastelTumblerImg,
    surfaceGradient: 'from-[#fdf0f1] via-[#fce7e7] to-[#f7d3d9]',
  },
  {
    id: 'quad-bags',
    tag: 'همراه روزمره',
    title: 'کیف پفکی و آویز کیف',
    subtitle: 'پارچه گل‌ریز و چارم خرگوشی',
    categoryId: 'bags-charms',
    image: puffyPouchImg,
    surfaceGradient: 'from-[#fce7e7] via-[#fff4f5] to-[#f9dce0]',
  },
  {
    id: 'quad-decor',
    tag: 'فضای پینترستی',
    title: 'شمع، چراغ خواب و تحریر',
    subtitle: 'ایده‌های خاص برای هدیه',
    categoryId: 'desk-decor',
    image: plannerSetSvg,
    surfaceGradient: 'from-[#fbe9eb] via-[#fdf3f4] to-[#f6d6dc]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-coquette', name: 'Coquette Bow', subtitle: 'طراحی پاپیونی و روبانی' },
  { id: 'c-pastel', name: 'Pastel Living', subtitle: 'ماگ و تراول‌ماگ پاستلی' },
  { id: 'c-pearl', name: 'Pearl & Rose', subtitle: 'اکسسوری مو و زیورآلات' },
  { id: 'c-floral', name: 'Floral Quilted', subtitle: 'کیف‌های پفکی گل‌گلی' },
  { id: 'c-candle', name: 'Atelier Candle', subtitle: 'شمع‌های مجسمه‌ای دست‌ساز' },
  { id: 'c-paperie', name: 'Merida Paperie', subtitle: 'پلنر و لوازم تحریر فانتزی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-charms', name: 'Plush Charms', subtitle: 'جاکلیدی و آویزهای خزدار' },
  { id: 'c-vanity', name: 'Cloud Vanity', subtitle: 'آینه و اکسسوری میز آرایش' },
  { id: 'c-tulip', name: 'Tulip Glow', subtitle: 'چراغ خواب‌های رمانتیک' },
  { id: 'c-giftbox', name: 'Merida Gift Box', subtitle: 'پک‌های آماده هدیه' },
  { id: 'c-cherry', name: 'Cherry Studio', subtitle: 'آویز و گوشواره فانتزی' },
  { id: 'c-ceramic', name: 'Glazed Craft', subtitle: 'ظروف سرامیکی پینترستی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-mugs',
    title: 'ماگ‌های دست‌ساز و تراول‌ماگ پاستلی',
    subtitle: 'انتخابی محبوب برای گوشه قهوه و میز مطالعه',
    categoryId: 'mugs-bottles',
    image: bowMugImg,
  },
  {
    id: 'spot-bags',
    title: 'کیف‌های پفکی و چارم‌های عروسکی',
    subtitle: 'جزئیاتی نرم و بامزه برای تکمیل استایل روزانه',
    categoryId: 'bags-charms',
    image: plushKeychainSvg,
  },
];
