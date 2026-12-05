import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'leaf'
  | 'sparkles'
  | 'heart'
  | 'droplets'
  | 'flower'
  | 'wand'
  | 'sun'
  | 'gift';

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
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-rosemary',
    title: 'شامپو رزماری',
    icon: 'leaf',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پاکسازی ملایم و تقویت ریشه مو با رزماری',
        caption: 'شامپو رزماری آرادخت در دو حجم ۳۰۰ و ۵۰۰ میلی‌لیتر برای موهای معمولی و چرب.',
        accentLabel: 'مراقبت از مو',
        targetProductId: 'aradokht-rosemary-shampoo',
        gradientClass: 'from-[#1b2e24] via-[#274c39] to-[#231722]',
      },
      {
        id: 'st-1-2',
        headline: 'تکمیل روتین با روغن رزماری و آرگان',
        caption: 'ماساژ ملایم پوست سر پیش از حمام برای شادابی و درخشش بیشتر ساقه مو.',
        accentLabel: 'پیشنهاد مکمل',
        targetProductId: 'aradokht-rosemary-elixir',
        gradientClass: 'from-[#2d2415] via-[#4a371a] to-[#231722]',
      },
    ],
  },
  {
    id: 'story-lipgloss',
    title: 'لیپ گلاس',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'درخشش شیشه‌ای با لیپ گلاس Crystal Shine',
        caption: 'سه شید جذاب صورتی رز، توت‌فرنگی شفاف و هلویی نود با بافت سبک و غیرچسبناک.',
        accentLabel: 'آرایش لب',
        targetProductId: 'aradokht-crystal-lipgloss',
        gradientClass: 'from-[#3f1630] via-[#7c1d52] to-[#231722]',
      },
    ],
  },
  {
    id: 'story-lipstick',
    title: 'رژ لب مخملی',
    icon: 'heart',
    slides: [
      {
        id: 'st-3-1',
        headline: 'رنگ‌دهی یکنواخت با بافت مخملی',
        caption: 'رژ لب جامد Velvet Touch در کدهای زرشکی مخملی و رز چوبی با پوکه رزگلد.',
        accentLabel: 'استایل روز و شب',
        targetProductId: 'aradokht-velvet-lipstick',
        gradientClass: 'from-[#421325] via-[#6e1a3a] to-[#231722]',
      },
    ],
  },
  {
    id: 'story-serum',
    title: 'سرم گلاب',
    icon: 'droplets',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'آبرسانی سبک پیش از آرایش',
        caption: 'سرم گلاب و نیاسینامید با جذب سریع برای لطافت و شادابی پوست در طول روز.',
        accentLabel: 'مراقبت پوست',
        targetProductId: 'aradokht-rose-serum',
        gradientClass: 'from-[#3c1b30] via-[#6b264e] to-[#231722]',
      },
    ],
  },
  {
    id: 'story-blush',
    title: 'رژ گونه مایع',
    icon: 'flower',
    slides: [
      {
        id: 'st-5-1',
        headline: 'گونه و صورت شاداب با Silk Bloom',
        caption: 'فقط چند قطره برای ایجاد رنگ طبیعی و لطیف روی گونه‌ها بدون لک‌شدن.',
        accentLabel: 'آرایش صورت',
        targetProductId: 'aradokht-liquid-blush',
        gradientClass: 'from-[#44192e] via-[#83214f] to-[#231722]',
      },
    ],
  },
  {
    id: 'story-mascara',
    title: 'ریمل مژه',
    icon: 'wand',
    slides: [
      {
        id: 'st-6-1',
        headline: 'حجم‌دهی مرتب و مژه‌های تفکیک‌شده',
        caption: 'ریمل Lash Lift با برس سیلیکونی و شست‌وشوی آسان بدون ریزش زیر چشم.',
        accentLabel: 'آرایش چشم',
        targetProductId: 'aradokht-lash-mascara',
        gradientClass: 'from-[#281829] via-[#462545] to-[#1a101b]',
      },
    ],
  },
  {
    id: 'story-bodymist',
    title: 'بادی اسپلش',
    icon: 'sun',
    slides: [
      {
        id: 'st-7-1',
        headline: 'طراوت رز و وانیل بعد از حمام',
        caption: 'عرضه در بطری ۲۵۰ میلی‌لیتری و سایز ۱۲۰ میلی‌لیتری مخصوص کیف روزمره.',
        accentLabel: 'مراقبت فردی',
        targetProductId: 'aradokht-rose-bodymist',
        gradientClass: 'from-[#3b1930] via-[#6d2451] to-[#231722]',
      },
    ],
  },
  {
    id: 'story-lipcare',
    title: 'بالم لب',
    icon: 'gift',
    slides: [
      {
        id: 'st-8-1',
        headline: 'آماده‌سازی لب‌ها با شی‌باتر',
        caption: 'نرمی و رطوبت‌رسانی ملایم برای جلوگیری از خشکی پیش از زدن رژ لب مات.',
        accentLabel: 'روتین لب',
        targetProductId: 'aradokht-lip-balm-care',
        gradientClass: 'from-[#361b2a] via-[#592741] to-[#231722]',
      },
    ],
  },
];
