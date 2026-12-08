export type CategoryId =
  | 'all'
  | 'hair-jewelry'
  | 'mugs-bottles'
  | 'bags-charms'
  | 'desk-decor'
  | 'stationery-gifts';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اکسسوری‌ها و کالاهای منتخب پینترستی در فروشگاه مریدا',
  },
  {
    id: 'hair-jewelry',
    title: 'اکسسوری مو و زیورآلات',
    shortTitle: 'اکسسوری',
    description: 'کلیپس‌های مرواریدی، گلسرهای فانتزی و گردنبندهای ظریف دخترانه',
  },
  {
    id: 'mugs-bottles',
    title: 'ماگ و تراول‌ماگ فانتزی',
    shortTitle: 'ماگ و قمقمه',
    description: 'ماگ‌های سرامیکی دست‌ساز، طرح پاپیون و تراول‌ماگ‌های پاستلی',
  },
  {
    id: 'bags-charms',
    title: 'کیف، جاکلیدی و آویز',
    shortTitle: 'کیف و آویز',
    description: 'کیف‌های آرایشی پفکی، توت‌بگ و آویزهای خزدار فانتزی',
  },
  {
    id: 'desk-decor',
    title: 'دکور اتاق و میز پینترستی',
    shortTitle: 'دکور',
    description: 'شمع‌های مجسمه‌ای، چراغ خواب لاله و آینه‌های رومیزی خاص',
  },
  {
    id: 'stationery-gifts',
    title: 'تحریر و پک هدیه',
    shortTitle: 'تحریر و هدیه',
    description: 'دفترچه‌های پلنر، استیکر و ست‌های آماده هدیه به سبک مریدا',
  },
];
