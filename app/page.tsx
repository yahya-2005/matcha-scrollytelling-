'use client'

import CustomCursor from '@/components/ui/CustomCursor'
import ScrollProgress from '@/components/ui/ScrollProgress'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import StorySection from '@/components/sections/StorySection'
import IngredientsSection from '@/components/sections/IngredientsSection'
import BenefitsSection from '@/components/sections/BenefitsSection'
import PreparationSection from '@/components/sections/PreparationSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FaqSection from '@/components/sections/FaqSection'

export default function Home() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Header />

      <main id="main">
        <HeroSection />
        <StorySection />
        <IngredientsSection />
        <BenefitsSection />
        <PreparationSection />
        <TestimonialsSection />
        <FaqSection />
      </main>

      <Footer />
    </>
  )
}
