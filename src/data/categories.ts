export type CategoryId =
  | 'all'
  | 'haircare'
  | 'lips'
  | 'makeup'
  | 'skincare'
  | 'hygiene';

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
    description: 'نمایش تمام محصولات آرایشی، بهداشتی و مراقبت از پوست و مو در فروشگاه نمونه آرادخت',
  },
  {
    id: 'haircare',
    title: 'مراقبت از مو و شامپو',
    shortTitle: 'مراقبت مو',
    description: 'شامپو رزماری، روغن‌های گیاهی تقویت‌کننده و ماسک‌های احیاکننده مو',
  },
  {
    id: 'lips',
    title: 'رژ لب و لیپ گلاس',
    shortTitle: 'آرایش لب',
    description: 'لیپ گلاس‌های براق شیشه‌ای و رژ لب‌های مخملی با طیف رنگ‌های جذاب',
  },
  {
    id: 'makeup',
    title: 'آرایش صورت و چشم',
    shortTitle: 'آرایش صورت',
    description: 'رژ گونه مایع، ریمل حجم‌دهنده و محصولات زیبایی روزمره',
  },
  {
    id: 'skincare',
    title: 'مراقبت از پوست',
    shortTitle: 'مراقبت پوست',
    description: 'سرم‌های آبرسان، تونر گلاب و پاک‌کننده‌های ملایم صورت',
  },
  {
    id: 'hygiene',
    title: 'بهداشت و مراقبت فردی',
    shortTitle: 'مراقبت فردی',
    description: 'بادی اسپلش، بالم مرطوب‌کننده لب و اقلام مراقبت روزانه بدن',
  },
];
