import type { CategoryId } from './categories';

import rosemaryShampooImg from '../assets/images/product_rosemary_shampoo_1796493679720.jpg';
import lipGlossImg from '../assets/images/product_lip_gloss_1796493681439.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796493681516.jpg';
import faceSerumImg from '../assets/images/product_face_serum_1796493681948.jpg';
import hairElixirImg from '../assets/images/product_hair_elixir_1796493682392.jpg';
import hairMaskSvg from '../assets/images/product_hair_mask.svg';
import liquidBlushSvg from '../assets/images/product_liquid_blush.svg';
import mascaraSvg from '../assets/images/product_mascara.svg';
import micellarTonerSvg from '../assets/images/product_micellar_toner.svg';
import bodyMistSvg from '../assets/images/product_body_mist.svg';
import lipBalmSvg from '../assets/images/product_lip_balm.svg';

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
    id: 'aradokht-rosemary-shampoo',
    title: 'شامپو تقویت‌کننده رزماری آرادخت (نسخه نمونه)',
    englishModel: 'ARADOKHT Rosemary Strengthening Shampoo',
    brandName: 'ARADOKHT',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو و شامپو',
    image: rosemaryShampooImg,
    gallery: [rosemaryShampooImg, hairElixirImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'شامپو گیاهی با رایحه و عصاره رزماری؛ طراحی‌شده برای پاکسازی ملایم کف سر و مراقبت روزانه از ساقه مو.',
    fullDescription:
      'شامپو رزماری آرادخت به‌عنوان یکی از محصولات شاخص این فروشگاه نمونه، با تمرکز بر شست‌وشوی ملایم و حفظ شادابی مو معرفی شده است. اطلاعات حجم، فرمولاسیون و قیمت در این صفحه به‌صورت نمایشی برای تست انتخاب تنوع و سبد خرید تنظیم شده‌اند.',
    variants: [
      {
        id: 'rosemary-300-gentle',
        label: '۳۰۰ میلی‌لیتر · ملایم بدون سولفات',
        colorName: 'سبز رزماری (ملایم)',
        colorHex: '#2f6f4e',
        optionGroupLabel: 'حجم و نوع فرمولاسیون',
        optionValue: '۳۰۰ میلی‌لیتر · مناسب موهای معمولی و خشک',
        price: 385000,
        originalPrice: 440000,
        stock: 14,
        image: rosemaryShampooImg,
      },
      {
        id: 'rosemary-500-balance',
        label: '۵۰۰ میلی‌لیتر · متعادل‌کننده چربی',
        colorName: 'سبز تیره (کنترل چربی)',
        colorHex: '#1b4332',
        optionGroupLabel: 'حجم و نوع فرمولاسیون',
        optionValue: '۵۰۰ میلی‌لیتر · مناسب موهای چرب و مختلط',
        price: 540000,
        originalPrice: 595000,
        stock: 8,
        image: rosemaryShampooImg,
      },
      {
        id: 'rosemary-200-travel',
        label: '۲۰۰ میلی‌لیتر · تیوپی سفری',
        colorName: 'کهربایی کلاسیک',
        colorHex: '#92400e',
        optionGroupLabel: 'حجم و نوع فرمولاسیون',
        optionValue: '۲۰۰ میلی‌لیتر · سایز مسافرتی',
        price: 270000,
        stock: 0,
        image: rosemaryShampooImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'شامپو مراقبتی روزانه مو (مشخصات نمونه)' },
      { label: 'عصاره شاخص', value: 'رزماری و ترکیبات گیاهی ملایم' },
      { label: 'حجم‌های قابل انتخاب', value: '۲۰۰، ۳۰۰ و ۵۰۰ میلی‌لیتر' },
      { label: 'نوع بسته‌بندی', value: 'بطری پمپی مات با محافظ نور' },
      { label: 'مناسب برای', value: 'استفاده روزمره بانوان و آقایان' },
    ],
    faqs: [
      {
        question: 'این شامپو برای چه نوع موهایی مناسب‌تر است؟',
        answer: 'در نسخه نمونه، مدل ۳۰۰ میلی‌لیتری برای موهای معمولی تا خشک و نسخه ۵۰۰ میلی‌لیتری برای کنترل چربی کف سر دسته‌بندی شده است.',
      },
      {
        question: 'هر چند وقت یک‌بار می‌توان از شامپو رزماری استفاده کرد؟',
        answer: 'برای استفاده روزمره یا ۲ تا ۳ بار در هفته در روتین شست‌وشوی مو قابل انتخاب است.',
      },
    ],
  },
  {
    id: 'aradokht-crystal-lipgloss',
    title: 'لیپ گلاس شیشه‌ای براق آرادخت مدل Crystal Shine',
    englishModel: 'ARADOKHT Crystal Shine Lip Gloss',
    brandName: 'ARADOKHT',
    categoryId: 'lips',
    categoryLabel: 'رژ لب و لیپ گلاس',
    image: lipGlossImg,
    gallery: [lipGlossImg, lipBalmSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 2,
    shortDescription:
      'برق لب با درخشش آینه‌ای، بافت سبک بدون چسبندگی و اپلیکاتور نرم برای استفاده روزانه و مجلسی.',
    fullDescription:
      'لیپ گلاس Crystal Shine آرادخت با رنگ‌های لطیف صورتی رز، توت‌فرنگی و هلویی طراحی شده است تا جلوه‌ای درخشان و شاداب روی لب ایجاد کند. کد رنگ‌ها، حجم و قیمت‌ها نمونه نمایشی فروشگاه هستند.',
    variants: [
      {
        id: 'gloss-01-rose',
        label: 'کد ۰۱ · صورتی رز درخشان (۶ میل)',
        colorName: '۰۱ صورتی رز',
        colorHex: '#ec4899',
        optionGroupLabel: 'کد رنگ و جلوه',
        optionValue: 'کد ۰۱ · براق شیشه‌ای · ۶ میلی‌لیتر',
        price: 295000,
        originalPrice: 340000,
        stock: 18,
        image: lipGlossImg,
      },
      {
        id: 'gloss-02-berry',
        label: 'کد ۰۲ · توت‌فرنگی شفاف (۶ میل)',
        colorName: '۰۲ توت‌فرنگی شفاف',
        colorHex: '#be185d',
        optionGroupLabel: 'کد رنگ و جلوه',
        optionValue: 'کد ۰۲ · شاین رنگی ملایم · ۶ میلی‌لیتر',
        price: 295000,
        originalPrice: 340000,
        stock: 11,
        image: lipGlossImg,
      },
      {
        id: 'gloss-03-peach',
        label: 'کد ۰۳ · هلویی نود (۶ میل)',
        colorName: '۰۳ هلویی نود',
        colorHex: '#fb7185',
        optionGroupLabel: 'کد رنگ و جلوه',
        optionValue: 'کد ۰۳ · شاین طبیعی روزانه · ۶ میلی‌لیتر',
        price: 310000,
        stock: 7,
        image: lipGlossImg,
      },
    ],
    specs: [
      { label: 'نوع جلوه', value: 'براق آینه‌ای (Glossy Shine)' },
      { label: 'حجم نمونه', value: '۶ میلی‌لیتر' },
      { label: 'بافت', value: 'ژلی سبک با اپلیکاتور اسفنجی نرم' },
      { label: 'نحوه استفاده', value: 'به‌تنهایی یا روی رژ لب مات برای درخشش بیشتر' },
    ],
    faqs: [
      {
        question: 'آیا این لیپ گلاس روی رژ لب جامد هم قابل استفاده است؟',
        answer: 'بله، می‌توان آن را به‌تنهایی برای آرایش طبیعی یا روی رژ لب مات برای ایجاد نمای شیشه‌ای استفاده کرد.',
      },
    ],
  },
  {
    id: 'aradokht-velvet-lipstick',
    title: 'رژ لب جامد مخملی آرادخت مدل Velvet Touch',
    englishModel: 'ARADOKHT Velvet Matte Lipstick',
    brandName: 'ARADOKHT',
    categoryId: 'lips',
    categoryLabel: 'رژ لب و لیپ گلاس',
    image: velvetLipstickImg,
    gallery: [velvetLipstickImg, lipGlossImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'رژ لب جامد با پیگمنت بالا، نمای مخملی نرم و پوکه طلایی‌رز؛ مناسب آرایش روزانه و شب.',
    fullDescription:
      'رژ لب Velvet Touch با بافت کرمی و فینیش مخملی، بدون ایجاد حس خشکی ظاهر یکدست و شیکی روی لب می‌نشاند. تنوع کد رنگ‌ها در این صفحه جهت تست انتخاب رنگ و نمایش موجودی تنظیم شده است.',
    variants: [
      {
        id: 'lip-104-plum',
        label: 'کد ۱۰۴ · زرشکی مخملی (۴ گرم)',
        colorName: '۱۰۴ زرشکی مخملی',
        colorHex: '#881337',
        optionGroupLabel: 'کد رنگ و وزن',
        optionValue: 'کد ۱۰۴ · فینیش مخملی · ۴ گرم',
        price: 360000,
        originalPrice: 410000,
        stock: 10,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-108-rosewood',
        label: 'کد ۱۰۸ · رز چوبی نود (۴ گرم)',
        colorName: '۱۰۸ رز چوبی',
        colorHex: '#be4b6d',
        optionGroupLabel: 'کد رنگ و وزن',
        optionValue: 'کد ۱۰۸ · فینیش مخملی · ۴ گرم',
        price: 360000,
        originalPrice: 410000,
        stock: 6,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-112-crimson',
        label: 'کد ۱۱۲ · قرمز یاقوتی (۴ گرم)',
        colorName: '۱۱۲ قرمز یاقوتی',
        colorHex: '#e11d48',
        optionGroupLabel: 'کد رنگ و وزن',
        optionValue: 'کد ۱۱۲ · فینیش نیمه‌مات · ۴ گرم',
        price: 375000,
        stock: 0,
        image: velvetLipstickImg,
      },
    ],
    specs: [
      { label: 'نوع فینیش', value: 'مخملی مات با لطافت کرمی' },
      { label: 'وزن خالص نمونه', value: '۴ گرم' },
      { label: 'پوشش‌دهی', value: 'تک‌لایه با رنگ‌دهی یکنواخت' },
      { label: 'بسته‌بندی', value: 'پوکه مخملی و فلزی رزگلد' },
    ],
    faqs: [
      {
        question: 'پیش از زدن رژ لب مخملی چه آماده‌سازی پیشنهاد می‌شود؟',
        answer: 'استفاده از مقدار کمی بالم لب پیش از رژ لب باعث نشست بهتر رنگ و لطافت بیشتر لب‌ها می‌شود.',
      },
    ],
  },
  {
    id: 'aradokht-rosemary-elixir',
    title: 'روغن و سرم رزماری و آرگان تقویت‌کننده ریشه مو',
    englishModel: 'ARADOKHT Rosemary & Argan Elixir',
    brandName: 'ARADOKHT',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو و شامپو',
    image: hairElixirImg,
    gallery: [hairElixirImg, rosemaryShampooImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'الکسیر گیاهی با ترکیب رزماری و آرگان در بطری قطره‌چکان شیشه‌ای برای ماساژ پوست سر و درخشندگی ساقه مو.',
    fullDescription:
      'این سرم روغنی سبک مکمل مناسبی در کنار شامپو رزماری است و می‌توان پیش از حمام برای ماساژ ملایم کف سر یا به‌مقدار کم روی نوک موهای نم‌دار استفاده کرد.',
    variants: [
      {
        id: 'elixir-50-brush',
        label: '۵۰ میلی‌لیتر · همراه برس چوبی ماساژ',
        colorName: 'طلایی گیاهی + برس چوبی',
        colorHex: '#ca8a04',
        optionGroupLabel: 'حجم و بسته',
        optionValue: '۵۰ میلی‌لیتر + برس چوبی نمونه',
        price: 490000,
        originalPrice: 560000,
        stock: 9,
        image: hairElixirImg,
      },
      {
        id: 'elixir-30-classic',
        label: '۳۰ میلی‌لیتر · بطری قطره‌چکان تک',
        colorName: 'طلایی گیاهی',
        colorHex: '#eab308',
        optionGroupLabel: 'حجم و بسته',
        optionValue: '۳۰ میلی‌لیتر تک‌عددی',
        price: 345000,
        stock: 15,
        image: hairElixirImg,
      },
    ],
    specs: [
      { label: 'ترکیب شاخص نمونه', value: 'عصاره رزماری و روغن آرگان سبک' },
      { label: 'اپلیکاتور', value: 'قطره‌چکان شیشه‌ای مدرج' },
      { label: 'کاربرد', value: 'ماساژ پوست سر پیش از شست‌وشو و نرم‌کننده نوک مو' },
    ],
    faqs: [
      {
        question: 'آیا بعد از استفاده از این روغن روی کف سر نیاز به شست‌وشو هست؟',
        answer: 'در استفاده روی کف سر معمولاً ۱ تا ۲ ساعت پیش از حمام استفاده و سپس با شامپوی ملایم شسته می‌شود.',
      },
    ],
  },
  {
    id: 'aradokht-rose-serum',
    title: 'سرم آبرسان و روشن‌کننده گلاب و نیاسینامید آرادخت',
    englishModel: 'ARADOKHT Rose Glow Serum',
    brandName: 'ARADOKHT',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: faceSerumImg,
    gallery: [faceSerumImg, micellarTonerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'سرم سبک آبی با عصاره گلاب و نیاسینامید برای رطوبت‌رسانی، طراوت و آماده‌سازی پوست پیش از میکاپ.',
    fullDescription:
      'سرم Rose Glow با جذب سریع و بافت غیرچرب برای روتین صبح و شب طراحی شده است و زیر کرم مرطوب‌کننده یا کرم‌پودر به‌راحتی می‌نشیند.',
    variants: [
      {
        id: 'serum-30ml',
        label: '۳۰ میلی‌لیتر · شیشه مات قطره‌چکان',
        colorName: 'صورتی گلاب ملایم',
        colorHex: '#f472b6',
        optionGroupLabel: 'حجم',
        optionValue: '۳۰ میلی‌لیتر · بطری استاندارد',
        price: 420000,
        originalPrice: 485000,
        stock: 12,
        image: faceSerumImg,
      },
      {
        id: 'serum-50ml',
        label: '۵۰ میلی‌لیتر · سایز اقتصادی',
        colorName: 'صورتی گلاب اقتصادی',
        colorHex: '#ec4899',
        optionGroupLabel: 'حجم',
        optionValue: '۵۰ میلی‌لیتر · سایز اقتصادی',
        price: 590000,
        stock: 5,
        image: faceSerumImg,
      },
    ],
    specs: [
      { label: 'بافت', value: 'سرم سبک بر پایه آب با جذب سریع' },
      { label: 'نوع پوست مناسب', value: 'مناسب انواع پوست به‌ویژه پوست‌های دهیدراته' },
      { label: 'زمان مصرف', value: 'روتین صبح و شب پس از تونر و پیش از مرطوب‌کننده' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان پیش از آرایش از این سرم استفاده کرد؟',
        answer: 'بله، به دلیل بافت سبک و غیرچرب به‌عنوان پایه آبرسان زیر میکاپ هم کاربرد دارد.',
      },
    ],
  },
  {
    id: 'aradokht-botanical-hairmask',
    title: 'ماسک موی احیاکننده کراتین و عصاره رزماری',
    englishModel: 'ARADOKHT Keratin & Rosemary Mask',
    brandName: 'ARADOKHT',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو و شامپو',
    image: hairMaskSvg,
    gallery: [hairMaskSvg],
    hasVariants: false,
    bestSellerRank: 6,
    shortDescription:
      'ماسک داخل حمام برای نرم‌کردن ساقه مو، کاهش گره‌خوردگی و شانه‌پذیری آسان موهای رنگ‌شده و خشک.',
    fullDescription:
      'فرمولاسیون کرمی این ماسک نمونه برای مراقبت هفتگی از ساقه مو پس از شامپو رزماری مناسب است و بدون سنگین‌کردن مو به لطافت آن کمک می‌کند.',
    variants: [
      {
        id: 'hairmask-250g',
        label: 'کاسه‌ای ۲۵۰ گرمی',
        colorName: 'سبز گیاهی و طلایی',
        colorHex: '#2f6f4e',
        optionGroupLabel: 'وزن بسته‌بندی',
        optionValue: '۲۵۰ گرم · داخل حمام',
        price: 390000,
        originalPrice: 450000,
        stock: 11,
        image: hairMaskSvg,
      },
    ],
    specs: [
      { label: 'نوع مصرف', value: 'داخل حمام با آبکشی' },
      { label: 'وزن نمونه', value: '۲۵۰ گرم' },
      { label: 'بخش هدف', value: 'ساقه و نوک مو' },
    ],
    faqs: [
      {
        question: 'آیا ماسک مو به ریشه مو هم زده می‌شود؟',
        answer: 'معمولاً از میانه تا نوک مو استفاده می‌شود تا ساقه مو نرم شود و ریشه سنگین نگردد.',
      },
    ],
  },
  {
    id: 'aradokht-liquid-blush',
    title: 'رژ گونه مایع مخملی آرادخت مدل Silk Bloom',
    englishModel: 'ARADOKHT Silk Bloom Blush',
    brandName: 'ARADOKHT',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و چشم',
    image: liquidBlushSvg,
    gallery: [liquidBlushSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'رژ گونه مایع با پخش آسان توسط انگشت یا اسفنج و رنگ‌دهی طبیعی برای گونه‌های شاداب.',
    fullDescription:
      'بافت ابریشمی رژ گونه مایع Silk Bloom به‌سرعت با پوست یکدست می‌شود و تنها با یک تا دو نقطه رنگ طبیعی و ماندگار روی گونه ایجاد می‌کند.',
    variants: [
      {
        id: 'blush-peach',
        label: 'شید هلویی روشن · ۸ میل',
        colorName: 'هلویی روشن',
        colorHex: '#fb7185',
        optionGroupLabel: 'شید رنگ و حجم',
        optionValue: 'هلویی روشن · ۸ میلی‌لیتر',
        price: 315000,
        originalPrice: 365000,
        stock: 13,
        image: liquidBlushSvg,
      },
      {
        id: 'blush-rose',
        label: 'شید رز گلبرگی · ۸ میل',
        colorName: 'رز گلبرگی',
        colorHex: '#d42670',
        optionGroupLabel: 'شید رنگ و حجم',
        optionValue: 'رز گلبرگی · ۸ میلی‌لیتر',
        price: 315000,
        stock: 9,
        image: liquidBlushSvg,
      },
    ],
    specs: [
      { label: 'بافت', value: 'مایع سبک با فینیش طبیعی مخملی' },
      { label: 'حجم نمونه', value: '۸ میلی‌لیتر' },
      { label: 'ابزار پخش', value: 'انگشت، براش متراکم یا بیوتی بلندر' },
    ],
    faqs: [],
  },
  {
    id: 'aradokht-lash-mascara',
    title: 'ریمل حجم‌دهنده و بلندکننده مژه آرادخت',
    englishModel: 'ARADOKHT Lash Lift Mascara',
    brandName: 'ARADOKHT',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و چشم',
    image: mascaraSvg,
    gallery: [mascaraSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ریمل مشکی با برس سیلیکونی تفکیک‌کننده مژه، بدون ایجاد چسبندگی یا ریزش زیر چشم.',
    fullDescription:
      'Lash Lift Mascara برای پرپشت‌تر و بلندتر نشان دادن مژه‌ها با ظاهر مرتب و سبک در طول روز طراحی شده است.',
    variants: [
      {
        id: 'mascara-black',
        label: 'مشکی کلاسیک · ۱۲ میل',
        colorName: 'مشکی پررنگ',
        colorHex: '#1f1620',
        optionGroupLabel: 'رنگ و حجم',
        optionValue: 'مشکی · ۱۲ میلی‌لیتر',
        price: 340000,
        stock: 16,
        image: mascaraSvg,
      },
    ],
    specs: [
      { label: 'نوع برس', value: 'سیلیکونی منعطف تفکیک‌کننده' },
      { label: 'رنگدانه', value: 'مشکی پررنگ' },
      { label: 'شست‌وشو', value: 'پاک‌شدن آسان با میسلار واتر ملایم' },
    ],
    faqs: [],
  },
  {
    id: 'aradokht-micellar-toner',
    title: 'تونر و میسلار واتر ملایم پاک‌کننده صورت آرادخت',
    englishModel: 'ARADOKHT Rose Micellar Water',
    brandName: 'ARADOKHT',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: micellarTonerSvg,
    gallery: [micellarTonerSvg, faceSerumImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'محلول پاک‌کننده ملایم آرایش صورت و چشم با عصاره گلاب، بدون الکل و مناسب پوست‌های حساس.',
    fullDescription:
      'میسلار واتر آرادخت آلودگی‌های روزانه و بقایای آرایش لب و چشم را با پد پنبه‌ای به‌آرامی پاک می‌کند و حس طراوت روی پوست به‌جا می‌گذارد.',
    variants: [
      {
        id: 'micellar-250ml',
        label: '۲۵۰ میلی‌لیتر · فاقد الکل',
        colorName: 'صورتی ملایم',
        colorHex: '#f472b6',
        optionGroupLabel: 'حجم',
        optionValue: '۲۵۰ میلی‌لیتر · مناسب پوست حساس',
        price: 265000,
        stock: 20,
        image: micellarTonerSvg,
      },
    ],
    specs: [
      { label: 'حجم نمونه', value: '۲۵۰ میلی‌لیتر' },
      { label: 'کاربرد', value: 'پاک‌کننده آرایش صورت، لب و چشم' },
      { label: 'ویژگی بافت', value: 'سبک و ملایم بدون احساس چربی' },
    ],
    faqs: [],
  },
  {
    id: 'aradokht-rose-bodymist',
    title: 'بادی اسپلش خوشبوکننده گل رز و وانیل آرادخت',
    englishModel: 'ARADOKHT Velvet Rose Mist',
    brandName: 'ARADOKHT',
    categoryId: 'hygiene',
    categoryLabel: 'بهداشت و مراقبت فردی',
    image: bodyMistSvg,
    gallery: [bodyMistSvg],
    hasVariants: true,
    shortDescription:
      'اسپری خوشبوکننده بدن با رایحه ملایم گل رز، توت‌های شیرین و نت گرم وانیل برای طراوت پس از استحمام.',
    fullDescription:
      'بادی اسپلش Velvet Rose با پخش بوی دلنشین و رایحه گلی-شیرین گزینه‌ای محبوب برای بانوان و دختران جوان در استفاده روزمره است.',
    variants: [
      {
        id: 'mist-250ml',
        label: '۲۵۰ میلی‌لیتر · استاندارد',
        colorName: 'رز و وانیل',
        colorHex: '#ec4899',
        optionGroupLabel: 'حجم',
        optionValue: '۲۵۰ میلی‌لیتر',
        price: 380000,
        originalPrice: 430000,
        stock: 15,
        image: bodyMistSvg,
      },
      {
        id: 'mist-120ml',
        label: '۱۲۰ میلی‌لیتر · سایز کیف و سفر',
        colorName: 'رز و وانیل (سفری)',
        colorHex: '#f472b6',
        optionGroupLabel: 'حجم',
        optionValue: '۱۲۰ میلی‌لیتر · جیبی',
        price: 235000,
        stock: 10,
        image: bodyMistSvg,
      },
    ],
    specs: [
      { label: 'خانواده بویایی', value: 'گلی، میوه‌ای و وانیلی ملایم' },
      { label: 'بهترین زمان مصرف', value: 'بلافاصله پس از حمام روی پوست تمیز' },
    ],
    faqs: [],
  },
  {
    id: 'aradokht-lip-balm-care',
    title: 'بالم لب آبرسان و نرم‌کننده شی‌باتر آرادخت',
    englishModel: 'ARADOKHT Shea Lip Care',
    brandName: 'ARADOKHT',
    categoryId: 'hygiene',
    categoryLabel: 'بهداشت و مراقبت فردی',
    image: lipBalmSvg,
    gallery: [lipBalmSvg],
    hasVariants: false,
    shortDescription:
      'بالم مراقبتی روزانه لب با بافت کرمی و نرم برای جلوگیری از خشکی و آماده‌سازی لب پیش از رژ لب.',
    fullDescription:
      'بالم لب شی‌باتر با مرطوب‌کنندگی ملایم، نرمی و لطافت لب‌ها را در تمام طول روز حفظ می‌کند و پایه مناسبی پیش از زدن رژ لب یا لیپ گلاس است.',
    variants: [
      {
        id: 'balm-shea-std',
        label: 'رایحه وانیل و رز · ۱۵ میل',
        colorName: 'صورتی ملایم شفاف',
        colorHex: '#fda4af',
        optionGroupLabel: 'حجم',
        optionValue: '۱۵ میلی‌لیتر · تیوپی',
        price: 185000,
        stock: 22,
        image: lipBalmSvg,
      },
    ],
    specs: [
      { label: 'ترکیب شاخص نمونه', value: 'شی‌باتر و ویتامین E' },
      { label: 'رنگ روی لب', value: 'بی‌رنگ با درخشش طبیعی بسیار ملایم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
