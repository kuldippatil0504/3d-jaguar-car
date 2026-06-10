export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Specification {
  id: string;
  label: string;
  value: number;
  unit: string;
  prefix?: string;
  decimals?: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span?: 'wide' | 'tall' | 'normal';
}

export interface Hotspot {
  id: string;
  position: [number, number, number];
  label: string;
  description: string;
}

export type Theme = 'dark' | 'light';
