export type ThemeAccent = 'sage' | 'rose' | 'lavender';

export interface PhotoAsset {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
  orientation: 'portrait' | 'landscape-rotated';
  rotate90?: boolean;
  objectPosition?: string;
  scale?: number;
  transformOrigin?: string;
}

export interface SisterProfile {
  id: 'juveriya' | 'fariya' | 'ayesha';
  fullName: string;
  aspirationLabel: string;
  aspirationValue: string;
  accent: ThemeAccent;
  portrait: PhotoAsset;
  traits: string[];
}

export const GALLERY_PHOTOS: PhotoAsset[] = [
  {
    id: 'celebration-hands',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.52.26_PM__2__4aa07ab1.jpeg',
    title: 'Mehndi & Celebration',
    subtitle: 'Sisters Gallery · Evening Festivities',
    alt: 'All three sisters smiling together in festive attire with mehndi and bangles during an evening celebration',
    orientation: 'portrait',
  },
  {
    id: 'sunlit-embrace',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.52.26_PM_86cf4db9.jpeg',
    title: 'Golden Afternoon',
    subtitle: 'Sisters Gallery · Sunlit Embrace',
    alt: 'The three sisters standing close together in warm afternoon sunlight',
    orientation: 'portrait',
  },
  {
    id: 'timeless-trio',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.52.27_PM__1__35706c39.jpeg',
    title: 'Side by Side',
    subtitle: 'Sisters Gallery · Classic Portrait',
    alt: 'Three sisters standing side by side holding hands in dusty rose, black, and sage outfits',
    orientation: 'portrait',
  },
  {
    id: 'grand-gathering',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_8.52.27_PM__2__bb26e7ec.jpeg',
    title: 'Grand Gathering',
    subtitle: 'Sisters Gallery · Festive Hall',
    alt: 'All three sisters together at a festive gathering wearing pastel and embroidered attire',
    orientation: 'landscape-rotated',
    rotate90: true,
  },
];

export const SISTERS: SisterProfile[] = [
  {
    id: 'juveriya',
    fullName: 'Juveriya Fatima',
    aspirationLabel: 'Career Aspiration',
    aspirationValue: 'Would-be Engineer',
    accent: 'sage',
    portrait: {
      id: 'juveriya-portrait',
      src: '/assets/aistudio/Juveriya_46280d50.jpeg',
      title: 'Juveriya Fatima',
      subtitle: 'Individual Portrait',
      alt: 'Portrait of Juveriya Fatima seated in a crimson embroidered outfit with bangles, mehndi, and choker',
      orientation: 'portrait',
      objectPosition: '50% 50%',
    },
    traits: ['Rude', 'Arrogant', 'Sensitive', 'Helpful', 'Future Engineer'],
  },
  {
    id: 'fariya',
    fullName: 'Fariya Begum',
    aspirationLabel: 'Career Aspiration',
    aspirationValue: 'Would-be Chartered Accountant (CA)',
    accent: 'rose',
    portrait: {
      id: 'fariya-portrait',
      src: '/assets/aistudio/Fariya_157fb137.jpeg',
      title: 'Fariya Begum',
      subtitle: 'Individual Portrait',
      alt: 'Portrait of Fariya Begum seated in a pastel blue embroidered outfit with mehndi and a mirror ring',
      orientation: 'portrait',
      objectPosition: '50% 50%',
    },
    traits: ['A Little Chubby', 'Caring', 'Sweet', 'Future CA'],
  },
  {
    id: 'ayesha',
    fullName: 'Ayesha Begum',
    aspirationLabel: 'Career Aspiration',
    aspirationValue: 'Would-be IAS',
    accent: 'lavender',
    portrait: {
      id: 'ayesha-portrait',
      src: '/assets/aistudio/Ayesha_7daf1d50.jpeg',
      title: 'Ayesha Begum',
      subtitle: 'Individual Portrait',
      alt: 'Portrait of Ayesha Begum in a black and gold embroidered gown beside ornate cream archways',
      orientation: 'portrait',
      objectPosition: '50% 50%',
      scale: 1.14,
      transformOrigin: '51% 20%',
    },
    traits: ['Childish', 'Mature', 'Rude', 'Power of the House'],
  },
];

export function getGalleryPhotoById(id: string): PhotoAsset {
  return GALLERY_PHOTOS.find((p) => p.id === id) ?? GALLERY_PHOTOS[0];
}
