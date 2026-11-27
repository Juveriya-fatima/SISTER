export type ThemeAccent = 'sage' | 'rose' | 'beige' | 'lavender';

export interface PhotoAsset {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
  orientation: 'portrait' | 'landscape-rotated' | 'landscape';
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  rotate90?: boolean;
  objectPosition?: string;
  scale?: number;
  transformOrigin?: string;
}

export interface SiblingProfile {
  id: 'juveriya' | 'fariya' | 'rahmath' | 'ayesha';
  fullName: string;
  aspiration: string;
  accent: ThemeAccent;
  portrait: PhotoAsset;
  traits?: string[];
}

export const HERO_GROUP_PHOTO: PhotoAsset = {
  id: 'we-four-hero',
  src: '/assets/aistudio/We_Fourrr_fbdc2356.jpeg',
  title: 'The Four of Us',
  subtitle: 'Our Family · Four Hearts, One Bond',
  alt: 'All four siblings Fariya, Juveriya, Rahmath, and Ayesha smiling together',
  orientation: 'landscape',
  aspectClass: 'aspect-video',
  fit: 'cover',
  objectPosition: '50% 50%',
  scale: 1.24,
  transformOrigin: '49.5% 50%',
};

export const SIBLINGS: SiblingProfile[] = [
  {
    id: 'juveriya',
    fullName: 'Juveriya Fatima',
    aspiration: 'Future Engineer',
    accent: 'sage',
    portrait: {
      id: 'juveriya-portrait',
      src: '/assets/aistudio/Juveriya_46280d50.jpeg',
      title: 'Juveriya Fatima',
      subtitle: 'Future Engineer',
      alt: 'Portrait of Juveriya Fatima seated in a crimson embroidered outfit',
      orientation: 'portrait',
      aspectClass: 'aspect-[9/16]',
      fit: 'cover',
      objectPosition: '50% 50%',
    },
  },
  {
    id: 'fariya',
    fullName: 'Fariya Begum',
    aspiration: 'Future Chartered Accountant',
    accent: 'rose',
    portrait: {
      id: 'fariya-portrait',
      src: '/assets/aistudio/Fariya_157fb137.jpeg',
      title: 'Fariya Begum',
      subtitle: 'Future Chartered Accountant',
      alt: 'Portrait of Fariya Begum seated in a pastel blue embroidered outfit',
      orientation: 'portrait',
      aspectClass: 'aspect-[9/16]',
      fit: 'cover',
      objectPosition: '50% 50%',
    },
  },
  {
    id: 'rahmath',
    fullName: 'Rahmath',
    aspiration: 'Future ACCA',
    accent: 'beige',
    portrait: {
      id: 'rahmath-portrait',
      src: '/assets/aistudio/Rahmath_8809058d.jpeg',
      title: 'Rahmath',
      subtitle: 'Future ACCA',
      alt: 'Portrait of Rahmath standing in a patterned blue and cream shirt with black trousers',
      orientation: 'portrait',
      aspectClass: 'aspect-[9/16]',
      fit: 'cover',
      objectPosition: '50% 50%',
    },
    traits: ['Caring', 'Helpful', 'Mature', 'Lovely'],
  },
  {
    id: 'ayesha',
    fullName: 'Ayesha',
    aspiration: 'Future IAS Officer',
    accent: 'lavender',
    portrait: {
      id: 'ayesha-portrait',
      src: '/assets/aistudio/Ayesha_7daf1d50.jpeg',
      title: 'Ayesha',
      subtitle: 'Future IAS Officer',
      alt: 'Portrait of Ayesha in a black and gold embroidered gown beside ornate cream archways',
      orientation: 'portrait',
      aspectClass: 'aspect-[9/16]',
      fit: 'cover',
      objectPosition: '50% 50%',
      scale: 1.14,
      transformOrigin: '51% 20%',
    },
  },
];

export const ALL_MEMORIES_GALLERY: PhotoAsset[] = [
  HERO_GROUP_PHOTO,
  {
    id: 'celebration-hands',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.52.26_PM__2__4aa07ab1.jpeg',
    title: 'Mehndi & Celebration',
    subtitle: 'Evening Festivities',
    alt: 'The three sisters smiling together in festive attire with mehndi and bangles',
    orientation: 'portrait',
    aspectClass: 'aspect-[9/16]',
    fit: 'contain',
  },
  {
    id: 'we-four-portrait',
    src: '/assets/aistudio/WE_FOUR_02ff118c.jpeg',
    title: 'Together Always',
    subtitle: 'All Four Siblings',
    alt: 'All four siblings standing together in festive attire against a floral backdrop',
    orientation: 'landscape',
    aspectClass: 'aspect-[3/2]',
    fit: 'cover',
    objectPosition: '50% 25.5%',
  },
  {
    id: 'sunlit-embrace',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.52.26_PM_86cf4db9.jpeg',
    title: 'Golden Afternoon',
    subtitle: 'Sunlit Embrace',
    alt: 'The three sisters standing close together in warm afternoon sunlight',
    orientation: 'portrait',
    aspectClass: 'aspect-[9/16]',
    fit: 'cover',
  },
  {
    id: 'grand-gathering',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.52.27_PM__2__bb26e7ec.jpeg',
    title: 'Grand Gathering',
    subtitle: 'Festive Hall',
    alt: 'The three sisters together at a festive gathering wearing pastel and embroidered attire',
    orientation: 'landscape-rotated',
    aspectClass: 'aspect-video',
    rotate90: true,
  },
  {
    id: 'timeless-trio',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.52.27_PM__1__35706c39.jpeg',
    title: 'Side by Side',
    subtitle: 'Classic Trio Portrait',
    alt: 'The three sisters standing side by side holding hands in dusty rose, black, and sage outfits',
    orientation: 'portrait',
    aspectClass: 'aspect-[9/16]',
    fit: 'cover',
  },
];
