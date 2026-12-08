import type { CategoryId } from './categories';

import bowMugImg from '../assets/images/product_bow_mug_1796734612070.jpg';
import pearlClawImg from '../assets/images/product_pearl_claw_1796734611405.jpg';
import puffyPouchImg from '../assets/images/product_puffy_pouch_1796734613873.jpg';
import pastelTumblerImg from '../assets/images/product_pastel_tumbler_1796734611708.jpg';
import sculpturalCandleImg from '../assets/images/product_sculptural_candle_1796734612067.jpg';
import plushKeychainSvg from '../assets/images/product_plush_keychain.svg';
import cloudMirrorSvg from '../assets/images/product_cloud_mirror.svg';
import plannerSetSvg from '../assets/images/product_planner_set.svg';

export type StoryIconKey =
  | 'bow'
  | 'sparkles'
  | 'cup'
  | 'heart'
  | 'flame'
  | 'gift'
  | 'sun'
  | 'book';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-bow-mug',
    title: 'ماگ پاپیونی',
    icon: 'cup',
    coverImage: bowMugImg,
    badge: 'ترند',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ماگ سرامیکی دست‌ساز با دسته پاپیونی',
        caption: 'لعاب کرم لطیف همراه با پاپیون‌های صورتی دست‌نقاش برای میز صبحانه و کافه‌گوشه.',
        accentLabel: 'انتخاب پینترستی',
        targetProductId: 'merida-bow-mug',
        gradientClass: 'from-[#b83242] via-[#982332] to-[#6b1b26]',
      },
      {
        id: 'st-1-2',
        headline: 'در رنگ‌های شیری و صورتی پودری',
        caption: 'امکان بررسی رنگ‌بندی و مشاهده وضعیت موجودی نمونه پیش از افزودن به سبد.',
        accentLabel: 'تنوع محصول',
        targetProductId: 'merida-bow-mug',
        gradientClass: 'from-[#a62c3b] via-[#c44555] to-[#7a212d]',
      },
    ],
  },
  {
    id: 'story-pearl-claw',
    title: 'کلیپس مروارید',
    icon: 'sparkles',
    coverImage: pearlClawImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست کلیپس‌های اَستات رز کوارتز',
        caption: 'جلوه صدفی براق با مرواریدهای ظریف برای شینیون ساده و استایل روزمره.',
        accentLabel: 'اکسسوری مو',
        targetProductId: 'merida-pearl-claw',
        gradientClass: 'from-[#9e2b3b] via-[#be3e4e] to-[#6e1c28]',
      },
    ],
  },
  {
    id: 'story-pouch',
    title: 'کیف پفکی',
    icon: 'heart',
    coverImage: puffyPouchImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'کیف آرایشی گل‌ریز با دوخت لوزی',
        caption: 'نرم، سبک و جادار برای مرتب‌کردن لوازم آرایش و اکسسوری‌های داخل کیف.',
        accentLabel: 'همراه روزمره',
        targetProductId: 'merida-puffy-pouch',
        gradientClass: 'from-[#b43647] via-[#912635] to-[#661924]',
      },
    ],
  },
  {
    id: 'story-tumbler',
    title: 'تراول‌ماگ',
    icon: 'cup',
    coverImage: pastelTumblerImg,
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'تراول‌ماگ پاستلی با دسته و نی',
        caption: 'رنگ رز کثیف و کرم در دو حجم ۷۵۰ و ۹۰۰ میلی‌لیتر برای دانشگاه و سفر.',
        accentLabel: 'کافه همراه',
        targetProductId: 'merida-pastel-tumbler',
        gradientClass: 'from-[#a82e3e] via-[#c24a59] to-[#741f2b]',
      },
    ],
  },
  {
    id: 'story-candles',
    title: 'شمع دکوراتیو',
    icon: 'flame',
    coverImage: sculpturalCandleImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'پک شمع گره و طاق همراه سینی',
        caption: 'موم گیاهی در رنگ‌های ملایم پاستلی برای تکمیل چیدمان اتاق پینترستی.',
        accentLabel: 'دکور اتاق',
        targetProductId: 'merida-sculptural-candle',
        gradientClass: 'from-[#9a2838] via-[#b83242] to-[#681a25]',
      },
    ],
  },
  {
    id: 'story-charms',
    title: 'آویز خرگوشی',
    icon: 'gift',
    coverImage: plushKeychainSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'چارم کیف خزدار با پاپیون ساتن',
        caption: 'جزئیات بامزه برای آویختن به کیف دوشی، کوله‌پشتی یا دسته کلید.',
        accentLabel: 'فانتزی و بامزه',
        targetProductId: 'merida-plush-keychain',
        gradientClass: 'from-[#b83242] via-[#9e2736] to-[#6d1b26]',
      },
    ],
  },
  {
    id: 'story-mirror',
    title: 'آینه ابر',
    icon: 'sun',
    coverImage: cloudMirrorSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'آینه رومیزی موج‌دار پینترستی',
        caption: 'قاب صورتی پودری با پایه سینی‌دار برای نظم‌دادن به اکسسوری‌های میز آرایش.',
        accentLabel: 'چیدمان میز',
        targetProductId: 'merida-cloud-mirror',
        gradientClass: 'from-[#a92f40] via-[#c64b5b] to-[#731e2a]',
      },
    ],
  },
  {
    id: 'story-planner',
    title: 'پلنر و هدیه',
    icon: 'book',
    coverImage: plannerSetSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست پلنر روزانه پاپیونی + خودکار',
        caption: 'کاغذ نخودی ضخیم، روبان نشانه‌گذار و برگه استیکر فانتزی برای برنامه‌ریزی زیبا.',
        accentLabel: 'تحریر فانتزی',
        targetProductId: 'merida-planner-set',
        gradientClass: 'from-[#9e2938] via-[#b83242] to-[#6a1b26]',
      },
    ],
  },
];
