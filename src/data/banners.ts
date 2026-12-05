import type { CategoryId } from './categories';

import heroAradokhtImg from '../assets/images/hero_aradokht_beauty_1796493679324.jpg';
import rosemaryShampooImg from '../assets/images/product_rosemary_shampoo_1796493679720.jpg';
import lipGlossImg from '../assets/images/product_lip_gloss_1796493681439.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796493681516.jpg';
import faceSerumImg from '../assets/images/product_face_serum_1796493681948.jpg';
import hairElixirImg from '../assets/images/product_hair_elixir_1796493682392.jpg';
import bodyMistSvg from '../assets/images/product_body_mist.svg';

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
    id: 'slide-aradokht-hero',
    eyebrow: 'کلکسیون زیبایی و مراقبت روزانه آرادخت',
    title: 'طراوت مو با رزماری، درخشش لب با لیپ گلاس',
    subtitle: 'ترکیبی از مراقبت گیاهی مو و آرایش لطیف لب و پوست — درخشش طبیعی، مراقبت روزانه',
    ctaLabel: 'مشاهده شامپو رزماری',
    targetProductId: 'aradokht-rosemary-shampoo',
    image: heroAradokhtImg,
    gradientBg: 'from-[#231722] via-[#3a1c34] to-[#5a2248]',
  },
  {
    id: 'slide-lip-collection',
    eyebrow: 'آرایش لب و درخشش آینه‌ای',
    title: 'لیپ گلاس‌های Crystal Shine',
    subtitle: 'رنگ‌های رز، توت‌فرنگی و هلویی با بافت سبک و درخشش شفاف برای استایل روزمره',
    ctaLabel: 'انتخاب رنگ لیپ گلاس',
    targetProductId: 'aradokht-crystal-lipgloss',
    image: lipGlossImg,
    gradientBg: 'from-[#281523] via-[#5e1b44] to-[#231722]',
  },
  {
    id: 'slide-rosemary-care',
    eyebrow: 'روتین گیاهی تقویت ریشه و ساقه مو',
    title: 'شامپو و سرم رزماری آرادخت',
    subtitle: 'شست‌وشوی ملایم کف سر و تغذیه ساقه مو در حجم‌های ۲۰۰، ۳۰۰ و ۵۰۰ میلی‌لیتر',
    ctaLabel: 'محصولات مراقبت مو',
    targetCategory: 'haircare',
    image: rosemaryShampooImg,
    gradientBg: 'from-[#1b2721] via-[#264636] to-[#231722]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-haircare',
    tag: 'تقویت و شادابی مو',
    title: 'شامپو و روغن رزماری',
    subtitle: 'روتین گیاهی و ملایم کف سر',
    categoryId: 'haircare',
    image: rosemaryShampooImg,
    surfaceGradient: 'from-[#1e3529] via-[#2b4c3b] to-[#1a2821]',
  },
  {
    id: 'quad-lipgloss',
    tag: 'درخشش شیشه‌ای',
    title: 'لیپ گلاس و رژ لب',
    subtitle: 'شیدهای رز، بری و مخملی',
    categoryId: 'lips',
    image: lipGlossImg,
    surfaceGradient: 'from-[#4c1936] via-[#7b1f52] to-[#301627]',
  },
  {
    id: 'quad-skincare',
    tag: 'آبرسانی و طراوت',
    title: 'سرم گلاب و مراقبت پوست',
    subtitle: 'شفافیت و لطافت روزانه',
    categoryId: 'skincare',
    image: faceSerumImg,
    surfaceGradient: 'from-[#3b1f32] via-[#68284e] to-[#2b1826]',
  },
  {
    id: 'quad-hygiene',
    tag: 'حس تازگی',
    title: 'بادی اسپلش و مراقبت فردی',
    subtitle: 'رایحه‌های گلی و بالم لب',
    categoryId: 'hygiene',
    image: bodyMistSvg,
    surfaceGradient: 'from-[#331b2c] via-[#532544] to-[#231722]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'line-rosemary', name: 'Rosemary Care', subtitle: 'شامپو و الکسیر تقویت مو' },
  { id: 'line-crystal', name: 'Crystal Gloss', subtitle: 'لیپ گلاس براق شیشه‌ای' },
  { id: 'line-velvet', name: 'Velvet Touch', subtitle: 'رژ لب مخملی و ماندگار' },
  { id: 'line-roseglow', name: 'Rose Glow', subtitle: 'سرم آبرسان و نیاسینامید' },
  { id: 'line-argan', name: 'Argan Elixir', subtitle: 'روغن‌های تغذیه‌کننده مو' },
  { id: 'line-silkblush', name: 'Silk Bloom', subtitle: 'رژ گونه مایع ابریشمی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'line-lash', name: 'Lash Lift', subtitle: 'ریمل حجم‌دهنده و تفکیک‌کننده' },
  { id: 'line-micellar', name: 'Pure Micellar', subtitle: 'پاک‌کننده ملایم پوست حساس' },
  { id: 'line-keratin', name: 'Keratin Repair', subtitle: 'ماسک احیاکننده ساقه مو' },
  { id: 'line-bodymist', name: 'Velvet Mist', subtitle: 'بادی اسپلش گل رز و وانیل' },
  { id: 'line-sheacare', name: 'Shea Lip Care', subtitle: 'بالم نرم‌کننده و آبرسان لب' },
  { id: 'line-botanical', name: 'Botanical Lab', subtitle: 'عصاره‌های ملایم گیاهی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-lips',
    title: 'کلکسیون آرایش لب آرادخت',
    subtitle: 'از لیپ گلاس‌های شفاف تا رژ لب مخملی مات',
    categoryId: 'lips',
    image: velvetLipstickImg,
  },
  {
    id: 'spot-hair',
    title: 'روتین کامل مراقبت از مو',
    subtitle: 'شامپو رزماری، روغن آرگان و ماسک کراتین',
    categoryId: 'haircare',
    image: hairElixirImg,
  },
];
