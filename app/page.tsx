'use client';

import dynamic from 'next/dynamic';
import HeroSection from '@/app/components/sections/HeroSection';
import FeaturesSection from '@/app/components/sections/FeaturesSection';
import ExperienceSection from '@/app/components/sections/ExperienceSection';
import SpecsSection from '@/app/components/sections/SpecsSection';
import GallerySection from '@/app/components/sections/GallerySection';
import Navbar from '@/app/components/layout/Navbar';
import Footer from '@/app/components/layout/Footer';

const LoadingScreen = dynamic(
  () => import('@/app/components/three/LoadingScreen'),
  { ssr: false }
);

const SoundToggle = dynamic(
  () => import('@/app/components/ui/SoundToggle'),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ExperienceSection />
        <SpecsSection />
        <GallerySection />
      </main>
      <Footer />
      <SoundToggle />
    </>
  );
}
