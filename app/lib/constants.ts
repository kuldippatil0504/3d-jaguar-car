import type { Feature, Specification, GalleryImage, Hotspot } from './types';

export const FEATURES: Feature[] = [
  {
    id: 'v8-performance',
    icon: 'engine',
    title: 'V8 Performance',
    description:
      'A 5.0-litre supercharged V8 engine delivers 575PS of breathtaking power, propelling you from 0-100 km/h in just 3.5 seconds.',
  },
  {
    id: 'luxury-interior',
    icon: 'interior',
    title: 'Luxury Interior',
    description:
      'Hand-stitched Windsor leather, configurable ambient lighting, and a 12.3" interactive driver display create an immersive cockpit.',
  },
  {
    id: 'advanced-tech',
    icon: 'technology',
    title: 'Advanced Technology',
    description:
      'Intelligent all-wheel drive, adaptive dynamics, and a Touch Pro infotainment system with smartphone connectivity.',
  },
  {
    id: 'aerodynamic-design',
    icon: 'aero',
    title: 'Aerodynamic Design',
    description:
      'Every curve is sculpted in the wind tunnel. Active aerodynamics with deployable rear spoiler and optimised underbody.',
  },
];

export const SPECIFICATIONS: Specification[] = [
  {
    id: 'top-speed',
    label: 'Top Speed',
    value: 300,
    unit: 'km/h',
  },
  {
    id: 'horsepower',
    label: 'Horsepower',
    value: 575,
    unit: 'HP',
  },
  {
    id: 'torque',
    label: 'Torque',
    value: 700,
    unit: 'Nm',
  },
  {
    id: 'acceleration',
    label: '0–100 km/h',
    value: 3.5,
    unit: 's',
    decimals: 1,
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'gallery-1',
    src: '/images/gallery-1.webp',
    alt: 'Jaguar F-Type front three-quarter view at dusk',
    caption: 'Sculpted by Performance',
    span: 'wide',
  },
  {
    id: 'gallery-2',
    src: '/images/gallery-2.webp',
    alt: 'Jaguar F-Type interior dashboard detail',
    caption: 'Crafted Interior',
    span: 'normal',
  },
  {
    id: 'gallery-3',
    src: '/images/gallery-3.webp',
    alt: 'Jaguar F-Type rear profile on mountain road',
    caption: 'Born to Perform',
    span: 'normal',
  },
  {
    id: 'gallery-4',
    src: '/images/gallery-4.webp',
    alt: 'Jaguar F-Type detail of headlight design',
    caption: 'Precision Engineering',
    span: 'tall',
  },
  {
    id: 'gallery-5',
    src: '/images/gallery-5.webp',
    alt: 'Jaguar F-Type side profile at speed',
    caption: 'Aerodynamic Mastery',
    span: 'wide',
  },
  {
    id: 'gallery-6',
    src: '/images/gallery-6.webp',
    alt: 'Jaguar F-Type engine bay detail',
    caption: 'Heart of a Beast',
    span: 'normal',
  },
];

export const HOTSPOTS: Hotspot[] = [
  {
    id: 'engine',
    position: [0, 0.8, 1.8],
    label: 'Engine',
    description: '5.0L Supercharged V8 — 575PS',
  },
  {
    id: 'wheels',
    position: [1.2, 0.1, 0.5],
    label: 'Wheels',
    description: '20" Forged Alloy Wheels',
  },
  {
    id: 'interior',
    position: [0, 0.9, 0],
    label: 'Interior',
    description: 'Windsor Leather & Suedecloth',
  },
  {
    id: 'rear',
    position: [0, 0.7, -2],
    label: 'Exhaust',
    description: 'Quad Active Exhaust System',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Features', href: '#features' },
  { label: 'Experience', href: '#experience' },
  { label: 'Specifications', href: '#specifications' },
  { label: 'Gallery', href: '#gallery' },
] as const;
