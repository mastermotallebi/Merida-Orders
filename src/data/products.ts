import type { CategoryId } from './categories';

import bowMugImg from '../assets/images/product_bow_mug_1796734612070.jpg';
import pearlClawImg from '../assets/images/product_pearl_claw_1796734611405.jpg';
import puffyPouchImg from '../assets/images/product_puffy_pouch_1796734613873.jpg';
import pastelTumblerImg from '../assets/images/product_pastel_tumbler_1796734611708.jpg';
import sculpturalCandleImg from '../assets/images/product_sculptural_candle_1796734612067.jpg';
import plushKeychainSvg from '../assets/images/product_plush_keychain.svg';
import cloudMirrorSvg from '../assets/images/product_cloud_mirror.svg';
import plannerSetSvg from '../assets/images/product_planner_set.svg';
import cherryNecklaceSvg from '../assets/images/product_cherry_necklace.svg';
import tulipLampSvg from '../assets/images/product_tulip_lamp.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'merida-bow-mug',
    title: 'ماگ سرامیکی دست‌ساز مریدا طرح پاپیون برجسته',
    englishModel: 'Merida Coquette Bow Mug',
    brandName: 'Merida Studio',
    categoryId: 'mugs-bottles',
    categoryLabel: 'ماگ و تراول‌ماگ فانتزی',
    image: bowMugImg,
    gallery: [bowMugImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 1,
    shortDescription:
      'ماگ سرامیکی لعاب براق با دسته پاپیونی مجسمه‌سازی‌شده و نقش پاپیون‌های صورتی لطیف.',
    fullDescription:
      'این ماگ سرامیکی نمونه با الهام از استایل پینترستی Coquette طراحی شده است؛ دسته پیچ‌خورده با گره پاپیونی و لعاب کرم گرم، میز مطالعه یا کافه‌گوشه اتاق را به‌سادگی چشم‌نواز می‌کند. مشخصات و موجودی‌ها برای نمایش ساختار تنوع در فروشگاه مریدا ثبت شده‌اند.',
    variants: [
      {
        id: 'bow-mug-cream-320',
        label: 'کرم شیری · ۳۲۰ میلی‌لیتر',
        colorName: 'کرم شیری',
        colorHex: '#f3e7dc',
        optionGroupLabel: 'حجم و بسته',
        optionValue: '320ml · تک ماگ در باکس نمونه',
        price: 685000,
        originalPrice: 790000,
        stock: 9,
        image: bowMugImg,
      },
      {
        id: 'bow-mug-rose-320',
        label: 'صورتی پودری · ۳۲۰ میلی‌لیتر',
        colorName: 'صورتی پودری',
        colorHex: '#e8b4bc',
        optionGroupLabel: 'حجم و بسته',
        optionValue: '320ml · تک ماگ در باکس نمونه',
        price: 710000,
        originalPrice: 790000,
        stock: 5,
        image: bowMugImg,
      },
      {
        id: 'bow-mug-gift-400',
        label: 'ست هدیه پاپیونی · ۴۰۰ میلی‌لیتر',
        colorName: 'کرم و رُز',
        colorHex: '#b83242',
        optionGroupLabel: 'حجم و بسته',
        optionValue: '400ml · همراه زیرلیوانی و کارت هدیه',
        price: 940000,
        stock: 0,
        image: bowMugImg,
      },
    ],
    specs: [
      { label: 'جنس و لعاب', value: 'سرامیک دست‌ساز با لعاب براق درجه‌یک (نمونه)' },
      { label: 'حجم تقریبی', value: '۳۲۰ تا ۴۰۰ میلی‌لیتر بسته به نسخه انتخابی' },
      { label: 'طراحی دسته', value: 'ارگونومیک با فرم پاپیون برجسته سرامیکی' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی ملایم دستی با ابر نرم پیشنهاد می‌شود' },
      { label: 'کاربرد پیشنهادی', value: 'نوشیدنی گرم روزانه، دکور میز و هدیه فانتزی' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب بسته هدیه در نسخه نمایشی وجود دارد؟',
        answer: 'در بخش تنوع همین صفحه می‌توانید نسخه تک ماگ یا ست هدیه را بررسی و وضعیت موجودی نمونه هر گزینه را ببینید.',
      },
      {
        question: 'چگونه ماندگاری نقش‌های روی لعاب را حفظ کنیم؟',
        answer: 'برای حفظ درخشش لعاب و دسته مجسمه‌ای، شست‌وشوی دستی بدون اسکاچ زبر توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'merida-pearl-claw',
    title: 'ست کلیپس مو مرواریدی و اَستات مدل رز کوارتز',
    englishModel: 'Merida Pearl Claw Set',
    brandName: 'Merida Accessories',
    categoryId: 'hair-jewelry',
    categoryLabel: 'اکسسوری مو و زیورآلات',
    image: pearlClawImg,
    gallery: [pearlClawImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'مجموعه کلیپس‌های مو با جلوه صدفی رز کوارتز، تزئین مرواریدی و فنر فلزی طلایی.',
    fullDescription:
      'ست کلیپس مو مریدا ترکیبی از فرم‌های مستطیلی، منحنی و پروانه‌ای در بافت اَستات براق با تزئینات مروارید مصنوعی است تا برای جمع‌کردن کامل مو یا استایل نیمه‌باز روزمره به‌خوبی بایستد.',
    variants: [
      {
        id: 'claw-rose-4pc',
        label: 'رز کوارتز صدفی · پک ۴ عددی',
        colorName: 'رز کوارتز',
        colorHex: '#e2a3ad',
        optionGroupLabel: 'تعداد در پک',
        optionValue: 'ست ۴ عددی ترکیبی',
        price: 495000,
        originalPrice: 580000,
        stock: 14,
        image: pearlClawImg,
      },
      {
        id: 'claw-pearl-6pc',
        label: 'عاجی مرواریدی · پک ۶ عددی',
        colorName: 'عاجی مرواریدی',
        colorHex: '#f1e7e1',
        optionGroupLabel: 'تعداد در پک',
        optionValue: 'ست ۶ عددی کامل',
        price: 690000,
        stock: 7,
        image: pearlClawImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'اَستات سلولزی براق با مروارید تزئینی' },
      { label: 'اندازه کلیپس‌ها', value: 'متنوع از ۵.۵ تا ۱۰.۵ سانتی‌متر' },
      { label: 'نوع فنر', value: 'فنر فلزی آبکاری طلایی با نگهداشت محکم' },
      { label: 'مناسب برای', value: 'انواع موهای کم‌پشت تا پرپشت' },
    ],
    faqs: [
      {
        question: 'آیا کلیپس‌های کوچک‌تر برای بخش جلویی مو مناسب‌اند؟',
        answer: 'بله، در پک نمونه هم سایز بزرگ برای جمع‌کردن کامل مو و هم سایز متوسط برای استایل نیمه‌باز قرار دارد.',
      },
    ],
  },
  {
    id: 'merida-puffy-pouch',
    title: 'کیف لوازم آرایش و اکسسوری پفکی گل‌گلی مریدا',
    englishModel: 'Merida Quilted Floral Pouch',
    brandName: 'Merida Studio',
    categoryId: 'bags-charms',
    categoryLabel: 'کیف، جاکلیدی و آویز',
    image: puffyPouchImg,
    gallery: [puffyPouchImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کیف پارچه‌ای دوخت‌لوزی سبک و پفکی با طرح گل‌های ریز و زیپ طلایی نرم.',
    fullDescription:
      'این کیف پفکی با پارچه نخی لطیف و لایه میانی نرم طراحی شده تا لوازم آرایش، اکسسوری مو، کرم دست یا هندزفری را با نظم و ظاهر دلنشین داخل کیف روزانه یا چمدان نگه دارد.',
    variants: [
      {
        id: 'pouch-blush-m',
        label: 'صورتی گل‌ریز · سایز متوسط',
        colorName: 'صورتی گل‌ریز',
        colorHex: '#f1c6cb',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '20 x 12 x 10 cm',
        price: 540000,
        originalPrice: 630000,
        stock: 11,
        image: puffyPouchImg,
      },
      {
        id: 'pouch-cream-l',
        label: 'کرم وانیلی · سایز بزرگ',
        colorName: 'کرم وانیلی',
        colorHex: '#f4eadf',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '24 x 15 x 12 cm',
        price: 645000,
        stock: 6,
        image: puffyPouchImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'پارچه کتان نخی با دوخت لوزی پفکی' },
      { label: 'آستر داخلی', value: 'آستر پارچه‌ای تمیز با جیب کوچک کناری' },
      { label: 'بسته‌شدن', value: 'زیپ فلزی روان رنگ طلایی روشن' },
      { label: 'نگهداری', value: 'قابل شست‌وشوی ملایم با آب سرد' },
    ],
    faqs: [
      {
        question: 'سایز متوسط برای داخل کیف دستی روزانه جا می‌شود؟',
        answer: 'بله، وزن بسیار سبکی دارد و به‌راحتی در کیف‌های دوشی متوسط و توت‌بگ‌ها قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'merida-pastel-tumbler',
    title: 'تراول‌ماگ پاستلی دسته‌دار مریدا همراه نی قابل شست‌وشو',
    englishModel: 'Merida Pastel Tumbler',
    brandName: 'Merida Living',
    categoryId: 'mugs-bottles',
    categoryLabel: 'ماگ و تراول‌ماگ فانتزی',
    image: pastelTumblerImg,
    gallery: [pastelTumblerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'تراول‌ماگ ترند رنگ رز پاستلی با دسته ارگونومیک، درپوش چرخشی و نی سیلیکونی.',
    fullDescription:
      'تراول‌ماگ پاستلی مریدا برای همراهی در دانشگاه، میز کار یا پیاده‌روی طراحی شده است. بدنه مات خوش‌رنگ و پایه باریک آن به‌راحتی روی میز یا جالیوانی قرار می‌گیرد.',
    variants: [
      {
        id: 'tumbler-rose-750',
        label: 'رز کثیف و کرم · ۷۵۰ میلی‌لیتر',
        colorName: 'رز کثیف',
        colorHex: '#c88c92',
        optionGroupLabel: 'حجم تراول‌ماگ',
        optionValue: '750ml + نی و درپوش',
        price: 890000,
        originalPrice: 1050000,
        stock: 15,
        image: pastelTumblerImg,
      },
      {
        id: 'tumbler-peach-900',
        label: 'هلویی پاستلی · ۹۰۰ میلی‌لیتر',
        colorName: 'هلویی پاستلی',
        colorHex: '#e7b9ac',
        optionGroupLabel: 'حجم تراول‌ماگ',
        optionValue: '900ml + نی و درپوش',
        price: 980000,
        stock: 8,
        image: pastelTumblerImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه نمونه', value: 'بدنه دوجداره با پوشش مات ضدلغزش' },
      { label: 'درپوش و نی', value: 'درپوش واشر‌دار با نی سیلیکونی جداشونده' },
      { label: 'حجم', value: '۷۵۰ یا ۹۰۰ میلی‌لیتر' },
      { label: 'طراحی پایه', value: 'سازگار با جالیوانی استاندارد' },
    ],
    faqs: [
      {
        question: 'آیا نی محصول قابل جدا شدن و شست‌وشوست؟',
        answer: 'بله، نی از درپوش جدا می‌شود و می‌توانید به‌صورت کامل آن را بشویید.',
      },
    ],
  },
  {
    id: 'merida-sculptural-candle',
    title: 'ست دوتایی شمع مجسمه‌ای گره و طاق همراه سینی سرامیکی',
    englishModel: 'Merida Sculptural Candle Duo',
    brandName: 'Merida Decor',
    categoryId: 'desk-decor',
    categoryLabel: 'دکور اتاق و میز پینترستی',
    image: sculpturalCandleImg,
    gallery: [sculpturalCandleImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'دو شمع دکوراتیو دست‌ساز با فرم گره صورتی و طاق شیاردار عاجی روی سینی سرامیکی.',
    fullDescription:
      'یک ترکیب آماده برای چیدمان قفسه کتاب، میز آرایش یا عکاسی پینترستی. موم گیاهی با رنگ‌های مات و سینی سرامیکی مینیمال حس گرما و لطافت را به فضا اضافه می‌کنند.',
    variants: [
      {
        id: 'candle-rose-ivory',
        label: 'رز پودری و عاجی · همراه سینی',
        colorName: 'رز و عاجی',
        colorHex: '#dcb0b4',
        optionGroupLabel: 'ترکیب رنگ',
        optionValue: 'پک ۲ شمع + سینی سرامیکی',
        price: 620000,
        originalPrice: 720000,
        stock: 10,
        image: sculpturalCandleImg,
      },
      {
        id: 'candle-all-cream',
        label: 'تمام کرم وانیلی · همراه سینی',
        colorName: 'کرم وانیلی',
        colorHex: '#efe5d8',
        optionGroupLabel: 'ترکیب رنگ',
        optionValue: 'پک ۲ شمع + سینی سرامیکی',
        price: 620000,
        stock: 6,
        image: sculpturalCandleImg,
      },
    ],
    specs: [
      { label: 'نوع موم نمونه', value: 'موم سویا با فیتیله نخی بدون دود' },
      { label: 'رایحه ملایم', value: 'وانیل و گل رز پودری (نمونه)' },
      { label: 'قطر سینی همراه', value: '۱۸ سانتی‌متر سرامیک مات لکه‌دار' },
      { label: 'کاربرد', value: 'دکوراسیون اتاق و پک هدیه' },
    ],
    faqs: [
      {
        question: 'آیا هنگام روشن‌کردن شمع نیاز به زیرشمعی جداگانه است؟',
        answer: 'سینی سرامیکی داخل پک دقیقاً برای قرارگرفتن هر دو شمع طراحی شده است.',
      },
    ],
  },
  {
    id: 'merida-plush-keychain',
    title: 'جاکلیدی و آویز کیف خرگوشی خزدار با پاپیون ساتن',
    englishModel: 'Merida Plush Bunny Charm',
    brandName: 'Merida Accessories',
    categoryId: 'bags-charms',
    categoryLabel: 'کیف، جاکلیدی و آویز',
    image: plushKeychainSvg,
    gallery: [plushKeychainSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'آویز فانتزی نرم با گوش‌های بلند، روبان ساتن زرشکی و حلقه فلزی طلایی برای کیف و کوله‌پشتی.',
    fullDescription:
      'این چارم عروسکی لطیف یکی از ترندترین اکسسوری‌های کیف در استایل پینترستی است که با پاپیون ساتن خوش‌رنگ به‌راحتی به بند کیف، جاکلیدی یا کیف پول متصل می‌شود.',
    variants: [
      {
        id: 'bunny-snow-crimson',
        label: 'سفید برفی · پاپیون زرشکی',
        colorName: 'سفید و زرشکی',
        colorHex: '#b83242',
        optionGroupLabel: 'طرح روبان',
        optionValue: 'قد ۱۴ سانتی‌متر · قلاب طلایی',
        price: 345000,
        originalPrice: 410000,
        stock: 18,
        image: plushKeychainSvg,
      },
      {
        id: 'bunny-cream-blush',
        label: 'نباتی کرم · پاپیون صورتی',
        colorName: 'نباتی و صورتی',
        colorHex: '#f2b8c2',
        optionGroupLabel: 'طرح روبان',
        optionValue: 'قد ۱۴ سانتی‌متر · قلاب طلایی',
        price: 345000,
        stock: 12,
        image: plushKeychainSvg,
      },
    ],
    specs: [
      { label: 'ارتفاع تقریبی', value: '۱۴ سانتی‌متر' },
      { label: 'جنس روکش', value: 'پولیش نرم با الیاف سبک' },
      { label: 'اتصال', value: 'حلقه و قلاب فنری فلزی' },
    ],
    faqs: [],
  },
  {
    id: 'merida-cloud-mirror',
    title: 'آینه رومیزی فانتزی طرح ابر موج‌دار با پایه نگهدارنده',
    englishModel: 'Merida Cloud Vanity Mirror',
    brandName: 'Merida Decor',
    categoryId: 'desk-decor',
    categoryLabel: 'دکور اتاق و میز پینترستی',
    image: cloudMirrorSvg,
    gallery: [cloudMirrorSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'آینه رومیزی موج‌دار در رنگ صورتی پاستلی همراه پایه سینی‌دار برای چیدمان میز آرایش.',
    fullDescription:
      'فرم منحنی و غیرمتقارن این آینه رومیزی، حال‌وهوای اتاق‌های پینترستی را زنده می‌کند. پایه پهن آن برای قرار دادن کش مو یا انگشترهای روزانه هم کاربرد دارد.',
    variants: [
      {
        id: 'cloud-mirror-blush',
        label: 'صورتی پودری · سایز استاندارد',
        colorName: 'صورتی پودری',
        colorHex: '#f4c7ce',
        optionGroupLabel: 'ابعاد آینه',
        optionValue: '24 x 19 cm · پایه جداشونده',
        price: 590000,
        originalPrice: 680000,
        stock: 13,
        image: cloudMirrorSvg,
      },
    ],
    specs: [
      { label: 'ابعاد کل', value: '۲۴ × ۱۹ سانتی‌متر' },
      { label: 'جنس قاب', value: 'رزین سبک با روکش مات لطیف' },
      { label: 'پایه', value: 'پایه رومیزی با جای قرارگیری اکسسوری کوچک' },
    ],
    faqs: [],
  },
  {
    id: 'merida-planner-set',
    title: 'ست دفترچه پلنر روزانه پاپیونی به همراه خودکار ژلی و استیکر',
    englishModel: 'Merida Daily Planner Set',
    brandName: 'Merida Paperie',
    categoryId: 'stationery-gifts',
    categoryLabel: 'تحریر و پک هدیه',
    image: plannerSetSvg,
    gallery: [plannerSetSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'پک تحریر شامل دفترچه جلدسخت روبان‌دار، خودکار ژلی هماهنگ و برگه استیکر فانتزی.',
    fullDescription:
      'برای ثبت برنامه‌های روزانه، یادداشت‌های دانشگاه یا هدیه‌دادن به دوستداران تحریر فانتزی. کاغذ نخودی ۱۰۰ گرمی بدون پس‌دادن جوهر و بوکمارک روبان زرشکی تجربه نوشتن لذت‌بخشی می‌سازد.',
    variants: [
      {
        id: 'planner-blush-a5',
        label: 'صورتی پاستلی · قطع A5',
        colorName: 'صورتی پاستلی',
        colorHex: '#f4c8cf',
        optionGroupLabel: 'قطع و اقلام',
        optionValue: 'A5 · ۱۲۰ برگ + خودکار + استیکر',
        price: 460000,
        stock: 16,
        image: plannerSetSvg,
      },
      {
        id: 'planner-cream-a5',
        label: 'کرم گل‌بهی · قطع A5',
        colorName: 'کرم گل‌بهی',
        colorHex: '#f5ded7',
        optionGroupLabel: 'قطع و اقلام',
        optionValue: 'A5 · ۱۲۰ برگ + خودکار + استیکر',
        price: 460000,
        stock: 9,
        image: plannerSetSvg,
      },
    ],
    specs: [
      { label: 'قطع دفترچه', value: 'A5 (۱۴.۸ × ۲۱ سانتی‌متر)' },
      { label: 'کاغذ داخلی', value: '۱۲۰ برگ نخودی ۱۰۰ گرم بدون خط‌خوردگی جوهر' },
      { label: 'اقلام داخل ست', value: 'دفترچه جلد سخت + خودکار ژلی ۰.۵ + ۱ شیت استیکر' },
    ],
    faqs: [],
  },
  {
    id: 'merida-cherry-necklace',
    title: 'گردنبند ظریف آویز گیلاس لعابی همراه گوشواره میخی مرواریدی',
    englishModel: 'Merida Cherry Pendant Set',
    brandName: 'Merida Jewelry',
    categoryId: 'hair-jewelry',
    categoryLabel: 'اکسسوری مو و زیورآلات',
    image: cherryNecklaceSvg,
    gallery: [cherryNecklaceSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ست ظریف گردنبند با آویز گیلاس سرخ لعابی و یک جفت گوشواره مرواریدی مینیمال روی کارت هدیه.',
    fullDescription:
      'پلاک گیلاس براق در کنار زنجیر باریک طلایی جلوه‌ای دخترانه و شاداب به استایل‌های بهاری و کژوال می‌دهد و همراه با کارت بسته‌بندی اختصاصی برای هدیه آماده است.',
    variants: [
      {
        id: 'cherry-gold-45',
        label: 'طلایی ظریف · زنجیر ۴۵ سانتی‌متر',
        colorName: 'طلایی و زرشکی',
        colorHex: '#b83242',
        optionGroupLabel: 'سایز زنجیر',
        optionValue: '45cm + ۵ سانتی‌متر زنجیر تنظیم',
        price: 420000,
        originalPrice: 490000,
        stock: 20,
        image: cherryNecklaceSvg,
      },
    ],
    specs: [
      { label: 'طول زنجیر', value: '۴۵ سانتی‌متر + قفل و حلقه تنظیم سایز' },
      { label: 'جزئیات پلاک', value: 'لعابی رنگ زرشکی براق با برگ سبز' },
      { label: 'اقلام همراه', value: 'یک جفت گوشواره میخی مرواریدی روی کارت' },
    ],
    faqs: [],
  },
  {
    id: 'merida-tulip-lamp',
    title: 'چراغ خواب حبابی لاله صورتی با نور آفتابی ملایم',
    englishModel: 'Merida Tulip Dome Lamp',
    brandName: 'Merida Decor',
    categoryId: 'desk-decor',
    categoryLabel: 'دکور اتاق و میز پینترستی',
    image: tulipLampSvg,
    gallery: [tulipLampSvg],
    hasVariants: false,
    shortDescription:
      'چراغ خواب رومیزی رمانتیک با گل‌های لاله صورتی داخل حباب شفاف و ریسه‌های نور گرم.',
    fullDescription:
      'چراغ خواب لاله مریدا نوری ملایم و آرامش‌بخش روی میز کنار تخت یا کتابخانه پخش می‌کند و به‌عنوان یکی از هدیه‌های محبوب دخترانه در کلکسیون دکور پینترستی شناخته می‌شود.',
    variants: [
      {
        id: 'tulip-pink-warm',
        label: 'لاله صورتی · نور گرم آفتابی',
        colorName: 'صورتی ملایم',
        colorHex: '#e87d90',
        optionGroupLabel: 'نوع تغذیه',
        optionValue: 'USB / باتری قلمی (مدل نمونه)',
        price: 760000,
        originalPrice: 860000,
        stock: 7,
        image: tulipLampSvg,
      },
    ],
    specs: [
      { label: 'ارتفاع حباب', value: 'حدود ۱۷ سانتی‌متر' },
      { label: 'رنگ نور', value: 'آفتابی گرم ملایم مناسب شب' },
      { label: 'متریال', value: 'حباب شفاف با پایه مات کرم‌رنگ' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
